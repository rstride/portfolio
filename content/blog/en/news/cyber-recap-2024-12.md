---
id: "NEWS-2024-12"
title: "Cybersecurity Recap — December 2024: Cl0p Cleo Exploitation & BeyondTrust Treasury Hack"
seoTitle: "Cyber Recap Dec 2024: Cl0p Cleo, BeyondTrust"
seoDescription: "December 2024 cyber recap: 16 CISA KEVs, Cl0p exploitation of Cleo CVE-2024-50623 and CVE-2024-55956, BeyondTrust CVE-2024-12356 and BadBox takedown."
excerpt: "December 2024 cyber recap: 16 CISA KEVs, Cl0p exploitation of Cleo CVE-2024-50623 and CVE-2024-55956, BeyondTrust CVE-2024-12356 and BadBox takedown."
date: "2024-12-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2024", "CVE-2024-50623", "CVE-2024-55956", "CVE-2024-12356", "CL0P", "BEYONDTRUST"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

December 2024 added 16 CISA KEVs, headlined by Cl0p's mass exploitation of Cleo file-transfer zero-days (CVE-2024-50623 and CVE-2024-55956) and BeyondTrust Remote Support flaw CVE-2024-12356 tied to the U.S. Treasury intrusion. The month also saw Chrome extension supply-chain phishing and Germany's BSI BadBox takedown.

## Critical Vulnerabilities & CISA KEV Highlights

CISA added **16 CVEs** in December 2024. **Four** are marked for known ransomware use. Two of those four are the Cleo bugs **Cl0p** used for mass data theft. The month is a file-transfer and privileged-access story, with Windows kernel elevations as the second stage.

### Cleo Harmony, VLTrader, and LexiCom

**CVE-2024-50623** (KEV 13 December, known ransomware use) and **CVE-2024-55956** (KEV 17 December, known ransomware use) are unauthenticated file-upload flaws leading to remote code execution across Cleo Harmony, VLTrader, and LexiCom. Managed file transfer is a product category attackers already know how to industrialize: the server is internet-facing by design, it is allowed to receive files, and it often sits next to finance workflows. Unauthenticated upload removes the only gate. From **12 to 17 December**, **Cl0p** claimed responsibility for mass exploitation of those products worldwide, in the same operational shape as the MOVEit campaign of 2023. The useful question for a defender is not whether Cl0p sent a ransom note. It is whether an unpatched Cleo instance was reachable during that window, and whether new files, tasks, or administrative users appeared on it.

### BeyondTrust and the Treasury chain

**CVE-2024-12356** (KEV 19 December) is command injection in BeyondTrust Privileged Remote Access and Remote Support. The reported chain also used **CVE-2024-12686** (added to the KEV on 13 January 2025) and the later-disclosed PostgreSQL flaw **CVE-2025-1094** (disclosed on 13 February 2025 by Rapid7 as part of this intrusion). The December KEV entry is CVE-2024-12356. The outcome described with it is compromise of a Remote Support SaaS API key, then access to customer environments that had installed the support client. Privileged remote access is designed to bypass the controls that would stop an ordinary remote session. A command injection in that product is a skeleton key the vendor and the customer share.

### Edge bugs and Windows elevations

**CVE-2024-11667** (KEV 3 December, known ransomware use) is path traversal on multiple Zyxel firewalls. **CVE-2024-51378** (KEV 4 December, known ransomware use) is another incorrect-default-permissions bug in CyberPanel, days after November's CVE-2024-51567. **CVE-2024-3393** (KEV 30 December) is a PAN-OS denial of service triggered by a malicious DNS packet. A firewall that crashes on a DNS packet is an availability incident; combined with November's management-interface chain, PAN-OS was carrying both confidentiality and availability bugs into the end of the year.

On Windows, **CVE-2024-49138** (KEV 10 December) is a heap-based buffer overflow in the Common Log File System driver, used for privilege escalation. **CVE-2024-35250** (KEV 16 December) is an untrusted pointer dereference in a kernel-mode driver. Both are local elevations: they matter after something else, such as a Cleo shell or a phish, has already produced code execution.

The catalog also picked up older issues the same month, including XXE in North Grid Proself (CVE-2023-45727), improper authentication in ProjectSend (CVE-2024-11680), improper access control in Adobe ColdFusion (CVE-2024-20767), command injection on NUUO and Reolink cameras, and hard-coded credentials in Acclaim Systems USAHERDS (CVE-2021-44207). Camera command injection and hard-coded credentials are the same lesson as the firewall bugs: the device was deployed and then forgotten.

| Added | CVE | Product | Issue | Ransomware use |
| --- | --- | --- | --- | --- |
| 2024-12-03 | [CVE-2024-11667](https://nvd.nist.gov/vuln/detail/CVE-2024-11667) | Zyxel firewalls | Path traversal | Known |
| 2024-12-04 | [CVE-2024-51378](https://nvd.nist.gov/vuln/detail/CVE-2024-51378) | CyberPanel | Incorrect default permissions | Known |
| 2024-12-10 | [CVE-2024-49138](https://nvd.nist.gov/vuln/detail/CVE-2024-49138) | Windows CLFS driver | Heap buffer overflow | Not listed |
| 2024-12-13 | [CVE-2024-50623](https://nvd.nist.gov/vuln/detail/CVE-2024-50623) | Cleo MFT products | Unrestricted file upload | Known |
| 2024-12-16 | [CVE-2024-35250](https://nvd.nist.gov/vuln/detail/CVE-2024-35250) | Windows kernel driver | Untrusted pointer dereference | Not listed |
| 2024-12-17 | [CVE-2024-55956](https://nvd.nist.gov/vuln/detail/CVE-2024-55956) | Cleo MFT products | Unauthenticated file upload | Known |
| 2024-12-19 | [CVE-2024-12356](https://nvd.nist.gov/vuln/detail/CVE-2024-12356) | BeyondTrust PRA and RS | Command injection | Not listed |
| 2024-12-30 | [CVE-2024-3393](https://nvd.nist.gov/vuln/detail/CVE-2024-3393) | PAN-OS | Malicious DNS packet | Not listed |

## Major Breaches, Ransomware & Threat Campaigns

On **30 December 2024**, the U.S. Treasury Department told lawmakers that Chinese state-sponsored actors had compromised a BeyondTrust Remote Support SaaS API key through **CVE-2024-12356**. The access reached unclassified Treasury workstations, including systems at the Office of Foreign Assets Control. A later CISA statement, reported on 7 January 2025, described the third-party breach as limited to the Treasury Department. The mechanism is the point to keep: the attackers did not need a Treasury vulnerability. They needed a vendor remote-support key and a bug in the product that minted it.

**Cl0p**'s Cleo campaign, claimed from **12 to 17 December**, is the mass-exploitation twin of that targeted intrusion. Same month, opposite shape: one victim with a privileged-access vendor, and a file-transfer product hit at scale for data theft.

In late December, phishing against Chrome Web Store developer accounts compromised **Cyberhaven** and at least **35 other Chrome extensions**, reaching **over 2.6 million users**. The malicious updates were built to steal session cookies and OAuth tokens. An extension update is signed and delivered by the store. Users do not click Run. Cookie and token theft from the browser is a session hijack against every SaaS those users had open, which is why an extension campaign is an identity incident.

On **13 December 2024**, Germany's Federal Office for Information Security (BSI) sinkholed and disrupted the **BadBox** botnet. The malware was pre-installed on **over 30,000** Android IoT devices sold in Germany. Pre-installed means the supply chain was the initial access. Patching the device after it is on the LAN does not rewind the image it shipped with. For teams elsewhere in the EU, including France, the verified fact is the German disruption of devices sold in Germany, not a published count of French infections. The defensive implication is still local: cheap Android TV boxes and similar IoT gear on a corporate or home network can arrive already enrolled in a botnet.

**Byte Federal** disclosed on **12 December 2024** a breach exposing **58,000** customer records through a GitLab vulnerability. The summary used here does not name the GitLab CVE. A bitcoin-ATM operator's customer file is identity data plus a financial relationship.

## Defender Takeaways

1. **Find every internet-facing Cleo Harmony, VLTrader, and LexiCom instance and patch both CVE-2024-50623 and CVE-2024-55956.** If the host was exposed between 12 and 17 December, review new files, scheduled tasks, and administrative users before calling it clean. File-transfer servers are allowed to receive untrusted content; they are not allowed to execute it. That distinction is the detection goal.

2. **Patch BeyondTrust Privileged Remote Access and Remote Support for CVE-2024-12356, and rotate Remote Support SaaS API keys.** The Treasury intrusion shows a vendor key is enough to reach customer workstations. CVE-2024-12686, catalogued in January, belongs in the same change window. Treat privileged remote-access software as a domain-admin equivalent in the asset list.

3. **Constrain browser extensions.** The Cyberhaven campaign was phishing of the developer account, then a store update to millions of browsers, stealing session cookies and OAuth tokens. Allow-list extensions, alert on a sudden update of a previously trusted one, and be ready to revoke sessions rather than only reset passwords. A stolen cookie does not need the password.

4. **Patch Zyxel firewalls for CVE-2024-11667 and keep PAN-OS current for CVE-2024-3393, and do not treat kernel elevations as the priority over those edges.** CVE-2024-49138 and CVE-2024-35250 matter once code is already running. The ransomware-marked bugs this month are the firewall path traversal, CyberPanel, and Cleo. On the EU side, the BSI BadBox disruption is a reason to inventory pre-imaged Android IoT devices instead of assuming a factory image is clean.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [SOCRadar — Major cyber attacks in review, December 2024](https://socradar.io/major-cyber-attacks-in-review-december-2024/)
- [Dark Reading — CISA: third-party breach limited to Treasury (7 January 2025)](https://www.darkreading.com/cyberattacks-data-breaches/cisa-third-party-data-breach-limited-treasury-dept)
- [BleepingComputer — December 2024 coverage index](https://www.bleepingcomputer.com/news/page/252/)
- [Cleo — product security update (CVE-2024-50623)](https://support.cleo.com/hc/en-us/articles/28408134019735-Cleo-Product-Security-Update)
- [Cleo — CVE-2024-55956](https://support.cleo.com/hc/en-us/articles/28408134019735-Cleo-Product-Security-Update-CVE-2024-55956)
- [BeyondTrust — BT24-10 (CVE-2024-12356)](https://www.beyondtrust.com/trust-center/security-advisories/bt24-10)
- [Microsoft — CVE-2024-49138](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2024-49138)
- [Microsoft — CVE-2024-35250](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-35250)
- [Zyxel — firewall threats advisory, 21 November 2024](https://www.zyxel.com/global/en/support/security-advisories/zyxel-security-advisory-protecting-against-recent-firewall-threats-11-21-2024)
- [CyberPanel change log](https://cyberpanel.net/KnowledgeBase/home/change-logs/)
- [Palo Alto Networks — CVE-2024-3393](https://security.paloaltonetworks.com/CVE-2024-3393)
