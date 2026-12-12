---
id: "HTB-2026-WINGDATA"
title: "HTB WingData : writeup RCE Wing FTP (Facile Linux)"
seoTitle: "HTB WingData : writeup RCE Wing FTP"
seoDescription: "Writeup HTB WingData (wingdata.htb), Linux facile : RCE null-byte Wing FTP 7.4.3 (CVE-2025-47812), puis script de restauration sudo jusqu'à root."
excerpt: "Writeup HTB WingData (wingdata.htb), Linux facile : RCE null-byte Wing FTP 7.4.3 (CVE-2025-47812), puis script de restauration sudo jusqu'à root."
date: "2026-02-14"
updated: "2026-12-08"
retired: "2026-06-27"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "EASY", "WING-FTP", "CVE-2025-47812", "CVE-2025-4517", "SUDO"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "EASY"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

La chaîne est **login web Wing FTP anonyme → injection Lua par octet nul (CVE-2025-47812) comme utilisateur du service → mot de passe `wacky` cracké → SSH → script sudo de restauration qui extrait un tar contrôlé (contournement de filtre type CVE-2025-4517) → clé SSH root**. Le transcript Metasploit et `exploit.py` des notes définissent ce chemin.

`<LAB_IP>` et `<VPN_IP>` sont des adresses de session. Hashs, mots de passe et flags sont expurgés.

## Confirmer la surface

La recon publique montre SSH et HTTP redirigeant vers `wingdata.htb`, avec un vhost distinct `ftp.wingdata.htb` pour Wing FTP Server ([0xdf, HTB: WingData](https://0xdf.gitlab.io/2026/06/27/htb-wingdata.html)). Les notes ciblent **Wing FTP Server v7.4.3** sur cet hôte FTP avec `anonymous`.

## Pourquoi un octet nul devient du Lua exécuté

CVE-2025-47812 gère mal `\0` dans les noms d’utilisateur de l’interface web Wing FTP. L’authentification ne valide que le préfixe avant le nul, alors que la chaîne complète est écrite dans un fichier de session Lua exécuté ensuite dans le contexte du service. Fournir `anonymous%00` plus du Lua qui lance un shell contourne le contrôle de compte et donne de l’exécution de commandes. Les notes utilisent le module Metasploit `exploit/multi/http/wingftp_null_byte_rce` contre `ftp.wingdata.htb` avec `USERNAME=anonymous`. Après correction des problèmes de bind (`LHOST` / `LPORT`), elles obtiennent un shell `wingftp`.

Traitez « injection succeeded » sans session comme incomplet ; le critère de succès des notes est un shell interactif, puis l’accès aux fichiers sous `/opt/wftpserver`.

## Du shell service à l’utilisateur Unix `wacky`

Les comptes XML sous `/opt/wftpserver/Data/1/users/` incluent `wacky.xml` avec un digest salé. Les réglages du domaine activent le salage avec la chaîne `WingFTP`. Les notes crackent :

```text
sha256($pass.$salt)   # hashcat -m 1410
```

et récupèrent `<WACKY_PASSWORD>` (expurgé). SSH en `wacky` réussit. C’est une identité distincte du compte de service FTP.

## Pourquoi la règle sudo de restauration suffit pour root

```bash
sudo -l
```

```text
(root) NOPASSWD: /usr/local/bin/python3 /opt/backup_clients/restore_backup_clients.py *
```

Le script extrait un tar choisi par l’appelant dans un répertoire de restauration via `tarfile` et un filtre d’extraction « data ». Des filtres censés bloquer l’échappement de chemin peuvent encore être contournés avec des séquences de membres symlink / link (famille CVE-2025-4517). Le `exploit.py` des notes construit une telle archive pour que l’extraction en root écrive une clé publique SSH dans `/root/.ssh/authorized_keys`. La commande sudo autorisée avec cette archive termine l’écriture ; SSH en root avec la clé privée correspondante confirme `uid=0`.

## Remédiation et vérifications

Mettre à niveau Wing FTP au-delà de 7.4.4 (correctif CVE-2025-47812), désactiver l’anonyme si inutile, et faire tourner chaque hash exposé à côté du service. Remplacer le helper sudo NOPASSWD par un pipeline qui valide les membres d’archive contre un préfixe fixe, refuse les symlinks, ou extrait en utilisateur non privilégié. Corriger la pile Python/tarfile selon les avis vendeurs pour les problèmes de type CVE-2025-4517.

Un retest doit refuser l’injection de session par octet nul en anonyme, rejeter l’ancien mot de passe `wacky`, et montrer que la restauration sudo ne peut pas écrire hors de la racine de restauration prévue.

## Références

- Notes de lab : `rstride/htb` `box/linux/easy/wingdata/` (`writeup.md`, `exploit.py`)
- [0xdf — HTB: WingData](https://0xdf.gitlab.io/2026/06/27/htb-wingdata.html) (retrait 27 juin 2026)
- [RCE Security — Wing FTP CVE-2025-47812](https://www.rcesecurity.com/2025/06/what-the-null-wing-ftp-server-rce-cve-2025-47812/)
