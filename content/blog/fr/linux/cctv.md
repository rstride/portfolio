---
id: "HTB-2026-CCTV"
title: "HTB CCTV : writeup SQLi ZoneMinder (Facile Linux)"
seoTitle: "HTB CCTV : writeup SQLi ZoneMinder"
seoDescription: "Writeup HTB CCTV (cctv.htb), Linux facile : injection SQL ZoneMinder (CVE-2024-51482), SSH en tant que mark, puis MotionEye CVE-2025-60787 jusqu'à root."
excerpt: "Writeup HTB CCTV (cctv.htb), Linux facile : injection SQL ZoneMinder (CVE-2024-51482), SSH en tant que mark, puis MotionEye CVE-2025-60787 jusqu'à root."
date: "2026-03-07"
updated: "2026-12-08"
retired: "2026-07-11"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "EASY", "ZONEMINDER", "SQLI", "CVE-2024-51482", "CVE-2025-60787"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "EASY"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

Le chemin retenu dans les notes est **connexion ZoneMinder par défaut → injection SQL à l’aveugle (CVE-2024-51482) → mot de passe `mark` cracké → SSH → `tcpdump` avec capacité pour sniffer des identifiants locaux → tunnel SSH vers MotionEye → CVE-2025-60787 en root**. Un chemin non prévu via l’interface de contrôle Motion apparaît ailleurs ; il n’est pas utilisé ici.

`<LAB_IP>` et `<VPN_IP>` sont des adresses de session. Hashs, mots de passe sniffés et flags sont expurgés. Les notes sont une liste de commandes courte ; les mécanismes absents des notes sont crédités en Références.

## Confirmer la surface

La recon publique de cette machine montre SSH et HTTP avec redirection vers `cctv.htb` ([0xdf, HTB: CCTV](https://0xdf.gitlab.io/2026/07/11/htb-cctv.html)). Ajoutez le nom dans le fichier hosts avant d’interpréter un échec navigateur comme un bug applicatif :

```bash
echo '<LAB_IP> cctv.htb' | sudo tee -a /etc/hosts
```

La connexion staff mène à ZoneMinder sur `/zm/`. Les notes utilisent les identifiants par défaut `admin` / `admin` et notent la version **v1.37.63**.

## Pourquoi la requête événement est une injection SQL

CVE-2024-51482 est une injection SQL à l’aveugle dans la gestion d’événements ZoneMinder. Des requêtes acceptées qui touchent au tagging peuvent incorporer des champs contrôlés dans du SQL sans liaison adéquate. Les notes capturent une requête de la forme :

```http
GET /zm/index.php?view=request&request=event&action=removetag&id=1 HTTP/1.1
Host: cctv.htb
Cookie: zmSkin=classic; zmCSS=base; ZMSESSID=<SessionID>
```

et pilotent sqlmap sur le paramètre injectable (`tid` dans leur flux) pour dumper les colonnes `User` et `Password` de `zm.Users`. Le succès est un hash bcrypt pour `mark`, pas seulement une bannière « vulnerable » de sqlmap.

Crackez le hash hors ligne. Les notes récupèrent le clair `<MARK_PASSWORD>`. SSH avec ce mot de passe :

```bash
ssh mark@cctv.htb
```

`id` doit montrer le compte Unix `mark`. Les notes indiquent que le flag utilisateur n’est pas la fin : un pivot reste nécessaire.

## Pourquoi `tcpdump` comme `mark` livre le secret suivant

L’énumération locale (notes : LinPEAS / capacités) montre :

```text
/usr/bin/tcpdump cap_net_raw=eip
```

Des capacités fichier qui donnent `CAP_NET_RAW` (et associées) permettent à un utilisateur non root de capturer du trafic. Les notes sniffent du clair lié au TCP 5000 :

```bash
/usr/bin/tcpdump -i any -nn -A tcp port 5000
```

Identifiants capturés dans les notes : utilisateur `sa_mark` et mot de passe `<MOTIONEYE_PASSWORD>` (expurgé). Ce mot de passe authentifie une instance MotionEye liée en local, non exposée sur l’interface VPN.

## Tunnel et MotionEye jusqu’à root

Transférez le port MotionEye local via SSH :

```bash
ssh -L 8765:127.0.0.1:8765 mark@cctv.htb
```

Les notes identifient **MotionEye v0.43.1b4** et **CVE-2025-60787**, exercé avec le module Metasploit `exploit/multi/http/motioneye_cve_2025_60787` contre `127.0.0.1:8765` avec le mot de passe sniffé et un écouteur sur `<VPN_IP>`. L’analyse publique décrit une injection de commande authentifiée dans le réglage de nom de fichier d’image fixe, y compris une validation côté client à contourner pour que le serveur reçoive encore une valeur dangereuse ([0xdf](https://0xdf.gitlab.io/2026/07/11/htb-cctv.html)). Le critère de succès des notes est la lecture de `/root/root.txt` depuis la session obtenue (flag omis).

## Remédiation et vérifications

Corriger ZoneMinder au-delà de CVE-2024-51482, désactiver `admin`/`admin` par défaut et imposer des mots de passe uniques. Retirer les capacités inutiles de `tcpdump`. Lier MotionEye seulement où c’est nécessaire, faire tourner tout mot de passe passé en clair, et corriger MotionEye au-delà de CVE-2025-60787 ; ne jamais traiter un filtre client comme seule barrière sur un sink nom de fichier / commande.

Un retest doit refuser l’ancien dump SQLi pour une session normale, refuser SSH avec l’ancien mot de passe `mark`, montrer `tcpdump` sans capacité de capture brute pour cet utilisateur, et rejeter l’exploit MotionEye avec l’ancien mot de passe sur un build corrigé.

## Références

- Notes de lab : `rstride/htb` `box/linux/easy/cctv/writeup.md`
- [0xdf — HTB: CCTV](https://0xdf.gitlab.io/2026/07/11/htb-cctv.html) (retrait 11 juil. 2026 ; recon et mécanisme MotionEye)
