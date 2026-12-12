---
id: "HTB-2026-PTERODACTYL"
title: "HTB Pterodactyl : writeup LFI du panel (Moyen Linux)"
seoTitle: "HTB Pterodactyl : writeup LFI du panel"
seoDescription: "Writeup HTB Pterodactyl (pterodactyl.htb), Linux moyen : LFI du panel (CVE-2025-49132) vers RCE via pearcmd, puis CVE-2025-6018 et CVE-2025-6019."
excerpt: "Writeup HTB Pterodactyl (pterodactyl.htb), Linux moyen : LFI du panel (CVE-2025-49132) vers RCE via pearcmd, puis CVE-2025-6018 et CVE-2025-6019."
date: "2026-02-07"
updated: "2026-12-08"
retired: "2026-05-16"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "MEDIUM", "PTERODACTYL", "CVE-2025-49132", "CVE-2025-6018", "CVE-2025-6019", "PEARCMD", "POLKIT", "UDISKS"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

La chaîne des notes de lab est **site communautaire Minecraft → LFI du panel Pterodactyl (CVE-2025-49132) → écriture via PEAR `pearcmd` → webshell en `wwwrun` → hashs MariaDB → SSH en `phileasfogg3` → usurpation de siège PAM (CVE-2025-6018) → course resize XFS udisks/libblockdev (CVE-2025-6019) → root**. Les autres chemins publics après le même contournement Polkit (fuite de descripteurs LoopSetup, LPE noyau en page cache, etc.) ne sont pas utilisés ici.

`pterodactyl.htb` et `panel.pterodactyl.htb` sont les noms d’hôte du lab. `<LAB_IP>` est l’adresse VPN de la session. Les placeholders `<DB_PASSWORD>` et `<USER_PASSWORD>` remplacent les secrets récupérés. Les flags et hashs de mots de passe sont omis.

## Confirmer la surface

Un inventaire TCP montre SSH et HTTP. Le site se présente comme un portail Minecraft et redirige l’IP nue vers `pterodactyl.htb`. La découverte de sous-domaines compte : un bruteforce d’en-tête `Host` contre l’IP du lab trouve `panel.pterodactyl.htb`, qui sert l’interface d’administration ([0xdf, HTB: Pterodactyl](https://0xdf.gitlab.io/2026/05/16/htb-pterodactyl.html)).

```bash
echo '<LAB_IP> pterodactyl.htb panel.pterodactyl.htb' | sudo tee -a /etc/hosts
```

Le `/changelog.txt` du site communautaire indique l’installation de **Pterodactyl Panel v1.11.10**, MariaDB en backend, PHP-PEAR activé, et un `phpinfo()` temporaire. Ces trois éléments orientent le CVE et le pont LFI→RCE : la version du panel est antérieure au correctif 1.11.11 du bug de locale, et PEAR fournit un point d’entrée CLI en `.php` que la LFI contrainte peut inclure.

## Pourquoi l’endpoint locale est une inclusion PHP

CVE-2025-49132 touche la route non authentifiée `/locales/locale.json`. Les paramètres `locale` et `namespace` sont concaténés en un chemin de fichier de langue, et le chargeur ajoute `.php`. Dans les builds vulnérables, les paramètres ne sont pas limités à des caractères sûrs, donc des séquences `../` sortent de l’arbre des langues. La primitive utile est donc **l’inclusion d’un fichier `.php` arbitraire**, pas une lecture texte libre : `/etc/passwd` ne se charge pas, mais les configs PHP Laravel et les scripts PEAR oui.

Un petit outil qui découpe un chemin cible en traversée (`locale`) et basename (`namespace`) suffit pour sonder. La première inclusion utile lit la config base de données :

```bash
curl -s 'http://panel.pterodactyl.htb/locales/locale.json?locale=../../config&namespace=database'
```

Les notes récupèrent les identifiants MySQL de la base `panel` : utilisateur `pterodactyl` et mot de passe `<DB_PASSWORD>`. Ces identifiants n’ouvrent pas le SSH depuis l’extérieur ; ils deviennent utiles une fois l’exécution de code obtenue sur l’hôte.

## De l’inclusion à l’écriture puis l’exécution

Comme la LFI n’inclut que des `.php`, il faut **créer** un fichier PHP sous un chemin choisi. `pearcmd.php` de PEAR est un frontal CLI qui parse encore des arguments façon `argv` lorsque PHP le lance avec la sémantique `register_argc_argv`. Inclus via le bug de locale, les paramètres de requête supplémentaires sont pris pour des commandes PEAR. Le flux classique `config-create` écrit un contenu contrôlé dans un nouveau fichier « config » ; y placer du PHP (balises courtes) et viser `/tmp/shell.php` dépose une webshell sur le disque.

Sur cet hôte, l’arbre PEAR est sous `/usr/share/php/PEAR` (à confirmer via `phpinfo` s’il est encore là). Une requête sur le modèle pearcmd public crée le fichier ; une seconde requête locale inclut `/tmp/shell.php` et exécute des commandes sous l’identité du worker du panel (`wwwrun`). Les notes stabilisent ce point d’entrée avec un reverse shell sur named pipe (`mkfifo`) plutôt qu’un `system()` ponctuel. Depuis ce shell, MySQL local répond avec le mot de passe panel déjà récupéré :

```bash
mysql -u pterodactyl -p'<DB_PASSWORD>' -h 127.0.0.1 panel \
  -e "SELECT username, password FROM users;"
```

Les notes extraient les hashs bcrypt de `headmonitor` et `phileasfogg3`. Un crack hors ligne en mode 3200 contre `rockyou.txt` retrouve `<USER_PASSWORD>` pour `phileasfogg3`. Ce mot de passe est réutilisé pour le compte OS, donc un SSH (ou un `su` depuis la webshell) donne une session normale :

```bash
ssh phileasfogg3@pterodactyl.htb
```

`sudo -l` pour cet utilisateur n’offre pas un chemin libre vers root ; la boîte aux lettres locale signale plutôt une activité inhabituelle de `udisksd`, ce qui oriente vers les frontières de privilège des médias amovibles / périphériques loop, pas vers une règle sudo mal écrite.

## Pourquoi deux variables d’environnement débloquent Polkit

Les règles Polkit `allow_active` traitent une **session console physiquement présente** autrement qu’une session SSH distante. Les gestionnaires de session exposent cette distinction via les propriétés XDG. En particulier, **`XDG_SEAT`** nomme le siège (les consoles locales sont en général `seat0`) et **`XDG_VTNR`** nomme le terminal virtuel. Quand ces propriétés disent « siège 0, VT 1 », des actions comme `org.freedesktop.udisks2.loop-setup` peuvent réussir pour un utilisateur autrement non privilégié.

CVE-2025-6018 est la classe de bug pam-config / environnement PAM qui permet d’influencer ces propriétés via `~/.pam_environment`, que PAM peut charger à la prochaine authentification. Les **noms de variables doivent être exactement** ceux qu’attendent la pile de session et Polkit. La forme qui fonctionne, vérifiée sur le writeup public de cette machine ([0xdf](https://0xdf.gitlab.io/2026/05/16/htb-pterodactyl.html)) et retenue à la place d’une variante mal orthographiée dans les notes de lab, est :

```bash
printf '%s\n' 'XDG_SEAT=seat0' 'XDG_VTNR=1' > ~/.pam_environment
```

Se déconnecter puis rouvrir une session SSH pour que PAM recharge le fichier. `env | grep XDG_` doit montrer `XDG_SEAT=seat0` et `XDG_VTNR=1`. Une ligne qui invente des noms du type `XDG SEAT OVERRIDE` n’est qu’une entrée d’environnement inutilisée : elle ne participe jamais au contrôle siège/session, donc Polkit continue de traiter la session comme inactive pour les actions `allow_active`. Confirmer le contournement avant de toucher aux disques :

```bash
pkcheck --action-id org.freedesktop.udisks2.loop-setup --process $$ && echo POLKIT_OK
```

`POLKIT_OK` signifie que le `loop-setup` est désormais atteignable sans invite d’authentification admin.

## Pourquoi le chemin resize XFS mène à root

CVE-2025-6019 se situe dans la façon dont **libblockdev** aide **udisks** à redimensionner des systèmes de fichiers. Un `udisksctl mount` classique d’une image fournie par l’utilisateur applique `nosuid,nodev`, ce qui neutralise un binaire setuid planté. Le chemin resize est différent : libblockdev monte brièvement le système de fichiers sous un répertoire temporaire du type `/tmp/blockdev.XXXXXX` **sans** ces drapeaux de sécurité le temps d’exécuter les outils de resize. Pendant cette fenêtre, un helper setuid-root sur l’image s’exécute en root.

Construire hors ligne une image XFS qui contient un helper appartenant à root avec le bit setuid (les notes utilisent un petit binaire statique dont le constructeur lance un shell ; copier le `/usr/bin/bash` de la cible et le marquer setuid revient au même). Transférer l’image sur l’hôte, puis :

```bash
udisksctl loop-setup -f /tmp/payload.img
# noter le /dev/loopN renvoyé
```

Dans une session, surveiller le montage temporaire et lancer le helper dès qu’il apparaît :

```bash
while true; do
  for d in /tmp/blockdev.*; do
    [ -x "$d/xpl" ] && "$d/xpl" 2>/dev/null && break 2
  done
done
```

Dans une autre session, déclencher le resize (la taille `0` signifie « probe / courant » dans l’API D-Bus utilisée ici) :

```bash
gdbus call --system \
  --dest org.freedesktop.UDisks2 \
  --object-path /org/freedesktop/UDisks2/block_devices/loop0 \
  --method org.freedesktop.UDisks2.Filesystem.Resize 0 '{}'
```

Quand la course est gagnée, le helper tourne avec euid 0. On peut alors persister un shell setuid sous `/tmp` si le montage temporaire disparaît vite, puis lire le matériel réservé à root. Les flags sont omis.

## Remédiation et vérifications

Passez Pterodactyl Panel au-delà de 1.11.10 (ligne corrigée 1.11.11 pour CVE-2025-49132). Traitez `locale` et `namespace` comme des identifiants stricts, pas comme des fragments de chemin. Retirez PEAR de tout hôte qui sert encore du PHP au réseau, et supprimez les `phpinfo` temporaires. Faites tourner le mot de passe de la base du panel et tout mot de passe OS qui réutilisait un hash applicatif.

Pour la chaîne de privilège, corrigez le problème pam-config / environnement PAM suivi sous CVE-2025-6018 afin qu’un `~/.pam_environment` non privilégié ne puisse plus fabriquer une identité siège/VT de confiance. Corrigez séparément libblockdev/udisks pour CVE-2025-6019 : tout montage privilégié utilisé pour un resize ou une sonde doit hériter de la même politique `nosuid,nodev` que le chemin de montage visible par l’utilisateur. Fermer un seul des deux CVE ne suffit pas — sans le contournement Polkit, le `loop-setup` reste bloqué ; sans le montage resize non sécurisé, un payload setuid sur une image loop reste inerte sous `nosuid`.

Un retest doit refuser la traversée de locale hors de l’arbre des langues, refuser les écritures pilotées par pearcmd, montrer qu’une session SSH sans vrai siège console échoue à `pkcheck` pour `loop-setup`, et montrer que le resize n’expose plus de montage temporaire capable de setuid.

## Références

- Notes de lab : `rstride/htb` `box/linux/medium/pterodactyl/`
- [0xdf — HTB: Pterodactyl](https://0xdf.gitlab.io/2026/05/16/htb-pterodactyl.html) (retraite le 16 mai 2026 ; sous-domaine panel, chemin pearcmd, noms des variables PAM, détail de la course resize)
- [NVD — CVE-2025-49132](https://nvd.nist.gov/vuln/detail/CVE-2025-49132)
- [PoC CVE-2025-6018 / CVE-2025-6019 cité dans les notes](https://github.com/MichaelVenturella/CVE-2025-6018-6019-PoC)
