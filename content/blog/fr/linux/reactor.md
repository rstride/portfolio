---
id: "HTB-2026-REACTOR"
title: "HTB Reactor : writeup React2Shell (Facile Linux)"
seoTitle: "HTB Reactor : writeup React2Shell"
seoDescription: "Writeup HTB Reactor (reactor.htb), Linux facile : RCE React2Shell (CVE-2025-55182) sur Next.js, hash BDD cracké pour le SSH, puis inspecteur Node en root."
excerpt: "Writeup HTB Reactor (reactor.htb), Linux facile : RCE React2Shell (CVE-2025-55182) sur Next.js, hash BDD cracké pour le SSH, puis inspecteur Node en root."
date: "2026-12-08"
updated: "2026-12-08"
retired: "2026-10-03"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "EASY", "NEXTJS", "REACT2SHELL", "CVE-2025-55182", "NODE-INSPECTOR"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "EASY"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

La chaîne des notes de lab est **empreinte Next.js / React Server Components → React2Shell (CVE-2025-55182) en tant que `node` → hash de mot de passe SQLite pour `engineer` → SSH → processus Node root avec `--inspect` en local → évaluation Chrome DevTools Protocol en root**. Les chemins publics qui sautent l’étape utilisateur ne sont pas utilisés ici.

`<LAB_IP>` est l’adresse VPN de la session. Les hashs de la base, le mot de passe cracké, les identifiants WebSocket du débogueur et les flags sont expurgés.

## Confirmer la surface

Un inventaire TCP ne montre que SSH et l’application :

```text
22/tcp   open  ssh   OpenSSH 9.6p1 Ubuntu
3000/tcp open  http  Next.js application
```

La page se présente comme ReactorWatch / Core Monitoring System. Les en-têtes incluent `X-Powered-By: Next.js` et un `Vary` qui mentionne RSC / Next Router. Le HTML embarque aussi des données React Flight via `self.__next_f`, ce qui indique un déploiement App Router / React Server Components plutôt qu’une SPA purement statique.

Les bundles clients sous `/_next/static/...` exposent les versions exactes :

```text
window.next={version:"15.0.3",appDir:!0}
t.version="19.0.0-rc-66855b96-20241106"
```

Cette combinaison compte parce que React2Shell touche les piles React Server Components vulnérables. Next.js `15.0.3` est dans la plage `15.0.x` vulnérable ; la ligne corrigée de cette série est `15.0.5`. Une bannière « Node » ou « React » ne suffit pas : les chaînes du bundle permettent de choisir un CVE réaliste.

## Pourquoi React2Shell donne de l’exécution de code

CVE-2025-55182 (React2Shell) est une faille pré-authentification : les React Server Components désérialisent de façon non sûre des charges sur les endpoints Server Function. Le suivi côté Next.js inclut CVE-2025-66478. En production, Next.js réduit souvent les erreurs serveur à des digests opaques ; une preuve utile place alors la sortie de commande dans un en-tête de type redirection (base64 dans `x-action-redirect`) plutôt que d’espérer un corps `500` verbeux.

Les notes enregistrent un helper redirect-exfil qui fonctionne contre l’écouteur du lab :

```bash
./exploit-redirect.sh http://<LAB_IP>:3000 id
```

```text
uid=999(node) gid=988(node) groups=988(node)
```

Cela prouve l’identité processus `node`, pas encore une connexion Unix interactive. Des sondes mal formées qui ne renvoient que des digests `text/x-component` montrent que le parseur est joignable sans prouver un sink utile ; prenez l’identité d’une commande contrôlée comme critère de succès.

## Transformer le RCE en utilisateur SSH

Depuis le contexte `node`, l’environnement et les fichiers sous `/opt/reactor-app` sont lisibles. Les notes indiquent `DB_PATH=/opt/reactor-app/reactor.db` (SQLite) et d’autres secrets d’application à garder expurgés. Le dump de la table `users` donne des digests de type MD5 pour `admin` et `engineer`.

Crack hors ligne en Raw-MD5 :

```bash
john --format=Raw-MD5 --wordlist=/usr/share/wordlists/rockyou.txt users-md5.hashes
```

Les notes récupèrent le mot de passe `<ENGINEER_PASSWORD>` pour `engineer`. SSH avec cet identifiant réussit :

```bash
ssh engineer@<LAB_IP>
```

`id` doit montrer uid 1000 (`engineer`). Lire `user.txt` confirme la même identité.

## Pourquoi l’inspecteur Node suffit pour root

`sudo -l` est refusé pour `engineer`. Les groupes incluent `adm` (et un groupe `lxd` inutile ici : `/usr/sbin/lxc` n’est que le stub d’installation snap Ubuntu). `adm` permet de lire des journaux et de nombreuses unités systemd. En cherchant dans les unités lisibles :

```ini
# /etc/systemd/system/uptime-monitor.service
User=root
ExecStart=/usr/bin/node --inspect=127.0.0.1:9229 /opt/uptime-monitor/worker.js
```

`--inspect` ouvre le débogueur Node. Quiconque parle le protocole Chrome DevTools à cet écouteur peut évaluer du JavaScript dans le processus cible. Comme le processus tourne en root, l’évaluation hérite de root.

Depuis la session SSH :

```bash
curl http://127.0.0.1:9229/json/list
```

Le JSON contient un `webSocketDebuggerUrl` sur `127.0.0.1:9229`. Une connexion qui envoie `Runtime.evaluate` pour exécuter l’équivalent de `require('child_process').execSync('id').toString()` renvoie `uid=0(root)`. D’autres solutions publiques pilotent le même endpoint avec un client `node` en CLI ; le chemin des notes utilise l’appel CDP sur WebSocket.

## Remédiation et vérifications

Corriger React / Next.js au-delà des versions React2Shell et reconstruire pour que les bundles clients n’annoncent plus de versions vulnérables. Tenir bases et `.env` hors de portée de l’identité du processus web autant que possible, et faire tourner tout mot de passe stocké en MD5 faible. Ne jamais lancer Node en root avec `--inspect` joignable par des utilisateurs locaux non de confiance ; si le débogage est nécessaire, l’authentifier, le lier à un socket privé et baisser les privilèges.

Un retest doit refuser l’abus de désérialisation RSC non authentifié, rejeter l’ancien mot de passe `engineer`, et montrer qu’aucun inspecteur Node root n’écoute sur un port local accessible aux utilisateurs ordinaires.

## Références

- Notes de lab : `rstride/htb` `box/linux/easy/reactor/`
- [0xdf — HTB: Reactor](https://0xdf.gitlab.io/2026/10/03/htb-reactor.html) (retrait 03 oct. 2026 ; contexte CVE)
