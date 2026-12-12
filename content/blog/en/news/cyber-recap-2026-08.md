---
id: "NEWS-2026-08"
title: "Cybersecurity Recap — August 2026: McKesson 284M Claim, Lazarus AFD & 964 Attacks"
seoTitle: "Cyber Recap Aug 2026: McKesson & Lazarus"
excerpt: "August 2026 cyber recap: 31 CISA KEVs, 964 ransomware victims, McKesson 284M Snowflake claim, Lazarus CVE-2026-68820, TeamCity, vCenter and Metabase."
seoDescription: "August 2026 cyber recap: 31 CISA KEVs, 964 ransomware victims, McKesson 284M Snowflake claim, Lazarus CVE-2026-68820, TeamCity, vCenter and Metabase."
date: "2026-08-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2026-68820", "CVE-2026-63077", "CVE-2026-59310", "LAZARUS"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

August 2026 hit 31 CISA KEVs and 964 ransomware victims, topped by ShinyHunters' 284M-record McKesson Snowflake claim and Lazarus exploiting Windows AFD zero-day CVE-2026-68820. Enterprise defenders also scrambled to patch TeamCity CVE-2026-63077, VMware vCenter CVE-2026-59310, and Metabase CVE-2026-72898.

## Critical Vulnerabilities & KEVs

CISA added **31** vulnerabilities in August 2026. **Three** are linked to known ransomware campaigns. A fourth, the Windows AFD bug, is the one the record ties by name to Lazarus Group.

The ransomware-linked three:

- **CVE-2026-63077**, JetBrains TeamCity deserialization (5 August). [JetBrains](https://blog.jetbrains.com/teamcity/2026/07/cve-2026-63077/). A build server that can be deserialized is a signed-software factory for the attacker.
- **CVE-2026-72898**, Metabase SQL injection (11 August). [Metabase](https://www.metabase.com/blog/security-update). Business-intelligence databases are where the warehouse credentials live.
- **CVE-2026-59310**, Broadcom VMware vCenter path traversal (18 August). [Broadcom](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/38017). vCenter is the control plane for the virtual estate. Path traversal there is not a single guest.

**CVE-2026-68820**, use-after-free in the Windows Ancillary Function Driver for WinSock, was added on 11 August. The fact pack links it to **Lazarus** zero-day exploitation. The catalog row itself is not flagged as known ransomware use; the actor attribution is the reason it sits with the ransomware trio anyway. [Microsoft](https://portal.msrc.microsoft.com/en-US/security-guidance/advisory/CVE-2026-68820). The same Windows and SharePoint wave includes Internet Key Exchange double-free **CVE-2026-33824** (18 August) and SharePoint weak authentication **CVE-2026-55040** (18 August). The fact pack groups these with the AFD bug as zero-days.

Remote management and infrastructure KEVs that should not wait for a monthly cycle: N-able N-central authentication bypasses **CVE-2026-18577** (3 August) and **CVE-2026-18556** (4 August); Cisco Secure Firewall ASA and FTD heap inspection **CVE-2026-20349** (11 August); Progress LoadMaster command injection **CVE-2026-8037** (7 August); Apache Tomcat missing encryption of sensitive data **CVE-2026-34486** (4 August). AI-platform code injection arrived as IBM Langflow **CVE-2026-9198** (4 August) and Ray **CVE-2025-62593** (17 August). PaperCut NG/MF closed the month with missing authentication **CVE-2026-81578** and unsafe reflection **CVE-2026-82078** (31 August).

## Major Breaches & Ransomware

**ShinyHunters** claimed theft of **284 million** patient-related records from **McKesson's** Snowflake environment, after voice-phishing. "Claimed" is the verb in the verified record. It is still the month's largest named exposure, and the path is specific enough to act on: voice-phishing into a Snowflake identity, not a mystery zero-day in the clinic. Anyone who federates workforce identity into Snowflake should assume a help-desk or IT call can become a warehouse login.

Ransomware leak sites listed **964** victims, the busiest month of 2026 to that point, across logistics, healthcare, energy, and manufacturing. **Shell** and **General Electric** were the named energy and industrial disclosures. No separate record counts for those two are in the source pack.

## Defender Takeaways

- Patch order: vCenter **CVE-2026-59310**, TeamCity **CVE-2026-63077**, Metabase **CVE-2026-72898**, then the Windows AFD fix for **CVE-2026-68820** on anything Lazarus would care about (domain-joined hosts, jump servers, and admin workstations). Confirm the KEV date, 11 August, against your build numbers rather than against a generic "August Patch Tuesday" label.
- N-central **CVE-2026-18577** and **CVE-2026-18556** are remote-management authentication bypasses two days apart. If an RMM can be logged into without the real factor, every customer tenant behind it is in scope. Take it off the Internet until the bypasses are closed.
- For the McKesson claim, the control that would have mattered is not a Snowflake feature flag invented after the fact. It is phishing-resistant MFA on the identity that can query patient-scale tables, plus a reviewed list of who can. Voice-phishing defeats knowledge factors and help-desk resets.
- Energy and industrial readers in the EU, with Shell named alongside manufacturing and logistics in the 964-victim month, should line this up with ANSSI and CERT-FR expectations for critical operators: vCenter and RMM are the administration paths, and a voice-phished cloud identity is an availability incident when the warehouse feeds operations.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [JetBrains TeamCity, CVE-2026-63077](https://blog.jetbrains.com/teamcity/2026/07/cve-2026-63077/)
- [Metabase security update](https://www.metabase.com/blog/security-update)
- [Broadcom vCenter, CVE-2026-59310](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/38017)
- [Microsoft, CVE-2026-68820](https://portal.msrc.microsoft.com/en-US/security-guidance/advisory/CVE-2026-68820)
- [Microsoft, CVE-2026-33824](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-33824)
- [Microsoft, CVE-2026-55040](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-55040)
- [N-able N-central 2026.3 HF1](https://documentation.n-able.com/N-central/Release_Notes/GA/Content/N-central_2026.3_HF1_Release_Notes.htm)
- [Cisco ASA/FTD, CVE-2026-20349](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-dos-dzv4mQFF)
- [Ray, GHSA-q279-jhrf-cc6v](https://github.com/ray-project/ray/security/advisories/GHSA-q279-jhrf-cc6v)
- [CM Alliance — August 2026](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-in-august-2026)
- [Strobes — August 2026 breaches](https://strobes.co/blog/biggest-data-breaches-august-2026/)
- [RSecurity — August 2026](https://rsecurity.tech/august-2026-cyber-attacks-data-breaches-report/)
