---
id: "NEWS-2025-05"
title: "Cybersecurity Recap — May 2025: Coinbase Breach, Cetus $223M & Langflow RCE"
seoTitle: "Cyber Recap May 2025: Coinbase & Langflow"
excerpt: "May 2025 cyber recap: 24 CISA KEVs, Langflow CVE-2025-3248, Fortinet CVE-2025-32756, Ivanti EPMM, Coinbase insider breach, Cetus $223M and Dior."
seoDescription: "May 2025 cyber recap: 24 CISA KEVs, Langflow CVE-2025-3248, Fortinet CVE-2025-32756, Ivanti EPMM, Coinbase insider breach, Cetus $223M and Dior."
date: "2025-05-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-3248", "CVE-2025-32756", "COINBASE", "LOCKBIT"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

May 2025 added 24 CISA KEVs, headlined by five Microsoft zero-days, Langflow RCE CVE-2025-3248, Fortinet CVE-2025-32756, SAP NetWeaver CVE-2025-42999, and Ivanti EPMM CVE-2025-4427/4428. Major incidents included Coinbase's insider breach ($20M extortion), Cetus Protocol's $223M DeFi hack, UK retail/Dior breaches, and LockBit's leaked panel.

## Critical Vulnerabilities & KEVs

CISA added 24 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in May 2025. Two are linked to known ransomware campaigns: Langflow [CVE-2025-3248](https://github.com/advisories/GHSA-c995-4fw3-j39m) and SAP NetWeaver [CVE-2025-42999](https://me.sap.com/notes/3604119).

### Five Microsoft zero-days

On 13 May, CISA catalogued five Windows bugs already exploited in the wild. Two of them sit in the Common Log File System driver, the same component hit in April by ransomware-linked CVE-2025-29824.

| CVE | Component | Weakness |
| --- | --- | --- |
| CVE-2025-32701 | CLFS driver | Use-after-free |
| CVE-2025-32706 | CLFS driver | Heap-based buffer overflow |
| CVE-2025-32709 | Ancillary Function Driver for WinSock | Use-after-free |
| CVE-2025-30397 | Scripting Engine | Type confusion |
| CVE-2025-30400 | DWM Core Library | Use-after-free |

Microsoft's update guide documents [CVE-2025-32701](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-32701), [CVE-2025-32706](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-32706), [CVE-2025-32709](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-32709), [CVE-2025-30397](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-30397), and [CVE-2025-30400](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-30400).

### Langflow and SAP NetWeaver

[CVE-2025-3248](https://github.com/advisories/GHSA-c995-4fw3-j39m) was added on 5 May. Missing authentication in the Langflow AI workflow builder allows unauthenticated code execution. It was exploited quickly and linked to ransomware and botnet activity. [CVE-2025-42999](https://me.sap.com/notes/3604119), a SAP NetWeaver deserialization flaw added on 15 May, was exploited alongside April's unrestricted-upload bug CVE-2025-31324. Both May entries are marked as known ransomware use.

### Fortinet pre-auth remote code execution

[CVE-2025-32756](https://fortiguard.fortinet.com/psirt/FG-IR-25-254) was added on 14 May. It is a stack-based buffer overflow and a critical pre-authentication remote code execution flaw in FortiVoice, FortiMail, FortiNDR, FortiRecorder, and FortiCamera, exploited as a zero-day. Fortinet tracks it as FG-IR-25-254.

### Ivanti Endpoint Manager Mobile

[CVE-2025-4427](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM) (authentication bypass) and [CVE-2025-4428](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM) (code injection) were added on 19 May. Chained, they give unauthenticated remote code execution on Ivanti EPMM appliances, and that chain was exploited in the wild.

### Other May KEV additions

Commvault Command Center path traversal [CVE-2025-34028](https://documentation.commvault.com/securityadvisories/CV_2025_04_1.html) was added on 2 May. TeleMessage TM SGNL [CVE-2025-47729](https://nvd.nist.gov/vuln/detail/CVE-2025-47729), hidden functionality, was added on 12 May after high-profile breaches of archived government messages. FreeType out-of-bounds write [CVE-2025-27363](https://nvd.nist.gov/vuln/detail/CVE-2025-27363) was added on 6 May. Samsung MagicINFO 9 Server path traversal [CVE-2025-4632](https://security.samsungtv.com/securityUpdates#SVP-MAY-2025) was added on 22 May.

## Major Breaches & Ransomware/Threats

### Coinbase

Coinbase disclosed on 15 May that criminals had bribed overseas customer-support contractors. Their access dated back to December 2024. They stole personal and KYC data of 69,461 customers and demanded $20 million. Coinbase refused to pay, offered a $20 million bounty for the attackers, and estimated remediation and reimbursement at $180 million to $400 million.

### Cetus Protocol

On 22 May, attackers exploited a smart-contract math and library bug in the Sui-based Cetus Protocol liquidity pools and drained about $223 million in crypto assets.

### UK retail and Dior

Scattered Spider and DragonForce activity escalated across Marks & Spencer, Co-op, and Harrods. Dior confirmed a customer-data breach in May.

### LockBit's affiliate panel

Unknown hackers defaced LockBit's dark-web affiliate panel, likely through the PHP CGI flaw CVE-2024-4577, and leaked its MySQL database. The leak included nearly 60,000 Bitcoin addresses, victim negotiation chats, and affiliate configurations.

### Kettering Health, Nova Scotia Power, and other disclosures

Interlock hit the Ohio healthcare network Kettering Health, affecting 1.69 million people. Canadian utility Nova Scotia Power confirmed a ransomware attack that exposed data of about 280,000 customers and said it refused to pay. MathWorks confirmed a ransomware outage on 26 May. LexisNexis Risk Solutions disclosed a breach affecting 364,000 people on 28 May. The UK Legal Aid Agency disclosed a major breach of legal-aid applicant records.

## Defender Takeaways

1. **Take unauthenticated AI workflow tools off the internet.** Langflow CVE-2025-3248 is missing authentication, leads to code execution, and is linked to ransomware and botnets. Patch it, and keep the UI on a network that untrusted clients cannot reach. French and EU teams rolling out LLM workflow builders should put them through the same CERT-FR exposure review as any other internet-facing admin application.

2. **Patch both SAP NetWeaver bugs together.** May's CVE-2025-42999 was exploited alongside April's CVE-2025-31324. A server fixed for the file upload and still missing the deserialization patch is the combination attackers already used. SAP note 3604119 covers the May flaw.

3. **Chain the Ivanti EPMM fixes, and patch Fortinet voice and mail.** CVE-2025-4427 and CVE-2025-4428 are the bypass and the code injection. Mobile device management is a control plane: an unauthenticated chain there is a fleet-wide event. Fortinet CVE-2025-32756 is pre-auth remote code execution on FortiVoice, FortiMail, FortiNDR, FortiRecorder, and FortiCamera. Edge and appliance patching remains the CERT-FR and ANSSI default for this class of product.

4. **Install the 13 May Windows updates, with CLFS first.** CVE-2025-32701 and CVE-2025-32706 are the second and third CLFS driver bugs in two months, after April's ransomware-linked CVE-2025-29824. The same release covers AFD CVE-2025-32709, scripting engine CVE-2025-30397, and DWM CVE-2025-30400. Separately, Coinbase's contractor bribery is a reason to limit what overseas support staff can export from KYC systems: the stolen set was 69,461 customers, and the extortion demand was $20 million.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [GitHub advisory GHSA-c995-4fw3-j39m (Langflow CVE-2025-3248)](https://github.com/advisories/GHSA-c995-4fw3-j39m)
- [SAP note 3604119 (CVE-2025-42999)](https://me.sap.com/notes/3604119)
- [Fortinet PSIRT FG-IR-25-254 (CVE-2025-32756)](https://fortiguard.fortinet.com/psirt/FG-IR-25-254)
- [Ivanti EPMM security advisory (CVE-2025-4427 and CVE-2025-4428)](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM)
- [Microsoft CVE-2025-32701](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-32701)
- [Commvault advisory CV_2025_04_1 (CVE-2025-34028)](https://documentation.commvault.com/securityadvisories/CV_2025_04_1.html)
- [Samsung MagicINFO security updates, May 2025](https://security.samsungtv.com/securityUpdates#SVP-MAY-2025)
- [SOCRadar — May 2025](https://socradar.io/blog/major-cyber-attacks-in-review-may-2025/)
- [CM Alliance — May 2025](https://www.cm-alliance.com/cybersecurity-blog/may-2025-biggest-cyber-attacks-ransomware-attacks-and-data-breaches)
- [SecurityWeek — Nova Scotia Power](https://www.securityweek.com/nova-scotia-power-confirms-ransomware-attack-280k-notified-of-data-breach/)
- [PKWARE — May 2025 data breach report](https://www.pkware.com/blog/data-breach-report-may-2025)
