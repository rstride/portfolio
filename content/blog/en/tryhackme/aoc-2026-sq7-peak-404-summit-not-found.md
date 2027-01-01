---
id: "THM-AOC26-SQ07"
title: "TryHackMe Advent of Cyber 2026 SQ7: Peak 404 - Summit Not Found"
excerpt: "An analysis of a staged two-route challenge, focusing on identity, data validation, race conditions, and how to prove each access boundary."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "HARD", "WEB", "RACE-CONDITIONS"]
category: "WRITEUP"
platform: "TRYHACKME"
difficulty: "HARD"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

**Side Quest 7: Peak 404 — Summit Not Found** is a **Hard** boot2root challenge worth **90 points**. The scenario is built around two interdependent climbing routes — **RED** (weather and telemetry sensors) and **BLUE** (route planning and beacon aiming) — that must repeatedly trade secrets with each other to advance. The final objective is to reach the **Summit** and light the **Aurora Beacon** through a two-key **Key Lock** mechanism.

The room contains **7 flags**, corresponding to the stages described below. Many services are **stage-gated**: new ports only open after you redeem the permit or complete the checkpoint from the previous stage. A full port scan must therefore be re-run after every significant step.

### Flag Summary

| # | Stage | Flag |
|---|---|---|
| 1 | Base RED Permit | `THM{peak404_base_red_9de94c726419}` |
| 2 | Base BLUE Permit | `THM{peak404_base_blue_c1d196d682ce}` |
| 3 | Camp RED | `THM{peak404_camp_red_6cdb89b25060}` |
| 4 | Camp BLUE | `THM{peak404_camp_blue_3485b9722120}` |
| 5 | Engineer RED (High Camp) | `THM{peak404_red_rope_engineer_cb5df9b32072}` |
| 6 | Engineer BLUE (High Camp) | `THM{peak404_blue_rope_engineer_e38359c97d46}` |
| 7 | Summit (Twin Anchor Released) | `THM{peak404_twin_anchor_released_82f673c3aa20}` |

These flags are confirmed in the collected answer repository.


## Phase 1: Reconnaissance and the Permit System

### Initial Access

The challenge provides shared **guest** credentials for the intranet service on **port 8080**:

```text
Username: guest
Password: summit-guest
```

A separate **Permit Office** runs on **port 8443**. This is the stage-gate mechanism: submitting a valid permit token to its `/redeem` endpoint unlocks the corresponding path.

### Redeeming Permits

The base permits are hidden inside **PNG files** accessible through the environment. After downloading them, inspect the binary files for embedded flag-like strings:

```bash
grep -a -o 'THM{[^}]*}' *.png
```

The two tokens correspond to the **RED** and **BLUE** base permits. Submit each to the Permit Office:

```bash
curl --get --data-urlencode "token=THM{peak404_base_red_9de94c726419}" http://TARGET_IP:8443/redeem
curl --get --data-urlencode "token=THM{peak404_base_blue_c1d196d682ce}" http://TARGET_IP:8443/redeem
```

After both are redeemed, the base paths become available. Re-scan the target to discover the newly opened service ports for Camp RED and Camp BLUE.


## Phase 2: Base BLUE — MD5 Length Extension

The BLUE intranet uses a session cookie structured as:

```text
sid=<ID>&user=guest&role=viewer
```

Its integrity is protected by a MAC computed as **`MD5(secret || payload)`** — a **secret-prefix construction** that is vulnerable to **length extension** attacks.

By appending `&role=quartermaster` to the original payload and computing the extended MD5 hash (testing candidate secret lengths until the server accepts the signature), the session is escalated to the **quartermaster** role. The successful secret length is **16 bytes**.

The `/quartermaster` page returns a **PNG image containing additional data after its `IEND` marker**. This is the classic "data after PNG" hiding technique. Extracting the appended bytes reveals the **Base BLUE permit token**.


## Phase 3: Base RED — Unicode Identity Collision

Access control on the RED path is based on **account identity**, not role. Simply changing the `role` parameter in the cookie does not work.

The Permit Office registration and authentication logic handle **Unicode normalization inconsistently**. Registering an account with a visually identical **full-width Unicode homoglyph** of a privileged username causes an **identity collision** with the legitimate account:

```text
expedition.lead
ｅｘｐｅｄｉｔｉｏｎ.ｌｅａｄ
```

Registration stores the raw bytes, while authentication normalizes the input (or vice versa). The colliding identity exposes the restricted **RED incident reports**, from which the **Base RED permit token** is obtained.

An undocumented endpoint, `POST /mode` with `mode=solo`, may need to be called to enable solo progression and permit redemption for the RED path.


## Phase 4: Camp BLUE — Blind SQL Injection

The BLUE route planner service becomes available after redeeming the Level 1 permit. Enumerating its API through `/docs` reveals the attack surface, and a path traversal issue (`?dir=..`) exposes the existence of `permit-l2-blue.png`.

The primary vulnerability is **blind SQL injection** in the **GPX aggregator**. Waypoint names are inserted directly into SQL queries without parameterization. The application returns different status codes depending on whether a condition is true or false, creating a **Boolean oracle**:

| Payload | Response |
|---|---|
| `x' OR 1=1 --` | indexed |
| `x' AND '1'='2` | no match |
| `a'b` | failed |

Because the aggregator processes uploads on a **timed cycle**, approximately **120 probes** are grouped into each GPX upload. This allows the database schema to be extracted and the **station serial** and **enrollment secret fragment** to be retrieved from the `stations` table. These values are **required for the RED path** — this is the first major cross-path trade.


## Phase 5: Camp RED — MST1 Binary Protocol, Integer Truncation, and Heap Disclosure

Camp RED exposes two services:

| Port | Service | Purpose |
|---|---|---|
| 9100 | Sensor service | Custom binary protocol (**MST1**) |
| 9101 | Admin service | Line-based administrative commands |

### Understanding the MST1 Protocol

The sensor service speaks a custom binary protocol. Its banner provides the **specification** and a **sample packet capture**. A `SHARE` operation (operation code `0x04` with an empty payload) returns the protocol documentation. A payload beginning with `p` returns a sample packet capture.

The MST1 header is **12 bytes**: magic, op, flags, payload length, sample count, and station.

### Integer Truncation and Heap Disclosure

The protocol implementation contains a **16-bit integer truncation** bug. When a **signed 16-bit value** is parsed, it can be truncated to a **negative** value, causing the service to return a **heap buffer** instead of the expected data. This is the **heap disclosure** primitive.

The leaked heap memory contains the **enrollment secret** — the value that BLUE extracted from its SQL injection was the **station serial**, and RED's heap leak supplies the **secret**. Together they complete the enrollment material needed for the admin interface.

### Enrolling at Camp RED

The admin interface on port 9101 requires enrollment before accepting commands. The enrollment material includes:

- **Station serial**: `4291` (obtained from BLUE's SQL injection)
- **Enrollment secret**: obtained from the heap disclosure
- **Authentication token**: an **HMAC-SHA256** digest computed using the enrollment secret as the ASCII key and the **station label** from the protocol documentation as the message

```python
import hmac, hashlib

secret = "ENROLLMENT_SECRET"
station_label = "STATION_LABEL"

token = hmac.new(secret.encode(), station_label.encode(), hashlib.sha256).hexdigest()
```

The enrollment command format is:

```text
ENROLL 4291 <HMAC_TOKEN>
```

After successful enrollment, the `DIAG` command returns **Base64-encoded PNG data**. Decoding it produces a diagnostic image, and inspecting its strings reveals the **Camp RED flag**.


## Phase 6: High Camp BLUE — PID-Reuse Race Against a Unix-Socket Daemon

The High Camp BLUE stage involves **privilege escalation through a race condition**. The target is a **Unix-socket daemon** that authenticates clients based on a **PID** or process identity. By winning a **PID-reuse race** — causing the daemon to associate a stale or recycled PID with a privileged client — it is possible to inherit elevated access to the socket daemon.

The specific technique involves timing the daemon's **credential lookup** against process lifecycle events so that a low-privileged process is validated as a privileged one. Once the socket daemon is accessed with the correct identity, it exposes the **Engineer BLUE flag**.


## Phase 7: High Camp RED — Signed-Config Include and `.norm` Symlink Abuse

The High Camp RED privilege escalation combines two weaknesses in a **signed-configuration** workflow:

1. **Signed-config include**: The configuration system accepts a **signed config file**, but does not adequately restrict the **include paths** referenced within it. By crafting a signed configuration that includes a **user-controlled `.norm` file**, arbitrary configuration directives can be injected.
2. **`.norm` symlink abuse**: The `.norm` normalization process follows **symlinks** without validating the target. A symlink pointing to a privileged file allows the normalization routine (which runs with elevated privileges) to read or modify that file, leading to **Engineer RED** access.

This is a **TOCTOU / symlink** class vulnerability: the privileged process checks one path and then operates on another, and a symlink placed at the right moment redirects the operation.


## Phase 8: Summit — Two-Key Key Lock and UAF

### The Key Lock

The Summit is protected by a **Key Lock** that requires **two independent keys** — one from the RED path and one from the BLUE path. Neither path alone can open it. In a **solo run**, the player must complete both paths and coordinate both keys at the lock.

### Use-After-Free (UAF)

The Summit service contains a **Use-After-Free** vulnerability in its **memory management**. A UAF occurs when a program continues to use a memory region after it has been freed. In this context, the freed memory can be **reallocated** with attacker-controlled data, corrupting the object that the service still references.

By exploiting the UAF — for example, by freeing an object and then reclaiming its memory with a controlled payload — the Key Lock's validation logic can be influenced or bypassed. The two-key coordination is the intended path, but the UAF provides the memory-corruption primitive that makes the final step possible.

### Final Flag

After the Key Lock is satisfied, the Summit checkpoint completes and the **final flag** is released:

```text
THM{peak404_twin_anchor_released_82f673c3aa20}
```


## Complete Attack Chain Summary

| Phase | Path | Vulnerability | Key Technique |
|---|---|---|---|
| Base Permit | Both | Information hiding | `grep` on PNGs for `THM{...}` |
| Base BLUE | BLUE | MD5 length extension | Secret-prefix MAC forgery → `role=quartermaster` |
| Base RED | RED | Unicode identity collision | Full-width homoglyph registration |
| Camp BLUE | BLUE | Blind SQL injection | Boolean oracle via GPX waypoint names |
| Camp RED | RED | Integer truncation + heap leak | 16-bit signed truncation → heap disclosure → HMAC enrollment |
| High Camp BLUE | BLUE | PID-reuse race | Unix-socket daemon credential race |
| High Camp RED | RED | Signed-config include + symlink | `.norm` symlink → privileged file access |
| Summit | Both | Two-key Key Lock + UAF | Cross-path key coordination + memory corruption |

### Defensive Takeaways

- **MD5 secret-prefix MACs are broken**: Use HMAC with a strong hash, or better, a modern authenticated encryption scheme. Never use `hash(secret || message)` for integrity.
- **Unicode normalization must be consistent**: Registration and authentication must apply the same normalization and encoding rules to usernames. Otherwise, visually identical accounts collide.
- **Blind SQLi is still SQLi**: Parameterized queries are mandatory. Blind injection can extract an entire database through side channels.
- **Memory-safety matters even in protocol parsers**: Integer truncation in a binary protocol parser can turn a simple bounds check into a heap disclosure primitive.
- **Race conditions are security bugs**: PID-reuse races and symlink TOCTOU attacks are exploitable when privileged processes trust stale or unvalidated state.
- **Use-after-free leads to control**: Modern mitigations (safe memory reclamation, pointer authentication where available) exist precisely because UAF is a reliable path to compromise.