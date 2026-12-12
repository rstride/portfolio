---
id: "HTB-2026-WINGDATA"
title: "HTB WingData Writeup: Wing FTP RCE (Easy Linux)"
seoTitle: "HTB WingData Writeup: Wing FTP RCE"
seoDescription: "HTB WingData (wingdata.htb) writeup, Easy Linux: Wing FTP Server 7.4.3 null-byte RCE (CVE-2025-47812), then a sudo-run backup restore script to root."
excerpt: "HTB WingData (wingdata.htb) writeup, Easy Linux: Wing FTP Server 7.4.3 null-byte RCE (CVE-2025-47812), then a sudo-run backup restore script to root."
date: "2026-02-14"
updated: "2026-12-08"
retired: "2026-06-27"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "EASY", "WING-FTP", "CVE-2025-47812", "CVE-2025-4517", "SUDO"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "EASY"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Route through the machine

The chain is **anonymous Wing FTP web login → null-byte Lua injection (CVE-2025-47812) as the FTP service user → cracked `wacky` password → SSH → sudo restore script that unpacks attacker-controlled tar (CVE-2025-4517 class bypass) → root SSH key**. The notes’ Metasploit transcript and `exploit.py` define this path; other footholds are out of scope.

`<LAB_IP>` and `<VPN_IP>` are session addresses. Hashes, cracked passwords, and flags are redacted.

## Confirm the surface

Public recon shows SSH and HTTP redirecting to `wingdata.htb`, with a distinct `ftp.wingdata.htb` vhost for Wing FTP Server ([0xdf, HTB: WingData](https://0xdf.gitlab.io/2026/06/27/htb-wingdata.html)). The notes target **Wing FTP Server v7.4.3** on that FTP host and authenticate as `anonymous`.

## Why a null byte becomes root-level Lua

CVE-2025-47812 mishandles `\0` in usernames on the Wing FTP web interface. Authentication validates only the prefix before the null, while the full string is written into a Lua session file that later executes in the service context. Supplying `anonymous%00` plus Lua that runs a shell therefore bypasses the intended account check and yields command execution. The notes drive Metasploit module `exploit/multi/http/wingftp_null_byte_rce` against `ftp.wingdata.htb` with `USERNAME=anonymous`. After correcting listener bind issues (`LHOST` / `LPORT`), they obtain a command shell as `wingftp`.

Treat “UID cookie returned / injection succeeded” without a session as incomplete; the notes’ success criterion is an interactive shell, then local file access under `/opt/wftpserver`.

## From service shell to Unix user `wacky`

Account XML under `/opt/wftpserver/Data/1/users/` includes `wacky.xml` with a salted password digest. Domain settings enable salting with string `WingFTP`. The notes crack:

```text
sha256($pass.$salt)   # hashcat -m 1410
```

recovering password `<WACKY_PASSWORD>` (redacted; lab notes show a rockyou hit). SSH as `wacky` with that password succeeds. That is a separate identity from the FTP service account.

## Why the backup restore sudo rule is enough for root

```bash
sudo -l
```

```text
(root) NOPASSWD: /usr/local/bin/python3 /opt/backup_clients/restore_backup_clients.py *
```

The script unpacks a caller-chosen tar into a restore directory using Python’s `tarfile` with a “data” extraction filter. Filters meant to block path escape can still be bypassed with crafted symlink / link member sequences (tracked publicly around CVE-2025-4517). The notes’ `exploit.py` builds such an archive so that extraction as root writes an attacker SSH public key to `/root/.ssh/authorized_keys`. Running the allowed sudo command with that archive completes the write; SSH as root with the matching private key confirms `uid=0`.

Do not invent filter internals beyond what the helper and cited public analysis support: the teaching point is that a root tar extract of untrusted archives is a write primitive, not that every tar flag is safe.

## Remediation and checks

Upgrade Wing FTP past 7.4.4 (or the vendor fix for CVE-2025-47812), disable anonymous login where unused, and rotate every account hash that lived beside the service. Replace the NOPASSWD restore helper with a pipeline that validates archive membership against a fixed prefix, rejects symlinks, or extracts as an unprivileged user into a disposable tree. Patch the Python/tarfile filter stack per vendor guidance for CVE-2025-4517-class issues.

A retest should refuse null-byte session injection as anonymous, reject the old `wacky` password, and show that sudo restore cannot place files outside the intended restore root.

## References

- Lab notes: `rstride/htb` `box/linux/easy/wingdata/` (`writeup.md`, `exploit.py`)
- [0xdf — HTB: WingData](https://0xdf.gitlab.io/2026/06/27/htb-wingdata.html) (retirement 27 Jun 2026; tar filter abuse)
- [RCE Security — Wing FTP CVE-2025-47812](https://www.rcesecurity.com/2025/06/what-the-null-wing-ftp-server-rce-cve-2025-47812/)
