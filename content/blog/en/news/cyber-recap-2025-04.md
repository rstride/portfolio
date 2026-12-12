---
id: "NEWS-2025-04"
title: "Cybersecurity Recap — April 2025: SAP NetWeaver, Ivanti, M&S & SK Telecom"
seoTitle: "Cyber Recap Apr 2025: SAP, Ivanti & M&S"
excerpt: "April 2025 cyber recap: 15 CISA KEVs, SAP NetWeaver CVE-2025-31324, Ivanti CVE-2025-22457, CrushFTP CVE-2025-31161, M&S, SK Telecom and DaVita."
seoDescription: "April 2025 cyber recap: 15 CISA KEVs, SAP NetWeaver CVE-2025-31324, Ivanti CVE-2025-22457, CrushFTP CVE-2025-31161, M&S, SK Telecom and DaVita."
date: "2025-04-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-31324", "CVE-2025-22457", "CVE-2025-31161", "SAP", "IVANTI"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

April 2025 brought 15 CISA KEV additions, including SAP NetWeaver zero-day CVE-2025-31324, Ivanti Connect Secure CVE-2025-22457, CrushFTP CVE-2025-31161, and Windows CLFS CVE-2025-29824. Major incidents included the Marks & Spencer attack, SK Telecom's 23M USIM breach, Yale New Haven Health (5.5M), and RansomHub's disappearance.

## Critical Vulnerabilities & KEVs

CISA added 15 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in April 2025. Four are linked to known ransomware campaigns, and they are the month's operational core: SAP NetWeaver [CVE-2025-31324](https://me.sap.com/notes/3594142), Ivanti [CVE-2025-22457](https://www.cisa.gov/cisa-mitigation-instructions-cve-2025-22457), CrushFTP [CVE-2025-31161](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=Update), and Windows CLFS [CVE-2025-29824](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-29824).

### SAP NetWeaver Visual Composer

[CVE-2025-31324](https://me.sap.com/notes/3594142) joined the catalog on 29 April. It is an unauthenticated unrestricted file upload on SAP NetWeaver that allows webshell deployment and full remote code execution on internet-facing servers. Espionage operators and ransomware crews both weaponized it quickly. SAP's note 3594142 is the vendor reference.

### Ivanti Connect Secure

[CVE-2025-22457](https://www.cisa.gov/cisa-mitigation-instructions-cve-2025-22457) was added on 4 April. It is a stack-based buffer overflow in Ivanti Connect Secure, Policy Secure, and ZTA gateways, exploitable before authentication. Suspected China-nexus actors tracked as UNC5221, and ransomware affiliates, used it to deploy persistent malware. CISA published dedicated mitigation instructions.

### CrushFTP

[CVE-2025-31161](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=Update) was added on 7 April and is also identified in the month's reporting as CVE-2025-2825. The flaw lets an unauthenticated attacker impersonate an administrator. Exploitation accelerated after a public proof of concept. The KEV entry dated 7 April is CVE-2025-31161, and CISA marks it as used in known ransomware campaigns.

### Windows CLFS, NTLM disclosure, and Apple

[CVE-2025-29824](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-29824), a Common Log File System driver use-after-free, was added on 8 April. Ransomware group Storm-2460 used it, with PipeMagic, to escalate to SYSTEM. [CVE-2025-24054](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-24054), added on 17 April, is an NTLM hash-disclosure spoofing bug abused in phishing to leak NTLMv2 hashes.

The same 17 April update added Apple [CVE-2025-31200](https://support.apple.com/en-us/122282) (CoreAudio memory corruption) and [CVE-2025-31201](https://support.apple.com/en-us/122282) (an RPAC arbitrary read/write). They were chained in extremely sophisticated targeted attacks against iOS and macOS.

### Other April KEV additions

[CVE-2025-24813](https://lists.apache.org/thread/j5fkjv2k477os90nczf2v9l61fb0kkgq), an Apache Tomcat path-equivalence flaw that can lead to remote code execution, was added on 1 April. Gladinet CentreStack and Triofox [CVE-2025-30406](https://nvd.nist.gov/vuln/detail/CVE-2025-30406), a hard-coded cryptographic key, was added on 8 April. Commvault Web Server [CVE-2025-3928](https://documentation.commvault.com/securityadvisories/CV_2025_03_1.html) was added on 28 April and was exploited in Azure environments. Broadcom Brocade Fabric OS [CVE-2025-1976](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25602), a code-injection bug, was added the same day. The rest of the April catalog includes Linux kernel [CVE-2024-53150](https://nvd.nist.gov/vuln/detail/CVE-2024-53150) and [CVE-2024-53197](https://nvd.nist.gov/vuln/detail/CVE-2024-53197), SonicWall SMA100 command injection [CVE-2021-20035](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2021-0022), and Qualitia Active! Mail [CVE-2025-42599](https://nvd.nist.gov/vuln/detail/CVE-2025-42599).

## Major Breaches & Ransomware/Threats

### Marks & Spencer

Late in April, Marks & Spencer suffered severe disruption to contactless payments, click-and-collect, and online orders. The campaign is attributed to Scattered Spider and DragonForce ransomware. Lost operating profit was later estimated at about £300 million.

### SK Telecom

South Korea's largest mobile carrier confirmed a major intrusion that exposed USIM authentication data across its entire customer base, on the order of 23 million subscribers and above.

### Yale New Haven Health and DaVita

Yale New Haven Health disclosed on 23 April that personal and medical data of 5.5 million patients was compromised after an intrusion on 8 March. DaVita, a large U.S. kidney-dialysis provider, was hit by Interlock ransomware in April. Operations were disrupted and 1.5 TB of data was stolen.

### VeriSource, Hertz, RansomHub, and 4chan

Benefits administrator VeriSource notified 4 million people, in disclosures dated 14–17 April, of a breach from February 2024. Hertz began notifying customers affected by the Cl0p campaign against the Cleo zero-day. RansomHub, then a dominant ransomware-as-a-service, went offline after 1 April during an internal clash with DragonForce. Qilin moved to the top of global claims, with 67 to 74 claimed victims in April. In the same month, Operation Soyclipse compromised 4chan and exposed admin tools, staff details, and PHP source code.

## Defender Takeaways

1. **Treat internet-facing SAP NetWeaver as an emergency patch.** CVE-2025-31324 is unauthenticated file upload to remote code execution, and CISA links it to known ransomware. Apply SAP note 3594142 and look for webshells on Visual Composer systems that were reachable from the internet. SAP estates are common in French and EU enterprises; this is the class of exposed business application CERT-FR and ANSSI expect operators to patch or isolate immediately.

2. **Patch Ivanti VPN appliances with the CISA instructions in hand.** CVE-2025-22457 hits Connect Secure, Policy Secure, and ZTA gateways before authentication. UNC5221 and ransomware affiliates used it for persistent malware. Edge VPNs remain a standing CERT-FR priority: if the appliance is the remote-access path, it is also the intrusion path.

3. **Close CrushFTP admin impersonation.** CVE-2025-31161 (also tracked as CVE-2025-2825) lets an unauthenticated attacker impersonate an administrator, and a public proof of concept sped exploitation. Patch from the CrushFTP update note and review administrator accounts created around 7 April.

4. **Ship the CLFS and Apple fixes, and watch NTLM phishing.** CVE-2025-29824 gave Storm-2460 SYSTEM through the CLFS driver. CVE-2025-24054 leaks NTLMv2 hashes via phishing. CVE-2025-31200 and CVE-2025-31201 were chained against iOS and macOS in extremely sophisticated attacks. Retailers watching the Marks & Spencer outage should also rehearse recovery for contactless payments, click-and-collect, and online orders, which failed together in that Scattered Spider / DragonForce campaign.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [SAP note 3594142 (CVE-2025-31324)](https://me.sap.com/notes/3594142)
- [CISA mitigation instructions for CVE-2025-22457](https://www.cisa.gov/cisa-mitigation-instructions-cve-2025-22457)
- [CrushFTP update note (CVE-2025-31161)](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=Update)
- [Microsoft CVE-2025-29824](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-29824)
- [Microsoft CVE-2025-24054](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-24054)
- [Apple support: CVE-2025-31200 and CVE-2025-31201](https://support.apple.com/en-us/122282)
- [Apache Tomcat mailing list (CVE-2025-24813)](https://lists.apache.org/thread/j5fkjv2k477os90nczf2v9l61fb0kkgq)
- [Commvault advisory CV_2025_03_1 (CVE-2025-3928)](https://documentation.commvault.com/securityadvisories/CV_2025_03_1.html)
- [CM Alliance — April 2025](https://www.cm-alliance.com/cybersecurity-blog/april-2025-major-cyber-attacks-ransomware-attacks-and-data-breaches)
- [SOCRadar — April 2025](https://socradar.io/blog/major-cyber-attacks-in-review-april-2025/)
- [Comparitech — ransomware roundup, April 2025](https://www.comparitech.com/news/ransomware-roundup-april-2025/)
- [Cyble — Qilin tops April 2025](https://cyble.com/blog/qilin-tops-april-2025-ransomware-report/)
