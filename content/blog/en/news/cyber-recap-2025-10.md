---
id: "NEWS-2025-10"
title: "Cybersecurity Recap — October 2025: Cl0p Oracle EBS, F5 Source Code & RediShell"
seoTitle: "Cyber Recap Oct 2025: Oracle EBS & F5"
seoDescription: "October 2025 cyber recap: 31 CISA KEVs, Cl0p Oracle EBS CVE-2025-61882, F5 BIG-IP source breach, Red Hat GitLab 570 GB, RediShell and 29.6 Tbps DDoS."
excerpt: "October 2025 cyber recap: 31 CISA KEVs, Cl0p Oracle EBS CVE-2025-61882, F5 BIG-IP source breach, Red Hat GitLab 570 GB, RediShell and 29.6 Tbps DDoS."
date: "2025-10-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-61882", "CVE-2025-49844", "ORACLE", "F5", "REDIS"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

October 2025 surged to 31 CISA KEV additions, led by Cl0p's Oracle E-Business Suite zero-days (CVE-2025-61882 and CVE-2025-61884) and Redis 'RediShell' CVE-2025-49844. Major disclosures included F5 BIG-IP source code theft, Red Hat's 570 GB GitLab breach, and a record 29.6 Tbps Aisuru DDoS attack.

## Critical Vulnerabilities & KEVs

CISA added 31 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in October 2025. Three are linked to known ransomware use: both Oracle E-Business Suite flaws below, and the older Windows privilege escalation CVE-2021-43226.

### Oracle E-Business Suite

[CVE-2025-61882](https://www.oracle.com/security-alerts/alert-cve-2025-61882.html) entered KEV on 6 October. It is a critical pre-authentication remote code execution bug scored CVSS 9.8. [CVE-2025-61884](https://www.oracle.com/security-alerts/alert-cve-2025-61884.html), a server-side request forgery flaw, followed on 20 October. Both carry the catalog's known-ransomware flag. Cl0p had been exploiting the EBS flaws since August 2025, across dozens of enterprise and university customers, with ransom demands reported up to $50 million. Harvard University was the first publicly confirmed victim.

### Microsoft October Patch Tuesday

Microsoft's October updates covered more than 170 CVEs, including three actively exploited zero-days added to KEV on 14 October. [CVE-2025-24990](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24990) is an untrusted-pointer dereference in the Windows Agere Modem driver; the remediation removes the driver. [CVE-2025-59230](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-59230) is improper access control in Windows Remote Access Connection Manager, a privilege escalation. [CVE-2025-47827](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-47827) is an IGEL OS Secure Boot bypass from use of a key past its expiration. On 20 October, CISA also added Windows SMB client improper access control [CVE-2025-33073](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2025-33073). Later in the month, Windows Server Update Services deserialization [CVE-2025-59287](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-59287) was added on 24 October. A bug in the service that distributes patches is a different failure mode from a workstation zero-day: compromise there touches every host that trusts the update server.

### Redis RediShell

On 3 October, Wiz disclosed CVE-2025-49844, called RediShell: a 13-year-old use-after-free in Redis's Lua scripting engine, scored CVSS 10.0. October's KEV table does not list this CVE. The disclosure still belongs in the month's patch list wherever Redis accepts Lua from the network.

Other October KEV additions that matter on typical enterprise stacks include Adobe Experience Manager Forms code execution [CVE-2025-54253](https://helpx.adobe.com/security/products/aem-forms/apsb25-82.html) (15 October), Samsung mobile out-of-bounds write CVE-2025-21043 (2 October), Kentico Xperience authentication bypass CVE-2025-2746 and CVE-2025-2747 (20 October), Zimbra cross-site scripting CVE-2025-27915 (7 October), Motex LANSCOPE CVE-2025-61932 (22 October), Adobe Commerce and Magento CVE-2025-54236 (24 October), DELMIA Apriso CVE-2025-6204 and CVE-2025-6205 (28 October), XWiki eval injection CVE-2025-24893 (30 October), and VMware Aria Operations / VMware Tools CVE-2025-41244 (30 October). The 31 also fold in older issues re-listed as exploited, including GNU Bash CVE-2014-6278 and Juniper ScreenOS CVE-2015-7755.

## Major Breaches & Ransomware/Threats

F5 confirmed that suspected state-backed actors stole BIG-IP source code and details of vulnerabilities that were not yet patched. The UK NCSC confirmed active exploitation, and CISA issued an emergency directive. Reporting put exposed devices above 260,000. The month's sources do not publish a CVE identifier for the stolen vulnerability details, so none is inferred here.

On 1 October, Crimson Collective stole 570 GB from Red Hat Consulting GitLab: more than 28,000 private repositories and more than 5,000 Customer Engagement Reports that reference more than 800 organizations. A consulting repository is a map of other people's networks. Customers named in those reports have a secret-rotation problem even if their own Git server was never touched.

On 6 October, the Aisuru botnet produced a 29.6 Tbps distributed denial-of-service attack, described as the largest volumetric DDoS recorded to that date. The sources name the botnet and the rate, not a victim organization.

Other disclosed breaches: Prosper (more than 17 million accounts), Conduent (more than 10.5 million people, via U.S. attorney-general filings), and SimonMed Imaging (more than 1.2 million patients, Medusa ransomware). After ransom deadlines on 10 October, ShinyHunters, LAPSUS$, and Scattered Spider launched a joint Salesforce leak site, extending the Drift OAuth campaign from September. Separately, on 19–20 October, an AWS US-EAST-1 DynamoDB outage started from a DNS race condition and cascaded across EC2 and Network Load Balancers. That event is an availability failure with a stated software cause, not a named intrusion.

## Defender Takeaways

Oracle EBS customers should patch CVE-2025-61882 and CVE-2025-61884 and assume Cl0p already scanned for the pre-auth bug. Harvard's public confirmation and demands reported up to $50 million are the scale markers. For French and EU operators, an internet-facing EBS instance is the same class of emergency CERT-FR and ANSSI treat as an exploited edge system: patch, take the console off the internet, and look for signs of access since August, which is when Cl0p's exploitation is reported to have started.

F5 BIG-IP estates should apply current fixes and shrink exposure. The confirmed facts are source-code and unpatched-vulnerability theft, NCSC-confirmed exploitation, a CISA emergency directive, and more than 260,000 exposed devices. There is no CVE number in this month's record to put on a ticket, so the work item is "BIG-IP exposure and missing patches," not a single identifier.

Anyone whose environment appears in a Red Hat Consulting engagement report should rotate credentials and tokens that lived in those repositories. 570 GB, 28,000+ repositories, and 800+ referenced organizations are the counts to brief leadership with.

Patch Redis for CVE-2025-49844 where Lua scripting is enabled, and do not expose Redis to untrusted clients. On Windows, confirm the Agere modem driver from CVE-2025-24990 is removed rather than merely "updated," then patch RASMan CVE-2025-59230, IGEL CVE-2025-47827, SMB client CVE-2025-33073, and WSUS CVE-2025-59287. A vulnerable update server is a distribution channel for whatever lands next.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Oracle alert, CVE-2025-61882](https://www.oracle.com/security-alerts/alert-cve-2025-61882.html)
- [Oracle alert, CVE-2025-61884](https://www.oracle.com/security-alerts/alert-cve-2025-61884.html)
- [Microsoft CVE-2025-24990](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24990)
- [Microsoft CVE-2025-59230](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-59230)
- [Microsoft CVE-2025-47827](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-47827)
- [Microsoft CVE-2025-33073](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2025-33073)
- [Microsoft CVE-2025-59287](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-59287)
- [Adobe APSB25-82, Experience Manager Forms CVE-2025-54253](https://helpx.adobe.com/security/products/aem-forms/apsb25-82.html)
- [SOCRadar, major cyber attacks of October 2025](https://socradar.io/major-cyber-attacks-october-2025/)
- [Cloud Security Partners, This Month in Security: October 2025](https://www.cloudsecuritypartners.com/blog/this-month-in-security-october-2025)
- [CyberScoop, Cl0p theft from Oracle EBS customers](https://cyberscoop.com/oracle-customers-attacks-clop-google-mandiant/)
