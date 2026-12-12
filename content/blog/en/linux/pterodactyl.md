---
id: "HTB-2026-PTERODACTYL"
title: "HTB Pterodactyl Writeup: Panel LFI to Root (Medium Linux)"
seoTitle: "HTB Pterodactyl Writeup: Panel LFI to Root"
seoDescription: "HTB Pterodactyl (pterodactyl.htb) writeup, Medium Linux: Pterodactyl Panel LFI (CVE-2025-49132) to RCE via pearcmd, then CVE-2025-6018 and CVE-2025-6019."
excerpt: "HTB Pterodactyl (pterodactyl.htb) writeup, Medium Linux: Pterodactyl Panel LFI (CVE-2025-49132) to RCE via pearcmd, then CVE-2025-6018 and CVE-2025-6019."
date: "2026-02-07"
updated: "2026-12-08"
retired: "2026-05-16"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "MEDIUM", "PTERODACTYL", "CVE-2025-49132", "CVE-2025-6018", "CVE-2025-6019", "PEARCMD", "POLKIT", "UDISKS"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Route through the machine

The chain in the lab notes is **Minecraft community site → Pterodactyl Panel locale LFI (CVE-2025-49132) → PEAR `pearcmd` write → webshell as `wwwrun` → MariaDB user hashes → SSH as `phileasfogg3` → PAM seat spoof (CVE-2025-6018) → udisks/libblockdev XFS resize race (CVE-2025-6019) → root**. Other public routes after the same Polkit bypass (for example a LoopSetup FD leak, or kernel page-cache LPEs) are not used here.

`pterodactyl.htb` and `panel.pterodactyl.htb` are the lab hostnames. `<LAB_IP>` is the VPN address for a session. Placeholders such as `<DB_PASSWORD>` and `<USER_PASSWORD>` stand for secrets recovered in the lab. Flags and password hashes are omitted.

## Confirm the surface

A TCP inventory shows SSH and HTTP. The site presents as a Minecraft community portal and redirects bare IP requests to `pterodactyl.htb`. Subdomain discovery matters: a Host-header bruteforce against the lab IP finds `panel.pterodactyl.htb`, which serves the management UI ([0xdf, HTB: Pterodactyl](https://0xdf.gitlab.io/2026/05/16/htb-pterodactyl.html)).

```bash
echo '<LAB_IP> pterodactyl.htb panel.pterodactyl.htb' | sudo tee -a /etc/hosts
```

The community site's `/changelog.txt` states that **Pterodactyl Panel v1.11.10** was installed, MariaDB backs it, PHP-PEAR is enabled, and a temporary `phpinfo()` endpoint exists. Those three facts choose the CVE and the LFI-to-RCE bridge: the panel version sits before the 1.11.11 fix for the locale bug, and PEAR ships a `.php` CLI entry point that the constrained LFI can include.

## Why the locale endpoint is a PHP include

CVE-2025-49132 affects the unauthenticated `/locales/locale.json` route. Query parameters `locale` and `namespace` are concatenated into a filesystem path for a language file, and the loader appends `.php`. In vulnerable builds the parameters are not restricted to safe characters, so `../` sequences leave the languages tree. The useful primitive is therefore **include of an arbitrary `.php` file**, not a free-form text file read: `/etc/passwd` will not load, but Laravel PHP configs and PEAR scripts will.

A helper that splits a target path into traversal (`locale`) and basename (`namespace`) is enough to probe. Reading the database config is the first useful include:

```bash
curl -s 'http://panel.pterodactyl.htb/locales/locale.json?locale=../../config&namespace=database'
```

The notes recover MySQL credentials for database `panel`: user `pterodactyl` and password `<DB_PASSWORD>`. Those credentials do not open SSH from outside; they become useful once code execution exists on the host.

## Turn include into write-and-execute

Because the LFI only includes `.php` files, the foothold needs a way to **create** a PHP file under an attacker-chosen path. PEAR's `pearcmd.php` is a CLI front-end that still parses `argv`-style arguments when PHP runs it with `register_argc_argv` semantics. Included through the locale bug, extra query parameters are interpreted as PEAR commands. The classic `config-create` flow writes attacker-controlled content into a new "config" file; putting short-open-tag PHP in that content and pointing the destination at `/tmp/shell.php` drops a webshell on disk.

On this host the PEAR tree is under `/usr/share/php/PEAR` (confirm with `phpinfo` if present). A request shaped like the public pearcmd pattern creates the file; a second locale request includes `/tmp/shell.php` and runs commands as the panel worker (`wwwrun`). The notes stabilize that foothold with a named pipe (`mkfifo`) reverse shell rather than a one-shot `system()` call. From that shell, local MySQL answers with the panel password recovered earlier:

```bash
mysql -u pterodactyl -p'<DB_PASSWORD>' -h 127.0.0.1 panel \
  -e "SELECT username, password FROM users;"
```

The notes dump bcrypt hashes for `headmonitor` and `phileasfogg3`. Offline cracking with mode 3200 against `rockyou.txt` recovers `<USER_PASSWORD>` for `phileasfogg3`. That password is reused for the OS account, so SSH (or `su` from the webshell) yields a normal login:

```bash
ssh phileasfogg3@pterodactyl.htb
```

`sudo -l` for this user is not a free root path; the mail spool instead hints at unusual `udisksd` activity, which points at removable-media / loop-device privilege boundaries rather than a sudo misconfiguration.

## Why two environment variables unlock Polkit

Polkit's `allow_active` rules treat a **physically present console session** differently from a remote SSH session. Session managers expose that distinction through XDG session properties. In particular, **`XDG_SEAT`** names the seat (local consoles are typically `seat0`) and **`XDG_VTNR`** names the virtual terminal. When those properties say "seat 0, VT 1", checks such as `org.freedesktop.udisks2.loop-setup` can succeed for an otherwise unprivileged user.

CVE-2025-6018 is the pam-config / PAM environment class of bug that lets a user influence those properties through `~/.pam_environment`, which PAM can load on the next authentication. The **variable names must be exactly** what the session stack and Polkit expect. The working form, verified against the public writeup of this machine ([0xdf](https://0xdf.gitlab.io/2026/05/16/htb-pterodactyl.html)) and chosen over a mistyped draft in the lab notes, is:

```bash
printf '%s\n' 'XDG_SEAT=seat0' 'XDG_VTNR=1' > ~/.pam_environment
```

Log out and open a new SSH session so PAM reloads the file. `env | grep XDG_` should show `XDG_SEAT=seat0` and `XDG_VTNR=1`. A line that invents names such as `XDG SEAT OVERRIDE` is just an unused environment entry: it never participates in the seat/session check, so Polkit still treats the session as inactive for `allow_active` actions. Confirm the bypass before touching disks:

```bash
pkcheck --action-id org.freedesktop.udisks2.loop-setup --process $$ && echo POLKIT_OK
```

`POLKIT_OK` means loop setup is now reachable without an admin authentication prompt.

## Why the XFS resize path is root

CVE-2025-6019 sits in how **libblockdev** helps **udisks** resize filesystems. A normal `udisksctl mount` of a user-supplied image applies `nosuid,nodev`, which neutralizes a planted setuid binary. The resize path is different: libblockdev mounts the filesystem briefly under a temporary directory such as `/tmp/blockdev.XXXXXX` **without** those safety flags while resize tooling runs. For that window, a setuid-root helper on the image is executable as root.

Build an XFS image offline that contains a helper owned by root with the setuid bit (the notes use a small static binary with a constructor that execs a shell; copying the target's `/usr/bin/bash` and marking it setuid works the same way). Transfer the image to the host, then:

```bash
udisksctl loop-setup -f /tmp/payload.img
# note the /dev/loopN returned
```

In one session, watch for the temporary mount and run the helper as soon as it appears:

```bash
while true; do
  for d in /tmp/blockdev.*; do
    [ -x "$d/xpl" ] && "$d/xpl" 2>/dev/null && break 2
  done
done
```

In another session, trigger the resize (size `0` means "probe / current" in the D-Bus API used here):

```bash
gdbus call --system \
  --dest org.freedesktop.UDisks2 \
  --object-path /org/freedesktop/UDisks2/block_devices/loop0 \
  --method org.freedesktop.UDisks2.Filesystem.Resize 0 '{}'
```

When the race hits, the helper runs with euid 0. From there, persist a setuid shell under `/tmp` if the temporary mount disappears quickly, then read root-only material as needed. Flags are omitted.

## Remediation and checks

Upgrade Pterodactyl Panel past 1.11.10 (fixed line 1.11.11 for CVE-2025-49132). Treat `locale` and `namespace` as strict identifiers, not path fragments. Remove PEAR from any host that still serves PHP to the network, and delete temporary `phpinfo` endpoints. Rotate the panel database password and any OS password that reused an application hash.

For the privilege chain, patch the pam-config / PAM environment issue tracked as CVE-2025-6018 so unprivileged `~/.pam_environment` cannot mint a trusted seat/VT identity. Separately patch libblockdev/udisks for CVE-2025-6019: every privileged mount used for resize or probe must inherit the same `nosuid,nodev` policy as the user-visible mount path. Closing only one of the two CVEs is not enough—without the Polkit bypass, loop setup stays blocked; without the unsafe resize mount, a setuid payload on a loop image stays inert under `nosuid`.

A retest should refuse locale traversal outside the languages tree, refuse pearcmd-driven writes, show that SSH sessions without a real console seat fail `pkcheck` for `loop-setup`, and show that resize no longer exposes a setuid-capable temporary mount.

## References

- Lab notes: `rstride/htb` `box/linux/medium/pterodactyl/`
- [0xdf — HTB: Pterodactyl](https://0xdf.gitlab.io/2026/05/16/htb-pterodactyl.html) (retired 16 May 2026; panel subdomain, pearcmd path, PAM variable names, resize race detail)
- [NVD — CVE-2025-49132](https://nvd.nist.gov/vuln/detail/CVE-2025-49132)
- [CVE-2025-6018 / CVE-2025-6019 PoC reference cited in notes](https://github.com/MichaelVenturella/CVE-2025-6018-6019-PoC)
