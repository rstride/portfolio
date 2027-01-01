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

## The reported scenario

**Hand-Me-Down** is the fourth challenge in [TryHackMe's Cypher Creek series](https://tryhackme.com/adventofcyber26/sidequest). The author's draft describes a Windows jump box with a device health service and a tray application. Its central issue is a chain of trust decisions: diagnostic data is readable by a lower-privileged user, a support setting can be influenced from that user's context, and a privileged process reportedly passes sensitive access to its child.

No crash dump, service binary, access-control listing, or session transcript accompanied the draft. The claimed licence recovery and final SYSTEM access are **reported outcomes**, not independently verified ones. This article omits the licence value, flags, trigger filename, and exploitation procedure.

## Diagnostic data is sensitive data

A process dump may contain memory and environment details beyond the information needed for a bug report. The draft says this dump exposed a licence value and a mapped service module. The exact contents depend on the dump type and collection settings; a minidump is not guaranteed to include every memory region. Microsoft's [user-mode dump documentation](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/user-mode-dump-files) describes that variation, and its [password-handling guidance](https://learn.microsoft.com/en-us/windows/desktop/SecBP/handling-passwords) warns against letting secrets enter crash dumps.

The defensive boundary is access to the dump itself. Limit who can create, read, export, and retain service dumps. Treat existing dumps as potentially sensitive until reviewed, and rotate any credentials or licences shown to have been exposed.

## Support settings should not change privilege from a user-writable location

According to the draft, a user-writable location controls a diagnostic mode in a service running with elevated rights. A file's existence is a weak authorization check when an unprivileged user can create that file. Support behavior should be enabled through an authenticated administrative control, and its effects should be narrowly scoped and auditable. A tray application in a user session should remain isolated from the service's privileged resources.

## Check every inherited handle

The draft reports that the service starts a lower-privileged child with a process handle that has broad rights. Windows handles refer to objects with specific access rights; inheriting one can give a child access it could not obtain through a fresh open. Microsoft's [handle-inheritance documentation](https://learn.microsoft.com/en-us/windows/win32/sysinfo/handle-inheritance) explains the mechanism. Microsoft advises [turning inheritance off by default](https://learn.microsoft.com/en-us/windows/win32/procthread/creating-processes) and, when needed, explicitly listing only the handles the child requires.

The supplied notes propose a route from that handle to SYSTEM, but do not include a handle table, granted-rights evidence, or an observed child process. The precise privilege outcome should be verified before publication as a demonstrated result.

## Defensive verification

- Confirm ordinary users cannot read service dumps or modify support-mode controls.
- Remove secrets from process environments where possible and review dump retention and access logs.
- Start the tray with handle inheritance disabled, or with a minimal explicit allowlist.
- Inspect the child process's effective token and inherited handles under a low-privilege test account.
- Confirm that disabling support mode does not leave privileged resources open in a user session.

The challenge-specific behavior above comes from the supplied draft. The Microsoft references support the general Windows mechanisms and mitigations.
