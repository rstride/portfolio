---
id: "HTB-2026-GARFIELD"
title: "HTB Garfield : writeup Hijack de logon script (Difficile Windows)"
seoTitle: "HTB Garfield : writeup Hijack de logon script"
seoDescription: "Writeup HTB Garfield (garfield.htb), Windows AD difficile : détournement de logon script (scriptPath) vers l.wilson_adm, puis hash Administrator du RODC."
excerpt: "Writeup HTB Garfield (garfield.htb), Windows AD difficile : détournement de logon script (scriptPath) vers l.wilson_adm, puis hash Administrator du RODC."
date: "2026-04-04"
updated: "2026-12-08"
retired: "2026-11-07"
tags: ["WRITEUP", "HACKTHEBOX", "WINDOWS", "HARD", "ACTIVE-DIRECTORY", "SCRIPTPATH", "RODC", "PASS-THE-HASH"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "WINDOWS"
difficulty: "HARD"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Le chemin suivi

Garfield est une machine Active Directory difficile bâtie sur deux mauvaises configurations : un groupe capable de réécrire le logon script d'autres utilisateurs, et un contrôleur de domaine en lecture seule (RODC) qui met en cache l'identifiant du véritable Administrateur. La chaîne consignée dans les notes est : **`j.arbuckle` → abus du droit d'écriture IT Support sur `scriptPath` pour détourner le logon script de `l.wilson` → ce script réinitialise le mot de passe de `l.wilson_adm` → WinRM en `l.wilson_adm` (flag utilisateur)**. À partir de là, les notes établissent la surface d'escalade mais s'arrêtent avant l'exécution finale ; l'étape Domain Admin ci-dessous est reconstruite en termes neutres à partir d'un writeup public de la même machine, crédité en Références.

`garfield.htb` est le domaine, `DC01.garfield.htb` le DC public, et `RODC01` un DC en lecture seule interne à `192.168.100.2`. `<LAB_IP>` est l'adresse par session ; les mots de passe, le hash Administrateur et les flags sont masqués par `<PASSWORD>`, `<ADMIN_HASH>`, etc. L'horloge du DC avance d'environ huit heures, donc les opérations Kerberos exigent `faketime "+8 hours"`.

## Confirmer la surface

```bash
nmap -sCV -p- <LAB_IP> -oA nmap_full
```

Le scan montre les services de DC (Kerberos 88, LDAP/S 389/636, SMB 445, WinRM 5985, ADWS 9389) ainsi que RDP (3389) et, surtout, `2179/tcp` (Hyper-V VMConnect). Ce dernier port suggère que `RODC01` est une VM hébergée sur `DC01`. La machine est un scénario assumed breach : `j.arbuckle` avec un mot de passe connu.

## Cartographier la délégation et le RODC

Énumérer utilisateurs, groupes et surtout les attributs modifiables :

```bash
netexec ldap <LAB_IP> -u j.arbuckle -p '<PASSWORD>' --users
bloodyAD -u j.arbuckle -p '<PASSWORD>' -d garfield.htb --host <LAB_IP> get writable --otype USER --right WRITE --detail
```

Trois faits gouvernent toute la machine :

- **IT Support (le groupe de j.arbuckle) détient `WriteProperty` sur l'attribut `scriptPath` de chaque objet User.** L'ACE est héritée à l'échelle du domaine (`Object type: Script-Path`, `Inherited type: User`).
- **`l.wilson` possède `ForceChangePassword` sur `l.wilson_adm`**, un admin Tier 1 privilégié membre de Remote Management Users.
- **`RODC01` met en cache l'identifiant Administrateur** : sa `msDS-RevealedList` inclut `Administrator`, `RODC01$` et le compte KDC du RODC, `krbtgt_8245`.

## Pourquoi l'écriture de scriptPath est un point d'entrée

L'attribut `scriptPath` d'un utilisateur désigne un logon script que Windows exécute **à l'ouverture de session interactive**, en résolvant une valeur relative contre `\\<domaine>\NETLOGON\` (le même dossier que `SYSVOL\<domaine>\scripts\`). Si vous pouvez écrire le `scriptPath` d'un autre utilisateur et déposer un fichier dans NETLOGON, vous choisissez le code exécuté à sa prochaine connexion, dans *son* contexte de sécurité.

j.arbuckle peut écrire SYSVOL : on téléverse donc un script batch qui lance une commande PowerShell encodée. L'astuce tient à ce que fait le script : comme il s'exécutera en tant que `l.wilson`, et que `l.wilson` peut forcer le changement de mot de passe de `l.wilson_adm`, le script se contente de réinitialiser ce compte admin — sans reverse shell ni rappel interactif.

```bash
# Logon script qui réinitialise le mot de passe de l.wilson_adm (s'exécute en tant que l.wilson)
smbclient //<LAB_IP>/SYSVOL -U 'garfield.htb/j.arbuckle%<PASSWORD>' \
  -c 'put /tmp/evil.bat garfield.htb/scripts/evil.bat'

bloodyAD -u j.arbuckle -p '<PASSWORD>' -d garfield.htb --host <LAB_IP> \
  set object l.wilson scriptPath -v 'evil.bat'
```

La charge `evil.bat` encode en base64 une seule commande, `Set-ADAccountPassword -Identity l.wilson_adm -NewPassword <NEW_PASSWORD> -Reset`. À noter : `net user` échouerait en *Access Denied* ; seule la cmdlet RSAT `Set-ADAccountPassword -Reset` déclenche l'opération SAMR Force-Change-Password qui respecte le droit `ForceChangePassword` de `l.wilson`. La simulation HTB connecte `l.wilson` en moins d'une minute, le script se déclenche, et le mot de passe admin change silencieusement.

```bash
evil-winrm -i <LAB_IP> -u l.wilson_adm -p '<NEW_PASSWORD>'   # -> user.txt
```

## Surface d'escalade en tant que `l.wilson_adm`

On relance la requête d'objets modifiables en tant que compte admin :

```bash
bloodyAD -u l.wilson_adm -p '<NEW_PASSWORD>' -d garfield.htb --host <LAB_IP> \
  get writable --otype COMPUTER --right WRITE --detail
```

`l.wilson_adm` a l'**ÉCRITURE sur `CN=RODC01,OU=Domain Controllers`** (précisément `WriteAccountRestrictions`, le droit qui configure la délégation contrainte basée sur les ressources), et, en tant que membre Tier 1, il peut s'ajouter au groupe **`RODC Administrators`**. Ces deux droits sont les clés du RODC.

## Pourquoi un DC en lecture seule peut livrer le Domain Admin

> Les étapes qui suivent sont reconstruites à partir d'un writeup public de Garfield (voir Références) ; les notes identifient la vulnérabilité et listent les techniques candidates mais ne consignent pas l'exécution finale.

Un contrôleur de domaine en lecture seule est conçu pour les sites à sécurité physique faible : par défaut, il ne stocke *aucun* secret de compte. Il ne met en cache que les identifiants des comptes figurant sur sa **liste d'autorisation de réplication de mots de passe** (`msDS-RevealOnDemandGroup`), une **liste de refus** (`msDS-NeverRevealGroup`) l'emportant sur la liste d'autorisation. Sur Garfield, l'Administrateur est déjà dans la liste révélée de `RODC01`, mais pour récupérer ce hash un attaquant doit (1) détenir des droits d'administration sur le RODC et (2) s'assurer que l'Administrateur est effectivement autorisé à être mis en cache.

1. **Prendre le contrôle de RODC01.** L'ÉCRITURE de `l.wilson_adm` permet de positionner `msDS-AllowedToActOnBehalfOfOtherIdentity` sur le RODC (RBCD) pour obtenir un contexte Kerberos administratif, et l'appartenance à `RODC Administrators` donne l'admin local sur la machine. (Après modification de l'appartenance au groupe, se ré-authentifier pour que le nouveau SID de groupe figure dans le jeton.)
2. **Corriger les listes autoriser/refuser.** En tant que RODC Administrators, on édite la politique de réplication : ajouter `Administrator` à la liste autorisée et retirer les groupes (Account/Backup/Server Operators, etc.) qui le refusent.

```powershell
Add-ADGroupMember -Identity "RODC Administrators" -Members "l.wilson_adm"
Add-ADDomainControllerPasswordReplicationPolicy -Identity RODC01 -AllowedList "Administrator"
# retirer les groupes de la liste de refus pour que l'autorisation prenne effet
```

3. **Mettre en cache et récupérer l'identifiant.** Forcer `DC01` à répliquer le secret Administrateur vers `RODC01`, puis le lire depuis la mémoire du RODC :

```powershell
repadmin /rodcpwdrepl RODC01 DC01.garfield.htb "CN=Administrator,CN=Users,DC=garfield,DC=htb"
.\mimikatz.exe   # privilege::debug ; token::elevate ; lsadump::sam / secrets
```

Une voie équivalente, évitant de forcer la réplication, est un **RODC Golden Ticket** : forger un TGT pour Administrator avec la clé `krbtgt_8245` (que détient le RODC) et, puisque Administrator est sur la liste autorisée, utiliser une requête **key-list** de Rubeus pour que le DC complet renvoie le hash Administrateur. Dans les deux cas, on obtient `<ADMIN_HASH>`.

## Domain Administrator et flag root

Avec le hash NT de l'Administrateur, on s'authentifie directement sur `DC01` — NTLM prouve la connaissance du hash, pas du mot de passe, donc un pass-the-hash (ou un DCSync) suffit :

```bash
netexec smb <LAB_IP> -u administrator -H <ADMIN_HASH>
```

On obtient le Domain Admin et le flag root sur `DC01`.

## Remédiation et vérifications

- Traiter `scriptPath` comme un attribut privilégié. Un WriteProperty large et hérité sur cet attribut pour tous les utilisateurs (comme accordé ici à IT Support) est une primitive d'exécution de code et de réinitialisation de mot de passe à l'échelle du domaine ; restreindre la délégation à des OU et des attributs précis.
- Auditer les relations `ForceChangePassword`, surtout d'un utilisateur ordinaire vers un admin Tier 1 — cette seule relation a transformé un déclencheur de logon script en prise de contrôle d'un admin.
- Durcir le RODC : tenir les comptes à forte valeur (avant tout Administrator) hors de la liste d'autorisation de réplication, les maintenir sur la liste de refus, et restreindre qui peut modifier l'objet ordinateur du RODC ou rejoindre `RODC Administrators`.
- Restreindre l'ÉCRITURE / `WriteAccountRestrictions` sur les objets contrôleurs de domaine aux seuls Domain Admins, pour que la RBCD ne puisse pas être configurée contre un DC.

## Références

- Notes de lab : `rstride/htb` `box/windows/hard/garfield/writeup.md` (point d'entrée vers `l.wilson_adm`, flag utilisateur, et surface d'escalade du RODC)
- [0xdf — HTB: Garfield](https://0xdf.gitlab.io/2026/11/07/htb-garfield.html) (date de retrait : 07 nov. 2026 ; source de l'édition de la liste d'autorisation du RODC et de la récupération de l'identifiant Administrateur que les notes laissent non exécutées)
- [Microsoft — Contrôleurs de domaine en lecture seule et Password Replication Policy](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-read-only-domain-controllers)
