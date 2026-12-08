---
id: "HTB-2026-FACTS"
title: "HTB Facts : writeup LFI Camaleon CMS (Facile Linux)"
seoTitle: "HTB Facts : writeup LFI Camaleon CMS"
seoDescription: "Writeup HTB Facts (facts.htb), Linux facile : path traversal Camaleon CMS (CVE-2024-46987), clés S3 et clé SSH exposées, puis sudo facter jusqu'à root."
excerpt: "Writeup HTB Facts (facts.htb), Linux facile : path traversal Camaleon CMS (CVE-2024-46987), clés S3 et clé SSH exposées, puis sudo facter jusqu'à root."
date: "2026-12-08"
updated: "2026-12-08"
retired: "2026-06-06"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "EASY", "CAMALEON", "PATH-TRAVERSAL", "S3", "MINIO", "SSH", "FACTER", "PRIVESC"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "EASY"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

La chaîne retenue dans les notes de lab est **session client Camaleon → traversée de chemin authentifiée → secrets applicatifs et object storage → clé SSH chiffrée → `trivia` → sudo `facter` avec un répertoire de faits externes contrôlé → root**. L’élévation par mass assignment dans Camaleon apparaît dans d’autres solutions publiques ; c’est un autre point d’entrée, non utilisé ici.

`facts.htb` est le nom d’hôte du laboratoire. `<LAB_IP>` est l’adresse attribuée pour une session VPN. Les espaces réservés `<S3_ACCESS_KEY>`, `<S3_SECRET_KEY>` et `<KEY_PASSPHRASE>` désignent des secrets récupérés dans le lab et ne sont pas reproduits. Les flags sont omis.

## Confirmer la surface d’attaque

Un inventaire TCP montre SSH, le site HTTP public et un second écouteur HTTP qui parle l’API S3. Dans une solution publiée, les ports ouverts sont 22, 80 et 54321 ; le port 54321 renvoie du XML d’erreur MinIO aux clients HTTP ordinaires ([0xdf, HTB: Facts](https://0xdf.gitlab.io/2026/06/06/htb-facts.html)). Les notes identifient OpenSSH 9.9p1 et nginx 1.26.3 sur le site principal, qui redirige vers `facts.htb` et expose Camaleon CMS 2.9.0 sur Rails.

Ajoutez l’IP du lab et le nom dans le fichier hosts du poste avant d’interpréter un échec navigateur comme un bug applicatif :

```bash
echo '<LAB_IP> facts.htb' | sudo tee -a /etc/hosts
```

Camaleon est un CMS Ruby on Rails. Un compte **client** à faibles privilèges suffit pour le chemin suivi ici. Les notes s’authentifient comme `hacker7983` en rôle client ; elles ne conservent pas la requête d’inscription. En pratique l’application accepte l’auto-inscription d’un tel compte. Prouvez la session en atteignant une page authentifiée de la zone admin après connexion, pas seulement avec un code HTTP.

## Pourquoi le téléchargement média lit n’importe quel fichier

Les utilisateurs authentifiés peuvent appeler l’endpoint de téléchargement des médias privés. Le paramètre de requête `file` est composé dans un chemin disque sans confinement suffisant à l’arbre des médias privés. Des séquences de traversée permettent donc de viser des fichiers lisibles arbitraires, dans la limite de l’identité du processus CMS et des permissions Unix. Les bases publiques décrivent cette famille sous CVE-2024-46987 pour d’anciennes versions ; des correctifs incomplets sur déploiements S3 sont discutés avec CVE-2026-1776 dans l’analyse publique de cette machine ([0xdf, section Beyond Root](https://0xdf.gitlab.io/2026/06/06/htb-facts.html)). Les notes étiquettent la requête utile comme CVE-2024-46987 et utilisent l’endpoint classique.

Avec un cookie de session valide, une requête de cette forme lit un fichier hors de la racine média :

```bash
curl -b 'cookie.jar' \
  'http://facts.htb/admin/media/download_private_file?file=../../../../home/william/user.txt'
```

Le succès est une réponse 200 dont le corps est le contenu du fichier, et non la page CMS « introuvable ». Les notes enregistrent une lecture réussie de `user.txt` de `william`. La même primitive atteint le stockage applicatif sous la racine web, notamment des bases SQLite et du matériel de secrets chiffrés.

## Transformer la lecture de fichiers en accès object storage

Les notes téléchargent `storage/production.sqlite3` via le même endpoint, puis inspectent les tables hors ligne. Dans `cama_metas`, elles récupèrent des clés compatibles MinIO, un endpoint `http://localhost:54321` et des noms de buckets. La clé d’accès commence par `AKIA…` dans les notes ; traitez-la comme `<S3_ACCESS_KEY>` et le secret associé comme `<S3_SECRET_KEY>`. Le port 54321 est aussi joignable depuis le VPN sur l’IP du lab : les mêmes clés fonctionnent sans tunnel dès que l’URL d’endpoint pointe vers `http://facts.htb:54321` ou `http://<LAB_IP>:54321`.

Configurez un profil AWS CLI dédié (ou un client S3 équivalent) contre cet endpoint et listez les buckets. Les notes trouvent `randomfacts` et `internal`. Le listing de `internal` montre une arborescence de type home (fichiers point comme `.bashrc`, `.bundle`, `.ssh`). Téléchargez la clé privée OpenSSH chiffrée `.ssh/id_ed25519`.

D’autres sessions publiées obtiennent les clés S3 depuis l’UI admin Camaleon après une promotion par mass assignment. Ces valeurs n’ont pas à coïncider avec la session des notes ; pour ce chemin, l’essentiel est que les clés issues du stockage CMS authentifient MinIO et que `internal` contienne le matériel SSH de `trivia`.

## Déverrouiller la clé et devenir `trivia`

Convertissez la clé chiffrée en empreinte crackable et testez-la contre une wordlist courante :

```bash
ssh2john id_ed25519 > key.hash
john --wordlist=/usr/share/wordlists/rockyou.txt key.hash
```

Les notes récupèrent la phrase secrète `<KEY_PASSPHRASE>` (`dragonballz` dans les notes ; les writeups publics rapportent la même chaîne). Utilisez la clé avec cette phrase et authentifiez-vous :

```bash
ssh -i id_ed25519 trivia@facts.htb
```

`id` doit afficher l’uid 1000 (`trivia`). C’est cette identité qui détient la règle sudo dangereuse ; relire `user.txt` sur disque n’est qu’une confirmation optionnelle.

## Pourquoi `sudo facter` suffit pour root

```bash
sudo -l
```

Les notes montrent :

```text
(ALL) NOPASSWD: /usr/bin/facter
```

[Facter](https://www.puppet.com/docs/puppet/latest/facter.html) inventorie un nœud pour Puppet. Il peut charger des **faits externes** depuis un répertoire fourni avec `--external-dir` : les scripts exécutables de ce répertoire s’exécutent et leur sortie devient des faits. Lorsque `facter` tourne en root via sudo, ces scripts héritent de root. Les notes créent un répertoire accessible en écriture, y placent un script de fait externe malveillant (par exemple pour marquer `/bin/bash` setuid ou afficher un fichier réservé à root), puis lancent :

```bash
mkdir -p /tmp/pwn
# écrire et chmod +x un script de fait externe dans /tmp/pwn
sudo /usr/bin/facter --external-dir /tmp/pwn
```

Un `/bin/bash -p` ultérieur (si le payload était setuid) ou une lecture directe par le script confirme euid 0. Des writeups publics illustrent souvent la même règle sudo avec `--custom-dir` et un fait Ruby `Facter.add` ; c’est un autre chargeur pour la même mauvaise configuration, inutile une fois le chemin `--external-dir` validé.

## Remédiation et vérifications

Mettez Camaleon à jour au-delà des versions corrigées pour le téléchargement média et les traversées S3 associées ; refusez `..` et les chemins absolus dans les paramètres de téléchargement, quel que soit le backend de stockage. Sortez les clés object storage des bases applicatives lisibles et faites tourner toute clé qui a vécu dans SQLite ou l’UI admin. Chiffrez les clés SSH avec des phrases fortes et gardez les clés privées hors des buckets partagés. Préférez retirer entièrement `NOPASSWD: /usr/bin/facter`. Si un inventaire privilégié doit rester, désactivez les deux chargeurs contrôlables par l’utilisateur : `--no-external-facts` seul laisse ouvert le chemin Ruby `--custom-dir`, donc bloquez ou épinglez aussi les faits custom sur des répertoires système de confiance (ou enveloppez facter pour qu’aucun des deux drapeaux ne puisse pointer vers un chemin accessible en écriture).

Un retest doit refuser les lectures par traversée de `/etc/passwd` et des homes pour une session client, rejeter les anciennes clés MinIO, refuser SSH avec l’ancienne clé privée, et montrer que sudo facter a disparu ou ne peut plus exécuter de scripts depuis `/tmp`.

## Références

- Notes de lab : `rstride/htb` `box/linux/easy/facts/`
- [0xdf — HTB: Facts](https://0xdf.gitlab.io/2026/06/06/htb-facts.html) (retraite le 06 Jun 2026 ; détail recon/MinIO ; contexte CVE)
- [Documentation Puppet Facter](https://www.puppet.com/docs/puppet/latest/facter.html)
