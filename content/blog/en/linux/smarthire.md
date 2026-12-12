---
id: "HTB-2026-SMARTHIRE"
title: "HTB SmartHire Writeup: MLflow Pickle RCE (Medium Linux)"
seoTitle: "HTB SmartHire Writeup: MLflow Pickle RCE"
seoDescription: "HTB SmartHire (smarthire.htb) writeup, Medium Linux: default MLflow credentials, a poisoned model pickle for RCE, then a .pth file in a writable dir."
excerpt: "HTB SmartHire (smarthire.htb) writeup, Medium Linux: default MLflow credentials, a poisoned model pickle for RCE, then a .pth file in a writable dir."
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

## Route through the machine

The chain recorded in the lab notes is **default MLflow Basic Auth → train a pyfunc model from SmartHire → overwrite `python_model.pkl` via the artifact API → `/predict` deserializes the pickle as `svcweb` → sudo `mlflowctl.py` loads a group-writable plugin dir → malicious `.pth` as root**. Flags are omitted.

`smarthire.htb` and `models.smarthire.htb` are the lab hostnames. `<LAB_IP>` and `<run_id>` are session-specific.

## Confirm the surface

```text
22/tcp open ssh  OpenSSH 8.9p1 Ubuntu
80/tcp open http nginx 1.18.0
```

HTTP redirects to `smarthire.htb`. Application routes include `/login`, `/register`, `/dashboard`, `/predict`, and `/logout`. Virtual-host fuzzing finds `models.smarthire.htb`, which challenges with HTTP Basic Auth realm `mlflow`. The notes authenticate with the documented MLflow example credentials `admin` / `password`. `/version` reports **2.14.1**.

Register a normal SmartHire account. The dashboard JavaScript talks to `/upload_hiring_data`, `/model_info`, and `/predict`. Uploading a hiring CSV creates a registered MLflow pyfunc model whose artifact tree includes `python_model.pkl`. The run source in MLflow points at the SmartHire gunicorn worker under `/var/www/smarthire.htb/.venv/`.

## Why artifact write is code execution

MLflow’s artifact file server accepts authenticated `PUT` writes into a run’s artifact path. SmartHire later loads the registered pyfunc model for scoring. Pyfunc models deserialize `python_model.pkl` with pickle. Anyone who can overwrite that file therefore runs code in the web worker the next time `/predict` loads the model.

The notes’ sequence:

1. Register and log into SmartHire.
2. Train through `/upload_hiring_data` and note the new model / run id.
3. With MLflow Basic Auth, `PUT` a malicious pickle to `/api/2.0/mlflow-artifacts/artifacts/0/<run_id>/artifacts/model/python_model.pkl`.
4. Trigger `/predict`.

A callback confirmed:

```text
uid=1000(svcweb) gid=1000(svcweb) groups=1000(svcweb),1001(mlflowweb),1002(devs)
```

Default credentials were enough to reach a trusted deserialization sink. Rotating the MLflow password alone would not fix an authenticated attacker who can still write artifacts; the load path itself must not trust writable pickles.

## Why `mlflowctl` sudo is root

```bash
sudo -l
```

```text
(root) NOPASSWD: /usr/bin/python3.10 /opt/tools/mlflow_ctl/mlflowctl.py *
```

The control script walks `plugins/` and calls `site.addsitedir()` on every subdirectory before importing plugins. `site.addsitedir` processes `.pth` path-configuration files and can execute import-time Python embedded in them ([Python `site` module](https://docs.python.org/3/library/site.html)). Core plugin files are root-owned, but:

```text
drwxrwxr-x root devs /opt/tools/mlflow_ctl/plugins/dev
```

`svcweb` is in `devs`, so it can plant a `.pth` there. The notes write a one-liner that copies `/root/root.txt` to a world-readable path under `/tmp`, then run:

```bash
sudo /usr/bin/python3.10 /opt/tools/mlflow_ctl/mlflowctl.py status
```

The `.pth` runs as root during startup; reading the copied file confirms the flag. Cleanup in the notes removes the temporary `.pth` hooks and the `/tmp` copy.

## Remediation and checks

Change MLflow defaults before exposure; prefer SSO or short-lived tokens. Treat artifact stores as untrusted input: sign models, load with safe formats, or isolate scoring workers. Do not pass group-writable directories to `site.addsitedir` under sudo. Drop `NOPASSWD` on the control script or run it without plugin path mutation.

A retest should reject the default MLflow password, refuse predict-time execution of a replaced pickle, and show that sudo mlflowctl cannot load attacker-writable `.pth` files.

## References

- Lab notes: `rstride/htb` `box/linux/medium/smarthire/`
- [0xdf — HTB: SmartHire](https://0xdf.gitlab.io/2026/09/26/htb-smarthire.html) (retirement date 26 Sep 2026)
- [Python `site.addsitedir`](https://docs.python.org/3/library/site.html)
