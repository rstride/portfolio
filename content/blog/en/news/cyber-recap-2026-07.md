---
id: "NEWS-2026-07"
title: "Cybersecurity Recap — July 2026: SharePoint, SonicWall SMA1000 & Fairlife Shutdown"
seoTitle: "Cyber Recap Jul 2026: SharePoint, SonicWall"
excerpt: "July 2026 cyber recap: 26 CISA KEVs, SharePoint CVE-2026-45659, SonicWall SMA1000 CVE-2026-15409, Cisco FMC, Coca-Cola Fairlife, Paidwork and DentaQuest."
seoDescription: "July 2026 cyber recap: 26 CISA KEVs, SharePoint CVE-2026-45659, SonicWall SMA1000 CVE-2026-15409, Cisco FMC, Coca-Cola Fairlife, Paidwork and DentaQuest."
date: "2026-07-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2026-45659", "CVE-2026-15409", "CVE-2026-20316", "SONICWALL"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

July 2026 brought 26 CISA KEV additions led by SharePoint CVE-2026-45659, SonicWall SMA1000 zero-days (CVE-2026-15409 and CVE-2026-15410), and Cisco FMC CVE-2026-20316. High-profile incidents included Coca-Cola Fairlife's operational shutdown, Suno and Paidwork (78M), and DentaQuest's 23M-patient breach.

## Critical Vulnerabilities & KEVs

CISA added **26** vulnerabilities in July 2026. **Four** are linked to known ransomware campaigns, and they cluster on three products that enterprises already know how to find: SharePoint, SonicWall SSL VPN appliances, and Cisco firewall management.

- **CVE-2026-45659**, Microsoft SharePoint Server deserialization (1 July, known ransomware use). [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-45659).
- **CVE-2026-15409**, SonicWall SMA1000 server-side request forgery, and **CVE-2026-15410**, SMA1000 code injection (both 14 July, both known ransomware use). The fact pack describes them as a chain. [SNWLID-2026-0008](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0008).
- **CVE-2026-20316**, Cisco Secure Firewall Management Center hard-coded password (29 July, known ransomware use). [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc-static-cred-BET3Cjh). March already put FMC deserialization **CVE-2026-20131** on the ransomware KEV list. July adds a static credential on the same management plane. Patch both, and assume any Internet-reachable FMC from either window needs a credential rotation, not only a package update.

Microsoft's identity and collaboration stack added two more July entries that are not flagged for ransomware but sit next to the SharePoint bug: Active Directory Federation Services insufficient access-control granularity **CVE-2026-56155** (14 July), and SharePoint Server missing authentication for a critical function **CVE-2026-56164** (14 July). Later in the month, SharePoint deserialization returned as **CVE-2026-58644** (16 July) and **CVE-2026-50522** (22 July).

AI and business-application KEVs in the same window: Langflow authorization bypass **CVE-2026-55255** (7 July), Oracle E-Business Suite improper privilege management **CVE-2026-46817** (15 July), and Adobe ColdFusion path traversal **CVE-2026-48282** (7 July). A cluster of Joomla extension upload and access-control bugs landed together: **CVE-2026-48908**, **CVE-2026-56290**, **CVE-2026-48939**, and **CVE-2026-56291**. WordPress Core added SQL injection **CVE-2026-60137** and an interpretation conflict **CVE-2026-63030** (21 July). FortiSandbox command injection arrived as **CVE-2026-25089** and **CVE-2026-39808** (16 July), and FortiOS sensitive-information exposure **CVE-2025-68686** on 27 July.

## Major Breaches & Ransomware

A ransomware attack forced a shutdown of all U.S. production at **Coca-Cola Fairlife**, the dairy subsidiary. That is an operational technology outcome, not only a data-theft headline: the plant stopped. Recovery planning for similar food and beverage sites has to include how long production can stay down while identity, backups, and the plant network are rebuilt.

**Suno** and **Paidwork** together exposed **78 million** user accounts. **DentaQuest** was the healthcare disclosure of the month, with up to **23 million** people potentially affected, one of 2026's largest healthcare exposures in the verified record. June had already named DentaQuest without a count; the figure belongs to this July disclosure.

**Medtronic** and the Dutch telecom **Odido** closed the month's named incident list. Odido is the European telecom case. No separate victim count for either is in the record used here.

## Defender Takeaways

- Patch the four ransomware-linked CVE IDs first: SharePoint **CVE-2026-45659**, the SMA1000 pair **CVE-2026-15409** and **CVE-2026-15410**, and Cisco FMC **CVE-2026-20316**. On FMC, rotate credentials after removing the hard-coded password. A patch that leaves the old static secret in a backup image does not finish the job.
- Treat SharePoint and AD FS as one identity system for the 14 July additions. **CVE-2026-56164** is missing authentication, **CVE-2026-56155** is coarse access control, and **CVE-2026-45659** is deserialization already tied to ransomware. Confirm which farms are Internet-facing, then which internal farms still hold the same build.
- ColdFusion, Oracle E-Business Suite, WordPress, and the Joomla extension set are the content and ERP tail. Give each a named owner. Upload flaws in Joomla extensions are remote code execution once an author account, or a missing auth check, can place a file.
- For French and EU readers, Odido is the local telecom reminder and Fairlife is the production-shutdown reminder. CERT-FR and ANSSI priorities map cleanly onto this month: VPN appliances (SMA1000), federation (AD FS), and the ability to keep operating when identity is down. Healthcare teams should use the DentaQuest ceiling, up to 23 million people, as a scale check on their own breach-notification playbooks.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Microsoft, CVE-2026-45659](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-45659)
- [SonicWall SNWLID-2026-0008](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0008)
- [Cisco, CVE-2026-20316](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc-static-cred-BET3Cjh)
- [Microsoft, CVE-2026-56155](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-56155)
- [Microsoft, CVE-2026-56164](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-56164)
- [Langflow, GHSA-qrpv-q767-xqq2](https://github.com/langflow-ai/langflow/security/advisories/GHSA-qrpv-q767-xqq2)
- [Adobe ColdFusion APSB26-68](https://helpx.adobe.com/security/products/coldfusion/apsb26-68.html)
- [Oracle CPU, May 2026](https://www.oracle.com/security-alerts/cspumay2026.html)
- [CM Alliance — July 2026](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-in-july-2026)
- [Strobes — July 2026 breaches](https://strobes.co/blog/top-8-data-breaches-july-2026/)
- [FireCompass — 13–19 July 2026](https://firecompass.com/cyber-threats-breaches-report-13-19-jul-2026/)
