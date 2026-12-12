---
id: "NEWS-2025-08"
title: "Cybersecurity Recap — August 2025: Bouygues Telecom, Salesloft Drift & WinRAR"
seoTitle: "Cyber Recap Aug 2025: Bouygues & WinRAR"
excerpt: "August 2025 cyber recap: 15 CISA KEVs, WinRAR CVE-2025-8088, Citrix CVE-2025-7775, Apple CVE-2025-43300, Salesloft Drift, Bouygues Telecom and Auchan."
seoDescription: "August 2025 cyber recap: 15 CISA KEVs, WinRAR CVE-2025-8088, Citrix CVE-2025-7775, Apple CVE-2025-43300, Salesloft Drift, Bouygues Telecom and Auchan."
date: "2025-08-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-8088", "CVE-2025-7775", "BOUYGUES", "SALESFORCE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

August 2025 brought 15 CISA KEV additions including WinRAR CVE-2025-8088, Citrix NetScaler CVE-2025-7775, Apple ImageIO CVE-2025-43300, Git CVE-2025-48384, and N-able N-Central. Breaches centered on the Salesloft Drift / ShinyHunters Salesforce wave (Google, Workday, TransUnion) plus French disclosures from Bouygues Telecom (6.4M) and Auchan.

## Critical Vulnerabilities & KEVs

CISA added 15 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in August 2025. One is linked to known ransomware campaigns: WinRAR path traversal [CVE-2025-8088](https://nvd.nist.gov/vuln/detail/CVE-2025-8088), added on 12 August.

### WinRAR

[CVE-2025-8088](https://nvd.nist.gov/vuln/detail/CVE-2025-8088) is a directory traversal in malicious archives. Code runs when the archive is extracted. It was used in espionage and in cybercrime, and CISA marks it as known ransomware use. NVD records the catalog entry.

### Citrix NetScaler, the third summer zero-day

[CVE-2025-7775](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX694938) was added on 26 August. It is a critical unauthenticated memory overflow on NetScaler ADC and Gateway, exploited in the wild. It is the third major NetScaler zero-day crisis of summer 2025, after CVE-2025-6543 in June and CVE-2025-5777 in July. Citrix documents it in CTX694938.

On 25 August the catalog also gained Citrix Session Recording [CVE-2024-8068](https://support.citrix.com/external/article/691941/citrix-session-recording-security-bullet.html) (improper privilege management) and [CVE-2024-8069](https://support.citrix.com/external/article/691941/citrix-session-recording-security-bullet.html) (deserialization of untrusted data).

### Apple ImageIO and Git

[CVE-2025-43300](https://support.apple.com/en-us/124925) was added on 21 August. It is an ImageIO out-of-bounds write triggered by a malicious image file, exploited in extremely sophisticated targeted attacks on iOS, iPadOS, and macOS.

[CVE-2025-48384](https://github.com/git/git/security/advisories/GHSA-vwqx-4fm8-6qc9) was added on 25 August. It is a link-following flaw in Git's handling of configuration and submodules, and it enables remote code execution when someone clones a malicious repository. Git's advisory is GHSA-vwqx-4fm8-6qc9.

### N-able N-Central and other August KEVs

[CVE-2025-8875](https://status.n-able.com/2025/08/13/announcing-the-ga-of-n-central-2025-3-1/) (insecure deserialization) and [CVE-2025-8876](https://status.n-able.com/2025/08/13/announcing-the-ga-of-n-central-2025-3-1/) (command injection) were added on 13 August. Both were exploited against N-able N-Central servers used by managed service providers for remote monitoring and management.

Trend Micro Apex One command injection [CVE-2025-54948](https://success.trendmicro.com/en-US/solution/KA-0020652) was added on 18 August. Sangoma FreePBX authentication bypass [CVE-2025-57819](https://github.com/FreePBX/security-reporting/security/advisories/GHSA-m42g-xg4c-5f3h) was added on 29 August.

## Major Breaches & Ransomware/Threats

### Salesloft Drift, ShinyHunters, and Salesforce

Through August, threat actors stole OAuth tokens and abused Salesforce connected apps that had been approved through social engineering. They mass-exported corporate CRM data and hunted for AWS and Snowflake secrets embedded in those records. The wave reached hundreds of enterprises. Disclosures confirmed during the month include Google on 5–6 August (a corporate SMB Salesforce instance), Workday on 18 August, and TransUnion on 28 August (more than 4.4 million customers).

### Bouygues Telecom

On 7–8 August, French operator Bouygues Telecom confirmed a cyberattack exposing personal information — names, contact details, and IBANs — of 6.4 million customers.

### Auchan France

On 25 August, supermarket chain Auchan France confirmed a second cyberattack in less than a year. It compromised loyalty-account data of hundreds of thousands of customers.

### Pennsylvania Office of the Attorney General

The Pennsylvania Office of the Attorney General suffered a major outage and a data breach claimed by INC Ransom.

## Defender Takeaways

1. **Update WinRAR on user workstations.** CVE-2025-8088 is the month's ransomware-linked KEV, and extraction of a malicious archive is enough for code execution. It sits outside the operating-system patch channel, so endpoint owners have to ship it on purpose. For French and EU fleets, archive tools belong in the same client-software check CERT-FR expects for anything widely installed.

2. **Patch NetScaler again, including Session Recording.** CVE-2025-7775 is an unauthenticated memory overflow, the third NetScaler zero-day of the summer after CVE-2025-6543 and CVE-2025-5777. CVE-2024-8068 and CVE-2024-8069 on Session Recording joined the catalog the day before. A gateway updated in June or July still needs the August advisory, CTX694938.

3. **Update Git before anyone clones an untrusted repository.** CVE-2025-48384 follows links in config and submodule handling and leads to code execution on clone. Developer laptops are in scope, not only servers. Apple CVE-2025-43300, triggered by a malicious image on iOS, iPadOS, and macOS, belongs in the same endpoint wave.

4. **Treat MSP remote-management servers as a multiplier, and treat the French disclosures as customer-fraud events.** N-Central CVE-2025-8875 and CVE-2025-8876 were exploited on MSP RMM servers; one compromised console is every customer behind it. Apex One CVE-2025-54948 and FreePBX CVE-2025-57819 are the other admin products added this month. In France, Bouygues Telecom exposed IBANs for 6.4 million customers, so payment-fraud monitoring and customer notification are the response. Auchan's loyalty accounts were hit again within a year. Salesforce customers should review connected apps and OAuth tokens, and search CRM fields for embedded AWS and Snowflake secrets: that is what the Salesloft Drift and ShinyHunters wave did across hundreds of enterprises.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [NVD: WinRAR CVE-2025-8088](https://nvd.nist.gov/vuln/detail/CVE-2025-8088)
- [Citrix CTX694938 (CVE-2025-7775)](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX694938)
- [Citrix Session Recording security bulletin (CVE-2024-8068 and CVE-2024-8069)](https://support.citrix.com/external/article/691941/citrix-session-recording-security-bullet.html)
- [Apple support: CVE-2025-43300](https://support.apple.com/en-us/124925)
- [Git advisory GHSA-vwqx-4fm8-6qc9 (CVE-2025-48384)](https://github.com/git/git/security/advisories/GHSA-vwqx-4fm8-6qc9)
- [N-able N-central 2025.3.1 (CVE-2025-8875 and CVE-2025-8876)](https://status.n-able.com/2025/08/13/announcing-the-ga-of-n-central-2025-3-1/)
- [Trend Micro Apex One KA-0020652 (CVE-2025-54948)](https://success.trendmicro.com/en-US/solution/KA-0020652)
- [FreePBX advisory GHSA-m42g-xg4c-5f3h (CVE-2025-57819)](https://github.com/FreePBX/security-reporting/security/advisories/GHSA-m42g-xg4c-5f3h)
- [SecurityWeek — Salesforce data-theft campaign](https://www.securityweek.com/hundreds-of-salesforce-customers-hit-by-widespread-data-theft-campaign)
- [SecurityWeek — Google Salesforce disclosure](https://www.securityweek.com/google-discloses-salesforce-hack/)
- [Dark Reading — TransUnion](https://www.darkreading.com/cyberattacks-data-breaches/hackers-transunion-customer-data)
- [SecurityWeek — Bouygues Telecom](https://www.securityweek.com/french-telecom-firm-bouygues-says-data-breach-affects-6-4m-customers/)
- [TechCrunch — Bouygues Telecom](https://techcrunch.com/2025/08/07/data-breach-at-french-telecom-giant-bouygues-affects-millions-of-customers/)
- [CM Alliance — August 2025](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-ransomware-attacks-and-data-breaches-august-2025)
