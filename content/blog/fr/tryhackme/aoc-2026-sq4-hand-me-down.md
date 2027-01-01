---
id: "THM-AOC26-SQ04"
title: "TryHackMe Advent of Cyber 2026 SQ4: Hand-Me-Down"
excerpt: "A Windows security review of a device health agent: sensitive crash dumps, user-controlled support settings, and privileged handle inheritance."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "WINDOWS", "MEDIUM"]
category: "WRITEUP"
platform: "TRYHACKME"
target_os: "WINDOWS"
difficulty: "MEDIUM"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

# TryHackMe Advent of Cyber 2026 Side Quest 4: Hand-Me-Down — Full Writeup

## Challenge Overview

**Side Quest 4** is **Hand-Me-Down**, rated **Medium**, worth **60 points**, and falls under **Windows Reverse Engineering & Privilege Escalation**. You are given RDP access as a standard, non-administrator user (`testuser`) on an isolated Windows jump box named `TBL-JUMP-01`. The task is to investigate a contractor's "Device Health" monitoring agent, recover its licence key, understand its actual behaviour, and ultimately escalate to **NT AUTHORITY\SYSTEM**.

The attack chain is: **Crash dump analysis → Licence key recovery → DLL reverse engineering → Debug switch activation → Handle inheritance exploitation → SYSTEM escalation**.

### Flag Summary

| # | Flag |
|---|---|
| User Flag (Licence Key) | `THM{cr4sh_dump5_n3v3r_f0rg3t}` |
| Root Flag | `THM{4_d00r_k3pt_0p3n_f0r_y}` |

Both flags are confirmed across multiple answer repositories.


## Phase 1: Environment and Initial Reconnaissance

The target machine is `TBL-JUMP-01`. The monitoring service is **`TimberlineDHS`**, a shared-process `svchost` service whose `ServiceDll` is `TimberlineHealthCore.dll`. The agent is called **Timberline Device Health Agent**.

The primary investigation directory is:

```text
C:\ProgramData\Timberline Systems\Device Health
```

Inside, there are two subdirectories: `crashdumps` and `logs`.

> **Gotcha**: Running `dir *.dmp` in the top-level directory returns nothing. The dump is one level down, inside the `crashdumps\` subfolder. Always recurse:

```powershell
Get-ChildItem "C:\ProgramData\Timberline Systems\Device Health" -Recurse -Filter *.dmp
```

A dump file such as `svchost.exe.4392.dmp` is discovered. This is the crash dump of the agent's `svchost.exe` host process, which runs as **SYSTEM**.


## Phase 2: Licence Key Recovery from the Crash Dump (User Flag)

### Why the Dump Matters

A Windows crash dump is a snapshot of process memory. It contains loaded module information, environment variables, application strings, and other process memory contents. The service is handed its licence key as an **environment variable**, and a full-memory minidump captures the process environment block verbatim.

### Extracting the Licence Key

Transfer the dump to your analysis machine (or the AttackBox) and extract the wide (UTF-16LE) strings. The intended tool is Sysinternals `strings`:

```powershell
strings64.exe -accepteula <dump>.dmp | findstr /i "TDHA_LICENCE_KEY"
```

The output reveals the environment variable **`TDHA_LICENCE_KEY`**, whose value is the licence key — and the **user flag**:

```text
THM{cr4sh_dump5_n3v3r_f0rg3t}
```

> **Gotcha**: Process environment blocks are UTF-16LE. If the string lands on an odd byte offset, a naïve Unicode decode misaligns and finds nothing. Decode with both alignments if the standard `strings -el` approach misses it. Alternatively, open the dump in WinDbg and dump the environment with `!peb`.


## Phase 3: Reverse Engineering the Monitoring Agent

The service DLL (`TimberlineHealthCore.dll`) is **ACL-locked on disk**, meaning standard users cannot read it directly. However, the DLL is **mapped inside the crash dump**, so it can be carved out from the dump for analysis.

### Key Findings from Reverse Engineering

Analysis of the carved DLL reveals the following behaviour:

1. **Debug Switch**: The agent checks for the existence of a specific marker file — **`TDHADEBUG.log`** — to determine whether to enable debug mode.
2. **Support Mode**: When the debug switch is present, the SYSTEM service enters "support mode." A leftover contractor note explains: enabling debug logging makes the agent "relaunch the tray in support mode so an engineer can work with the agent from the user's session".
3. **Handle Leak**: In support mode, the service spawns a **tray process** that runs in the user's session. Critically, the SYSTEM service holds a **Full-control handle (0x1fffff)** to a SYSTEM process and enables **handle inheritance** when spawning this tray process. The tray process, running as a standard user, **inherits this privileged handle**.


## Phase 4: Triggering Support Mode (Debug Switch)

### Locating the Writable Directory

The debug switch is a file-existence check: the service looks for `TDHADEBUG.log`. Standard users have **write permissions** to the `logs` directory under `C:\ProgramData\Timberline Systems\Device Health\logs\`.

### Creating the Switch File

Create the marker file:

```powershell
New-Item -Path "C:\ProgramData\Timberline Systems\Device Health\logs\TDHADEBUG.log" -ItemType File
```

Once this file exists, the SYSTEM service detects it and enters support mode. The tray menu now shows **Status: Support mode** and **Debug logging: On** — a standard user has just pushed a SYSTEM service onto a privileged code path.

> **Important**: Do not delete `TDHADEBUG.log` until the SYSTEM shell is obtained. Removing it may cause the debug mode to exit.


## Phase 5: Exploiting the Inherited SYSTEM Handle (Root Flag)

### Understanding the Leak

In support mode, the tray process (running as your standard user) now holds an **inherited Full-control handle** to a SYSTEM process — typically a `svchost.exe` running as `SYSTEM`. This handle was leaked because the privileged service enabled handle inheritance when spawning the tray.

### Duplicating the Handle

The exploitation path is **handle duplication**:

1. **Open the tray process** with `PROCESS_DUP_HANDLE` access.
2. **Brute-force the tray's handle table** using `DuplicateHandle` until you find the handle whose object is the SYSTEM `svchost.exe`.

Once the correct handle is identified, duplicate it with **full access** into your own process.

### Escalating to SYSTEM

With a full-control handle to a SYSTEM process, there are two primary escalation techniques:

- **Parent-Process Spoofing**: Use the duplicated handle as the parent process when creating a new `cmd.exe`. Windows copies the SYSTEM token from the parent process to the child, yielding a **SYSTEM shell**.
- **Remote-Thread Injection**: Inject a thread into the SYSTEM process using the duplicated handle.

The cleaner approach is parent-process spoofing.

### Root Flag

After obtaining a SYSTEM shell, the root flag is accessible:

```text
THM{4_d00r_k3pt_0p3n_f0r_y}
```


## Summary of Key Techniques

| Phase | Technique | Key Point |
|---|---|---|
| Recon | Recursive file search | Dump hidden in `crashdumps\` subfolder |
| Flag 1 | Crash dump analysis | Licence key in environment block (`TDHA_LICENCE_KEY`) |
| RE | DLL carving from dump | `TimberlineHealthCore.dll` is ACL-locked on disk but mapped in dump |
| RE | Debug switch discovery | `TDHADEBUG.log` file-existence check |
| Support mode | Marker file creation | Standard user writes to `logs\` directory |
| Leak | Handle inheritance | Tray process inherits Full-control handle to SYSTEM process |
| Exploitation | `DuplicateHandle` brute-force | Open tray with `PROCESS_DUP_HANDLE`, find SYSTEM handle |
| Flag 2 | Parent-process spoofing | Use SYSTEM handle as parent for a new process |

### Defensive Takeaways

The challenge highlights several Windows security lessons:

1. **Restrict crash dump access**: Dumps can contain sensitive memory artefacts, including environment variables and credentials.
2. **Apply strong ACLs**: Prevent standard users from reading or writing to service directories.
3. **Prevent debug functionality from being user-triggered**: Debug switches should not rely on file-existence checks in user-writable locations.
4. **Disable unnecessary handle inheritance**: Privileged services should not spawn child processes with handle inheritance enabled unless strictly required.
5. **Follow least privilege**: A SYSTEM service should never leak a full-control handle to a lower-privileged process.