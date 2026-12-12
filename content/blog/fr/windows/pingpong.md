---
id: "HTB-2026-PINGPONG"
title: "HTB PingPong : writeup ADCS ESC13 (Insane Windows)"
seoTitle: "HTB PingPong : writeup ADCS ESC13"
seoDescription: "Writeup HTB PingPong (dc1.ping.htb), Windows AD insane : accès Kerberos seul, ADCS ESC13, pivot de trust, gMSA, JEA, RBCD, puis ESC4 vers ESC1 pour root."
excerpt: "Writeup HTB PingPong (dc1.ping.htb), Windows AD insane : accès Kerberos seul, ADCS ESC13, pivot de trust, gMSA, JEA, RBCD, puis ESC4 vers ESC1 pour root."
date: "2026-04-25"
updated: "2026-12-08"
retired: "2026-11-21"
tags: ["WRITEUP", "HACKTHEBOX", "WINDOWS", "INSANE", "ACTIVE-DIRECTORY", "ADCS", "ESC13", "ESC4", "ESC1", "GMSA", "RBCD", "JEA"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "WINDOWS"
difficulty: "INSANE"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Le chemin suivi

PingPong est une machine insane à deux domaines où **NTLM est désactivé : chaque étape se fait donc uniquement en Kerberos**. La chaîne des notes traverse une relation d'approbation `PING.HTB` / `PONG.HTB` : **ESC13 ADCS pour un point d'entrée WinRM sur DC1 → pivot à travers le trust vers DC2 → abus de la propriété d'un groupe de gestionnaires gMSA → dump d'un gMSA → lecture de l'historique d'une session JEA pour `c.carlssen` (flag utilisateur) → RBCD + S4U vers MSSQL → un potato SeImpersonate pour SYSTEM sur DC2 → DCSync → ESC4→ESC1 ADCS pour forger un certificat Administrator de PING et prendre DC1**. C'est un tour complet de l'abus moderne de certificats et de délégation AD.

`ping.htb` est le domaine primaire (`dc1.ping.htb`), `pong.htb` le domaine approuvé (`dc2.pong.htb`, interne `192.168.2.2`). `<LAB_IP>` est l'adresse DC1 par session ; mots de passe, hashes et flags sont masqués. La machine étant Kerberos seul, l'horloge de l'attaquant doit coller à celle du DC — on l'aligne avec `ntpdate`/`faketime` avant chaque opération de ticket.

## Mise en place Kerberos seul

```bash
getTGT.py ping.htb/c.roberts:'<PASSWORD>'
export KRB5CCNAME=c.roberts.ccache
```

`/etc/krb5.conf` doit définir *les deux* realms (`PING.HTB` → `dc1.ping.htb`, `PONG.HTB` → `dc2.pong.htb`) pour que les outils suivent les référrals à travers le trust plus tard.

## Point d'entrée : ESC13 ADCS

### Pourquoi ESC13 donne l'accès

ESC13 abuse d'un modèle de certificat dont la politique d'émission est liée (via un lien de groupe OID) à un groupe privilégié : s'enrôler dans le modèle accorde de fait à l'appelant les droits de ce groupe pour les authentifications du certificat. Ici le modèle `TemporaryWinRM` est lié à `TempWinRMAccess` : un certificat émis depuis lui s'authentifie donc comme membre du groupe capable de WinRM.

```bash
certipy-ad req -u c.roberts@ping.htb -k -no-pass -target dc1.ping.htb -template TemporaryWinRM -ca PING-DC1-CA
certipy-ad auth -pfx c.roberts.pfx
evil-winrm -i dc1.ping.htb -r PING.HTB
```

On obtient un shell sur DC1.

## Traverser le trust vers DC2

L'énumération montre une approbation bidirectionnelle avec `PONG.HTB`, dont le DC2 se trouve sur un segment interne (`192.168.2.2`). On déploie un agent Ligolo-ng depuis DC1 et on route `192.168.2.0/24` pour l'atteindre.

## Abuser du groupe de gestionnaires gMSA

### Pourquoi un changement de portée de groupe est nécessaire

`c.roberts` (via le groupe `IT`) est **propriétaire** du groupe `gMSA Managers` dans PONG. Un propriétaire peut réécrire la DACL et l'appartenance d'un groupe, mais on ne peut pas ajouter un principal d'un autre domaine (un SID étranger) à un groupe *Global*. La solution est de changer d'abord la portée du groupe en Universel/Domaine Local, qui peut contenir des membres étrangers, puis d'ajouter `c.roberts` :

```bash
bloodyAD -k --host dc2.pong.htb -d pong.htb -u c.roberts set object 'CN=gMSA Managers,CN=Users,DC=pong,DC=htb' groupType -v -2147483644
bloodyAD -k --host dc2.pong.htb -d pong.htb -u c.roberts add groupMember 'CN=gMSA Managers,CN=Users,DC=pong,DC=htb' '<C_ROBERTS_SID>'
```

L'appartenance à `gMSA Managers` permet de lire le mot de passe géré de `Pong_gMSA$` et de demander son TGT :

```bash
nxc ldap dc2.pong.htb -d ping.htb -u c.roberts -k --use-kcache --gmsa
impacket-getTGT pong.htb/'Pong_gMSA$' -aesKey <AES_KEY>
```

## Historique JEA vers `c.carlssen` (flag utilisateur)

En se connectant à l'endpoint JEA (Just Enough Administration) de DC2 avec le ticket du gMSA, le profil du gMSA conserve encore l'historique de la console PowerShell. Lire `ConsoleHost_history.txt` fait fuiter le mot de passe de `c.carlssen` — un rappel que l'historique de commandes est un coffre à identifiants.

```powershell
Get-Content C:\Users\Pong_gMSA$\AppData\Roaming\Microsoft\Windows\PowerShell\PSReadLine\ConsoleHost_history.txt
```

On obtient un TGT pour `c.carlssen` (pointé vers DC2) et on se connecte en WinRM pour lire `user.txt`.

## RBCD et MSSQL vers SYSTEM sur DC2

`c.carlssen` possède `GenericWrite` sur `svc_sql`. GenericWrite permet de configurer la délégation contrainte basée sur les ressources sur ce compte : on peut donc impersoner un utilisateur arbitraire vers les services exécutés en tant que `svc_sql` :

```bash
bloodyAD -k -d pong.htb -u c.carlssen add rbcd svc_sql 'Pong_gMSA$'
impacket-getST -spn mssqlsvc/dc2.pong.htb -impersonate c.adam -k -no-pass pong.htb/'Pong_gMSA$'
mssqlclient.py -k -no-pass dc2.pong.htb
```

Dans MSSQL, on active et on lance `xp_cmdshell`. Cette commande s'exécute dans le contexte du compte de service SQL `svc_sql`, qui **détient `SeImpersonatePrivilege`** (confirmé par un writeup public de cette machine — voir Références). SeImpersonate est précisément le privilège qu'une technique « potato » (GodPotato / PrintSpoofer) convertit en jeton SYSTEM : depuis le contexte xp_cmdshell, un potato donne donc SYSTEM sur DC2 — soit Administrator de PONG.

## DCSync et ESC4 → ESC1 pour root sur DC1

En tant que SYSTEM sur DC2 (un DC de PONG), on fait un DCSync pour récupérer des identifiants — celui qui compte est `r.martinelli` dans PING. `r.martinelli` a le contrôle total sur le modèle de certificat `SmartcardAuthentication` de PING, ce qui est **ESC4** : le contrôle total permet de réécrire le modèle pour le rendre vulnérable à ESC1 (activer « fournir le sujet dans la requête » pour qu'un enrôleur puisse fixer le SAN sur n'importe quel utilisateur). On demande alors un certificat en tant qu'Administrator et on s'authentifie :

```bash
certipy req -u r.martinelli -p <HASH> -template SmartcardAuthentication -upn Administrator@ping.htb
certipy auth -pfx admin.pfx
evil-winrm -i dc1.ping.htb -r ping.htb
```

C'est Administrator sur DC1 et le flag root.

## Remédiation et vérifications

- Revoir les modèles de certificats pour ESC13 (liens de politique d'émission/groupe OID), ESC4 (contrôle trop large) et ESC1 (SAN fourni par l'enrôleur avec EKU client-auth). Supprimer les modèles inutiles et resserrer les droits d'enrôlement.
- Traiter la *propriété* d'un groupe comme un droit d'écriture : un propriétaire peut changer la portée et l'appartenance. Auditer qui possède les groupes privilégiés et les gestionnaires gMSA.
- Nettoyer l'historique PowerShell/JEA de tout identifiant et éviter de saisir des secrets dans des sessions interactives.
- Restreindre `GenericWrite` sur les comptes de service pour empêcher la RBCD, et retirer `SeImpersonatePrivilege` des comptes de service qui n'en ont pas strictement besoin.
- Dans une forêt multi-domaines approuvée, retenir que la compromission d'un DC plus un DCSync peut amorcer l'abus de certificats contre l'autre domaine ; surveiller le DCSync et les émissions de certificats anormales.

## Références

- Notes de lab : `rstride/htb` `box/windows/insane/PingPong/writeup.md`
- [0xdf — HTB: PingPong](https://0xdf.gitlab.io/2026/11/21/htb-pingpong.html) (date de retrait : 21 nov. 2026 ; source du fait que `svc_sql` détient SeImpersonatePrivilege, ce qui explique pourquoi un potato atteint SYSTEM)
- [SpecterOps — Certified Pre-Owned (ADCS ESC1/ESC4/ESC13)](https://posts.specterops.io/certified-pre-owned-d95910965cd2)
