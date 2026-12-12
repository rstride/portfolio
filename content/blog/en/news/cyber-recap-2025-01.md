---
id: "NEWS-2025-01"
title: "Cybersecurity Recap — January 2025: Ivanti CVE-2025-0282, FortiOS & PowerSchool"
seoTitle: "Cyber Recap Jan 2025: Ivanti, FortiOS, K-12"
seoDescription: "January 2025 cyber recap: 14 CISA KEVs, Ivanti CVE-2025-0282 (Nominet), FortiOS CVE-2024-55591, Hyper-V zero-days, PowerSchool and SimpleHelp RMM."
excerpt: "January 2025 cyber recap: 14 CISA KEVs, Ivanti CVE-2025-0282 (Nominet), FortiOS CVE-2024-55591, Hyper-V zero-days, PowerSchool and SimpleHelp RMM."
date: "2025-01-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-0282", "CVE-2024-55591", "IVANTI", "FORTINET", "POWERSCHOOL"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

January 2025 opened with 14 CISA KEV additions, 6 tied to ransomware: Ivanti Connect Secure zero-day CVE-2025-0282 (linked to the Nominet .uk breach), FortiOS auth bypass CVE-2024-55591, three Windows Hyper-V zero-days, SimpleHelp RMM mass exploitation, and PowerSchool's sweeping K-12 data breach.

## Critical Vulnerabilities & CISA KEV Highlights

CISA added **14 CVEs** in January 2025, and **six** of the catalog entries are marked for known ransomware use: both Mitel MiCollab path traversals, Ivanti Connect Secure, Qlik Sense, FortiOS/FortiProxy, and SonicWall SMA1000. The three Hyper-V bugs were actively exploited, but the KEV does not mark them as known ransomware use. SimpleHelp exploitation started this month; its KEV date falls in February.

### Ivanti Connect Secure, Policy Secure, and ZTA

**CVE-2025-0282** (KEV 8 January, known ransomware use) is an unauthenticated stack-based buffer overflow with remote code execution on Ivanti Connect Secure, Policy Secure, and ZTA gateways. Exploitation was already underway in **mid-December 2024**. A VPN appliance is the remote-access boundary. A pre-auth memory corruption there is a session on the inside of the network the appliance was installed to protect. On **12 January 2025**, the UK `.uk` registry **Nominet** confirmed attackers had used this bug on an Ivanti VPN appliance. Nominet said DNS and registry operations were not disrupted. The European lesson is not "registries are special." It is that the same appliance class sits in front of French and EU remote-access estates, and a December exploitation window means January's patch can be late.

### FortiOS, FortiProxy, and the other ransomware-marked bugs

**CVE-2024-55591** (KEV 14 January, known ransomware use) is an authentication bypass in the Node.js websocket module of FortiOS and FortiProxy. It allows a super-admin takeover of an exposed management interface. Super-admin on the firewall or the proxy is the ability to change policy, create accounts, and read what the device decrypts or forwards. Exposure of the management websocket is the precondition; the bypass removes the password.

**CVE-2024-41713** and **CVE-2024-55550** (both KEV 7 January, both known ransomware use) are path traversal in Mitel MiCollab. Collaboration suites hold directory data and often a trust relationship into identity systems. Path traversal on that server is file read or write outside the intended root.

**CVE-2023-48365** (KEV 13 January, known ransomware use) is an HTTP-tunneling flaw in Qlik Sense. The identifier is from 2023. Cataloguing it now means unpatched Qlik is still an access path affiliates are using.

**CVE-2025-23006** (KEV 24 January, known ransomware use) is pre-authentication deserialization leading to remote code execution on SonicWall SMA1000 appliances. Deserialization before login, on an SSL-VPN appliance, is the same initial-access shape as September's SonicOS bug, on a different product.

### Hyper-V, Apple, and everything else on the January list

Microsoft's 14 January updates included three actively exploited Hyper-V zero-days, all in the NT Kernel Integration VSP, all giving SYSTEM: **CVE-2025-21333** (heap overflow), **CVE-2025-21334** (use-after-free), and **CVE-2025-21335** (use-after-free). They entered the KEV the same day. A guest-to-host elevation matters wherever untrusted or less-trusted workloads share a Hyper-V host with privileged ones. They are not marked for known ransomware use. They are still local privilege escalation to SYSTEM on a host that runs other people's virtual machines.

**CVE-2024-12686** (KEV 13 January) is the BeyondTrust Privileged Remote Access and Remote Support command injection that completes the December Treasury chain alongside CVE-2024-12356. **CVE-2024-50603** (KEV 16 January) is OS command injection in Aviatrix Controllers. A cloud-network controller with command injection is policy execution for every VPC it owns.

Apple's first zero-day of the year, **CVE-2025-24085**, was fixed on **27 January** and added to the KEV on **29 January**. It is a CoreMedia use-after-free exploited against iOS versions before iOS 17.2. Devices left behind that line were the target, which is an argument for a floor on mobile OS versions, not only a "patch Tuesday" for laptops.

The January catalog also added an older Oracle WebLogic bug (CVE-2020-2883) and a jQuery XSS (CVE-2020-11023). Old library bugs return when a product embedded them and never rebuilt.

| Added | CVE | Product | Issue | Ransomware use |
| --- | --- | --- | --- | --- |
| 2025-01-07 | [CVE-2024-41713](https://nvd.nist.gov/vuln/detail/CVE-2024-41713) | Mitel MiCollab | Path traversal | Known |
| 2025-01-07 | [CVE-2024-55550](https://nvd.nist.gov/vuln/detail/CVE-2024-55550) | Mitel MiCollab | Path traversal | Known |
| 2025-01-08 | [CVE-2025-0282](https://nvd.nist.gov/vuln/detail/CVE-2025-0282) | Ivanti Connect Secure | Stack buffer overflow | Known |
| 2025-01-13 | [CVE-2023-48365](https://nvd.nist.gov/vuln/detail/CVE-2023-48365) | Qlik Sense | HTTP tunneling | Known |
| 2025-01-13 | [CVE-2024-12686](https://nvd.nist.gov/vuln/detail/CVE-2024-12686) | BeyondTrust PRA and RS | OS command injection | Not listed |
| 2025-01-14 | [CVE-2024-55591](https://nvd.nist.gov/vuln/detail/CVE-2024-55591) | FortiOS and FortiProxy | Authentication bypass | Known |
| 2025-01-14 | [CVE-2025-21333](https://nvd.nist.gov/vuln/detail/CVE-2025-21333) | Windows Hyper-V | Heap overflow to SYSTEM | Not listed |
| 2025-01-14 | [CVE-2025-21334](https://nvd.nist.gov/vuln/detail/CVE-2025-21334) | Windows Hyper-V | Use-after-free to SYSTEM | Not listed |
| 2025-01-14 | [CVE-2025-21335](https://nvd.nist.gov/vuln/detail/CVE-2025-21335) | Windows Hyper-V | Use-after-free to SYSTEM | Not listed |
| 2025-01-16 | [CVE-2024-50603](https://nvd.nist.gov/vuln/detail/CVE-2024-50603) | Aviatrix Controllers | OS command injection | Not listed |
| 2025-01-24 | [CVE-2025-23006](https://nvd.nist.gov/vuln/detail/CVE-2025-23006) | SonicWall SMA1000 | Pre-auth deserialization | Known |
| 2025-01-29 | [CVE-2025-24085](https://nvd.nist.gov/vuln/detail/CVE-2025-24085) | Apple CoreMedia | Use-after-free | Not listed |

## Major Breaches, Ransomware & Threat Campaigns

**PowerSchool** disclosed a breach on **7 and 22 January 2025**. Compromised support credentials exposed student and teacher records across thousands of school districts. The extortionist **claimed** theft of data on **62.4 million students** and **9.5 million teachers**, including Social Security numbers, medical information, and grades for some districts. The claim is the actor's number; the confirmed mechanism is support-credential abuse against a K-12 platform that many districts share. A vendor support account with production read access is initial access that no student phishing is required to explain.

**Nominet**'s **12 January** confirmation is the European incident of the month: **CVE-2025-0282** on an Ivanti VPN appliance, without disruption of DNS or registry operations. Integrity of the registry and quiet access to the corporate network are different outcomes. "DNS still resolves" does not answer whether the appliance was used as a foothold.

On **5 January**, reporting named further U.S. telecom networks compromised by **Salt Typhoon**: **Charter Communications**, **Consolidated Communications**, and **Windstream**. That extends the November confirmation, which had described multiple broadband and telecom providers without naming these three.

**Wolf Haldenstein**, a law firm, disclosed on **15 January 2025** a breach affecting nearly **3.5 million** people. No attack path is part of the summary used here. A plaintiff firm holds the kind of identity data that makes follow-on fraud specific.

In late January, threat actors began exploiting **CVE-2024-57726**, **CVE-2024-57727**, and **CVE-2024-57728** in SimpleHelp remote-monitoring servers for initial access and ransomware deployment. **CVE-2024-57727** is the one added to the KEV, on 13 February, with known ransomware use. Remote monitoring and management tools are designed to run commands on every enrolled endpoint. A flaw in the RMM server is a flaw in the administration channel.

## Defender Takeaways

1. **Treat internet-facing Ivanti Connect Secure, Policy Secure, and ZTA gateways as suspect if they were exposed from mid-December through the CVE-2025-0282 patch.** Apply the vendor fix, then look for integrity anomalies on the appliance, not only a version banner. Nominet is the public European example; any EU organization with the same appliance on the internet was on the same exploit path. This note does not invent a CERT-FR advisory number.

2. **Remove FortiOS and FortiProxy management interfaces, including the Node.js websocket, from untrusted networks and patch CVE-2024-55591.** Super-admin via an authentication bypass is a full policy compromise. Do the same for SonicWall SMA1000 (CVE-2025-23006): pre-auth deserialization on an SSL-VPN appliance is ransomware initial access, and the KEV says so.

3. **Patch the three Hyper-V elevations (CVE-2025-21333, CVE-2025-21334, CVE-2025-21335) on hosts that run more than one trust level.** Guest-to-host SYSTEM is the break between a lab VM and the management partition. In the same Windows cycle, finish the BeyondTrust chain with CVE-2024-12686 if December's CVE-2024-12356 work is still open.

4. **Inventory vendor support accounts and RMM servers.** PowerSchool was compromised support credentials. SimpleHelp was an RMM exploitation wave (CVE-2024-57726, CVE-2024-57727, CVE-2024-57728) that continues into February's KEV. A support login and an RMM agent are the same privilege class: someone outside the organization can already act as an administrator. Qlik Sense (CVE-2023-48365), Mitel MiCollab, and Aviatrix controllers belong on that same list if they are deployed.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CISA mitigation instructions for CVE-2025-0282](https://www.cisa.gov/cisa-mitigation-instructions-CVE-2025-0282)
- [CM Alliance — January 2025 cyber attacks, breaches, and ransomware](https://www.cm-alliance.com/cybersecurity-blog/january-2025-recent-cyber-attacks-data-breaches-ransomware-attacks)
- [Dark Reading — CISA on the Treasury third-party breach (7 January 2025)](https://www.darkreading.com/cyberattacks-data-breaches/cisa-third-party-data-breach-limited-treasury-dept)
- [Fortinet — FG-IR-24-535 (CVE-2024-55591)](https://fortiguard.fortinet.com/psirt/FG-IR-24-535)
- [Microsoft — CVE-2025-21333](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-21333)
- [Microsoft — CVE-2025-21334](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-21334)
- [Microsoft — CVE-2025-21335](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-21335)
- [SonicWall — SNWLID-2025-0002 (CVE-2025-23006)](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2025-0002)
- [Apple — support article 122066](https://support.apple.com/en-us/122066)
- [Mitel — MISA-2024-0029](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2024-0029)
- [BeyondTrust — BT24-11 (CVE-2024-12686)](https://www.beyondtrust.com/trust-center/security-advisories/bt24-11)
- [Qlik — CVE-2023-48365](https://community.qlik.com/t5/Official-Support-Articles/Critical-Security-fixes-for-Qlik-Sense-Enterprise-for-Windows/tac-p/2120510)
- [Aviatrix PSIRT advisories](https://docs.aviatrix.com/documentation/latest/release-notices/psirt-advisories/psirt-advisories.html?expand=true)
