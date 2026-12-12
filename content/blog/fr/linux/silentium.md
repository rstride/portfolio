---
id: "HTB-2026-SILENTIUM"
title: "HTB Silentium : writeup RCE Flowise (Facile Linux)"
seoTitle: "HTB Silentium : writeup RCE Flowise"
seoDescription: "Writeup HTB Silentium (silentium.htb), Linux facile : fuite du jeton de reset Flowise (CVE-2025-58434), RCE CustomMCP (CVE-2025-59528), puis écriture symlink Gogs jusqu'à root."
excerpt: "Writeup HTB Silentium (silentium.htb), Linux facile : fuite du jeton de reset Flowise (CVE-2025-58434), RCE CustomMCP (CVE-2025-59528), puis écriture symlink Gogs jusqu'à root."
date: "2026-04-11"
updated: "2026-12-08"
retired: "2026-09-12"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "EASY", "FLOWISE", "CVE-2025-58434", "CVE-2025-59528", "GOGS", "CVE-2025-8110"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "EASY"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

Les notes documentent **Flowise sur `staging.silentium.htb` → divulgation du jeton de reset (CVE-2025-58434) → injection CustomMCP (CVE-2025-59528) → shell en tant que `ben`**. Le SSH hôte via réutilisation d’un secret d’environnement du conteneur et le root via une faille symlink Gogs (CVE-2025-8110) sont complétés à partir d’une solution publique de la même machine, formulés de façon neutre ci-dessous.

`<LAB_IP>` et `<ATTACKER_IP>` sont des adresses de session. Jetons, mots de passe, clés API et flags sont expurgés.

## Confirmer la surface

Recon des notes : TCP 22 (OpenSSH 9.6p1) et 80 (nginx). Le site principal est une vitrine finance statique sur `silentium.htb`. Le fuzz du header `Host` trouve **`staging.silentium.htb`**, qui sert **Flowise 3.0.5**. Des endpoints sans auth incluent `/api/v1/version`, `/api/v1/ping` et les routes forgot/reset. La plupart des autres routes API exigent une auth ; les notes notent aussi qu’un JWT valide nécessite souvent l’en-tête `x-request-from: internal`.

Les noms sur la vitrine incluent **Ben**. Le compte Flowise utile dans les notes est `ben@silentium.htb`.

## Pourquoi forgot-password est une prise de compte

CVE-2025-58434 : dans Flowise ≤ 3.0.5, `POST /api/v1/account/forgot-password` renvoie des champs sensibles dont un `tempToken` de reset valide sans vérification hors bande adéquate. Connaître ou deviner un e-mail inscrit suffit donc pour obtenir un jeton accepté par `POST /api/v1/account/reset-password`.

```bash
curl -X POST http://staging.silentium.htb/api/v1/account/forgot-password \
  -H 'Content-Type: application/json' \
  -d '{"user":{"email":"ben@silentium.htb"}}'
```

Extrayez `<RESET_TOKEN>` du JSON, puis réinitialisez avec `<NEW_PASSWORD>`. Connectez-vous sur `/login`. Le succès est une session tableau de bord / JWT utilisable.

## Pourquoi CustomMCP devient du RCE

CVE-2025-59528 couvre la gestion non sûre de la configuration CustomMCP : `command` / `args` contrôlés sont exécutés par le processus Node/Flowise. Les notes créent un chatflow, ajoutent un nœud CustomMCP et configurent `mcpServerConfig` pour qu’un `node` ou `bash` ouvre un reverse shell vers `<ATTACKER_IP>`. Avec un écouteur prêt, elles obtiennent un shell en tant que **`ben`**.

Certaines tentatives dans `recon.md` ont vu des processus trop courts sans callback ; prenez un shell interactif stable comme critère de succès, et gardez la forme JSON documentée dans les notes.

## Accès hôte après le shell applicatif (complément public)

L’analyse publique montre Flowise dans un conteneur dont les variables d’environnement incluent des secrets liés à la messagerie. L’une de ces valeurs est réutilisée comme mot de passe SSH de l’utilisateur Unix `ben` sur l’hôte ([0xdf, HTB: Silentium](https://0xdf.gitlab.io/2026/09/12/htb-silentium.html)). Après un shell dans le contexte applicatif, lisez l’environnement, testez les candidats uniquement contre le SSH du lab, et confirmez `id` comme `ben` sur l’hôte. Les posts utilisent `<HOST_PASSWORD>`.

## Root via écriture symlink Gogs (complément public)

Sur l’hôte, une instance **Gogs** interne tourne en **root** et écoute en local. CVE-2025-8110 décrit une mauvaise gestion des liens symboliques dans l’API PutContents, permettant une écriture qui suit un symlink du dépôt vers un chemin sensible comme `/root/.ssh/authorized_keys`. Les solutions publiques créent un dépôt, placent un symlink vers le `.ssh` de root, écrivent une clé publique via l’API, puis se connectent en root ([0xdf](https://0xdf.gitlab.io/2026/09/12/htb-silentium.html)). Vérifiez avec `uid=0` ; omettez le flag.

## Remédiation et vérifications

Mettre à niveau Flowise au-delà de 3.0.5. Ne pas réutiliser des secrets de conteneur/SMTP comme mots de passe OS. Isoler Gogs de root, corriger CVE-2025-8110, et refuser les cibles symlink hors de l’arbre du dépôt pour les API de contenu.

Un retest doit renvoyer des réponses forgot-password non divulgatrices, refuser le spawn CustomMCP pour un utilisateur normal, rejeter l’ancien mot de passe hôte, et bloquer les écritures assistées par symlink vers `/root/.ssh`.

## Références

- Notes de lab : `rstride/htb` `box/linux/easy/silentium/`
- [0xdf — HTB: Silentium](https://0xdf.gitlab.io/2026/09/12/htb-silentium.html) (retrait 12 sept. 2026 ; SSH hôte + root Gogs)
