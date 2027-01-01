---
id: "THM-AOC26-SQ09"
title: "TryHackMe Advent of Cyber 2026 SQ9: Dashing Through the CAN-mas"
excerpt: "A review of serialized web state, an unresolved registry parsing claim, and access controls on a simulated automotive diagnostic gateway."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "WEB", "AUTOMOTIVE", "INSANE"]
category: "WRITEUP"
platform: "TRYHACKME"
difficulty: "INSANE"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## The reported boundaries

**Dashing Through the CAN-mas** is the ninth [Cypher Creek Side Quest](https://tryhackme.com/adventofcyber26/sidequest). The supplied draft describes three layers: a PHP dashboard using client-held serialized state, a registry service with a filtering discrepancy, and a simulated vehicle diagnostic gateway. It reports access transitions across hosts and a CAN network, but provides no original application code, HTTP capture, service logs, or bus trace. Its claimed outcomes are **not independently verified** here.

Flags, account secrets, network addresses, diagnostic identifiers, payloads, and exploitation instructions are omitted.

## Signed state is not a safe object format

The draft says the dashboard reconstructs PHP objects from a browser cookie after validating a signature whose effective secret may be weak. If a valid signature can be produced, object reconstruction can activate behavior far beyond loading preferences. PHP's [manual for `unserialize`](https://www.php.net/manual/en/function.unserialize.php) warns against passing untrusted user input to it and recommends a data-only interchange format. The right design keeps authorization state server-side and gives the browser only opaque identifiers or narrowly validated values.

The notes also describe a privileged helper and reused credentials within a container. Those claims require the service configuration and an observed access transition. A web-service identity, root inside a container, and authority on another host are separate boundaries; none follows automatically from the preceding one.

## The registry parser claim needs evidence

An earlier version of the supplied draft said a JSON body reached Flask through `request.values`. That is incorrect: [Flask documents `request.values`](https://flask.palletsprojects.com/en/stable/api/) as the combination of query and form fields, not JSON. The author then supplied a corrected *illustrative* handler that reads JSON separately and described a filter that inspects only URL or form inputs. That would be a plausible parser mismatch, but the actual handler and original request/response trace have not been supplied. The specific bypass remains unverified.

Independently of the filter, any value inserted into SQL syntax should be parameterized. [OWASP's SQL injection guidance](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet) recommends binding data values rather than concatenating them into a query.

## A checksum is not an authorization decision

The final layer is a simulated diagnostic gateway. The draft reports that its access check uses a predictable checksum derived from a public challenge value. A checksum can detect accidental changes; it does not prove that the caller possesses an independent secret. Diagnostic operations that expose memory need a real authorization boundary, narrow permissions, and audit records. The claimed gateway behavior still needs a bus trace and implementation evidence.

## Defensive follow-up

- Avoid deserializing browser-controlled PHP objects; use data-only formats and strong server-side authorization.
- Keep privileged helpers and credentials separate from the web worker, and prevent reuse across trust zones.
- Ensure filters and handlers parse the same request representation; verify with recorded benign and rejected inputs.
- Parameterize every database query even when a WAF is present.
- Authenticate diagnostic operations with a cryptographic mechanism and limit memory-reading functions to authorized maintenance contexts.

This analysis narrows the supplied account to mechanisms that can be responsibly described without presenting unverified lab results as established facts.
