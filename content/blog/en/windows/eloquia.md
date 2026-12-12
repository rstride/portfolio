---
id: "HTB-2026-ELOQUIA"
title: "HTB Eloquia Writeup: AngularJS XSS & OAuth (Insane Windows)"
seoTitle: "HTB Eloquia Writeup: AngularJS XSS & OAuth"
seoDescription: "HTB Eloquia (eloquia.htb) writeup, Insane Windows: AngularJS XSS (CVE-2025-2336) plus OAuth linking for admin takeover, then a service binary overwrite."
excerpt: "HTB Eloquia (eloquia.htb) writeup, Insane Windows: AngularJS XSS (CVE-2025-2336) plus OAuth linking for admin takeover, then a service binary overwrite."
date: "2025-12-13"
updated: "2026-12-08"
retired: "2026-10-17"
tags: ["WRITEUP", "HACKTHEBOX", "WINDOWS", "INSANE", "XSS", "OAUTH", "CVE-2025-2336", "SERVICE-HIJACK", "DPAPI", "SQLITE"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "WINDOWS"
difficulty: "INSANE"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Route through the machine

Eloquia is an Insane Windows box with a heavily web-driven front half. The chain in the lab notes is **an AngularJS XSS (CVE-2025-2336) chained with a broken OAuth account-linking flow to take over the admin account → SQLite `load_extension` RCE for a shell as `web` (user flag) → DPAPI decryption of saved Edge credentials to reach `Olivia.KAT` → overwrite a SYSTEM service binary (`Failure2Ban`) via a weak-permissions race for root**. The front half is a clean study in why client-side sanitizer bugs plus sloppy OAuth linking equal full account takeover.

> The lab notes label the body "Difficulty: Hard", but HTB (and 0xdf) list Eloquia as **Insane**; this writeup uses Insane, matching the official rating.

`eloquia.htb` hosts the Django app; `qooqle.htb` is the custom OAuth provider. Passwords and flags are redacted; example registration accounts are shown as placeholders.

## Confirm the surface

A port scan shows IIS 10 on port 80 fronting a Django application called "Eloquia", and WinRM on 5985. The login page offers "Log in with Qooqle", a custom OAuth provider — the single most important observation, because the whole foothold hinges on how that linking works.

## Account takeover: AngularJS XSS + broken OAuth linking

### Why the two bugs combine

Two weaknesses chain here:

- **CVE-2025-2336** is an AngularJS URL-sanitizer bypass. A crafted `<svg><animate xlink:href="...">` element slips a URL past AngularJS's sanitization, so when the Angular front end renders attacker-controlled article content, it will issue a request to a URL of the attacker's choosing inside the victim's session.
- **The OAuth "link account" flow is broken**: completing the provider's callback with a valid authorization `code` links *whoever's session hits the callback* to the Qooqle account that minted the code. The code behaves like a password for the link.

So the attack is: mint a valid OAuth `code` from Qooqle for an attacker-controlled account, then force the admin's browser to visit the Eloquia OAuth callback carrying that code. The XSS is the delivery vehicle, and the admin bot is the victim who triggers it.

The notes automate it: register a user on Eloquia and one on Qooqle, start the Eloquia→Qooqle authorize flow and consent to obtain the callback URL (with `?code=...`), then create an article whose body contains the SVG payload pointing at that callback, and report the article so the admin bot opens it:

```python
payload = '<svg><animate xlink:href="{callback}" attributeName="x" /></svg>'
```

When the admin bot renders the reported article, its session completes the callback, linking the admin account to the attacker's Qooqle account. Logging in through "Log in with Qooqle" then lands in the admin panel as the superuser.

## User flag: SQLite `load_extension` RCE

### Why loading an extension is code execution

The admin panel exposes a Django app over a **SQLite** database and a SQL-runner tool. SQLite can load native extensions with `load_extension()`, and a loaded extension's init function runs arbitrary native code in the process. Upload a malicious extension DLL (the notes compile one whose `sqlite3_extension_init` spawns a reverse shell) through a file field — the banner image upload accepts it — note its served path, and load it:

```sql
SELECT load_extension('static/assets/images/blog/xpl.dll');
```

The DLL's init runs and a reverse shell returns as user `web`, who can read `C:\Users\web\Desktop\user.txt`.

## Privilege escalation to `Olivia.KAT` via DPAPI

### Why browser passwords are recoverable as `web`

Chromium browsers (Edge here) encrypt saved passwords with AES-GCM using a master key that is itself protected by Windows DPAPI *for the logged-in user*. Running as `web`, DPAPI will decrypt that master key for you (`CryptUnprotectData`), after which the saved Login Data entries decrypt cleanly. The notes' script reads Edge's `Local State` (encrypted master key, minus the `DPAPI` prefix), unprotects it, then decrypts each `Login Data` record:

```python
master_key = win32crypt.CryptUnprotectData(buf[5:], None, None, None, 0)[1]
# AES-GCM: iv = blob[3:15], tag = last 16 bytes
```

This yields `Olivia.KAT`'s password, which has WinRM access:

```bash
evil-winrm -i eloquia.htb -u Olivia.KAT -p '<PASSWORD>'
```

## Root: overwrite a SYSTEM service binary

### Why a writable service binary is SYSTEM

The `Failure2Ban` service (part of "Qooqle IPS Software") runs as SYSTEM, and `Olivia.KAT` has write permission on its executable. Whatever sits at that path runs as SYSTEM when the service starts. The only obstacle is that a running service holds the binary locked — so the technique is a race: the service restarts periodically, and in the instant the lock is released you overwrite the binary with your payload, then wait for the next restart to execute it as SYSTEM.

```powershell
$svc = 'C:\Program Files\...\Failure2Ban\bin\Debug\Failure2Ban.exe'
while ($true) { try { Copy-Item 'C:\temp\xpl.exe' $svc -Force -ErrorAction Stop; break } catch {} }
```

The notes use a deliberately quiet payload — a small program that copies `root.txt` to a readable location rather than returning a shell, which avoids AV noise. After the service restarts, the flag is readable.

## Remediation and checks

- Update AngularJS past CVE-2025-2336 (or migrate off it); never render user-supplied HTML/SVG into an Angular context without strict sanitization and a CSP.
- Fix the OAuth linking flow: bind the authorization code to the initiating session/state, require the logged-in user to confirm the link, and validate `state`/PKCE so a code cannot link an arbitrary session.
- Disable SQLite `load_extension` in application contexts, and never expose a raw SQL runner in an admin panel; validate and sandbox uploads so a DLL cannot be served and loaded.
- Do not store service-account or user passwords in browser profiles on servers; DPAPI only protects them from *other* users, not from the account itself.
- Fix service binary permissions: non-administrators must not have write access to a SYSTEM service's executable or its directory.

## References

- Lab notes: `rstride/htb` `box/windows/insane/eloquia/writeup.md` (+ `oauth_exploit.py`, `edge_decrypt.py`, `sqlite_revshell.c`, `service_hijack.c`)
- [0xdf — HTB: Eloquia](https://0xdf.gitlab.io/2026/10/17/htb-eloquia.html) (retirement date 17 Oct 2026; official difficulty Insane)
- [NVD — CVE-2025-2336 (AngularJS sanitizer bypass)](https://nvd.nist.gov/vuln/detail/CVE-2025-2336)
