---
id: "NEWS-2026-10"
title: "Cybersecurity Recap — October 2026: Black October, PHP2Shell & $6.34B Binance Theft"
seoTitle: "Cyber Recap Oct 2026: PHP2Shell & Binance"
excerpt: "October 2026 cyber recap: 36 CISA KEVs, PHP2Shell CVE-2026-109618, $6.34B Binance theft, GitLab CVSS 10.0 CVE-2026-110264, eMudhra CA and LiteLLM."
seoDescription: "October 2026 cyber recap: 36 CISA KEVs, PHP2Shell CVE-2026-109618, $6.34B Binance theft, GitLab CVSS 10.0 CVE-2026-110264, eMudhra CA and LiteLLM."
date: "2026-10-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "PHP2SHELL", "CVE-2026-109618", "CVE-2026-110264", "BINANCE", "GITLAB"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

'Black October' 2026 logged 36 CISA KEVs and 953 ransomware victims, rocked by a record $6.34B Binance hot-wallet theft, PHP2Shell (CVE-2026-109618/109619), GitLab CVSS 10.0 CVE-2026-110264, Brotli node2shell, EDK II PXE RCE, LiteLLM v1.107.0 compromise, and eMudhra's weak-CA-key exit.

## Critical Vulnerabilities & KEVs

CISA added **36** vulnerabilities in October 2026. **None** is flagged as known ransomware use. Teams still called the month **Black October**: AI-assisted vulnerability research produced a cluster of critical flaws in Internet infrastructure, and several of the worst were not waiting on a KEV row to be real.

**PHP2Shell** is the pair defenders will be cleaning up longest. **CVE-2026-109618** (PHP memory corruption) and **CVE-2026-109619** (stale internal request state) were disclosed on 21 October and added to the KEV on 26 October. They are AI-discovered memory-management remote-code-execution flaws affecting about **70%** of websites, including WordPress, Drupal, and Joomla. Active exploitation against Apache **mod_php** was confirmed by 24 October, and NSA and CISA set emergency remediation deadlines. [PHP](https://www.php.net/). A memory bug in the language runtime is not a plugin update. It is every virtual host on the box, including the ones nobody inventories because "it is just a brochure site."

The same late-October week, still from the verified headline rather than from a KEV flag:

- **Brotli "node2shell," CVE-2026-111497**, disclosed 21 October, KEV 27 October, catalogued as an unchecked return value. [Brotli 1.2.1](https://github.com/google/brotli/releases/tag/v1.2.1).
- **GitLab CVE-2026-110264**, disclosed 21 October, described as a CVSS 10.0 remote-code-execution flaw. It is not in the October KEV table used here.
- **EDK II CVE-2026-97631**, 22 October, CVSS 9.5, pre-boot remote code execution over UEFI PXE. Not in that KEV table.
- **Linux kernel CVE-2026-98432**, TCP remote code execution, CVSS 9.8. Not in that KEV table.
- **Oracle E-Business Suite CVE-2026-101767**, 20 October, unauthenticated SQL injection. Not in that KEV table.

The catalog did record a long perimeter list. Prioritize these by what they sit in front of: Citrix NetScaler **CVE-2026-88779** (4 October); Ivanti Connect Secure authentication bypass by spoofing **CVE-2026-104935** (13 October), with further Connect Secure entries **CVE-2026-111357** and **CVE-2026-118527** on 30 October; Palo Alto PAN-OS code injection **CVE-2026-0322** (14 October); Cisco Secure Email Gateway path traversal **CVE-2026-76519** (14 October); Fortinet FortiMail path traversal **CVE-2026-104286** (1 October); Microsoft Windows command injection **CVE-2026-96951** (13 October); Atlassian arbitrary file access **CVE-2026-21589** (15 October).

## Major Breaches & Ransomware

On 29 October, a **Binance** hot-wallet theft of **$6.34 billion** became the largest cryptocurrency theft in history. About **$2.85 billion** was frozen or intercepted. The FBI pointed to North Korea. The chain, as verified, starts with fake job interviews, then a malicious package, then a compromised internal AI tool, then a stolen deployment token on a wallet engineer's laptop. That is a hiring-process and developer-endpoint incident that ended in a hot wallet. The AI tool is in the path; it is not a substitute explanation for the stolen token.

**eMudhra** had cryptographically weak keys on **eight** intermediate CA certificates between 17 and 22 October. Chrome shipped emergency CRLSet revocations and Mozilla shipped OneCRL revocations. On 22 October, eMudhra exited the global SSL/TLS certificate-authority business. Trust stores, not a single website, were the thing being repaired.

**LiteLLM 1.107.0** was compromised on 21 October. Stolen developer credentials were used to publish credential-stealing packages on PyPI and images on Docker Hub, aimed at AI API keys and cloud secrets. This is a different release from the March 1.82.7 and 1.82.8 TeamPCP copies. Pin checks have to name the version, not the project.

Also named, without extra figures in the source pack: a **ConnectWise Cloud Backup** incident from 13 to 20 October, **IDC Frontier** cloud ransomware, an **Ahold Delhaize** outage, and a hack of refrigerators at a French supermarket. Ransomware leak sites listed **953** victims, up 21% month over month, pushing 2026 past all of 2025 with two months still to go.

## Defender Takeaways

- PHP is the emergency. Patch **CVE-2026-109618** and **CVE-2026-109619** on every mod_php host, including appliances and "temporary" campaign sites, and do it inside the NSA and CISA deadlines rather than the next sprint. WordPress, Drupal, and Joomla are affected because they run on PHP, not because each project published a separate plugin bug.
- Treat GitLab **CVE-2026-110264**, EDK II PXE **CVE-2026-97631**, the kernel TCP bug **CVE-2026-98432**, and Oracle EBS **CVE-2026-101767** as patch-now items even though this month's KEV extract does not list them. The verified record gives disclosure dates and, where stated, CVSS scores. Pre-boot PXE code execution is a firmware and imaging-network problem: segment PXE, and do not leave it on a user VLAN while you wait for a catalog row.
- For LiteLLM, remove **1.107.0**, assume PyPI and Docker Hub consumers of that release leaked AI and cloud keys, and rotate those keys. Check the install source, not only the version string a lockfile claims.
- The French supermarket refrigerator case is the OT lesson for EU retailers: a cold-chain controller is in scope when it is on the same network as the store. ANSSI and CERT-FR readers should also pull the eMudhra revocation into the same week as TLS monitoring. Eight weak intermediate CAs means certificate inventory, not a single hostname. Binance's path (fake interview, malicious package, internal AI tool, deployment token) is the control list for any team that hires engineers who can ship to production.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [PHP](https://www.php.net/)
- [Brotli 1.2.1, CVE-2026-111497](https://github.com/google/brotli/releases/tag/v1.2.1)
- [Citrix NetScaler, CVE-2026-88779](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX697174)
- [Palo Alto, CVE-2026-0322](https://security.paloaltonetworks.com/CVE-2026-0322)
- [Cisco Secure Email Gateway, CVE-2026-76519](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-afw-zqYJkjxp)
- [Fortinet FortiMail, FG-IR-26-175](https://fortiguard.fortinet.com/psirt/FG-IR-26-175)
- [Atlassian, CVE-2026-21589](https://confluence.atlassian.com/security/cve-2026-21589-arbitrary-file-access-vulnerability-impacts-multiple-products-1870495748.html?ref=labs.watchtowr.com)
- [Wikipedia — Black October (information security)](https://en.wikipedia.org/wiki/Black_October_(information_security))
- [Vgentive — October and November 2026](https://www.vgentive.com/insights/biggest-cyber-attacks-october-november-2026)
- [CM Alliance — October 2026](https://www.cm-alliance.com/cybersecurity-blog/biggest-cyber-attacks-data-breaches-ransomware-attacks-october-2026)
- [RSecurity — October 2026](https://rsecurity.tech/october-2026-cyber-attacks-data-breaches/)
