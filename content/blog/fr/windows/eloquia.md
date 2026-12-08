---
id: "HTB-2026-ELOQUIA"
title: "HTB Eloquia : writeup XSS AngularJS & OAuth (Insane Windows)"
seoTitle: "HTB Eloquia : writeup XSS AngularJS & OAuth"
seoDescription: "Writeup HTB Eloquia (eloquia.htb), Windows insane : XSS AngularJS (CVE-2025-2336) et OAuth pour prendre le compte admin, puis binaire de service écrasé."
excerpt: "Writeup HTB Eloquia (eloquia.htb), Windows insane : XSS AngularJS (CVE-2025-2336) et OAuth pour prendre le compte admin, puis binaire de service écrasé."
date: "2026-12-08"
updated: "2026-12-08"
retired: "2026-10-17"
tags: ["WRITEUP", "HACKTHEBOX", "WINDOWS", "INSANE", "XSS", "OAUTH", "CVE-2025-2336", "SERVICE-HIJACK", "DPAPI", "SQLITE"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "WINDOWS"
difficulty: "INSANE"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Le chemin suivi

Eloquia est une machine Windows insane à la première moitié très orientée web. La chaîne des notes est : **une XSS AngularJS (CVE-2025-2336) chaînée avec un flux OAuth de liaison de compte défaillant pour prendre le compte admin → RCE SQLite via `load_extension` pour un shell en tant que `web` (flag utilisateur) → déchiffrement DPAPI des identifiants Edge enregistrés pour atteindre `Olivia.KAT` → écrasement d'un binaire de service SYSTEM (`Failure2Ban`) via une race sur des permissions faibles pour root**. La première moitié illustre bien pourquoi un bug de sanitizer côté client plus une liaison OAuth bâclée équivalent à une prise de contrôle totale de compte.

> Le corps des notes indique « Difficulty: Hard », mais HTB (et 0xdf) classent Eloquia en **Insane** ; ce writeup utilise Insane, conformément à la notation officielle.

`eloquia.htb` héberge l'application Django ; `qooqle.htb` est le fournisseur OAuth personnalisé. Mots de passe et flags sont masqués ; les comptes d'inscription d'exemple sont montrés comme des marqueurs.

## Confirmer la surface

Un scan de ports montre IIS 10 sur le port 80 devant une application Django nommée « Eloquia », et WinRM sur 5985. La page de connexion propose « Log in with Qooqle », un fournisseur OAuth personnalisé — l'observation la plus importante, car tout le point d'entrée dépend du fonctionnement de cette liaison.

## Prise de contrôle du compte : XSS AngularJS + liaison OAuth défaillante

### Pourquoi les deux bugs se combinent

Deux faiblesses se chaînent ici :

- **CVE-2025-2336** est un contournement du sanitizer d'URL d'AngularJS. Un élément `<svg><animate xlink:href="...">` forgé fait passer une URL à travers la sanitisation d'AngularJS : quand le front Angular rend un contenu d'article contrôlé par l'attaquant, il émet une requête vers une URL choisie par l'attaquant dans la session de la victime.
- **Le flux OAuth de « liaison de compte » est défaillant** : compléter le callback du fournisseur avec un `code` d'autorisation valide lie *la session qui atteint le callback* au compte Qooqle qui a généré le code. Le code se comporte comme un mot de passe pour la liaison.

L'attaque est donc : générer un `code` OAuth valide depuis Qooqle pour un compte contrôlé par l'attaquant, puis forcer le navigateur de l'admin à visiter le callback OAuth d'Eloquia portant ce code. La XSS est le vecteur de livraison, et le bot admin est la victime qui la déclenche.

Les notes l'automatisent : on inscrit un utilisateur sur Eloquia et un sur Qooqle, on démarre le flux d'autorisation Eloquia→Qooqle et on consent pour obtenir l'URL de callback (avec `?code=...`), puis on crée un article dont le corps contient la charge SVG pointant vers ce callback, et on signale l'article pour que le bot admin l'ouvre :

```python
payload = '<svg><animate xlink:href="{callback}" attributeName="x" /></svg>'
```

Quand le bot admin rend l'article signalé, sa session complète le callback, liant le compte admin au compte Qooqle de l'attaquant. Se connecter via « Log in with Qooqle » amène alors dans le panneau d'administration en tant que superuser.

## Flag utilisateur : RCE SQLite via `load_extension`

### Pourquoi charger une extension revient à exécuter du code

Le panneau d'admin expose une application Django sur une base **SQLite** et un outil d'exécution SQL. SQLite peut charger des extensions natives avec `load_extension()`, et la fonction d'init d'une extension chargée exécute du code natif arbitraire dans le processus. On téléverse une DLL d'extension malveillante (les notes en compilent une dont `sqlite3_extension_init` lance un reverse shell) via un champ de fichier — l'upload de l'image de bannière l'accepte — on note son chemin servi, et on la charge :

```sql
SELECT load_extension('static/assets/images/blog/xpl.dll');
```

L'init de la DLL s'exécute et un reverse shell revient en tant qu'utilisateur `web`, qui peut lire `C:\Users\web\Desktop\user.txt`.

## Escalade vers `Olivia.KAT` via DPAPI

### Pourquoi les mots de passe du navigateur sont récupérables en tant que `web`

Les navigateurs Chromium (Edge ici) chiffrent les mots de passe enregistrés avec AES-GCM à l'aide d'une clé maître elle-même protégée par le DPAPI Windows *pour l'utilisateur connecté*. En tant que `web`, DPAPI déchiffre cette clé maître pour vous (`CryptUnprotectData`), après quoi les entrées Login Data se déchiffrent proprement. Le script des notes lit le `Local State` d'Edge (clé maître chiffrée, moins le préfixe `DPAPI`), la déprotège, puis déchiffre chaque enregistrement `Login Data` :

```python
master_key = win32crypt.CryptUnprotectData(buf[5:], None, None, None, 0)[1]
# AES-GCM : iv = blob[3:15], tag = 16 derniers octets
```

On obtient le mot de passe d'`Olivia.KAT`, qui a l'accès WinRM :

```bash
evil-winrm -i eloquia.htb -u Olivia.KAT -p '<PASSWORD>'
```

## Root : écraser un binaire de service SYSTEM

### Pourquoi un binaire de service inscriptible donne SYSTEM

Le service `Failure2Ban` (partie du « Qooqle IPS Software ») s'exécute en SYSTEM, et `Olivia.KAT` a le droit d'écriture sur son exécutable. Ce qui se trouve à ce chemin s'exécute en SYSTEM au démarrage du service. Le seul obstacle est qu'un service en cours verrouille le binaire — la technique est donc une race : le service redémarre périodiquement, et à l'instant où le verrou est libéré on écrase le binaire avec sa charge, puis on attend le redémarrage suivant pour l'exécuter en SYSTEM.

```powershell
$svc = 'C:\Program Files\...\Failure2Ban\bin\Debug\Failure2Ban.exe'
while ($true) { try { Copy-Item 'C:\temp\xpl.exe' $svc -Force -ErrorAction Stop; break } catch {} }
```

Les notes utilisent une charge volontairement discrète — un petit programme qui copie `root.txt` vers un emplacement lisible plutôt que de renvoyer un shell, ce qui évite le bruit antivirus. Après le redémarrage du service, le flag est lisible.

## Remédiation et vérifications

- Mettre AngularJS à jour au-delà de CVE-2025-2336 (ou l'abandonner) ; ne jamais rendre du HTML/SVG fourni par l'utilisateur dans un contexte Angular sans sanitisation stricte et CSP.
- Corriger le flux de liaison OAuth : lier le code d'autorisation à la session/au state initiateur, exiger que l'utilisateur connecté confirme la liaison, et valider `state`/PKCE pour qu'un code ne puisse pas lier une session arbitraire.
- Désactiver `load_extension` de SQLite dans les contextes applicatifs, et ne jamais exposer un exécuteur SQL brut dans un panneau d'admin ; valider et sandboxer les uploads pour qu'une DLL ne puisse pas être servie puis chargée.
- Ne pas stocker de mots de passe de comptes de service ou utilisateurs dans les profils de navigateur sur des serveurs ; DPAPI ne les protège que des *autres* utilisateurs, pas du compte lui-même.
- Corriger les permissions des binaires de service : les non-administrateurs ne doivent pas avoir d'accès en écriture à l'exécutable d'un service SYSTEM ni à son répertoire.

## Références

- Notes de lab : `rstride/htb` `box/windows/insane/eloquia/writeup.md` (+ `oauth_exploit.py`, `edge_decrypt.py`, `sqlite_revshell.c`, `service_hijack.c`)
- [0xdf — HTB: Eloquia](https://0xdf.gitlab.io/2026/10/17/htb-eloquia.html) (date de retrait : 17 oct. 2026 ; difficulté officielle Insane)
- [NVD — CVE-2025-2336 (contournement du sanitizer AngularJS)](https://nvd.nist.gov/vuln/detail/CVE-2025-2336)
