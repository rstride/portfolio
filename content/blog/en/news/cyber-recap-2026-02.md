---
id: "NEWS-2026-02"
title: "Cybersecurity Recap — February 2026: 6 MS Zero-Days, BeyondTrust & Cisco SD-WAN"
seoTitle: "Cyber Recap Feb 2026: Cisco SD-WAN & Dell"
seoDescription: "February 2026 cyber recap: 28 CISA KEVs, 6 Microsoft zero-days, BeyondTrust CVE-2026-1731, Cisco SD-WAN CVE-2026-20127, Dell RP4VMs and Panera 5.1M."
excerpt: "February 2026 cyber recap: 28 CISA KEVs, 6 Microsoft zero-days, BeyondTrust CVE-2026-1731, Cisco SD-WAN CVE-2026-20127, Dell RP4VMs and Panera 5.1M."
date: "2026-02-28"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2026-1731", "CVE-2026-20127", "CVE-2026-22769", "CISCO", "BEYONDTRUST"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

February 2026 added 28 CISA KEVs, including six Microsoft zero-days, BeyondTrust RS/PRA CVE-2026-1731, Cisco SD-WAN CVE-2026-20127, and Dell RecoverPoint for VMs CVE-2026-22769. Notable breaches hit Panera Bread (5.1M records) and semiconductor test giant Advantest via ransomware.

## Critical Vulnerabilities & KEVs

CISA added 28 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in February 2026. Two are linked to known ransomware use: BeyondTrust remote support, and another SmarterMail bug following January's pair.

### Six Microsoft zero-days

All six were added on 10 February, with that month's Patch Tuesday. [CVE-2026-21510](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21510) is a Windows Shell protection-mechanism failure. [CVE-2026-21513](https://msrc.microsoft.com/update-guide/advisory/CVE-2026-21513) is the same class of failure in the MSHTML framework. [CVE-2026-21514](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21514) is the Office one: Word relying on untrusted input in a security decision. The KEV catalog lists it under Microsoft Office, not Windows. [CVE-2026-21519](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21519) is a Windows type confusion. [CVE-2026-21525](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21525) is a Windows NULL pointer dereference. [CVE-2026-21533](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21533) is improper privilege management in Windows. The five Windows bugs are closed by the Windows update. CVE-2026-21514 needs the Office update for Word. Installing only the Windows cumulative leaves that one open.

### BeyondTrust and SmarterMail

[CVE-2026-1731](https://www.beyondtrust.com/trust-center/security-advisories/bt26-02) is an operating-system command injection in BeyondTrust Remote Support and Privileged Remote Access, added on 13 February with the known-ransomware flag. Reporting describes it as pre-authentication. A remote-support appliance is designed to execute actions on other hosts, so command injection there is not contained to the appliance. [CVE-2026-24423](https://www.smartertools.com/smartermail/release-notes/current) is missing authentication for a critical function in SmarterMail, added on 5 February, also with known ransomware use. January already carried CVE-2025-52691 and CVE-2026-23760 on the same product. February adds a third KEV. Mail teams that patched the January pair still have this one.

### Cisco SD-WAN, Dell RecoverPoint, and Chrome

On 25 February, CISA added [CVE-2026-20127](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems), an authentication bypass in Cisco Catalyst SD-WAN Controller and Manager, and [CVE-2022-20775](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems), a path traversal in Cisco SD-WAN. The headline grouping calls both an authentication-bypass wave. The catalog distinguishes them: bypass for CVE-2026-20127, path traversal for the 2022 CVE. CISA's reference is emergency directive ED 26-03. [CVE-2026-22769](https://www.dell.com/support/kbdoc/en-us/000426773/dsa-2026-079) is hard-coded credentials in Dell RecoverPoint for Virtual Machines, added on 18 February. Hard-coded credentials do not "age out" because the product is only used for backup. [CVE-2026-2441](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_13.html) is a CSS use-after-free in Chromium, added on 17 February.

Other February KEV lines worth a ticket if the product is present: Roundcube deserialization CVE-2025-49113 and cross-site scripting CVE-2025-68461 (20 February), SolarWinds Web Help Desk deserialization CVE-2025-40551 (3 February) and security-control bypass CVE-2025-40536 (12 February), Notepad++ download of code without an integrity check [CVE-2025-15556](https://notepad-plus-plus.org/news/clarification-security-incident/) (12 February), React Native Community CLI command injection CVE-2025-11953 (5 February), Soliton FileZen command injection CVE-2026-25108 (24 February), and Sangoma FreePBX CVE-2019-19006 and CVE-2025-64328 (3 February).

## Major Breaches & Ransomware/Threats

On 2–3 February, ShinyHunters leaked Panera Bread account data. Have I Been Pwned verified 5.1 million accounts. The attackers had claimed 14 million. The verified count is 5.1 million; the 14 million figure stays a claim.

On 20 February, Advantest, the Japanese semiconductor-test manufacturer, disclosed a disruptive ransomware intrusion. It was later confirmed as a data breach. The month's sources do not give a record count or a CVE.

Comparitech tracked 692 ransomware incidents worldwide in February. The same reporting says AI-assisted phishing and edge-device exploitation stayed elevated. 692 is the incident count given for the month, not a year-over-year percentage.

## Defender Takeaways

Install the February Windows updates for CVE-2026-21510, CVE-2026-21513, CVE-2026-21519, CVE-2026-21525, and CVE-2026-21533, and install the Office update for Word CVE-2026-21514. The KEV catalog classifies that CVE as Microsoft Office, so the Windows cumulative does not cover it. Word and Shell bugs are user-driven. The privilege-management bug is what happens after a foothold. For teams in France and the EU, these six exploited bugs from the same Patch Tuesday are the batch CERT-FR and ANSSI-style prioritization is built for: one change window that includes both the Windows and Office channels, then a report of hosts still missing either.

BeyondTrust Remote Support and Privileged Remote Access take CVE-2026-1731 immediately. It is pre-auth command injection with a ransomware flag, on a product whose job is to control other systems. SmarterMail takes CVE-2026-24423 even if January's two CVEs are already patched.

Cisco Catalyst SD-WAN controllers and managers follow ED 26-03 for CVE-2026-20127 and CVE-2022-20775. Dell RecoverPoint for VMs rotates and patches past the hard-coded credentials in CVE-2026-22769; backup appliances are a favorite place for credentials to hide. Notepad++ CVE-2025-15556 is an update-integrity bug: hosts that update the editor from the internet need the fixed release, not a policy that says "it is only a text editor."

Panera is a credential-stuffing and reset problem at 5.1 million verified accounts, not at the claimed 14 million. Advantest is a confirmed ransomware data breach without a public volume. Do not invent one in the internal timeline.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Microsoft CVE-2026-21510](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21510)
- [Microsoft CVE-2026-21513](https://msrc.microsoft.com/update-guide/advisory/CVE-2026-21513)
- [Microsoft CVE-2026-21514](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21514)
- [Microsoft CVE-2026-21519](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21519)
- [Microsoft CVE-2026-21525](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21525)
- [Microsoft CVE-2026-21533](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21533)
- [BeyondTrust BT26-02, CVE-2026-1731](https://www.beyondtrust.com/trust-center/security-advisories/bt26-02)
- [SmarterMail release notes, CVE-2026-24423](https://www.smartertools.com/smartermail/release-notes/current)
- [CISA ED 26-03, Cisco SD-WAN CVE-2026-20127 and CVE-2022-20775](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems)
- [Dell DSA-2026-079, RecoverPoint for VMs CVE-2026-22769](https://www.dell.com/support/kbdoc/en-us/000426773/dsa-2026-079)
- [Chrome stable channel update, 13 February 2026](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_13.html)
- [Notepad++ security-incident clarification, CVE-2025-15556](https://notepad-plus-plus.org/news/clarification-security-incident/)
- [SolarWinds advisory, Web Help Desk CVE-2025-40551](https://www.solarwinds.com/trust-center/security-advisories/cve-2025-40551)
- [BleepingComputer, Panera Bread breach](https://www.bleepingcomputer.com/news/security/panera-bread-data-breach-impacts-51-million-accounts-not-14-million-customers/)
- [SecurityWeek, Advantest ransomware](https://www.securityweek.com/chip-testing-giant-advantest-hit-by-ransomware/)
- [CM Alliance, February 2026 attacks and breaches](https://www.cm-alliance.com/cybersecurity-blog/february-2026-recent-cyber-attacks-data-breaches-ransomware-attacks)
