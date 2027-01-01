---
id: "THM-AOC26-SQ03"
title: "TryHackMe Advent of Cyber 2026 SQ3: Doctors Orders"
excerpt: "A defensive analysis of the clinic scenario, connecting exposed account information, medical imaging metadata, and a privileged backup workflow."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "LINUX", "MEDIUM", "DICOM"]
category: "WRITEUP"
platform: "TRYHACKME"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## Scope and evidence

The third [Cypher Creek Side Quest](https://tryhackme.com/adventofcyber26/sidequest), **Doctors Orders**, centers on a clinic and a suspicious change in its operations. The supplied draft describes three connected weaknesses: account information exposed through public community services, unsafe processing of medical imaging metadata, and a privileged backup job that consumes files controlled by a less privileged account.

The draft cites another published walkthrough for its answers, but includes no original scan results, captured requests, lab files, or session transcript. Its claimed access and flags are therefore **not independently verified** here. This analysis omits identities, credentials, answers, and exploit instructions.

## Identity and application boundaries

Public posts can reveal account habits and operational context, but they do not prove a specific password or private message was obtained. In a real assessment, the evidence would need to show the authorized scope, the account actually accessed, and the minimum information necessary to support the finding. Reused credentials should be removed, affected sessions revoked, and login telemetry reviewed for cross-service attempts.

The clinic service reportedly accepts DICOM objects and uses a title during association. The draft says that one metadata value is later incorporated into a shell-backed operation. If so, data from a medical image has crossed from **descriptive content** into **executable control**. That is the root trust-boundary error; the exact text of an injected field is not needed to understand it. OWASP's [command injection defense guidance](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html) recommends avoiding shell calls when an application library can perform the operation and limiting the privileges of any process that must run.

## The privileged backup boundary

The draft also describes a scheduled backup with elevated privileges that reads names from a directory writable by the imaging service account. If a command-line tool can interpret those names as options, the backup job may give lower-trust filenames a higher-trust meaning. Review should focus on the **effective arguments** passed to the tool, the ownership and writability of the input directory, and the identity under which the job runs. Merely making the backup script root-owned does not protect it from malicious input in the directory it reads.

## Defensive checks

- Review what public community profiles reveal about account recovery, passwords, and internal service configuration.
- Use unique account secrets and rotate any credentials that may have been reused or disclosed.
- Treat every DICOM tag as untrusted data; avoid passing metadata through a shell and isolate the service account.
- Run backups with only the required permissions and pass an explicit, validated file list to the archiver.
- Retest with harmless malformed metadata and unusual filenames, verifying rejection and checking logs for unintended processes or file changes.

This post describes the reported mechanisms and review criteria. It does not establish that the supplied draft's full attack chain was reproduced by the author.
