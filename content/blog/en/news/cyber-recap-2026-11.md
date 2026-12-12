---
id: "NEWS-2026-11"
title: "Cybersecurity Recap — November 2026: 44 CISA KEVs & Record 1,123 Ransomware Attacks"
seoTitle: "Cyber Recap Nov 2026: 44 KEVs & Record RW"
excerpt: "November 2026 cyber recap: series-high 44 CISA KEVs, record 1,123 ransomware attacks (n0n #1), WordPress, SonicWall, OpenSSH, 1Password and Todoist."
seoDescription: "November 2026 cyber recap: series-high 44 CISA KEVs, record 1,123 ransomware attacks (n0n #1), WordPress, SonicWall, OpenSSH, 1Password and Todoist."
date: "2026-11-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "RANSOMWARE", "WORDPRESS", "SONICWALL", "OPENSSH"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

November 2026 set all-time series highs with 44 CISA KEV additions and 1,122–1,123 ransomware attacks led by n0n. Critical patching spanned WordPress Core, SonicWall SSLVPN, OpenSSH, and Synology DSM, alongside high-profile incidents involving 1Password, Todoist, Optimizely, PLAID KARTE/ZOZO, and SAP.

## Critical Vulnerabilities & KEVs

CISA added **44** vulnerabilities in November 2026, the highest single-month count in this recap series. **One** is linked to known ransomware use: **Synology DiskStation Manager CVE-2024-10441** (added 18 November), improper encoding or escaping of output. [Synology SA_24_20](https://www.synology.com/zh-tw/security/advisory/Synology_SA_24_20). The CVE year is 2024. The exploitation signal is November 2026. NAS devices that were "already patched last year" need a version check against this advisory, not a memory of when the identifier was published.

The other lead entries are current and widespread:

- **WordPress Core CVE-2026-119977** (3 November), a time-of-check time-of-use race. [WordPress 7.1.4](https://wordpress.org/news/2026/10/wordpress-7-1-4). October's PHP2Shell bugs were in the runtime. This one is in core. Both can be present on the same host.
- **SonicWall SonicOS SSLVPN CVE-2026-19868** (6 November), use of single-factor authentication. [SNWLID-2026-0014](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0014). A VPN that accepts one factor is a help-desk and credential-stuffing problem with a network behind it. July and September already put SMA1000 chains on the KEV list; this is the SonicOS SSLVPN product.
- **OpenSSH CVE-2026-123158** (9 November), an unexpected status code or return value. [OpenSSH release notes](https://www.openssh.org/releasenotes.html). SSH is the management plane for everything that is not a Windows domain. Patch the internet-facing bastions first, then the appliances that embed OpenSSH and do not show up in a Linux package report.

Same-week enterprise gateways and clients, all added on 10 November unless noted:

- Barracuda Email Security Gateway authentication bypass **CVE-2026-116606** and command injection **CVE-2026-111560** (the second is catalogued against multiple Barracuda products). [Barracuda](https://trust.barracuda.com/security/pre-authentication-authorization-bypass-command-injection).
- Microsoft Outlook **CVE-2026-124194**, missing user interaction for a potentially unsafe action. [Microsoft](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-124194).
- Google Chromium use-after-free **CVE-2026-125350**. [Chrome stable channel](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html).
- Cisco BroadWorks XML external entity **CVE-2026-20320**. [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-bworks-xxe-uwUd7CEt).

Also named in the month's KEV headlines: IBM Aspera Faspex incorrect authorization **CVE-2026-123218** (9 November), SignalWire FreeSwitch code injection **CVE-2026-116779** (9 November), and GPUStack improper authentication **CVE-2026-102895** (9 November). Later rows that belong in an enterprise queue: VMware vCenter authentication bypass **CVE-2026-123890** (20 November), Cisco Expressway hard-coded credentials **CVE-2026-76466** (20 November), SAP NetWeaver **CVE-2025-42884** (20 November, improper neutralization of special elements in data query logic), Drupal Core remote code execution **CVE-2026-132165** (24 November), Optimizely Web Experimentation **CVE-2026-132224** (24 November, external control of critical state data), and LiteLLM **CVE-2026-40217** (18 November).

## Major Breaches & Ransomware

November set the highest single-month ransomware volume on record. Comparitech logged **1,122** attacks. Check Point Research logged **1,123**. Both describe more than **37 attacks a day**. **n0n** took the number-one spot globally, in a month Check Point also tied to rising generative-AI risk. Two counters, one attack apart, are close enough to treat as the same record. They are not a license to publish a third blended number.

The credential wave hit tools people trust with everything else. **1Password** disclosed an incident that started from a hijacked employee GitHub account. **Todoist** suffered a stolen code-repository credential. **SAP** faced reported stolen employee tokens, alongside exploitation of an unpatched NetWeaver flaw. The KEV row for NetWeaver this month is **CVE-2025-42884**. The breach write-up does not print that identifier next to the "unpatched flaw" sentence, so this recap does not assert they are the same bug. Patch the KEV. Investigate the token theft as its own incident.

On the web supply chain, **Optimizely** had a signup-flow flaw that enabled injection into a trusted script. CISA added **CVE-2026-132224** on 24 November; the vendor's incident report is the advisory of record. **PLAID KARTE** and **ZOZO** were hit through a public-route vulnerability that exposed customer records. No separate record count for that exposure is in the source pack.

## Defender Takeaways

- Order the week as: Synology **CVE-2024-10441** (the only ransomware-linked KEV), SonicWall SSLVPN **CVE-2026-19868** (turn single-factor off), OpenSSH **CVE-2026-123158** on bastions, WordPress **CVE-2026-119977**, then Barracuda's pre-auth pair. A 44-CVE month is how teams drown. These five are how you do not.
- 1Password and Todoist are a GitHub-credential story. A password manager's own incident began with an employee GitHub account. Rotate tokens that a hijacked GitHub identity could have minted, review org SSO and deploy keys, and do not assume the password manager's vault encryption answers a stolen source-control secret.
- For SAP, separate two workstreams: emergency patching of NetWeaver **CVE-2025-42884**, and a token-theft investigation for the reported stolen employee tokens. Expressway **CVE-2026-76466** is hard-coded credentials on a collaboration edge. Same rule as July's Cisco FMC bug: rotate after the patch.
- French and EU enterprises running WordPress, NAS filers, and SAP should treat this record month as a CERT-FR and ANSSI sequencing problem. Ransomware at more than 37 claimed attacks a day means backup restore tests move up next to the KEV list. Optimizely's trusted-script injection is a tag-manager review: third-party JavaScript on the signup flow is production code.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Synology SA_24_20, CVE-2024-10441](https://www.synology.com/zh-tw/security/advisory/Synology_SA_24_20)
- [WordPress 7.1.4, CVE-2026-119977](https://wordpress.org/news/2026/10/wordpress-7-1-4)
- [SonicWall SNWLID-2026-0014](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0014)
- [OpenSSH release notes](https://www.openssh.org/releasenotes.html)
- [Barracuda pre-auth advisory](https://trust.barracuda.com/security/pre-authentication-authorization-bypass-command-injection)
- [Microsoft Outlook, CVE-2026-124194](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-124194)
- [Cisco BroadWorks, CVE-2026-20320](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-bworks-xxe-uwUd7CEt)
- [SAP bulletin, CVE-2025-42884](https://support.sap.com/en/my-support/knowledge-base/security-notes-news/bulletin-2025.html)
- [Optimizely incident report, 17 November 2026](https://pages.optimizely.com/rs/947-RKE-048/images/Security%20Incident%20Report%20-%20Optimizely%20Web%20Experimentation%20-%20Nov%2017%202026.pdf)
- [Broadcom vCenter, CVE-2026-123890](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39495)
- [Check Point — November 2026 landscape](https://blog.checkpoint.com/security/november-2026-cyber-threat-landscape-record-ransomware-rising-genai-risk-and-n0n-taking-the-top-spot/)
- [Comparitech — Ransomware roundup: November 2026](https://www.comparitech.com/news/ransomware-roundup-november-2026/)
- [Vgentive — October and November 2026](https://www.vgentive.com/insights/biggest-cyber-attacks-october-november-2026)
- [CM Alliance — November 2026](https://www.cm-alliance.com/cybersecurity-blog/cyber-attacks-breaches-ransomware-november-2026)
