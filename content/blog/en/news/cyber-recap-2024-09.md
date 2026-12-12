---
id: "NEWS-2024-09"
title: "Cybersecurity Recap — September 2024: Microsoft Zero-Days, Ivanti CSA & SonicWall"
seoTitle: "Cyber Recap Sep 2024: Ivanti & SonicWall"
seoDescription: "September 2024 cybersecurity recap: 25 CISA KEVs, 4 Microsoft zero-days, Ivanti CSA chain, SonicWall CVE-2024-40766, MC2 Data, Slim CD and Microchip."
excerpt: "September 2024 cybersecurity recap: 25 CISA KEVs, 4 Microsoft zero-days, Ivanti CSA chain, SonicWall CVE-2024-40766, MC2 Data, Slim CD and Microchip."
date: "2024-09-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2024", "CVE-2024-40766", "CVE-2024-8190", "IVANTI", "SONICWALL"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

September 2024 saw 25 vulnerabilities added to CISA's KEV catalog, including four Microsoft Patch Tuesday zero-days, an exploited Ivanti CSA chain (CVE-2024-8190 and CVE-2024-8963), and ransomware-targeted SonicWall SonicOS flaw CVE-2024-40766. Major disclosures included MC2 Data's 2.2 TB exposure, Slim CD's payment breach, and Play ransomware hitting Microchip Technology.

## Critical Vulnerabilities & CISA KEV Highlights

CISA added **25 CVEs** to the Known Exploited Vulnerabilities catalog in September 2024. **Four** of those entries are marked as known ransomware use. The month's new risk sat on two surfaces defenders already struggle to inventory: Windows clients, where a missed servicing update can undo older fixes, and network appliances, where one exposed management plane is initial access for everyone behind it.

### Microsoft Patch Tuesday, 10 September

Microsoft's 10 September update addressed **79 CVEs**, including four actively exploited zero-days. Three of them entered the KEV the same day.

**CVE-2024-38014** is an elevation of privilege in Windows Installer to SYSTEM. The attacker does not need a second kernel exploit after a user-level foothold: the installer path itself is the privilege boundary. That is the step between a phish and domain-wide ransomware tooling.

**CVE-2024-38217** bypasses Mark of the Web. MotW is the flag Windows uses to treat a file as internet-sourced, which is what turns on SmartScreen and Protected View. Strip the flag and a downloaded payload looks locally trusted. **CVE-2024-38226** is the same class of failure in Microsoft Publisher. A document the user is willing to open no longer hits the control that was supposed to contain it.

**CVE-2024-43491** is the one that patch dashboards hide. It is a Windows Update remote code execution (CVSS 8.5) that rolls prior fixes back on Windows 10 version 1507. Microsoft required **both KB5043936 and KB5043083**. One package without the other leaves the machine in a servicing state that has undone earlier security updates. "Patched this month" is not evidence the cumulative set is present. This CVE was part of the four actively exploited zero-days in the 10 September release; it is not among the 25 KEV additions dated in September.

On 16 September, **CVE-2024-43461** joined the catalog: MSHTML platform spoofing exploited by **Void Banshee**. Spoofing in the legacy HTML component matters because the lure no longer looks like the file the user is about to approve.

### Ivanti CSA and Virtual Traffic Manager

Ivanti's Cloud Services Appliance was exploited as a chain. **CVE-2024-8190** (KEV 13 September) is OS command injection. **CVE-2024-8963** (KEV 19 September) is the path traversal that completes it. CSA sits on remote-access and management workflows. Command execution there is a foothold on the device that brokers sessions, not a single workstation.

**CVE-2024-7593** (KEV 24 September) is an authentication bypass in Ivanti Virtual Traffic Manager. A traffic manager is inline. Bypassing its login means an unauthenticated client can change how traffic is steered, including flows applications treat as internal.

### Flaws already tied to ransomware

**CVE-2024-40766** (KEV 9 September, known ransomware use) is improper access control in SonicWall SonicOS, exploited by **Akira**. On a firewall or SSL-VPN appliance, access control is the front door. A failure there is a session without a phish.

**CVE-2024-6670** (KEV 16 September, known ransomware use) is SQL injection in Progress WhatsUp Gold. A monitoring server holds credentials, topology, and often the right to act on the hosts it watches. SQLi on that console is a map of the network.

**CVE-2020-0618** (KEV 18 September, known ransomware use) is remote code execution in Microsoft SQL Server Reporting Services. The identifier is from 2020. Its return to the KEV means an unpatched SSRS instance is still a live ransomware path.

The rest of the September catalog is mostly older bugs CISA now has exploitation evidence for: DrayTek VigorConnect path traversal (CVE-2021-20123, CVE-2021-20124), Kingsoft WPS Office (CVE-2024-7262), ImageMagick (CVE-2016-3714), Linux kernel PIE stack corruption with known ransomware use (CVE-2017-1000253), end-of-life Adobe Flash issues, Oracle WebLogic (CVE-2020-14644) and ADF Faces (CVE-2022-21445), Apache HugeGraph-Server (CVE-2024-27348), SAP Commerce Cloud (CVE-2019-0344), DrayTek command injection (CVE-2020-15415), and D-Link DIR-820 (CVE-2023-25280). Age is not a reason to leave them on a reachable management plane.

| Added | CVE | Product | Issue | Ransomware use |
| --- | --- | --- | --- | --- |
| 2024-09-09 | [CVE-2024-40766](https://nvd.nist.gov/vuln/detail/CVE-2024-40766) | SonicWall SonicOS | Improper access control | Known |
| 2024-09-10 | [CVE-2024-38014](https://nvd.nist.gov/vuln/detail/CVE-2024-38014) | Windows Installer | Elevation to SYSTEM | Not listed |
| 2024-09-10 | [CVE-2024-38217](https://nvd.nist.gov/vuln/detail/CVE-2024-38217) | Windows | Mark of the Web bypass | Not listed |
| 2024-09-10 | [CVE-2024-38226](https://nvd.nist.gov/vuln/detail/CVE-2024-38226) | Microsoft Publisher | Security feature bypass | Not listed |
| 2024-09-13 | [CVE-2024-8190](https://nvd.nist.gov/vuln/detail/CVE-2024-8190) | Ivanti CSA | OS command injection | Not listed |
| 2024-09-16 | [CVE-2024-43461](https://nvd.nist.gov/vuln/detail/CVE-2024-43461) | Windows MSHTML | Spoofing | Not listed |
| 2024-09-16 | [CVE-2024-6670](https://nvd.nist.gov/vuln/detail/CVE-2024-6670) | WhatsUp Gold | SQL injection | Known |
| 2024-09-18 | [CVE-2020-0618](https://nvd.nist.gov/vuln/detail/CVE-2020-0618) | SQL Server Reporting Services | Remote code execution | Known |
| 2024-09-19 | [CVE-2024-8963](https://nvd.nist.gov/vuln/detail/CVE-2024-8963) | Ivanti CSA | Path traversal | Not listed |
| 2024-09-24 | [CVE-2024-7593](https://nvd.nist.gov/vuln/detail/CVE-2024-7593) | Ivanti vTM | Authentication bypass | Not listed |

"Not listed" means the KEV entry does not mark known ransomware use. It does not mean the bug is theoretical. The fourth ransomware-linked September addition is CVE-2017-1000253 in the Linux kernel.

## Major Breaches, Ransomware & Threat Campaigns

**MC2 Data**, disclosed in September, left a **2.2 TB** database unsecured online. The exposure covered sensitive records on **over 100 million Americans**: names, emails, IP addresses, and partial background and account records. There is no CVE in this incident. The failure is an open datastore. Attackers do not need a zero-day when a background-check dump answers unauthenticated queries. The harm shows up later, as fraud and credential stuffing against people who never held an MC2 account.

**Slim CD** notified about **1.7 million** people on **6 September 2024**. The payment processor described a **10-month intrusion, from August 2023 through 15 June 2024**, exposing personal and payment-card data. Dwell time of that length changes the question from "which CVE" to which card data, logs, and support accounts from that window are still trusted.

**Avis Budget Group** notified customers on **5 September 2024** of an **August 2024** breach in a third-party cloud application. Personal data of about **300,000** customers was exposed. The trust boundary is the useful lesson: the rental brand's customer record was reachable through a supplier application.

**Microchip Technology** disclosed a September cyber incident attributed to the **Play** ransomware group, involving employee personal data and corporate financial documents. For a semiconductor manufacturer the loss is both the data (payroll, finance) and the operational hit if manufacturing IT is what was encrypted. No public victim count was part of the disclosure summarized here.

## Defender Takeaways

1. **Treat Windows 10 version 1507 as a servicing incident.** Where CVE-2024-43491 applies, confirm both KB5043936 and KB5043083, then check that earlier security updates are actually present. Patch CVE-2024-38014, CVE-2024-38217, CVE-2024-38226, and CVE-2024-43461 in the same pass. Detection should flag execution of downloaded files that never carried a Mark of the Web warning.

2. **Patch and isolate Ivanti CSA and Virtual Traffic Manager.** CVE-2024-8190 plus CVE-2024-8963 is a chain on the appliance; CVE-2024-7593 bypasses authentication on vTM. If management is reachable from the internet, review new admin accounts and configuration exports, not only the version string.

3. **Patch SonicWall SonicOS for CVE-2024-40766 and look for Akira-style VPN access.** Prioritize appliances with SSL-VPN enabled. Review successful logins from unexpected locations and newly created local users.

4. **Give WhatsUp Gold and legacy SQL Server Reporting Services the same week as the edge gear.** CVE-2024-6670 and CVE-2020-0618 are both marked for known ransomware use. Monitoring and reporting servers are often missing from the internet-facing inventory and still reachable from a compromised workstation. In the same exposure review, find unauthenticated databases: MC2 Data's 2.2 TB leak did not need a CVE.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Dark Reading — Microsoft Discloses 4 Zero-Days in September Update (10 September 2024)](https://www.darkreading.com/application-security/microsoft-discloses-4-zero-days-in-september-update)
- [Findings — September 2024 Data Breach Round Up](https://findings.co/september-2024-data-breach-round-up/)
- [Microsoft — CVE-2024-38014](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-38014)
- [Microsoft — CVE-2024-38217](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-38217)
- [Microsoft — CVE-2024-38226](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-38226)
- [Microsoft — CVE-2024-43461](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-43461)
- [Microsoft — CVE-2020-0618](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2020-0618)
- [SonicWall — SNWLID-2024-0015 (CVE-2024-40766)](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2024-0015)
- [Ivanti — CSA CVE-2024-8190](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Cloud-Service-Appliance-CSA-CVE-2024-8190)
- [Ivanti — CSA CVE-2024-8963](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-CSA-4-6-Cloud-Services-Appliance-CVE-2024-8963)
- [Ivanti — Virtual Traffic Manager CVE-2024-7593](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Virtual-Traffic-Manager-vTM-CVE-2024-7593)
- [Progress — WhatsUp Gold security bulletin, August 2024](https://community.progress.com/s/article/WhatsUp-Gold-Security-Bulletin-August-2024)
