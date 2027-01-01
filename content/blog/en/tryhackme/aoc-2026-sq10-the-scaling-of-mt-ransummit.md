---
id: "THM-AOC26-SQ10"
title: "TryHackMe Advent of Cyber 2026 SQ10: The Scaling of Mt. Ransummit"
excerpt: "A defensive map of the finale's segmented network, from an exposed web service through internal identity boundaries to the summit vault."
date: "2027-01-01"
updated: "2027-01-01"
tags: ["WRITEUP", "TRYHACKME", "ADVENT-OF-CYBER-2026", "SIDE-QUEST", "ACTIVE-DIRECTORY", "INSANE"]
category: "WRITEUP"
platform: "TRYHACKME"
difficulty: "INSANE"
icon: "ShieldAlert"
author: "0x7CC"
published: true
---

## The finale and the evidence boundary

**The Scaling of Mt. Ransummit** is the tenth [Cypher Creek Side Quest](https://tryhackme.com/adventofcyber26/sidequest). The author's draft describes a segmented lab with a public web service, internal message and Linux systems, several Active Directory domains, certificate services, and a final vault. It reports eight accepted checkpoint answers while noting that the room's story mentions a larger number of flags. The answer-form count and every claimed access transition need the original room view and lab evidence before they can be presented as independently verified.

No original scan, service output, domain configuration, certificate record, or vault transcript accompanied the draft. This analysis omits flags, credentials, addresses, target-specific commands, and procedures for crossing the domains.

## Web and internal service boundaries

The draft identifies NemesIIS (CVE-2026-142748) as the initial web weakness. Microsoft confirms this IIS and ASP.NET Framework issue and documents the [December 2026 security updates and investigation guidance](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-Microsoft-defender-guidance/). A claim that a particular lab server was vulnerable still requires its deployed framework and patch state, plus evidence that code ran under the application-pool identity. A web response or version banner alone is insufficient.

According to the notes, an internal message service exposes sensitive provisioning material and a Linux scheduled task trusts a writable location. Both illustrate the same failure: an internal path or job is treated as safe because it sits behind another boundary. The service must authenticate readers and avoid placing credentials in queues; a privileged timer must execute fixed administrator-controlled code, not files that a lower-privileged account can alter.

## Directory and certificate boundaries

The draft then moves through file-server delegation, a child domain controller, a parent domain, and a separate forest. These are distinct identities and scopes. A ticket or account that works on one service does not prove access to a domain controller or a different forest. [Microsoft's resource-based constrained delegation overview](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-constrained-delegation-overview) explains why the resource's configuration matters. [Microsoft's Active Directory group reference](https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/active-directory-security-groups) treats Backup Operators as highly privileged because of their file backup and restore rights, including on domain controllers.

The reported certificate-services stage depends on permissions over PKI objects and the conditions under which certificates are issued and trusted. [Microsoft's certificate-template guidance](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/manage-certificate-templates) recommends reviewing enrollment rights, subject information, application policies, approval, and key behavior. The supplied draft does not contain the actual template ACLs, CA configuration, or authentication trace needed to prove its claimed domain outcome.

## A threshold vault still depends on custody

The final vault reportedly requires several independent shares. A threshold scheme protects a secret only while enough shares remain independently controlled. If one compromised path can collect the threshold number, the surrounding access design has failed even if the mathematics is sound. The draft does not show the share locations or a verifiable reconstruction transcript, so the final result remains reported.

## Defensive review sequence

- Confirm the web server's precise patch level and investigate signs of compromise under the app-pool identity.
- Authenticate internal queues and remove deployment credentials from message bodies.
- Audit privileged scheduled tasks for writable inputs and reduce their permissions.
- Review service-account secrets, delegation settings, operator-group membership, and forest trust boundaries separately.
- Review AD CS object permissions, certificate templates, issuance logs, and PKINIT use.
- Store vault shares under independent custodians and test that no single compromised zone can recover a threshold.

The references support general platform behavior and mitigations. The supplied draft's eight checkpoint outcomes are not independently validated by them.
