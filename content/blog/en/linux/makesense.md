---
id: "HTB-2026-MAKESENSE"
title: "HTB MakeSense Writeup: WordPress XSS (Medium Linux)"
seoTitle: "HTB MakeSense Writeup: WordPress XSS"
seoDescription: "HTB MakeSense (makesense.htb) writeup, Medium Linux: stored XSS in a WordPress theme, a plugin web shell, then a root OCR service saving .php files."
excerpt: "HTB MakeSense (makesense.htb) writeup, Medium Linux: stored XSS in a WordPress theme, a plugin web shell, then a root OCR service saving .php files."
date: "2026-07-04"
updated: "2026-12-08"
retired: "2026-10-31"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "MEDIUM", "WORDPRESS", "STORED-XSS", "OCR"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Route through the machine

The chain recorded in the lab notes is **client-side encryption key in theme JS → stored XSS in `contact_submission` → WordPress administrator via the admin bot → plugin web shell as `www-data` → `wp-config` password reused for SSH as `walter` → root OCR app on localhost saves attacker `.php` under its document root → root**. Passwords and flags are placeholders.

`makesense.htb` is the lab hostname. `<LAB_IP>`, `<WP_ADMIN_PASSWORD>`, and `<WALTER_PASSWORD>` stand for lab secrets.

## Confirm the surface

```text
22/tcp   open      ssh     OpenSSH 9.6p1 Ubuntu
80/tcp   filtered  http
443/tcp  open      https   Apache httpd 2.4.58
8001/tcp filtered  vcom-tunnel
```

The certificate and content point to `makesense.htb`. The site is WordPress with a custom `webagency` theme. Two scripts matter: `whisper-wrapper.js` embeds a symmetric `ENCRYPTION_KEY`, and page JS exposes `webagency_ajax` with `ajax_url`, a nonce, and theme/site URLs. Anyone who can read the public JS can encrypt payloads the server will accept for the voice workflow.

## Why the voice workflow is stored XSS

The contact form endpoint is unauthenticated (`action=submit_contact_form`) and returns a `post_id`. The frontend then posts encrypted transcription data with `action=save_voice_results`. Because the AES key is public, an attacker can encrypt JavaScript and store it against that submission.

An admin-side viewer hits `/wp-admin/edit.php?post_type=contact_submission`. When that view renders the stored payload, the browser runs the attacker’s script in the administrator origin. The notes’ first canary showed the admin location and a non-HttpOnly settings cookie; authentication cookies were HttpOnly, so the useful move was not theft but **authenticated admin requests from the XSS** (fetch `user-new.php`, extract `_wpnonce_create-user`, create an administrator).

After the bot processed the payload, login as the new administrator succeeded. From there a minimal plugin with `system($_REQUEST['cmd'])` executed as `uid=33(www-data)`.

## Password reuse to `walter`

WordPress here used SQLite under `wp-content/database/`. `wp-config.php` still defined:

```php
define( 'DB_USER', 'walter' );
define( 'DB_PASSWORD', '<WALTER_PASSWORD>' );
```

The same password authenticated SSH as the Linux user `walter`. That is a configuration smell: application database credentials reused as OS credentials. `id` after SSH should show the `walter` account; the user flag is available to that identity.

## Why the OCR service is root RCE

Local enumeration as `walter` finds a root-owned PHP built-in server:

```text
127.0.0.1:8001
php -S 127.0.0.1:8001 -t /root/ocr4/
```

Basic Auth accepts `walter:<WALTER_PASSWORD>`. The app OCRs canvas text and lets the operator save the result under a chosen `filename`. Saves normalize into `saved/` inside the document root. The notes found that **`.php` filenames are allowed**. Drawing an image whose OCR output is a short PHP `system(...)` snippet, saving it as `saved/rootread.php`, then requesting that path through the same Basic-Auth service executes the file as the PHP process user—root.

```bash
curl -u 'walter:<WALTER_PASSWORD>' \
  http://127.0.0.1:8001/saved/rootread.php
```

Success is a response body that is the root flag (redacted here), not the OCR HTML UI. Cleanup in the notes removed the temporary WordPress admin, the plugin, XSS submissions, and overwrote the planted PHP.

## Remediation and checks

Do not put encryption keys or long-lived nonces in public JavaScript for privileged workflows. Escape or sanitize stored contact fields in admin views; treat bot-rendered queues as XSS surfaces. Separate application DB passwords from OS accounts and rotate both after exposure. Run OCR helpers as an unprivileged user; reject executable extensions in save paths; serve `saved/` as static files without a PHP engine.

A retest should reject encrypted XSS payloads in the admin list, refuse the old WordPress admin and plugin, deny SSH with the old password, and refuse execution of `.php` under the OCR `saved/` tree.

## References

- Lab notes: `rstride/htb` `box/linux/medium/makesense/`
- [0xdf — HTB: MakeSense](https://0xdf.gitlab.io/2026/10/31/htb-makesense.html) (retirement date 31 Oct 2026)
