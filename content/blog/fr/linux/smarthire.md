---
id: "HTB-2026-SMARTHIRE"
title: "HTB SmartHire : writeup RCE pickle MLflow (Moyen Linux)"
seoTitle: "HTB SmartHire : writeup RCE pickle MLflow"
seoDescription: "Writeup HTB SmartHire (smarthire.htb), Linux moyen : MLflow par défaut, pickle de modèle piégé pour le RCE, puis un .pth dans un dossier inscriptible."
excerpt: "Writeup HTB SmartHire (smarthire.htb), Linux moyen : MLflow par défaut, pickle de modèle piégé pour le RCE, puis un .pth dans un dossier inscriptible."
date: "2026-05-16"
updated: "2026-12-08"
retired: "2026-09-26"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "MEDIUM", "MLFLOW", "PICKLE", "SUDO"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

La chaîne retenue dans les notes de lab est **Basic Auth MLflow par défaut → entraîner un modèle pyfunc depuis SmartHire → écraser `python_model.pkl` via l’API artifacts → `/predict` désérialise le pickle en `svcweb` → sudo `mlflowctl.py` charge un répertoire de plugins inscriptible par le groupe → `.pth` malveillant en root**. Les flags sont omis.

`smarthire.htb` et `models.smarthire.htb` sont les noms d’hôte. `<LAB_IP>` et `<run_id>` sont propres à la session.

## Confirmer la surface d’attaque

```text
22/tcp open ssh  OpenSSH 8.9p1 Ubuntu
80/tcp open http nginx 1.18.0
```

HTTP redirige vers `smarthire.htb`. Les routes incluent `/login`, `/register`, `/dashboard`, `/predict` et `/logout`. Le fuzzing de vhosts trouve `models.smarthire.htb`, qui exige une Basic Auth realm `mlflow`. Les notes s’authentifient avec les identifiants d’exemple documentés MLflow `admin` / `password`. `/version` rapporte **2.14.1**.

Inscrivez un compte SmartHire normal. Le JavaScript du tableau de bord parle à `/upload_hiring_data`, `/model_info` et `/predict`. L’upload d’un CSV de recrutement crée un modèle pyfunc MLflow enregistré dont l’arbre d’artifacts inclut `python_model.pkl`. La source du run dans MLflow pointe vers le worker gunicorn SmartHire sous `/var/www/smarthire.htb/.venv/`.

## Pourquoi l’écriture d’artifact est une exécution de code

Le serveur de fichiers artifacts MLflow accepte des `PUT` authentifiés dans le chemin d’artifacts d’un run. SmartHire charge ensuite le modèle pyfunc enregistré pour le scoring. Les modèles pyfunc désérialisent `python_model.pkl` avec pickle. Quiconque peut écraser ce fichier exécute donc du code dans le worker web au prochain `/predict`.

Séquence des notes :

1. S’inscrire et se connecter à SmartHire.
2. Entraîner via `/upload_hiring_data` et noter le modèle / run id.
3. Avec la Basic Auth MLflow, `PUT` un pickle malveillant sur `/api/2.0/mlflow-artifacts/artifacts/0/<run_id>/artifacts/model/python_model.pkl`.
4. Déclencher `/predict`.

Un callback a confirmé :

```text
uid=1000(svcweb) gid=1000(svcweb) groups=1000(svcweb),1001(mlflowweb),1002(devs)
```

Les identifiants par défaut suffisaient à atteindre un sink de désérialisation de confiance. Changer le mot de passe MLflow seul ne corrige pas un attaquant authentifié qui peut encore écrire des artifacts ; le chemin de chargement ne doit pas faire confiance à des pickles inscriptibles.

## Pourquoi le sudo `mlflowctl` donne root

```bash
sudo -l
```

```text
(root) NOPASSWD: /usr/bin/python3.10 /opt/tools/mlflow_ctl/mlflowctl.py *
```

Le script de contrôle parcourt `plugins/` et appelle `site.addsitedir()` sur chaque sous-répertoire avant d’importer les plugins. `site.addsitedir` traite les fichiers de configuration de chemin `.pth` et peut exécuter du Python au moment de l’import ([module `site`](https://docs.python.org/3/library/site.html)). Les fichiers plugins cœur sont root, mais :

```text
drwxrwxr-x root devs /opt/tools/mlflow_ctl/plugins/dev
```

`svcweb` est dans `devs`, donc il peut y planter un `.pth`. Les notes écrivent un one-liner qui copie `/root/root.txt` vers un chemin world-readable sous `/tmp`, puis lancent :

```bash
sudo /usr/bin/python3.10 /opt/tools/mlflow_ctl/mlflowctl.py status
```

Le `.pth` tourne en root au démarrage ; la lecture du fichier copié confirme le flag. Le nettoyage des notes retire les hooks `.pth` temporaires et la copie sous `/tmp`.

## Remédiation et vérifications

Changez les défauts MLflow avant exposition ; préférez SSO ou jetons courts. Traitez les stores d’artifacts comme entrée non fiable : signez les modèles, chargez des formats sûrs, ou isolez les workers de scoring. Ne passez pas de répertoires inscriptibles par un groupe à `site.addsitedir` sous sudo. Retirez le `NOPASSWD` du script de contrôle ou exécutez-le sans mutation de chemin de plugins.

Un retest doit rejeter le mot de passe MLflow par défaut, refuser l’exécution au predict d’un pickle remplacé, et montrer que sudo mlflowctl ne peut plus charger de `.pth` contrôlés par l’attaquant.

## Références

- Notes de lab : `rstride/htb` `box/linux/medium/smarthire/`
- [0xdf — HTB: SmartHire](https://0xdf.gitlab.io/2026/09/26/htb-smarthire.html) (retraite le 26 sept. 2026)
- [Python `site.addsitedir`](https://docs.python.org/3/library/site.html)
