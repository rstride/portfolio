---
id: "HTB-2026-SILENTIUM"
title: "HTB Silentium Writeup: Flowise RCE (Easy Linux)"
seoTitle: "HTB Silentium Writeup: Flowise RCE"
seoDescription: "HTB Silentium (silentium.htb) writeup, Easy Linux: Flowise reset-token leak (CVE-2025-58434), CustomMCP RCE (CVE-2025-59528), then Gogs symlink write to root."
excerpt: "HTB Silentium (silentium.htb) writeup, Easy Linux: Flowise reset-token leak (CVE-2025-58434), CustomMCP RCE (CVE-2025-59528), then Gogs symlink write to root."
date: "2026-12-08"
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

## Route through the machine

The notes document **Flowise on `staging.silentium.htb` → password-reset token disclosure (CVE-2025-58434) → CustomMCP injection (CVE-2025-59528) → shell as `ben`**. Host SSH via container environment reuse and root via an internal Gogs symlink flaw (CVE-2025-8110) are filled from a public writeup of the same machine and phrased neutrally below.

`<LAB_IP>` and `<ATTACKER_IP>` are session addresses. Tokens, passwords, API keys, and flags are redacted.

## Confirm the surface

Notes recon: TCP 22 (OpenSSH 9.6p1) and 80 (nginx). The main site is a static finance landing page on `silentium.htb`. Host-header fuzzing finds **`staging.silentium.htb`**, which serves **Flowise 3.0.5**. Unauthenticated endpoints include `/api/v1/version`, `/api/v1/ping`, and the account forgot/reset routes. Most other API routes require auth; the notes also record that valid JWT cookies still need an `x-request-from: internal` header for many calls.

Team names on the landing page include **Ben** (Head of Financial Systems). The working Flowise account email in the notes is `ben@silentium.htb`.

## Why forgot-password is account takeover

CVE-2025-58434: in Flowise ≤ 3.0.5, `POST /api/v1/account/forgot-password` returns sensitive fields including a valid reset `tempToken` without proper out-of-band verification. Knowing or guessing a registered email therefore yields a token that `POST /api/v1/account/reset-password` accepts to set a new password.

```bash
curl -X POST http://staging.silentium.htb/api/v1/account/forgot-password \
  -H 'Content-Type: application/json' \
  -d '{"user":{"email":"ben@silentium.htb"}}'
```

Extract `<RESET_TOKEN>` from the JSON, then:

```bash
curl -X POST http://staging.silentium.htb/api/v1/account/reset-password \
  -H 'Content-Type: application/json' \
  -d '{"user":{"email":"ben@silentium.htb","tempToken":"<RESET_TOKEN>","password":"<NEW_PASSWORD>"}}'
```

Log in at `/login` (or via the auth API) with the new password. Success is a usable dashboard / JWT session, not merely HTTP 200.

## Why CustomMCP becomes RCE

CVE-2025-59528 covers unsafe handling of CustomMCP server configuration: attacker-controlled `command` / `args` (or related config) are executed by the Node/Flowise process. The notes create a chatflow, add a CustomMCP node, and set `mcpServerConfig` so that `node` or `bash` runs a reverse shell to `<ATTACKER_IP>`. With a listener ready, saving or triggering the flow yields a shell. The notes record that shell as user **`ben`**.

Some lab attempts in `recon.md` saw short-lived processes without a returned callback; treat a stable interactive shell (or equivalent command proof) as the success criterion, and keep the configuration shape aligned with the notes’ working JSON rather than inventing alternate payloads.

## Host access after the application shell (public fill)

Published analysis of this machine shows the Flowise process running inside a container whose environment variables include mailbox-related secrets. One of those values is reused as the SSH password for Unix user `ben` on the host ([0xdf, HTB: Silentium](https://0xdf.gitlab.io/2026/09/12/htb-silentium.html)). After obtaining a shell in the application context, dump the process environment, test candidate secrets only against lab SSH, and confirm `id` as `ben` on the host. Rotate and redact: posts use `<HOST_PASSWORD>`, never the live string.

## Root via Gogs symlink write (public fill)

On the host, an internal **Gogs** instance runs as **root** and listens on localhost. CVE-2025-8110 describes improper symbolic-link handling in Gogs’ PutContents API, allowing a write that follows a repo symlink to a sensitive path such as `/root/.ssh/authorized_keys`. Public walkthroughs create a repository, place a symlink toward root’s `.ssh`, and use the API to write an attacker public key, then SSH as root ([0xdf](https://0xdf.gitlab.io/2026/09/12/htb-silentium.html)). Verify with `uid=0` over SSH; omit the flag.

## Remediation and checks

Upgrade Flowise past 3.0.5 so reset responses no longer leak tokens and CustomMCP config cannot spawn arbitrary commands. Do not reuse container/SMTP secrets as OS passwords. Isolate Gogs from root, upgrade past CVE-2025-8110, and reject symlink targets outside the repository tree for content APIs.

A retest should return non-disclosing forgot-password responses, refuse CustomMCP command spawn for a normal user, reject the old host password, and block symlink-assisted writes to `/root/.ssh`.

## References

- Lab notes: `rstride/htb` `box/linux/easy/silentium/` (`writeup.md`, `recon.md`)
- [0xdf — HTB: Silentium](https://0xdf.gitlab.io/2026/09/12/htb-silentium.html) (retirement 12 Sep 2026; host SSH + Gogs root)
