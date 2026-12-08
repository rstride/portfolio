---
id: "HTB-2026-CCTV"
title: "HTB CCTV Writeup: ZoneMinder SQLi (Easy Linux)"
seoTitle: "HTB CCTV Writeup: ZoneMinder SQLi"
seoDescription: "HTB CCTV (cctv.htb) writeup, Easy Linux: ZoneMinder SQL injection (CVE-2024-51482), SSH as mark, then MotionEye CVE-2025-60787 to root."
excerpt: "HTB CCTV (cctv.htb) writeup, Easy Linux: ZoneMinder SQL injection (CVE-2024-51482), SSH as mark, then MotionEye CVE-2025-60787 to root."
date: "2026-12-08"
updated: "2026-12-08"
retired: "2026-07-11"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "EASY", "ZONEMINDER", "SQLI", "CVE-2024-51482", "CVE-2025-60787"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "EASY"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Route through the machine

The path recorded in the lab notes is **ZoneMinder default login → blind SQL injection (CVE-2024-51482) → cracked `mark` password → SSH → capability-enabled `tcpdump` sniff of localhost credentials → SSH tunnel to MotionEye → CVE-2025-60787 as root**. An unintended Motion control-plane path appears in other public writeups; it is not used here.

`<LAB_IP>` and `<VPN_IP>` are session addresses. Database hashes, sniffed passwords, and flags are redacted. The notes are a short command list; mechanism explanations below that the notes omit are credited to the public source in References.

## Confirm the surface

Public recon of this machine shows SSH and HTTP with a redirect to `cctv.htb` ([0xdf, HTB: CCTV](https://0xdf.gitlab.io/2026/07/11/htb-cctv.html)). Add the name to the hosts file before treating browser failures as application bugs:

```bash
echo '<LAB_IP> cctv.htb' | sudo tee -a /etc/hosts
```

The staff login lands on ZoneMinder at `/zm/`. The notes use the default credentials `admin` / `admin` and record version **v1.37.63**.

## Why the event request is SQL injection

CVE-2024-51482 is a blind SQL injection in ZoneMinder’s event handling. Authenticated (or otherwise accepted) requests that touch tagging can incorporate attacker-controlled fields into SQL without adequate binding. The notes capture a request shaped like:

```http
GET /zm/index.php?view=request&request=event&action=removetag&id=1 HTTP/1.1
Host: cctv.htb
Cookie: zmSkin=classic; zmCSS=base; ZMSESSID=<SessionID>
```

and drive sqlmap against the injectable parameter (`tid` in the notes’ workflow) to dump MySQL table `zm.Users` columns `User` and `Password`. Success is a recovered bcrypt hash for `mark`, not merely a sqlmap “vulnerable” banner.

Crack the hash offline. The notes recover plaintext `<MARK_PASSWORD>`. SSH with that password:

```bash
ssh mark@cctv.htb
```

`id` should show the `mark` Unix account. The notes note that the user flag is not the end of the chain: a pivot is still required.

## Why `tcpdump` as `mark` recovers the next secret

Local enumeration (notes: LinPEAS / capability check) shows:

```text
/usr/bin/tcpdump cap_net_raw=eip
```

File capabilities that grant `CAP_NET_RAW` (and related) let a non-root user capture packets. The notes sniff cleartext traffic involving TCP port 5000:

```bash
/usr/bin/tcpdump -i any -nn -A tcp port 5000
```

Captured credentials in the notes: username `sa_mark` and password `<MOTIONEYE_PASSWORD>` (redacted). That password authenticates to a MotionEye instance bound on localhost, not exposed on the VPN interface.

## Tunnel and MotionEye to root

Forward the local MotionEye port over SSH:

```bash
ssh -L 8765:127.0.0.1:8765 mark@cctv.htb
```

Notes identify **MotionEye v0.43.1b4** and **CVE-2025-60787**, exercised with Metasploit module `exploit/multi/http/motioneye_cve_2025_60787` against `127.0.0.1:8765` using the sniffed password and a reverse listener on `<VPN_IP>`. Public analysis describes an authenticated command injection in the still-image filename setting, including client-side validation that must be bypassed so the server still receives a dangerous value ([0xdf](https://0xdf.gitlab.io/2026/07/11/htb-cctv.html)). The notes’ success criterion is reading `/root/root.txt` from the resulting session (flag omitted here).

## Remediation and checks

Patch ZoneMinder past CVE-2024-51482, disable default `admin`/`admin`, and require strong unique passwords. Drop unnecessary capabilities from `tcpdump` (or remove setcap entirely for non-admin troubleshooting). Bind MotionEye only where needed, rotate any password that crossed the wire in cleartext, and patch MotionEye past CVE-2025-60787; never trust client-side filters as the only barrier on filename / command sinks.

A retest should refuse the old SQLi dump path for a normal session, deny SSH with the old `mark` password, show `tcpdump` without raw capture capability for that user, and reject the MotionEye exploit with the old password against a patched build.

## References

- Lab notes: `rstride/htb` `box/linux/easy/cctv/writeup.md`
- [0xdf — HTB: CCTV](https://0xdf.gitlab.io/2026/07/11/htb-cctv.html) (retirement 11 Jul 2026; recon and MotionEye mechanism)
