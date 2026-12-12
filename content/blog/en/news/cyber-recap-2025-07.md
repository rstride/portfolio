---
id: "NEWS-2025-07"
title: "Cybersecurity Recap — July 2025: SharePoint ToolShell, Citrix Bleed 2 & Qantas"
seoTitle: "Cyber Recap Jul 2025: ToolShell & Citrix"
excerpt: "July 2025 cyber recap: 20 CISA KEVs, SharePoint ToolShell CVE-2025-53770, Citrix Bleed 2 CVE-2025-5777, Cisco ISE, Ingram Micro, Qantas and Co-op."
seoDescription: "July 2025 cyber recap: 20 CISA KEVs, SharePoint ToolShell CVE-2025-53770, Citrix Bleed 2 CVE-2025-5777, Cisco ISE, Ingram Micro, Qantas and Co-op."
date: "2025-07-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-53770", "CVE-2025-5777", "SHAREPOINT", "CITRIX"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

July 2025 saw 20 CISA KEV additions dominated by Microsoft SharePoint's ToolShell zero-day chain (CVE-2025-53770, CVE-2025-49704, CVE-2025-49706), Citrix Bleed 2 (CVE-2025-5777), two Chrome zero-days, and Cisco ISE RCE. Major breaches hit Ingram Micro (SafePay), Qantas (6M), Co-op UK (6.5M), and Allianz Life (1.4M).

## Critical Vulnerabilities & KEVs

CISA added 20 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in July 2025. Four are linked to known ransomware campaigns: SharePoint [CVE-2025-53770](https://www.cisa.gov/news-events/alerts/2025/07/20/microsoft-releases-guidance-exploitation-sharepoint-vulnerability-cve-2025-53770), [CVE-2025-49704](https://nvd.nist.gov/vuln/detail/CVE-2025-49704), and [CVE-2025-49706](https://nvd.nist.gov/vuln/detail/CVE-2025-49706), plus Citrix [CVE-2025-5777](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX693420).

### SharePoint ToolShell

ToolShell is an unauthenticated remote-code-execution chain against on-premises SharePoint. [CVE-2025-53770](https://www.cisa.gov/news-events/alerts/2025/07/20/microsoft-releases-guidance-exploitation-sharepoint-vulnerability-cve-2025-53770) was added on 20 July. It is deserialization of untrusted data, scored CVSS 9.8, and it bypasses the patch for [CVE-2025-49704](https://nvd.nist.gov/vuln/detail/CVE-2025-49704). [CVE-2025-49704](https://nvd.nist.gov/vuln/detail/CVE-2025-49704) (code injection) and [CVE-2025-49706](https://nvd.nist.gov/vuln/detail/CVE-2025-49706) (improper authentication) were added on 22 July. All three are linked to known ransomware.

Attackers steal MachineKey cryptographic secrets, which keeps access alive after a simple cleanup, and they deploy webshells. CISA issued emergency guidance. Exploitation came from both nation-state operators and ransomware groups. Organizations hit include the U.S. National Nuclear Security Administration.

### Citrix Bleed 2

[CVE-2025-5777](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX693420) was added on 10 July. It is an out-of-bounds read on NetScaler ADC and Gateway that leaks active session tokens and enables MFA bypass. CISA links it to known ransomware. Citrix documents it in CTX693420. It follows June's exploited NetScaler overflow, CVE-2025-6543.

### Two Chrome zero-days

[CVE-2025-6554](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_30.html?m=1), a V8 type confusion, was added on 2 July. [CVE-2025-6558](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_15.html), an ANGLE and GPU sandbox escape from improper input validation, was added on 22 July. Both were exploited in the wild.

### Cisco Identity Services Engine

[CVE-2025-20281](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-unauth-rce-ZAd2GnJ6) and [CVE-2025-20337](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-unauth-rce-ZAd2GnJ6) were added on 28 July. They are injection flaws scored CVSS 10.0, exploited before authentication against enterprise Cisco ISE deployments. Cisco's advisory cisco-sa-ise-unauth-rce-ZAd2GnJ6 covers both.

### Other July KEV additions

Fortinet FortiWeb SQL injection [CVE-2025-25257](https://fortiguard.fortinet.com/psirt/FG-IR-25-151) was added on 18 July. CrushFTP [CVE-2025-54309](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=CompromiseJuly2025), an unprotected alternate channel and a zero-day, was added on 22 July. Wing FTP Server [CVE-2025-47812](https://www.wftpserver.com/serverhistory.htm), improper neutralization of a null byte, was added on 14 July. SysAid On-Prem XML external entity flaws [CVE-2025-2775](https://documentation.sysaid.com/docs/24-40-60) and [CVE-2025-2776](https://documentation.sysaid.com/docs/24-40-60) were added on 22 July. TeleMessage TM SGNL [CVE-2025-48927](https://nvd.nist.gov/vuln/detail/CVE-2025-48927) and [CVE-2025-48928](https://nvd.nist.gov/vuln/detail/CVE-2025-48928) were added on 1 July.

## Major Breaches & Ransomware/Threats

### Ingram Micro

From 3 to 9 July, global IT distributor Ingram Micro shut down key systems after SafePay ransomware breached its VPN. SafePay claimed theft of about 3.5 TB. Downstream ordering and licensing were disrupted for days.

### Qantas, Co-op, and Allianz Life

Early in July, a cyberattack on a third-party call-center platform exposed personal data of up to 6 million Qantas customers. On 16 July, Co-op UK confirmed that personal data of 6.5 million members was stolen in its Scattered Spider attack. On 26 July, Allianz Life confirmed a breach affecting the majority of its 1.4 million U.S. customers, via social engineering of a third-party cloud and CRM platform.

### UK Ministry of Defence Afghan relocation data

In July, the lifting of a UK super-injunction revealed a 2022 spreadsheet leak affecting thousands of Afghan allies and UK personnel.

### Interlock, World Leaks, and the July ransomware board

A joint CISA and FBI advisory described Interlock's targeting of healthcare. World Leaks published 1.3 TB it presented as coming from Dell Customer Solution Centers. Gunra hit Seoul Guarantee Insurance. Rhysida hit the German charity Welthungerhilfe, which refused a 20 BTC demand. Qilin led July's claimed victims with 62 to 73, ahead of INC Ransom at 55 to 59.

## Defender Takeaways

1. **Patch on-premises SharePoint, rotate MachineKey material, and look for webshells.** CVE-2025-53770, CVE-2025-49704, and CVE-2025-49706 are all ransomware-linked, and CVE-2025-53770 bypasses the fix for CVE-2025-49704. Stolen MachineKey secrets are how access survives a first cleanup. Follow CISA's [emergency ToolShell guidance](https://www.cisa.gov/news-events/alerts/2025/07/20/microsoft-releases-guidance-exploitation-sharepoint-vulnerability-cve-2025-53770). SharePoint Server is still common in French and EU government and industry; internet-reachable on-prem farms are the CERT-FR and ANSSI priority for an unauthenticated RCE of this kind.

2. **Invalidate NetScaler sessions after Citrix Bleed 2.** CVE-2025-5777 leaks active session tokens and bypasses MFA. Patch from CTX693420, then treat existing sessions as exposed. This is the July follow-up to June's CVE-2025-6543, so a gateway patched only in June still needs this change.

3. **Patch Cisco ISE before it stays reachable.** CVE-2025-20281 and CVE-2025-20337 are CVSS 10.0 injection flaws exploited without authentication. ISE decides who gets on the network. The same week, FortiWeb CVE-2025-25257, CrushFTP CVE-2025-54309, Wing FTP CVE-2025-47812, and SysAid CVE-2025-2775 and CVE-2025-2776 joined the catalog. Chrome CVE-2025-6554 and CVE-2025-6558 belong in the browser emergency change.

4. **Assume a supplier outage or a call-center export can be the incident.** Ingram Micro's VPN compromise stopped downstream ordering and licensing. Qantas lost up to 6 million customer records at a call-center platform. Allianz Life lost the majority of 1.4 million U.S. customers through a third-party CRM. Review what those parties can export, and what happens to your own operations when their VPN goes down.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CISA alert: SharePoint CVE-2025-53770](https://www.cisa.gov/news-events/alerts/2025/07/20/microsoft-releases-guidance-exploitation-sharepoint-vulnerability-cve-2025-53770)
- [Citrix CTX693420 (CVE-2025-5777)](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX693420)
- [Chrome update covering CVE-2025-6554](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_30.html?m=1)
- [Chrome update covering CVE-2025-6558](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_15.html)
- [Cisco ISE advisory cisco-sa-ise-unauth-rce-ZAd2GnJ6](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-unauth-rce-ZAd2GnJ6)
- [Fortinet PSIRT FG-IR-25-151 (CVE-2025-25257)](https://fortiguard.fortinet.com/psirt/FG-IR-25-151)
- [CrushFTP July 2025 compromise note (CVE-2025-54309)](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=CompromiseJuly2025)
- [Wing FTP Server history (CVE-2025-47812)](https://www.wftpserver.com/serverhistory.htm)
- [Cloud Security Partners — July 2025](https://www.cloudsecuritypartners.com/blog/this-month-in-security-july-2025)
- [CM Alliance — July 2025](https://www.cm-alliance.com/cybersecurity-blog/july-2025-biggest-cyber-attacks-ransomware-attacks-and-data-breaches)
- [Comparitech — ransomware roundup, July 2025](https://www.comparitech.com/news/ransomware-roundup-july-2025/)
- [Cyble — ransomware landscape, July 2025](https://cyble.com/blog/ransomware-groups-july-2025-attacks)
