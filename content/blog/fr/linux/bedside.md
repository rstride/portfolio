---
id: "HTB-2026-BEDSIDE"
title: "HTB Bedside : writeup RCE pickle pdfminer (Moyen Linux)"
seoTitle: "HTB Bedside : writeup RCE pickle pdfminer"
seoDescription: "Writeup HTB Bedside (bedside.htb), Linux moyen : pickle CMap pdfminer pour le RCE, traversée de chemin pour une clé SSH, puis checkpoint PyTorch via sudo."
excerpt: "Writeup HTB Bedside (bedside.htb), Linux moyen : pickle CMap pdfminer pour le RCE, traversée de chemin pour une clé SSH, puis checkpoint PyTorch via sudo."
date: "2026-07-18"
updated: "2026-12-08"
retired: "2026-12-05"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "MEDIUM", "PDFMINER", "PICKLE", "PATH-TRAVERSAL", "PYTORCH", "SUDO"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

La chaîne retenue dans les notes de lab est **vhost research → RCE par pickle CMap pdfminer dans un conteneur → traversée de chemin interne vers l’hôte → SSH en `developer` → sudo du trainer MONAI chargeant un checkpoint PyTorch planté → root**. D’autres sessions publiées suivent les mêmes trois étapes ; les payloads peuvent différer.

`bedside.htb` et `research.bedside.htb` sont les noms d’hôte du laboratoire. `<LAB_IP>` est l’adresse VPN. Les flags et le matériel de clé privée sont omis.

## Confirmer la surface d’attaque

Un inventaire TCP montre SSH et HTTP. Les notes identifient OpenSSH 10.0p2 et Apache 2.4.68 ; le site redirige vers `bedside.htb`. Les scans publics signalent aussi le port TCP 3000 filtré depuis l’extérieur ([0xdf, HTB: Bedside](https://0xdf.gitlab.io/2026/12/05/htb-bedside.html)).

```bash
echo '<LAB_IP> bedside.htb research.bedside.htb' | sudo tee -a /etc/hosts
```

Le fuzzing d’en-tête `Host` trouve un second vhost :

```bash
ffuf -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt \
  -u http://bedside.htb/ -H 'Host: FUZZ.bedside.htb' -ac
```

`research.bedside.htb` est un portail d’upload. Les réponses portent `X-Powered-By: pdfminer.six`. Les extensions acceptées dans les notes incluent `pdf`, `gz` et `zip`. Les fichiers atterrissent sous `/var/www/research.bedside.htb/uploads/`.

## Pourquoi un upload PDF exécute du code

[pdfminer.six](https://github.com/pdfminer/pdfminer.six) résout certaines tables de caractères en chargeant un pickle CMap : il ajoute `.pickle.gz` au nom et désérialise le fichier. Si le PDF peut pointer `/Encoding` vers un chemin absolu sous le répertoire d’upload, le worker unpickle des octets contrôlés. Les bases publiques décrivent cette famille sous CVE-2025-64512 ([0xdf](https://0xdf.gitlab.io/2026/12/05/htb-bedside.html)).

Les notes uploadent un pickle compressé gzip dont `__reduce__` lance une commande shell, puis renvoie un CMap en forme de dict (`CODE2CID`, `IS_VERTICAL`) pour que pdfminer poursuive proprement. Le PDF correspondant encode le chemin absolu d’upload avec `/` écrit `#2F` dans l’objet nom, par exemple `/var/www/research.bedside.htb/uploads/payload`.

Après l’upload des deux fichiers, le watcher PDF exécute le payload. Les notes observent :

```text
uid=988(datawrangler) gid=1001(dataops) groups=1001(dataops)
HOSTNAME=data-wrangler
PWD=/app
```

Cette identité vit dans un conteneur, pas sur l’hôte. Traitez-la comme un point d’appui vers un réseau et un stockage partagés, pas encore comme le `datawrangler` de l’hôte.

## Sortir du conteneur par une lecture de fichier interne

Depuis le conteneur, quelque chose écoute sur `127.0.0.1:3000`. L’analyse publique de cette machine identifie un serveur de développement de type esm.sh, joignable seulement via le namespace réseau de l’hôte et vulnérable à la traversée de répertoires ([0xdf](https://0xdf.gitlab.io/2026/12/05/htb-bedside.html) ; discussion liée sous CVE-2026-102657). Les notes l’abusent avec `--path-as-is` pour que curl ne normalise pas les `..` :

```bash
curl --path-as-is http://127.0.0.1:3000/../../../../etc/passwd
```

Le corps est le fichier mots de passe de l’**hôte**, avec `developer` (uid 1000) et `datawrangler` (uid 988). La même primitive lit le flag utilisateur et la clé SSH du développeur :

```bash
curl --path-as-is \
  http://127.0.0.1:3000/../../../../../home/developer/.ssh/id_rsa
```

Malgré le nom `id_rsa`, les notes récupèrent une clé OpenSSH Ed25519. Enregistrez-la, corrigez les permissions et authentifiez-vous :

```bash
chmod 600 developer_id_ed25519
ssh -i developer_id_ed25519 developer@bedside.htb
```

`id` doit montrer uid 1000 (`developer`). Ce compte détient la règle sudo dangereuse.

## Pourquoi la règle sudo du trainer donne root

```bash
sudo -l
```

Les notes montrent :

```text
(ALL) NOPASSWD: /usr/bin/python3 /opt/trainer/bedside_trainer.py
```

Le trainer lit images et checkpoints sous `/datastore` (`processed/` et `checkpoints/`). Il charge le checkpoint le plus récent via `CheckpointLoader` de MONAI, qui appelle `torch.load(..., weights_only=False)`. Avec `weights_only=False`, un checkpoint malveillant peut exécuter du code pendant la désérialisation. Sous sudo, ce code est root.

`/datastore` n’est pas lisible par `developer`, mais il est inscriptible par l’utilisateur du conteneur qui a déjà le RCE. Les notes écrivent un `.pt` malveillant et un petit PNG valide sous `/home/developer/`, puis depuis le conteneur tirent ces chemins hôte via la traversée du port 3000 vers `/datastore/checkpoints` et `/datastore/processed`. Le PNG permet au trainer de construire un modèle assez loin pour atteindre le chargement du checkpoint.

Déclenchez la commande sudo exacte autorisée :

```bash
sudo -n /usr/bin/python3 /opt/trainer/bedside_trainer.py
```

Le processus peut ensuite échouer parce que le checkpoint n’est pas un state dict valide ; le payload pickle a déjà tourné. Les notes copient `/root/root.txt` vers un chemin world-readable sous `/tmp` depuis le payload et le lisent en tant que `developer`.

## Remédiation et vérifications

Mettez à jour pdfminer.six au-delà des correctifs CVE-2025-64512 ; ne jamais unpickle de CMaps depuis des chemins contrôlés par l’upload. Gardez les serveurs d’assets de développement hors des conteneurs en host-network, ou liez-les à une interface privée et rejetez `..` dans les chemins URL. Ne partagez pas de volumes datastore inscriptibles entre conteneurs non fiables et jobs d’entraînement root. Chargez les modèles avec `weights_only=True` (ou un chargeur sûr équivalent), et remplacez le `NOPASSWD` du trainer par un flux étroit sans désérialisation dangereuse.

Un retest doit refuser les pickles CMap depuis l’arbre d’upload, nier les lectures par traversée de `/etc/passwd` et des clés SSH home depuis le conteneur research, rejeter l’ancienne clé privée, et montrer que le sudo trainer a disparu ou ne peut plus charger de checkpoints contrôlés par l’attaquant.

## Références

- Notes de lab : `rstride/htb` `box/linux/medium/bedside/`
- [0xdf — HTB: Bedside](https://0xdf.gitlab.io/2026/12/05/htb-bedside.html) (retraite le 05 déc. 2026 ; contexte CVE ; détail esm.sh / datastore)
- [pdfminer.six](https://github.com/pdfminer/pdfminer.six)
