---
id: "NEWS-2026-04"
title: "Cybersecurity Recap — April 2026: 9 Ransomware KEVs, Fortinet EMS & 167-CVE Patch"
seoTitle: "Cyber Recap Apr 2026: 9 RW KEVs & Fortinet"
excerpt: "April 2026 cyber recap: 31 CISA KEVs (9 ransomware), Fortinet EMS CVE-2026-35616, 167-CVE Microsoft Patch Tuesday, Context AI/Vercel, Medtronic and ADT."
seoDescription: "April 2026 cyber recap: 31 CISA KEVs (9 ransomware), Fortinet EMS CVE-2026-35616, 167-CVE Microsoft Patch Tuesday, Context AI/Vercel, Medtronic and ADT."
date: "2026-04-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2026-35616", "CVE-2026-21643", "FORTINET", "RANSOMWARE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

April 2026 spiked to 31 CISA KEV additions with nine tied to ransomware across Defender, Exchange, cPanel, SimpleHelp, and ScreenConnect. Highlights included Fortinet EMS CVE-2026-35616 and CVE-2026-21643, a 167-CVE Microsoft Patch Tuesday with three leaked Windows zero-days, Context AI/Vercel, Medtronic, and ADT.

## Critical Vulnerabilities & KEVs

CISA added **31** vulnerabilities in April 2026, and **nine** of them are linked to known ransomware campaigns. That is the sorting key for the month: ransomware-linked catalog entries first, then the perimeter bugs being exploited at scale, then everything else in the same window.

The nine ransomware-linked additions:

- **CVE-2026-33825**, Microsoft Defender, insufficient granularity of access control (22 April). [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-33825).
- **CVE-2025-60710**, Windows link following (13 April). [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-60710).
- **CVE-2023-21529**, Microsoft Exchange Server deserialization (13 April). [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2023-21529).
- **CVE-2026-41940**, WebPros cPanel & WHM and WP2, missing authentication for a critical function (30 April). [cPanel](https://support.cpanel.net/hc/en-us/articles/40073787579671-cPanel-WHM-Security-Update-04-28-2026).
- **CVE-2024-57726** (missing authorization) and **CVE-2024-57728** (path traversal), SimpleHelp (24 April). [SimpleHelp](https://simple-help.com/kb---security-vulnerabilities-01-2025#security-vulnerabilities-in-simplehelp-5-5-7-and-earlier).
- **CVE-2024-1708**, ConnectWise ScreenConnect path traversal (28 April). [ConnectWise](https://www.connectwise.com/company/trust/security-bulletins/connectwise-screenconnect-23.9.8).
- **CVE-2024-27199**, JetBrains TeamCity path traversal (20 April). [JetBrains](https://www.jetbrains.com/privacy-security/issues-fixed/).
- **CVE-2023-27351**, PaperCut NG/MF improper authentication (20 April). [PaperCut](https://www.papercut.com/kb/Main/PO-1216-and-PO-1219).

**Fortinet FortiClient EMS** was exploited at scale on two bugs. **CVE-2026-35616** (added 6 April) is improper access control. [FG-IR-26-099](https://fortiguard.fortinet.com/psirt/FG-IR-26-099). **CVE-2026-21643** (added 13 April) is SQL injection. [FG-IR-25-1142](https://fortiguard.fortinet.com/psirt/FG-IR-25-1142). EMS is the management server for the endpoint agent fleet. SQL injection or broken access control there is a path to every managed client, not a single workstation.

Microsoft's 14 April Patch Tuesday covered **167** CVEs, including SharePoint Server improper input validation **CVE-2026-32201** (KEV the same day). [Microsoft](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-32201). Between 14 and 17 April, three newly leaked Windows privilege-escalation zero-days were then exploited in attacks. The verified record names the leak and the exploitation; it does not publish the three CVE identifiers, so this recap does not invent them. [BleepingComputer](https://www.bleepingcomputer.com/news/security/recently-leaked-windows-zero-days-now-exploited-in-attacks/).

Other April KEV entries that change exposure, not just patch counts: Ivanti EPMM code injection **CVE-2026-1340** (8 April), Apache ActiveMQ improper input validation **CVE-2026-34197** (16 April), Adobe Acrobat and Reader prototype pollution **CVE-2026-34621** (13 April), and Google Dawn use-after-free **CVE-2026-5281** (1 April). CISA also added three Cisco Catalyst SD-WAN Manager flaws under directive **ED 26-03**: **CVE-2026-20122** (privileged APIs), **CVE-2026-20128** (passwords stored in a recoverable format), and **CVE-2026-20133** (sensitive information exposure), all on 20 April. [ED 26-03](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems).

## Major Breaches & Ransomware

**Context AI / Vercel** was the month's high-profile developer and cloud platform incident. Reporting framed it around AI-platform integrations and third-party tokens. No victim count is in the verified record used here, so the useful lesson is the integration path: a token held by an AI tool is production access if that token can call production APIs.

**ShinyHunters** hit **Medtronic** and **ADT**, extending an enterprise extortion wave into medical devices and home security. The same reporting window included North Korean thefts against decentralized finance. Again, the verified facts are the targets and the actor name, not a dollar figure.

Claim volume moved the other way from March. Comparitech recorded **628** ransomware incidents, down 22% month over month and a six-month low, even while KEV weaponization intensified. A quieter leak-site month is not a quieter vulnerability month. The nine ransomware-linked KEVs are the better priority signal.

## Defender Takeaways

- Sort the April backlog by the nine ransomware-linked CVE IDs above, then by internet-facing management: FortiClient EMS, ScreenConnect, SimpleHelp, TeamCity, PaperCut, cPanel/WHM, and Exchange. Remote-management and print-management bugs are initial-access tools, not hygiene items.
- Apply the 167-CVE Microsoft release, confirm **CVE-2026-32201** on SharePoint, and hunt for privilege escalation on Windows hosts that could not be patched between 14 and 17 April. Do not wait for a public CVE list that this record does not contain; treat unexpected local privilege jumps on freshly unpatched builds as the signal.
- For Cisco SD-WAN Manager, follow **ED 26-03** and rotate any credential that **CVE-2026-20128** could have exposed. Recoverable stored passwords mean a disk or backup copy is a credential dump.
- Fortinet EMS is common in French and EU enterprises. CERT-FR and ANSSI audiences should treat EMS, SD-WAN controllers, and remote-support tools as the same class of asset: if it manages other machines, it is in the emergency change window, not the monthly cycle.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CISA ED 26-03, Cisco SD-WAN](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems)
- [Fortinet FG-IR-26-099, CVE-2026-35616](https://fortiguard.fortinet.com/psirt/FG-IR-26-099)
- [Fortinet FG-IR-25-1142, CVE-2026-21643](https://fortiguard.fortinet.com/psirt/FG-IR-25-1142)
- [BleepingComputer — leaked Windows zero-days](https://www.bleepingcomputer.com/news/security/recently-leaked-windows-zero-days-now-exploited-in-attacks/)
- [Microsoft, CVE-2026-32201](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-32201)
- [Cloud Security Partners — April 2026](https://www.cloudsecuritypartners.com/blog/this-month-in-security-april-2026)
- [SOCRadar — ShinyHunters, Medtronic and ADT](https://socradar.io/blog/april-2026-major-cyber-attacks/)
- [CM Alliance — April 2026](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-in-april-2026)
