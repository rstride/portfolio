---
id: "NEWS-2025-03"
title: "Cybersecurity Recap — March 2025: VMware ESXi Escape, tj-actions & Oracle Breaches"
seoTitle: "Cyber Recap Mar 2025: ESXi & GitHub Actions"
excerpt: "March 2025 cyber recap: 32 CISA KEVs, VMware ESXi zero-days CVE-2025-22224, tj-actions CVE-2025-30066, Chrome CVE-2025-2783, Oracle and PowerSchool."
seoDescription: "March 2025 cyber recap: 32 CISA KEVs, VMware ESXi zero-days CVE-2025-22224, tj-actions CVE-2025-30066, Chrome CVE-2025-2783, Oracle and PowerSchool."
date: "2025-03-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-22224", "CVE-2025-30066", "CVE-2025-2783", "VMWARE", "GITHUB-ACTIONS"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

March 2025 logged 32 CISA KEV additions led by VMware's ESXi VM-escape chain (CVE-2025-22224, CVE-2025-22225, CVE-2025-22226), the GitHub Actions tj-actions/changed-files supply-chain compromise (CVE-2025-30066), six Microsoft zero-days, and Chrome Mojo CVE-2025-2783, alongside Oracle Cloud/Health disclosures and PowerSchool's 62.4M-student tally.

## Critical Vulnerabilities & KEVs

CISA added 32 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in March 2025. Four are linked to known ransomware campaigns: Win32k [CVE-2018-8639](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2018-8639), VMware ESXi [CVE-2025-22225](https://nvd.nist.gov/vuln/detail/CVE-2025-22225), Windows MMC [CVE-2025-26633](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-26633), and Fortinet [CVE-2025-24472](https://fortiguard.fortinet.com/psirt/FG-IR-24-535).

### VMware ESXi, Workstation, and Fusion

On 4 March, CISA catalogued a three-bug escape chain reported by Microsoft Threat Intelligence. An attacker who already has local administrator rights inside a guest can leave the virtual machine and reach the hypervisor. More than 37,000 exposed ESXi instances were flagged at disclosure. Broadcom documents the chain in one [security advisory](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25390).

| CVE | Products | Weakness | Ransomware |
| --- | --- | --- | --- |
| CVE-2025-22224 | ESXi and Workstation | Time-of-check/time-of-use race | Unknown |
| CVE-2025-22225 | ESXi | Arbitrary write | Known |
| CVE-2025-22226 | ESXi, Workstation, and Fusion | Information disclosure | Unknown |

### GitHub Actions: tj-actions and reviewdog

[CVE-2025-30066](https://nvd.nist.gov/vuln/detail/CVE-2025-30066) entered the catalog on 18 March and [CVE-2025-30154](https://nvd.nist.gov/vuln/detail/CVE-2025-30154) on 24 March. Malicious code in `tj-actions/changed-files` and `reviewdog/action-setup@v1` wrote CI/CD secrets into public workflow logs. The compromise reached more than 218 repositories and 4,000 organizations. CISA's [supply-chain alert](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-tj-actionschanged-files-cve-2025-30066-and-reviewdogaction) covers both actions.

### Six Microsoft zero-days

The 11 March Patch Tuesday additions are six Windows bugs already exploited in the wild:

| CVE | Component | Weakness | Ransomware |
| --- | --- | --- | --- |
| CVE-2025-26633 | Management Console | Improper neutralization | Known |
| CVE-2025-24983 | Win32k | Use-after-free | Unknown |
| CVE-2025-24985 | Fast FAT | Integer overflow | Unknown |
| CVE-2025-24984 | NTFS | Information disclosure | Unknown |
| CVE-2025-24991 | NTFS | Out-of-bounds read | Unknown |
| CVE-2025-24993 | NTFS | Heap-based buffer overflow | Unknown |

Microsoft's update guide entries for [CVE-2025-24983](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24983), [CVE-2025-24984](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24984), [CVE-2025-24985](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24985), [CVE-2025-24991](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24991), and [CVE-2025-24993](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24993) sit next to the MMC advisory above.

### Chrome, Apple, Fortinet, and other March KEVs

[CVE-2025-2783](https://chromereleases.googleblog.com/2025/03/stable-channel-update-for-desktop_25.html), a Chromium Mojo sandbox escape on Windows, joined the catalog on 27 March. It was used in targeted espionage. Apple [CVE-2025-24201](https://support.apple.com/en-us/122281), a WebKit out-of-bounds write added on 13 March, was exploited in sophisticated targeted attacks. Fortinet [CVE-2025-24472](https://fortiguard.fortinet.com/psirt/FG-IR-24-535), an authentication bypass in FortiOS and FortiProxy added on 18 March, was linked to known ransomware and weaponized quickly.

The same month's catalog also gained Ivanti Endpoint Manager absolute path traversal [CVE-2024-13159](https://nvd.nist.gov/vuln/detail/CVE-2024-13159), [CVE-2024-13160](https://nvd.nist.gov/vuln/detail/CVE-2024-13160), and [CVE-2024-13161](https://nvd.nist.gov/vuln/detail/CVE-2024-13161) (10 March); Juniper Junos OS [CVE-2025-21590](https://nvd.nist.gov/vuln/detail/CVE-2025-21590) (13 March), where a local attacker with shell access can execute arbitrary code; Linux kernel [CVE-2024-50302](https://nvd.nist.gov/vuln/detail/CVE-2024-50302) (4 March); and the Cisco Smart Licensing Utility static credential [CVE-2024-20439](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-cslu-7gHMzWmw) (31 March).

## Major Breaches & Ransomware/Threats

### Oracle Cloud and Oracle Health

Late in March, threat actor `rose87168` claimed theft of about 6 million SSO, LDAP, and JKS records from legacy Oracle Cloud infrastructure. The claim is believed to be tied to CVE-2021-35587. A separate Oracle Health breach exposed U.S. hospital patient data stored on legacy servers.

### PowerSchool

On 10 March, CrowdStrike's investigation of the December 2024 PowerSchool breach confirmed the scope. Access had also occurred in August and September 2024. The confirmed impact is 6,505 school districts, 62,488,628 students, and 9,506,624 teachers.

### NYU, Jaguar Land Rover, and Tata Technologies

On 22 March, a hacker hijacked a New York University subdomain and leaked admissions records for more than 3 million applicants, dating back to 1989. HELLCAT ransomware claimed Jaguar Land Rover internal documents and source code. Hunters International leaked 1.4 TB, more than 730,000 files, from Tata Technologies.

### Medusa, VanHelsing, Ukrzaliznytsia, and X

On 12 March, a joint CISA advisory warned that Medusa had hit more than 300 critical-infrastructure organizations. VanHelsing, a multi-platform ransomware-as-a-service with Windows, Linux, ESXi, BSD, and ARM builds, debuted in early March. On 23 March, a cyberattack crippled online ticketing at Ukraine's national railway, Ukrzaliznytsia. X suffered global DDoS outages claimed by Dark Storm.

## Defender Takeaways

1. **Patch the hypervisor, then review who is admin in the guest.** Apply Broadcom's fixes for CVE-2025-22224, CVE-2025-22225, and CVE-2025-22226 on ESXi, Workstation, and Fusion. The chain starts from local admin inside a VM, and CVE-2025-22225 is ransomware-linked. Hosting and private-cloud teams in France and the EU should inventory internet-reachable ESXi the way CERT-FR and ANSSI prioritize an exposed administration plane: find it, patch it, and keep management off the public internet. More than 37,000 exposed instances were already flagged at disclosure.

2. **Pin GitHub Actions and rotate secrets that hit public logs.** Replace floating tags on `tj-actions/changed-files` and `reviewdog/action-setup` with a full commit SHA. CVE-2025-30066 and CVE-2025-30154 dumped CI/CD secrets into public workflow logs across more than 218 repositories and 4,000 organizations. Rotate any credential those logs could have captured.

3. **Install the March Windows updates, including the older ransomware-linked bug.** Start with MMC CVE-2025-26633, then Win32k CVE-2025-24983, Fast FAT CVE-2025-24985, and the three NTFS flaws. CVE-2018-8639, a 2018 Win32k bug added on 3 March, is the month's other ransomware-linked KEV and belongs in the same cycle.

4. **Update browsers and Fortinet edge devices.** Chrome CVE-2025-2783 and Apple CVE-2025-24201 were used in targeted campaigns. FortiOS and FortiProxy CVE-2025-24472 is an authentication bypass that ransomware operators picked up quickly. Ivanti EPM path traversal CVE-2024-13159, CVE-2024-13160, and CVE-2024-13161 belong on the same edge-and-admin list for teams that follow CERT-FR exposure alerts.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CISA alert: tj-actions/changed-files and reviewdog/action-setup](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-tj-actionschanged-files-cve-2025-30066-and-reviewdogaction)
- [Broadcom advisory for CVE-2025-22224, CVE-2025-22225, and CVE-2025-22226](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25390)
- [Microsoft CVE-2025-26633](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-26633)
- [Chrome stable channel update, 25 March 2025](https://chromereleases.googleblog.com/2025/03/stable-channel-update-for-desktop_25.html)
- [Apple support: CVE-2025-24201](https://support.apple.com/en-us/122281)
- [Fortinet PSIRT FG-IR-24-535 (CVE-2025-24472)](https://fortiguard.fortinet.com/psirt/FG-IR-24-535)
- [Cisco Smart Licensing Utility advisory (CVE-2024-20439)](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-cslu-7gHMzWmw)
- [CM Alliance — March 2025 attacks and breaches](https://www.cm-alliance.com/cybersecurity-blog/biggest-cyber-attacks-ransomware-attacks-data-breaches-of-march-2025)
- [SOCRadar — March 2025](https://socradar.io/blog/major-cyber-attacks-in-review-march-2025/)
- [PKWARE — March 2025 data breach report](https://www.pkware.com/blog/data-breach-report-march-2025-edition)
- [Pomerium — March 2025 data breaches](https://www.pomerium.com/blog/march-2025-data-breaches-list)
