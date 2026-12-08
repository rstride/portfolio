---
id: "HTB-2026-DEVAREA"
title: "HTB DevArea Writeup: CXF SSRF, Hoverfly RCE (Medium Linux)"
seoTitle: "HTB DevArea Writeup: CXF SSRF, Hoverfly RCE"
seoDescription: "HTB DevArea (devarea.htb) writeup, Medium Linux: Apache CXF SSRF (CVE-2022-46364), Hoverfly RCE (CVE-2025-54123), then a sudo shebang abuse to root."
excerpt: "HTB DevArea (devarea.htb) writeup, Medium Linux: Apache CXF SSRF (CVE-2022-46364), Hoverfly RCE (CVE-2025-54123), then a sudo shebang abuse to root."
date: "2026-12-08"
updated: "2026-12-08"
retired: "2026-07-04"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "MEDIUM", "APACHE-CXF", "HOVERFLY", "CVE-2022-46364", "CVE-2025-54123", "SUDO"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Route through the machine

The chain recorded in the lab notes is **anonymous FTP JAR → Apache CXF MTOM/XOP file read (CVE-2022-46364) → Hoverfly credentials → Hoverfly middleware RCE (CVE-2025-54123) as `dev_ryan` → world-writable `/usr/bin/bash` plus sudo on `/opt/syswatch/syswatch.sh` → root via shebang**. Other public solutions reach root a different way (forged SysWatch session and a symlink-check bypass); that path is not used here.

`devarea.htb` is the lab hostname. `<LAB_IP>`, `<HOVERFLY_PASSWORD>`, and `<TOKEN>` stand for session secrets. Flags are omitted.

## Confirm the surface

| Port | Service | Version |
|------|---------|---------|
| 21 | FTP | vsftpd 3.0.5 (anonymous enabled) |
| 22 | SSH | OpenSSH 9.6p1 |
| 80 | HTTP | Apache 2.4.58 → `devarea.htb` |
| 8080 | HTTP | Jetty 9.4.27 — CXF SOAP at `/employeeservice` |
| 8500 | Hoverfly proxy | Basic Auth (407) |
| 8888 | Hoverfly dashboard | |

```bash
echo '<LAB_IP> devarea.htb' | sudo tee -a /etc/hosts
```

Anonymous FTP lists `/pub/employee-service.jar`. Offline analysis in the notes shows **Apache CXF 3.2.14** with JAXB and Aegis databinding — the build associated with CVE-2022-46364.

## Why MTOM/XOP is a local file read

CVE-2022-46364 covers Apache CXF resolving `xop:Include` URIs while processing MTOM attachments, before safe unmarshalling confines the content. A `file:///` href therefore becomes a server-side read of an arbitrary local path, subject to the Java process identity and any systemd path restrictions on that unit.

A request shape from the notes embeds:

```xml
<xop:Include xmlns:xop="http://www.w3.org/2004/08/xop/include"
  href="file:///etc/systemd/system/hoverfly.service"/>
```

Success is SOAP/response content that includes the file body rather than a generic fault. The notes recover `/etc/passwd` (confirming user `dev_ryan`) and the Hoverfly unit file, which embeds dashboard admin credentials `admin:<HOVERFLY_PASSWORD>`. Those credentials unlock the authenticated Hoverfly API on port 8888.

## Why Hoverfly middleware is RCE as `dev_ryan`

Authenticated Hoverfly admins can configure a **middleware** binary and script. Hoverfly writes the script and executes `binary` against it when handling traffic — effectively arbitrary command execution as the Hoverfly process user. Public trackers describe this class of issue as CVE-2025-54123 ([0xdf, HTB: DevArea](https://0xdf.gitlab.io/2026/07/04/htb-devarea.html)).

```bash
curl -X PUT http://devarea.htb:8888/api/v2/hoverfly/middleware \
  -H "Authorization: Bearer <TOKEN>" \
  -H 'Content-Type: application/json' \
  -d '{"binary":"bash","script":"#!/bin/bash\nread line\nid 1>&2"}'
```

Prove the identity with `id` (notes: `dev_ryan`). The notes also pull `/home/dev_ryan/.ssh/id_rsa` through the same RCE for SSH persistence. The CXF service unit’s `InaccessiblePaths` blocked some sensitive reads from the SOAP worker; Hoverfly’s middleware was not under those restrictions, which is why user-flag and home material became available here rather than through the earlier file read alone.

## Why a writable bash plus sudo syswatch is root

```bash
sudo -l
```

The notes show a NOPASSWD grant on `/opt/syswatch/syswatch.sh`. That script begins with `#!/bin/bash`. On Unix, when the kernel executes a script, it runs the interpreter named in the shebang **as the same privileged process** that was started (here, root via sudo). Separately, `/usr/bin/bash` is **world-writable** for `dev_ryan`.

Therefore:

1. Replace `/usr/bin/bash` with a small script whose first line is a working interpreter shebang (for example `#!/usr/bin/dash`) and whose body performs the root action (notes: copy `/root/root.txt` to a world-readable path under `/tmp`). The planted file must remain a valid executable — a truncated zero-byte binary will break every bash shebang on the host.
2. Run exactly:

```bash
sudo /opt/syswatch/syswatch.sh help
```

The kernel opens `syswatch.sh`, sees `#!/bin/bash`, and executes the planted `/usr/bin/bash` content as root. Reading the copied file as `dev_ryan` confirms the root flag.

Encoding the payload (notes used base64 through the Hoverfly JSON API) avoids quoting failures when writing the script remotely. Restore a legitimate bash package afterward in any real engagement; the lab only needs the overwrite long enough to trigger sudo once.

## Remediation and checks

Upgrade CXF past the fixed releases for CVE-2022-46364; disable or strictly confine MTOM URI resolution. Rotate Hoverfly credentials that lived in unit files; patch or disable middleware that runs attacker-supplied binaries (CVE-2025-54123). Never leave `/usr/bin/bash` world-writable; package integrity tools should alert on interpreter replacement. Replace `NOPASSWD` on `syswatch.sh` with a narrow helper that does not invoke a user-writable interpreter path.

A retest should refuse `file:///` includes, reject the old Hoverfly password, deny middleware command execution, show correct modes on `/usr/bin/bash`, and remove or confine the sudo rule.

## References

- Lab notes: `rstride/htb` `box/linux/medium/devarea/`
- [0xdf — HTB: DevArea](https://0xdf.gitlab.io/2026/07/04/htb-devarea.html) (retirement date 04 Jul 2026; alternate root route)
- CVE-2022-46364 (Apache CXF MTOM/XOP SSRF)
- CVE-2025-54123 (Hoverfly middleware command execution)
