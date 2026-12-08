---
id: "HTB-2026-REACTOR"
title: "HTB Reactor Writeup: React2Shell (Easy Linux)"
seoTitle: "HTB Reactor Writeup: React2Shell"
seoDescription: "HTB Reactor (reactor.htb) writeup, Easy Linux: React2Shell (CVE-2025-55182) RCE on Next.js, a cracked DB hash for SSH, then the Node inspector to root."
excerpt: "HTB Reactor (reactor.htb) writeup, Easy Linux: React2Shell (CVE-2025-55182) RCE on Next.js, a cracked DB hash for SSH, then the Node inspector to root."
date: "2026-12-08"
updated: "2026-12-08"
retired: "2026-10-03"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "EASY", "NEXTJS", "REACT2SHELL", "CVE-2025-55182", "NODE-INSPECTOR"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "EASY"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Route through the machine

The chain in the lab notes is **Next.js / React Server Components fingerprint → React2Shell (CVE-2025-55182) as `node` → SQLite password hash for `engineer` → SSH → root Node process with `--inspect` on localhost → Chrome DevTools Protocol evaluation as root**. Alternate public paths that skip the user stage are not used here.

`<LAB_IP>` is the VPN address for a session. Database hashes, the cracked password, WebSocket debugger IDs, and flags are redacted.

## Confirm the surface

A TCP inventory shows only SSH and the application:

```text
22/tcp   open  ssh   OpenSSH 9.6p1 Ubuntu
3000/tcp open  http  Next.js application
```

The page presents as ReactorWatch / Core Monitoring System. Response headers include `X-Powered-By: Next.js` and a `Vary` list that mentions RSC / Next Router fields. The HTML also embeds React Flight data through `self.__next_f`, which marks an App Router / React Server Components deployment rather than a static-only SPA.

Client bundles under `/_next/static/...` expose exact versions:

```text
window.next={version:"15.0.3",appDir:!0}
t.version="19.0.0-rc-66855b96-20241106"
```

That combination matters because React2Shell affects vulnerable React Server Components stacks. Next.js `15.0.3` sits in the vulnerable `15.0.x` range; the fixed line in that series is `15.0.5`. Framework banners alone are weak evidence; the bundle strings choose a realistic CVE instead of guessing from “Node” or “React”.

## Why React2Shell yields code execution

CVE-2025-55182 (React2Shell) is a pre-authentication flaw where React Server Components unsafely deserialize payloads on Server Function endpoints. Downstream Next.js tracking includes CVE-2025-66478. Production Next.js often collapses server errors into opaque digests, so a useful proof places command output in a redirect-style response header (base64 in `x-action-redirect`) rather than hoping for a verbose `500` body.

The notes record a working redirect-exfil helper against the lab listener:

```bash
./exploit-redirect.sh http://<LAB_IP>:3000 id
```

```text
uid=999(node) gid=988(node) groups=988(node)
```

That proves process identity `node`, not yet an interactive Unix login. Early malformed probes that only return `text/x-component` digests show the parser is reachable without proving a useful sink; treat identity from a controlled command as the success criterion.

## Turn RCE into an SSH user

From the `node` context, environment and application files under `/opt/reactor-app` are readable. Notes show `DB_PATH=/opt/reactor-app/reactor.db` (SQLite) and other app secrets that must stay redacted in public posts. Dumping the `users` table yields MD5-looking password digests for `admin` and `engineer`.

Crack offline as Raw-MD5:

```bash
john --format=Raw-MD5 --wordlist=/usr/share/wordlists/rockyou.txt users-md5.hashes
```

The notes recover password `<ENGINEER_PASSWORD>` for `engineer`. SSH with that credential succeeds:

```bash
ssh engineer@<LAB_IP>
```

`id` should show uid 1000 (`engineer`). Reading `user.txt` is optional confirmation of the same identity.

## Why the Node inspector is root

`sudo -l` is denied for `engineer`. Group membership includes `adm` (and an `lxd` group that is not useful here: `/usr/sbin/lxc` is only Ubuntu’s on-demand snap installer stub). Membership in `adm` allows reading logs and many systemd unit files. Grepping readable units finds:

```ini
# /etc/systemd/system/uptime-monitor.service
User=root
ExecStart=/usr/bin/node --inspect=127.0.0.1:9229 /opt/uptime-monitor/worker.js
```

`--inspect` opens the Node debugger. Anyone who can speak the Chrome DevTools Protocol to that listener can evaluate JavaScript inside the target process. Because the process runs as root, that evaluation inherits root.

From the SSH session:

```bash
curl http://127.0.0.1:9229/json/list
```

The JSON includes a `webSocketDebuggerUrl` on `127.0.0.1:9229`. Connecting and sending a `Runtime.evaluate` request that runs something equivalent to `require('child_process').execSync('id').toString()` returns `uid=0(root)`. Public writeups also show driving the same endpoint with a CLI `node` client; the notes path uses the WebSocket CDP call.

## Remediation and checks

Patch React / Next.js past the React2Shell fixed releases and rebuild so client bundles no longer advertise vulnerable versions. Keep application databases and `.env` files out of reach of the web process identity where possible, and rotate any password that lived as a weak MD5. Never start production Node as root with `--inspect` bound where untrusted local users can connect; if debugging is required, gate it with authentication, bind to a private debug socket, and drop privileges.

A retest should refuse unauthenticated RSC deserialization abuse, reject the old `engineer` password, and show that no root Node inspector listens on a local port reachable by ordinary users.

## References

- Lab notes: `rstride/htb` `box/linux/easy/reactor/`
- [0xdf — HTB: Reactor](https://0xdf.gitlab.io/2026/10/03/htb-reactor.html) (retirement 03 Oct 2026; CVE context)
