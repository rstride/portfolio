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

## A staged challenge with two paths

**Peak 404 - Summit Not Found** is the seventh [Cypher Creek Side Quest](https://tryhackme.com/adventofcyber26/sidequest). The author's draft describes two routes that exchange information and unlock later services as checkpoints are completed. In such a staged environment, a scan is a snapshot of the current state; a later checkpoint can change what is reachable. A writeup should therefore identify **when** each observation was made, not present every service as initially exposed.

The draft contains no original packet capture, server response, source file, memory record, or session transcript. Its claimed weaknesses and final outcome are **reported**, not independently reproduced. This analysis omits permits, flags, credentials, payloads, and exploit procedures.

## The identity and data boundaries

The notes report an integrity check built from a hash of a secret followed by data, rather than a proper message authentication construction. A homegrown check can fail when an attacker controls serialized fields. The defensive question is whether every authorization-relevant field is authenticated with a standard construction and then parsed unambiguously.

The draft also describes inconsistent Unicode handling between registration and login. If the two steps treat equivalent spellings differently, an account namespace can collide with a privileged identity. Identity normalization must be specified once and applied before uniqueness checks and authentication, with tests for visually similar and equivalent forms.

On a later route, the notes describe waypoint data changing the structure of a database query. The [OWASP SQL injection guide](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet) recommends separating the query from its values through parameter binding. A different service reportedly has an integer conversion error that exposes memory. That claim would require a controlled input and a captured response showing out-of-bounds data; protocol labels alone do not prove it.

## State and lifetime boundaries

The high-camp stages in the draft involve identity checks against short-lived processes and filesystem paths whose targets can change. Both are lifetime problems: a check must remain valid when the protected operation occurs. [CWE-367](https://cwe.mitre.org/data/definitions/367.html) describes this time-of-check/time-of-use class. Stable handles and atomic operations are preferable to trusting a PID or pathname checked earlier.

The summit stage reportedly includes a use-after-free condition. [CWE-416](https://cwe.mitre.org/data/definitions/416.html) explains why accessing an object after its lifetime ends can produce unexpected values or memory corruption. The supplied draft does not include a crash trace or memory evidence that would establish this particular bug or its role in the final outcome.

## Defensive verification

- Record the state change that unlocks each service and confirm its intended access controls.
- Replace custom integrity checks with standard authenticated constructions; test canonical identity handling end to end.
- Parameterize database access and validate binary lengths before arithmetic or allocation.
- Bind process and file decisions to stable objects, not stale identifiers or paths.
- Test memory lifetime rules and require reproducible evidence for any claimed use-after-free impact.

The cited sources explain the general weakness classes. The challenge-specific sequence remains an unverified account from the supplied notes.
