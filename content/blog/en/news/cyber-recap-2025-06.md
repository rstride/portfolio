---
id: "NEWS-2025-06"
title: "Cybersecurity Recap — June 2025: Citrix NetScaler, Roundcube RCE & 16B Credentials"
seoTitle: "Cyber Recap Jun 2025: Citrix & Roundcube"
excerpt: "June 2025 cyber recap: 20 CISA KEVs, Citrix NetScaler CVE-2025-6543, WebDAV CVE-2025-33053, Erlang SSH, Roundcube CVE-2025-49113 and Nobitex $90M."
seoDescription: "June 2025 cyber recap: 20 CISA KEVs, Citrix NetScaler CVE-2025-6543, WebDAV CVE-2025-33053, Erlang SSH, Roundcube CVE-2025-49113 and Nobitex $90M."
date: "2025-06-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-6543", "CVE-2025-49113", "CVE-2025-32433", "CITRIX"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

June 2025 logged 20 CISA KEV entries led by Citrix NetScaler CVE-2025-6543, Stealth Falcon's WebDAV zero-day CVE-2025-33053, three Qualcomm Adreno zero-days, Erlang/OTP SSH CVE-2025-32433, and Roundcube RCE CVE-2025-49113, alongside a 16B infostealer compilation, Zoomcar (8.4M), Episource (5.4M), and Nobitex ($90M).

## Critical Vulnerabilities & KEVs

CISA added 20 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in June 2025. One is linked to known ransomware campaigns: FortiOS hard-coded credentials [CVE-2019-6693](https://fortiguard.com/advisory/FG-IR-19-007), added on 25 June.

### Citrix NetScaler

[CVE-2025-6543](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX694788), a buffer overflow on NetScaler ADC and Gateway, was added on 30 June and was already exploited. Citrix disclosed it alongside [CVE-2025-5777](https://nvd.nist.gov/vuln/detail/CVE-2025-5777), later called Citrix Bleed 2. CISA added CVE-2025-5777 to the catalog in July. Citrix documents CVE-2025-6543 in CTX694788.

### Windows WebDAV

[CVE-2025-33053](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-33053) was added on 10 June. It is an external control of file name or path in Windows. Stealth Falcon exploited it against government and defense targets in the Middle East.

### Qualcomm Adreno, Chrome, and Apple

Three Adreno GPU driver bugs were added on 3 June and exploited in targeted Android attacks: [CVE-2025-21479](https://docs.qualcomm.com/product/publicresources/securitybulletin/june-2025-bulletin.html) and [CVE-2025-21480](https://docs.qualcomm.com/product/publicresources/securitybulletin/june-2025-bulletin.html) (incorrect authorization) and [CVE-2025-27038](https://docs.qualcomm.com/product/publicresources/securitybulletin/june-2025-bulletin.html) (use-after-free). Qualcomm's June 2025 bulletin covers all three.

Chromium V8 [CVE-2025-5419](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop.html), an out-of-bounds read and write, was added on 5 June. Apple [CVE-2025-43200](https://support.apple.com/en-us/122174) was added on 16 June and linked to targeted spyware campaigns.

### Erlang/OTP SSH

[CVE-2025-32433](https://github.com/erlang/otp/security/advisories/GHSA-37cp-fgq5-7wc2) was added on 9 June. It is a missing-authentication flaw in the Erlang/OTP SSH server, scored CVSS 10.0, and it was exploited in the wild. The OTP advisory is GHSA-37cp-fgq5-7wc2.

### Roundcube and other June KEVs

Roundcube Webmail cross-site scripting [CVE-2024-42009](https://roundcube.net/news/2024/08/04/security-updates-1.6.8-and-1.5.8) was added on 9 June. Critical Roundcube remote code execution CVE-2025-49113 was disclosed in June and affected more than 84,000 instances.

The rest of the month's major additions include ConnectWise ScreenConnect improper authentication [CVE-2025-3935](https://www.connectwise.com/company/trust/security-bulletins/screenconnect-security-patch-2025.4) (2 June); Craft CMS code injection [CVE-2024-56145](https://github.com/craftcms/cms/security/advisories/GHSA-2p6p-9rc9-62j9) and [CVE-2025-35939](https://nvd.nist.gov/vuln/detail/CVE-2025-35939) (2 June); Wazuh Server deserialization [CVE-2025-24016](https://wazuh.com/blog/addressing-the-cve-2025-24016-vulnerability/) (10 June); and AMI MegaRAC SPx authentication bypass [CVE-2024-54085](https://go.ami.com/hubfs/Security%20Advisories/2025/AMI-SA-2025003.pdf) (25 June).

## Major Breaches & Ransomware/Threats

### A 16 billion credential compilation

Researchers reported exposed datasets totaling about 16 billion credential records, aggregated from years of infostealer logs and earlier breaches. The compilation is fuel for credential stuffing and account takeover.

### Zoomcar, Episource, and Ahold Delhaize

Zoomcar, an Indian car-sharing platform, confirmed unauthorized access disclosed on 16 June and detected on 9 June. It exposed personal data of 8.4 million users. U.S. healthcare IT vendor Episource reported 5,418,866 people affected by a ransomware intrusion in January and February 2025, the second-largest U.S. HHS healthcare breach of 2025 at the time. On 26 June, grocery group Ahold Delhaize confirmed that its November 2024 U.S. ransomware attack, attributed to INC Ransom, exposed personal, financial, and health data of 2.2 million people.

### Predatory Sparrow, Nobitex, and Bank Sepah

The pro-Israel hacktivist group Predatory Sparrow disrupted Iranian banking infrastructure and burned $90 million in cryptocurrency at the Iranian exchange Nobitex.

### Roundcube fallout, Qilin, and Lee Enterprises

Cock.li confirmed that more than 1 million accounts were compromised through legacy Roundcube flaws. Qilin remained the top ransomware group globally, with 81 claimed victims, exploiting Fortinet CVE-2024-21762 and CVE-2024-55591. Lee Enterprises finalized the count from its February Qilin breach at 39,779 people.

## Defender Takeaways

1. **Patch NetScaler, and keep CVE-2025-5777 on the July list.** CVE-2025-6543 is an exploited memory overflow on ADC and Gateway. Citrix disclosed Citrix Bleed 2, CVE-2025-5777, in the same window, and CISA catalogued that second bug in July. Remote-access gateways are a standing CERT-FR priority for French and EU operators: one June change does not close the summer's Citrix set.

2. **Find every exposed Erlang/OTP SSH server.** CVE-2025-32433 is CVSS 10.0 and skips authentication. Telecom, messaging, and embedded stacks that ship OTP SSH need the GHSA-37cp-fgq5-7wc2 fix, or the service removed from untrusted networks. That inventory is the practical ANSSI-style question: which management protocols are reachable, and which of them still accept unauthenticated sessions?

3. **Update Roundcube for both the catalogued XSS and the June RCE.** CVE-2024-42009 entered the KEV catalog on 9 June. CVE-2025-49113, disclosed the same month, affected more than 84,000 instances. Cock.li's loss of more than 1 million accounts shows what legacy webmail flaws still cost.

4. **Retire hard-coded FortiOS credentials, then clear the admin-tool list.** The month's only ransomware-linked KEV is CVE-2019-6693. The same weeks added ScreenConnect CVE-2025-3935, Wazuh CVE-2025-24016, Craft CMS CVE-2024-56145 and CVE-2025-35939, and MegaRAC CVE-2024-54085. On endpoints, ship the WebDAV fix CVE-2025-33053 (Stealth Falcon), the three Adreno GPU fixes, Chrome CVE-2025-5419, and Apple CVE-2025-43200. The 16 billion credential compilation is a prompt to enforce MFA where infostealer logs may already hold reused passwords.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Citrix CTX694788 (CVE-2025-6543)](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX694788)
- [Microsoft CVE-2025-33053](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-33053)
- [Qualcomm June 2025 security bulletin](https://docs.qualcomm.com/product/publicresources/securitybulletin/june-2025-bulletin.html)
- [Chrome stable channel update, June 2025](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop.html)
- [Apple support: CVE-2025-43200](https://support.apple.com/en-us/122174)
- [Erlang/OTP advisory GHSA-37cp-fgq5-7wc2 (CVE-2025-32433)](https://github.com/erlang/otp/security/advisories/GHSA-37cp-fgq5-7wc2)
- [Roundcube 1.6.8 and 1.5.8 security updates (CVE-2024-42009)](https://roundcube.net/news/2024/08/04/security-updates-1.6.8-and-1.5.8)
- [Fortinet advisory FG-IR-19-007 (CVE-2019-6693)](https://fortiguard.com/advisory/FG-IR-19-007)
- [Wazuh on CVE-2025-24016](https://wazuh.com/blog/addressing-the-cve-2025-24016-vulnerability/)
- [AMI MegaRAC advisory AMI-SA-2025003 (CVE-2024-54085)](https://go.ami.com/hubfs/Security%20Advisories/2025/AMI-SA-2025003.pdf)
- [CM Alliance — June 2025](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-ransomware-attacks-and-data-breaches-of-june-2025)
- [IT Governance — June 2025](https://www.itgovernance.co.uk/blog/global-data-breaches-and-cyber-attacks-in-june-2025-over-16-billion-records-exposed)
- [SOCRadar — June 2025](https://socradar.io/blog/major-cyber-attacks-june-2025/)
- [CYFIRMA — ransomware, June 2025](https://www.cyfirma.com/research/tracking-ransomware-june-2025/)
