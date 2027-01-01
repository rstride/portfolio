---
id: "THM-AOC26-SQ06"
title: "TryHackMe Advent of Cyber 2026 SQ6: The Matryoshka"
excerpt: "A trust-boundary review of nested services, from deceptive discovery results through unsafe input processing and exposed container management."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "LINUX", "HARD", "CONTAINERS"]
category: "WRITEUP"
platform: "TRYHACKME"
target_os: "LINUX"
difficulty: "HARD"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## The reported environment

**The Matryoshka** is the sixth [Cypher Creek Side Quest](https://tryhackme.com/adventofcyber26/sidequest). Its nesting-doll theme appears in the author's draft as a set of services and containers, with each layer exposing data or access that matters to another. The draft also describes a separate data service outside the main chain and many decoy network responses.

No scan transcript, service source, container configuration, or session record accompanied the draft. The claimed service identities, access transitions, and answers are **reported**, not independently reproduced. Flags, credentials, endpoints, payloads, and exploitation commands are omitted.

## Discovery is a question, not a result

A responsive port or plausible banner establishes that something answered; it does not identify the application or prove a vulnerability. The draft says many responses are decoys. Grouping similar responses can prioritize investigation, but a unique response is still only a lead. A sound record would preserve the request, response, and follow-up observation that links a service to the next boundary.

## Where lower-trust data becomes authority

The draft reports a portal that treats user input as template source. That crosses the boundary between **data** and **server-side instructions**. OWASP recommends keeping template definitions in application code and passing user values as data in its [template injection prevention guide](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Template_Injection_Prevention_Cheat_Sheet.html).

Another reported layer accepts submitted records, uses a field to choose a destination path, and later parses a generated YAML file. These are separate trust decisions: the record must not choose a path outside its assigned area, and a document from an untrusted source must not construct arbitrary application objects. The [PyYAML documentation](https://pyyaml.org/wiki/PyYAMLDocumentation.html) warns against unsafe object construction from untrusted input.

The subsequent boundaries involve a restricted login, an internal deployment service, and container management. A restricted shell alone is weak isolation if allowed tools can invoke other programs. An internal service still needs authentication and a narrow job definition. Most critically, access to a container runtime's management socket can confer broad control over the host; [Docker's own guidance](https://docs.docker.com/engine/install/linux-postinstall) treats daemon access as a root-level privilege. Container root and host authority must be evaluated separately.

## Review and retest

- Confirm real services with application-level evidence rather than banners alone.
- Keep templates fixed, confine file writes, and parse untrusted YAML with a safe loader and a constrained schema.
- Replace shell-only restrictions with enforced command authorization and least-privilege accounts.
- Authenticate deployment actions, prohibit arbitrary commands, and avoid host filesystem mounts in job containers.
- Keep the container management socket out of lower-trust workloads; isolate and authenticate data services as well.
- Retest each boundary independently, recording the identity and permissions actually obtained at every layer.

The linked references explain general mechanisms. They do not prove that the supplied draft's complete chain ran in this lab.
