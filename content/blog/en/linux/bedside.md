---
id: "HTB-2026-BEDSIDE"
title: "HTB Bedside Writeup: pdfminer Pickle RCE (Medium Linux)"
seoTitle: "HTB Bedside Writeup: pdfminer Pickle RCE"
seoDescription: "HTB Bedside (bedside.htb) writeup, Medium Linux: a pdfminer CMap pickle gives RCE, path traversal leaks an SSH key, then a PyTorch checkpoint abuses sudo."
excerpt: "HTB Bedside (bedside.htb) writeup, Medium Linux: a pdfminer CMap pickle gives RCE, path traversal leaks an SSH key, then a PyTorch checkpoint abuses sudo."
date: "2026-12-08"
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

## Route through the machine

The chain recorded in the lab notes is **research vhost → pdfminer CMap pickle RCE in a container → internal path traversal to the host → SSH as `developer` → sudo MONAI trainer loading a planted PyTorch checkpoint → root**. Other published sessions use the same three stages; payload details may differ.

`bedside.htb` and `research.bedside.htb` are the lab hostnames. `<LAB_IP>` is the assigned VPN address. Flags and private-key material are omitted.

## Confirm the surface

A TCP inventory shows SSH and HTTP. The notes fingerprint OpenSSH 10.0p2 and Apache 2.4.68; the site redirects to `bedside.htb`. Public scans also report filtered TCP 3000 from outside the host ([0xdf, HTB: Bedside](https://0xdf.gitlab.io/2026/12/05/htb-bedside.html)).

```bash
echo '<LAB_IP> bedside.htb research.bedside.htb' | sudo tee -a /etc/hosts
```

Host-header fuzzing finds a second vhost:

```bash
ffuf -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt \
  -u http://bedside.htb/ -H 'Host: FUZZ.bedside.htb' -ac
```

`research.bedside.htb` is a research upload portal. Responses carry `X-Powered-By: pdfminer.six`. Allowed upload extensions in the notes include `pdf`, `gz`, and `zip`. Files land under `/var/www/research.bedside.htb/uploads/`.

## Why a PDF upload becomes code execution

[pdfminer.six](https://github.com/pdfminer/pdfminer.six) resolves character maps for some PDF encodings by loading a CMap pickle: it appends `.pickle.gz` to the CMap name and deserializes the file. If the PDF can point `/Encoding` at an absolute path under the upload directory, the worker unpickles attacker-controlled bytes. Public trackers describe this class of bug as CVE-2025-64512 ([0xdf](https://0xdf.gitlab.io/2026/12/05/htb-bedside.html)).

The notes upload a gzip-compressed pickle whose `__reduce__` runs a shell command, then returns a dict-shaped CMap (`CODE2CID`, `IS_VERTICAL`) so pdfminer continues cleanly. The matching PDF encodes the absolute upload path with `/` written as `#2F` inside the name object, for example `/var/www/research.bedside.htb/uploads/payload`.

After both files are uploaded, the background PDF watcher runs the payload. The notes observe:

```text
uid=988(datawrangler) gid=1001(dataops) groups=1001(dataops)
HOSTNAME=data-wrangler
PWD=/app
```

That identity lives in a container, not on the host. Treat it as a foothold into a shared network and shared storage, not as host `datawrangler` yet.

## Escape the container with an internal file read

From inside the container, something listens on `127.0.0.1:3000`. Public analysis of this machine identifies an esm.sh-style development server reachable only on the host network namespace and vulnerable to directory traversal ([0xdf](https://0xdf.gitlab.io/2026/12/05/htb-bedside.html); related discussion under CVE-2026-102657). The notes abuse it with `--path-as-is` so curl does not normalize `..` away:

```bash
curl --path-as-is http://127.0.0.1:3000/../../../../etc/passwd
```

The body is the **host** password file, including `developer` (uid 1000) and `datawrangler` (uid 988). The same primitive reads the user flag and the developer SSH key:

```bash
curl --path-as-is \
  http://127.0.0.1:3000/../../../../../home/developer/.ssh/id_rsa
```

Despite the `id_rsa` filename, the notes recover an Ed25519 OpenSSH key. Save it, fix permissions, and authenticate:

```bash
chmod 600 developer_id_ed25519
ssh -i developer_id_ed25519 developer@bedside.htb
```

`id` should show uid 1000 (`developer`). That account holds the dangerous sudo rule.

## Why the trainer sudo rule is root

```bash
sudo -l
```

The notes show:

```text
(ALL) NOPASSWD: /usr/bin/python3 /opt/trainer/bedside_trainer.py
```

The trainer reads image data and checkpoints under `/datastore` (`processed/` and `checkpoints/`). It loads the newest checkpoint through MONAI's `CheckpointLoader`, which calls `torch.load(..., weights_only=False)`. With `weights_only=False`, a malicious checkpoint can run arbitrary code during deserialization. When the loader runs under sudo, that code is root.

`/datastore` is not readable by `developer`, but it is writable by the container user that already has RCE. The notes write a malicious `.pt` and a tiny valid PNG under `/home/developer/`, then from the container pull those host paths through the port-3000 traversal into `/datastore/checkpoints` and `/datastore/processed`. The PNG lets the trainer build a model far enough to reach checkpoint load.

Trigger the exact allowed command:

```bash
sudo -n /usr/bin/python3 /opt/trainer/bedside_trainer.py
```

The process may error afterward because the checkpoint is not a valid state dict; the pickle payload has already executed. The notes copy `/root/root.txt` to a world-readable path under `/tmp` from inside the payload and read it as `developer`.

## Remediation and checks

Upgrade pdfminer.six past the fixed releases for CVE-2025-64512; never unpickle CMaps from upload-controlled paths. Keep development asset servers off host-network containers, or bind them to a private interface and reject `..` in URL paths. Do not share writable datastore volumes between untrusted containers and root training jobs. Run model loaders with `weights_only=True` (or equivalent safe loaders), and replace `NOPASSWD` on the trainer with a narrow, non-deserializing workflow.

A retest should refuse CMap pickles from the upload tree, deny traversal reads of `/etc/passwd` and home SSH keys from the research container, reject the old private key, and show that sudo trainer either is gone or cannot load attacker-writable checkpoints.

## References

- Lab notes: `rstride/htb` `box/linux/medium/bedside/`
- [0xdf — HTB: Bedside](https://0xdf.gitlab.io/2026/12/05/htb-bedside.html) (retirement date 05 Dec 2026; CVE context; esm.sh / datastore detail)
- [pdfminer.six](https://github.com/pdfminer/pdfminer.six)
