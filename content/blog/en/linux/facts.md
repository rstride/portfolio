---
id: "HTB-2026-FACTS"
title: "HTB Facts Writeup: Camaleon CMS LFI (Easy Linux)"
seoTitle: "HTB Facts Writeup: Camaleon CMS LFI"
seoDescription: "HTB Facts (facts.htb) writeup, Easy Linux: Camaleon CMS path traversal (CVE-2024-46987), leaked S3 keys and an SSH key, then sudo facter to root."
excerpt: "HTB Facts (facts.htb) writeup, Easy Linux: Camaleon CMS path traversal (CVE-2024-46987), leaked S3 keys and an SSH key, then sudo facter to root."
date: "2026-01-31"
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

## Route through the machine

The chain recorded in the lab notes is **Camaleon client session → authenticated path traversal → application and object-storage secrets → encrypted SSH key → `trivia` → sudo `facter` with an attacker-controlled external facts directory → root**. Mass-assignment privilege escalation inside Camaleon appears in other public solutions; it is a different foothold and is not used here.

`facts.htb` is the lab hostname. `<LAB_IP>` is the assigned address for a given VPN session. Placeholders such as `<S3_ACCESS_KEY>`, `<S3_SECRET_KEY>`, and `<KEY_PASSPHRASE>` stand for secrets recovered inside the lab and are not reproduced. Flags are omitted.

## Confirm the surface

A TCP inventory of the host shows SSH, the public HTTP site, and a second HTTP listener that speaks the S3 API. In one published walkthrough the open ports are 22, 80, and 54321, with port 54321 returning MinIO error XML to ordinary HTTP clients ([0xdf, HTB: Facts](https://0xdf.gitlab.io/2026/06/06/htb-facts.html)). The notes fingerprint OpenSSH 9.9p1 and nginx 1.26.3 on the main site, which redirects to `facts.htb` and fronts Camaleon CMS 2.9.0 on Rails.

Add the lab IP and name to the workstation hosts file before treating browser failures as application bugs:

```bash
echo '<LAB_IP> facts.htb' | sudo tee -a /etc/hosts
```

Camaleon is a Ruby on Rails CMS. A low-privileged **client** account is enough for the path used here. The notes authenticate as `hacker7983` with a client role; they do not record the registration request. In practice the application accepts self-registration of such an account. Prove the session by reaching an authenticated admin-area page after login, not by a single HTTP status code.

## Why the media download is a file read

Authenticated users can call Camaleon's private media download endpoint. The `file` query parameter is incorporated into a filesystem path without adequate confinement to the private media tree. Directory traversal sequences therefore select arbitrary readable files on the host, subject to the CMS process identity and ordinary Unix permissions. Public trackers describe this class of bug under CVE-2024-46987 for earlier Camaleon releases; related incomplete fixes for S3-backed deployments are discussed alongside CVE-2026-1776 in public analysis of this machine ([0xdf, Beyond Root section](https://0xdf.gitlab.io/2026/06/06/htb-facts.html)). The notes label the working request as CVE-2024-46987 and use the classic endpoint.

After obtaining a valid session cookie, a request of this shape reads a file outside the media root:

```bash
curl -b 'cookie.jar' \
  'http://facts.htb/admin/media/download_private_file?file=../../../../home/william/user.txt'
```

Success is a 200 response whose body is the file contents rather than the CMS "not found" page. The notes record a successful read of `william`'s `user.txt` this way. The same primitive reaches application storage under the web root, including SQLite databases and encrypted credential material.

## Turn file read into object-storage access

The notes download `storage/production.sqlite3` through the same endpoint, then inspect tables offline. From `cama_metas` they recover MinIO-compatible access and secret keys, an endpoint of `http://localhost:54321`, and bucket names. The access key begins with `AKIA…` in the notes; treat it as `<S3_ACCESS_KEY>` and the corresponding secret as `<S3_SECRET_KEY>`. Port 54321 is also reachable from the VPN on the lab IP, so the same keys work without a tunnel once the endpoint URL points at `http://facts.htb:54321` or `http://<LAB_IP>:54321`.

Configure a dedicated AWS CLI profile (or an equivalent S3 client) against that endpoint and list buckets. The notes find `randomfacts` and `internal`. Listing `internal` shows a home-directory layout (dotfiles such as `.bashrc`, `.bundle`, `.ssh`). Download the encrypted OpenSSH private key from `.ssh/id_ed25519`.

Other published sessions obtain S3 keys from the Camaleon admin UI after a mass-assignment promotion. Those key values need not match the notes session; what matters for this path is that the keys recovered from CMS storage authenticate to MinIO and that `internal` holds `trivia`'s SSH material.

## Unlock the key and become `trivia`

Convert the encrypted key to a crackable hash and test it against a common wordlist:

```bash
ssh2john id_ed25519 > key.hash
john --wordlist=/usr/share/wordlists/rockyou.txt key.hash
```

The notes recover passphrase `<KEY_PASSPHRASE>` (`dragonballz` in the lab notes; public writeups report the same string). Unlock or use the key with that passphrase and authenticate:

```bash
ssh -i id_ed25519 trivia@facts.htb
```

`id` should show uid 1000 (`trivia`). That identity is the one that holds a dangerous sudo rule; reading `user.txt` again from disk is optional confirmation, not a new privilege.

## Why `sudo facter` is enough for root

```bash
sudo -l
```

The notes show:

```text
(ALL) NOPASSWD: /usr/bin/facter
```

[Facter](https://www.puppet.com/docs/puppet/latest/facter.html) inventories a node for Puppet. It can load **external facts** from a directory supplied with `--external-dir`: executable scripts in that directory run and their output becomes fact data. When `facter` itself runs as root through sudo, those scripts inherit root. The notes create a writable directory, place a malicious external fact script there (for example one that marks `/bin/bash` setuid or prints a root-only file), and invoke:

```bash
mkdir -p /tmp/pwn
# write and chmod +x an external fact script in /tmp/pwn
sudo /usr/bin/facter --external-dir /tmp/pwn
```

A subsequent `/bin/bash -p` (if setuid was the payload) or a direct read performed by the fact script confirms euid 0. Public writeups often demonstrate the same sudo grant with `--custom-dir` and a Ruby `Facter.add` fact instead; that is an alternate loader for the same misconfiguration and is not required once the external-dir path works.

## Remediation and checks

Patch Camaleon past the fixed releases for the media download and related S3 traversal issues; reject `..` and absolute paths in download parameters regardless of storage backend. Store object-storage keys outside world-readable application databases and rotate any key that lived in SQLite or the admin UI. Encrypt SSH keys with strong passphrases and keep private keys out of shared buckets. Prefer removing `NOPASSWD: /usr/bin/facter` entirely. If a privileged inventory must stay, disable both user-controlled loaders: `--no-external-facts` alone still leaves the Ruby `--custom-dir` path open, so also block or pin custom facts to trusted system directories (or wrap facter so neither flag can point at attacker-writable paths).

A retest should deny traversal reads of `/etc/passwd` and home files for a client session, reject the old MinIO keys, refuse SSH with the old private key, and show that sudo facter either is gone or cannot execute scripts from `/tmp`.

## References

- Lab notes: `rstride/htb` `box/linux/easy/facts/`
- [0xdf — HTB: Facts](https://0xdf.gitlab.io/2026/06/06/htb-facts.html) (retirement date 06 Jun 2026; recon/MinIO detail; CVE context)
- [Puppet Facter documentation](https://www.puppet.com/docs/puppet/latest/facter.html)
