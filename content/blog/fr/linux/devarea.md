---
id: "HTB-2026-DEVAREA"
title: "HTB DevArea : writeup SSRF CXF, RCE Hoverfly (Moyen Linux)"
seoTitle: "HTB DevArea : writeup SSRF CXF, RCE Hoverfly"
seoDescription: "Writeup HTB DevArea (devarea.htb), Linux moyen : SSRF Apache CXF (CVE-2022-46364), RCE Hoverfly (CVE-2025-54123), puis shebang abusé via sudo jusqu'à root."
excerpt: "Writeup HTB DevArea (devarea.htb), Linux moyen : SSRF Apache CXF (CVE-2022-46364), RCE Hoverfly (CVE-2025-54123), puis shebang abusé via sudo jusqu'à root."
date: "2026-03-28"
updated: "2026-12-08"
retired: "2026-07-04"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "MEDIUM", "APACHE-CXF", "HOVERFLY", "CVE-2022-46364", "CVE-2025-54123", "SUDO"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

La chaîne retenue dans les notes de lab est **JAR FTP anonyme → lecture de fichier Apache CXF MTOM/XOP (CVE-2022-46364) → credentials Hoverfly → RCE middleware Hoverfly (CVE-2025-54123) en `dev_ryan` → `/usr/bin/bash` world-writable plus sudo sur `/opt/syswatch/syswatch.sh` → root via shebang**. D’autres solutions publiques atteignent root autrement (session SysWatch forgée et contournement de contrôle de symlink) ; ce chemin n’est pas utilisé ici.

`devarea.htb` est le nom d’hôte. `<LAB_IP>`, `<HOVERFLY_PASSWORD>` et `<TOKEN>` désignent des secrets de session. Les flags sont omis.

## Confirmer la surface d’attaque

| Port | Service | Version |
|------|---------|---------|
| 21 | FTP | vsftpd 3.0.5 (anonyme activé) |
| 22 | SSH | OpenSSH 9.6p1 |
| 80 | HTTP | Apache 2.4.58 → `devarea.htb` |
| 8080 | HTTP | Jetty 9.4.27 — SOAP CXF sur `/employeeservice` |
| 8500 | Proxy Hoverfly | Basic Auth (407) |
| 8888 | Dashboard Hoverfly | |

```bash
echo '<LAB_IP> devarea.htb' | sudo tee -a /etc/hosts
```

Le FTP anonyme liste `/pub/employee-service.jar`. L’analyse hors ligne dans les notes montre **Apache CXF 3.2.14** avec JAXB et Aegis — la build associée à CVE-2022-46364.

## Pourquoi MTOM/XOP lit un fichier local

CVE-2022-46364 couvre Apache CXF qui résout les URI `xop:Include` pendant le traitement des pièces jointes MTOM, avant qu’un unmarshalling sûr ne confine le contenu. Un `href` `file:///` devient donc une lecture côté serveur d’un chemin local arbitraire, dans la limite de l’identité du processus Java et des restrictions de chemins systemd de l’unité.

Une forme de requête des notes embarque :

```xml
<xop:Include xmlns:xop="http://www.w3.org/2004/08/xop/include"
  href="file:///etc/systemd/system/hoverfly.service"/>
```

Le succès est un contenu SOAP/réponse qui inclut le corps du fichier plutôt qu’une faute générique. Les notes récupèrent `/etc/passwd` (utilisateur `dev_ryan`) et l’unité Hoverfly, qui embarque les credentials admin du dashboard `admin:<HOVERFLY_PASSWORD>`. Ces credentials ouvrent l’API Hoverfly authentifiée sur le port 8888.

## Pourquoi le middleware Hoverfly est un RCE en `dev_ryan`

Les admins Hoverfly authentifiés peuvent configurer un binaire et un script de **middleware**. Hoverfly écrit le script et exécute `binary` dessus lors du trafic — exécution de commande arbitraire sous l’utilisateur du processus Hoverfly. Les bases publiques décrivent cette famille sous CVE-2025-54123 ([0xdf, HTB: DevArea](https://0xdf.gitlab.io/2026/07/04/htb-devarea.html)).

```bash
curl -X PUT http://devarea.htb:8888/api/v2/hoverfly/middleware \
  -H "Authorization: Bearer <TOKEN>" \
  -H 'Content-Type: application/json' \
  -d '{"binary":"bash","script":"#!/bin/bash\nread line\nid 1>&2"}'
```

Prouvez l’identité avec `id` (notes : `dev_ryan`). Les notes tirent aussi `/home/dev_ryan/.ssh/id_rsa` via le même RCE pour une persistance SSH. Les `InaccessiblePaths` de l’unité CXF bloquaient certaines lectures sensibles depuis le worker SOAP ; le middleware Hoverfly n’était pas sous ces restrictions, d’où l’accès au flag utilisateur et au home ici plutôt que via la seule lecture de fichier précédente.

## Pourquoi un bash inscriptible plus sudo syswatch donne root

```bash
sudo -l
```

Les notes montrent un grant NOPASSWD sur `/opt/syswatch/syswatch.sh`. Ce script commence par `#!/bin/bash`. Sous Unix, quand le noyau exécute un script, il lance l’interpréteur nommé dans le shebang **avec les mêmes privilèges** que le processus démarré (ici root via sudo). Par ailleurs, `/usr/bin/bash` est **world-writable** pour `dev_ryan`.

Donc :

1. Remplacez `/usr/bin/bash` par un petit script dont la première ligne est un shebang d’interpréteur valide (par exemple `#!/usr/bin/dash`) et dont le corps fait l’action root (notes : copier `/root/root.txt` vers un chemin world-readable sous `/tmp`). Le fichier planté doit rester un exécutable valide — un binaire tronqué à zéro octet casse tous les shebang bash de l’hôte.
2. Lancez exactement :

```bash
sudo /opt/syswatch/syswatch.sh help
```

Le noyau ouvre `syswatch.sh`, voit `#!/bin/bash`, et exécute le contenu planté de `/usr/bin/bash` en root. La lecture du fichier copié en tant que `dev_ryan` confirme le flag root.

Encoder le payload (les notes ont utilisé du base64 via l’API JSON Hoverfly) évite les erreurs de quoting à l’écriture distante. Remettez un paquet bash légitime ensuite dans un engagement réel ; le lab n’a besoin de l’écrasement que le temps d’un sudo.

## Remédiation et vérifications

Mettez à jour CXF au-delà des correctifs CVE-2022-46364 ; désactivez ou confinez strictement la résolution d’URI MTOM. Faites tourner les credentials Hoverfly qui vivaient dans des unit files ; patchtez ou désactivez le middleware qui exécute des binaires fournis par l’attaquant (CVE-2025-54123). Ne laissez jamais `/usr/bin/bash` world-writable ; les outils d’intégrité de paquets doivent alerter sur le remplacement d’interpréteur. Remplacez le `NOPASSWD` sur `syswatch.sh` par un helper étroit qui n’appelle pas un chemin d’interpréteur inscriptible par l’utilisateur.

Un retest doit refuser les includes `file:///`, rejeter l’ancien mot de passe Hoverfly, nier l’exécution de commande middleware, montrer les modes corrects sur `/usr/bin/bash`, et retirer ou confiner la règle sudo.

## Références

- Notes de lab : `rstride/htb` `box/linux/medium/devarea/`
- [0xdf — HTB: DevArea](https://0xdf.gitlab.io/2026/07/04/htb-devarea.html) (retraite le 04 juil. 2026 ; autre chemin root)
- CVE-2022-46364 (SSRF MTOM/XOP Apache CXF)
- CVE-2025-54123 (exécution de commande middleware Hoverfly)
