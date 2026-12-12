---
id: "NEWS-2025-02"
title: "Cybersecurity Recap — February 2025: $1.5B Bybit Heist, PAN-OS & 7-Zip Zero-Day"
seoTitle: "Cyber Recap Feb 2025: $1.5B Bybit & PAN-OS"
seoDescription: "February 2025 cyber recap: 27 CISA KEVs, Lazarus $1.5B Bybit heist, PAN-OS CVE-2025-0108, SonicWall CVE-2024-53704, 7-Zip CVE-2025-0411 and DISA."
excerpt: "February 2025 cyber recap: 27 CISA KEVs, Lazarus $1.5B Bybit heist, PAN-OS CVE-2025-0108, SonicWall CVE-2024-53704, 7-Zip CVE-2025-0411 and DISA."
date: "2025-02-28"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "BYBIT", "LAZARUS", "CVE-2025-0108", "CVE-2024-53704", "CVE-2025-0411"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

February 2025 saw 27 CISA KEV additions alongside history's largest crypto theft: North Korea's Lazarus Group stealing ~$1.5B in ETH from Bybit via a compromised Safe{Wallet} workflow. Key flaws included PAN-OS CVE-2025-0108, SonicWall CVE-2024-53704, Apple CVE-2025-24200, 7-Zip CVE-2025-0411, and Linux/Android CVE-2024-53104.

## Critical Vulnerabilities & CISA KEV Highlights

CISA added **27 CVEs** in February 2025. **Three** are marked for known ransomware use: a Sophos CyberoamOS SQL injection (CVE-2020-29574), SimpleHelp path traversal (CVE-2024-57727), and SonicWall SonicOS SSLVPN authentication bypass (CVE-2024-53704). The month's other headline bugs were exploited quickly after public detail existed, which is a different clock from a quiet zero-day: the patch window is measured in days once a proof of concept is out.

### PAN-OS authentication bypass chained with file read

**CVE-2025-0108** (KEV 18 February) is an authentication bypass on the PAN-OS management web interface. **CVE-2025-0111** (KEV 20 February) is an authenticated file read. Together they are an unauthenticated path to files on a firewall whose management interface is exposed. The chain was exploited rapidly after a proof of concept was published. November's CVE-2024-0012 and CVE-2024-9474 were the previous lesson that this interface must not face the internet. February is the same interface, two new bugs, and a public proof of concept. File read on a firewall is configuration, credentials, and VPN material, not a webpage.

### SonicWall SSLVPN session hijack

**CVE-2024-53704** (KEV 18 February, known ransomware use) is an authentication bypass in SonicWall SonicOS SSLVPN. It was exploited in the wild immediately after a public proof of concept, to hijack active SSLVPN sessions. Hijacking a session skips password and second factor: the attacker inherits a tunnel that a user already authenticated. That is why a VPN bug with a public proof of concept and a ransomware mark outranks a workstation elevation on the same day.

### Apple, Microsoft, 7-Zip, and the kernel

**CVE-2025-24200**, fixed on **10 February** and added to the KEV on **12 February**, is an incorrect authorization bug in iOS and iPadOS. With physical access, an attacker can disable USB Restricted Mode on a locked device. Apple said it was used in extremely sophisticated targeted attacks. USB Restricted Mode is the control that stops a locked phone from trusting a new computer. Disabling it is the step before a forensic or implant tool talks to the device. This is not a remote drive-by. It is a targeted, hands-on bypass, which changes who needs to patch first: people who travel with devices that an adversary can physically reach.

Microsoft's 11 February updates put two actively exploited elevations into the KEV the same day. **CVE-2025-21418** is a heap-based buffer overflow in the Ancillary Function Driver for WinSock, a privilege escalation. **CVE-2025-21391** is a link-following privilege escalation in Windows Storage. Also catalogued in February: **CVE-2024-21413** (KEV 6 February), the Outlook "MonikerLink" bug, remote code execution from improper input validation in a crafted link, and **CVE-2025-24989** (KEV 21 February), improper access control in Microsoft Power Pages. MonikerLink matters because the user action is opening or clicking in mail, and the result is code execution, not a preview warning. Power Pages is a public site built on a platform that can be over-permissioned; improper access control there is data exposure on a site the organization intentionally published.

**CVE-2025-0411** (KEV 6 February) is a 7-Zip Mark of the Web bypass exploited in phishing. Double-archived payloads evade the MotW flag Windows would have set on a single downloaded archive. Mail gateways that inspect only the outer file miss the inner one, and the extracted payload then runs without SmartScreen. This is the same defensive property as September's CVE-2024-38217, implemented in an archiver instead of the operating system. Endpoints that do not update 7-Zip stay vulnerable after Windows itself is patched.

**CVE-2024-53104** (KEV 5 February) is an out-of-bounds write in the Linux kernel USB Video Class driver, exploited on Android devices. A malicious USB video device, or a function that emulates one, corrupts kernel memory. On a phone, USB is a physical or accessory path. On a Linux host that loads the same driver, it is a kernel bug with a peripheral as the trigger.

### Ransomware-marked and other high-impact February entries

**CVE-2024-57727** (KEV 13 February, known ransomware use) is the SimpleHelp path traversal that follows January's exploitation wave against CVE-2024-57726, CVE-2024-57727, and CVE-2024-57728. The RMM server is the administration channel. Path traversal there is how an unauthenticated or low-privileged caller reads or writes files the agent will trust.

**CVE-2025-0994** (KEV 7 February) is deserialization in Trimble Cityworks. **CVE-2025-23209** (KEV 20 February) is code injection in Craft CMS. Deserialization in an asset-management server is code execution on the system that holds those records. A CMS code-injection bug is the public website becoming a shell.

**CVE-2025-1094**, a PostgreSQL flaw, was disclosed on **13 February** by Rapid7 as part of the December 2024 BeyondTrust intrusion chain. It is not one of the 27 February KEV additions. It still belongs on the BeyondTrust remediation list from December and January, because the chain did not stop at CVE-2024-12356.

The rest of the 27 includes older network-management and edge bugs: Paessler PRTG (CVE-2018-19410, CVE-2018-9276), Sophos XG (CVE-2020-15069) and CyberoamOS (CVE-2020-29574, known ransomware use), Zyxel DSL command injection (CVE-2024-40890, CVE-2024-40891), and a long tail of content-management and appliance issues. PRTG and firewall admin portals are the same class of forgotten management plane as FortiManager and PAN-OS.

| Added | CVE | Product | Issue | Ransomware use |
| --- | --- | --- | --- | --- |
| 2025-02-05 | [CVE-2024-53104](https://nvd.nist.gov/vuln/detail/CVE-2024-53104) | Linux kernel UVC | Out-of-bounds write | Not listed |
| 2025-02-06 | [CVE-2024-21413](https://nvd.nist.gov/vuln/detail/CVE-2024-21413) | Microsoft Outlook | MonikerLink RCE | Not listed |
| 2025-02-06 | [CVE-2025-0411](https://nvd.nist.gov/vuln/detail/CVE-2025-0411) | 7-Zip | Mark of the Web bypass | Not listed |
| 2025-02-06 | [CVE-2020-29574](https://nvd.nist.gov/vuln/detail/CVE-2020-29574) | Sophos CyberoamOS | SQL injection | Known |
| 2025-02-07 | [CVE-2025-0994](https://nvd.nist.gov/vuln/detail/CVE-2025-0994) | Trimble Cityworks | Deserialization | Not listed |
| 2025-02-11 | [CVE-2025-21391](https://nvd.nist.gov/vuln/detail/CVE-2025-21391) | Windows Storage | Link-following elevation | Not listed |
| 2025-02-11 | [CVE-2025-21418](https://nvd.nist.gov/vuln/detail/CVE-2025-21418) | Windows AFD driver | Heap overflow elevation | Not listed |
| 2025-02-12 | [CVE-2025-24200](https://nvd.nist.gov/vuln/detail/CVE-2025-24200) | iOS and iPadOS | USB Restricted Mode bypass | Not listed |
| 2025-02-13 | [CVE-2024-57727](https://nvd.nist.gov/vuln/detail/CVE-2024-57727) | SimpleHelp | Path traversal | Known |
| 2025-02-18 | [CVE-2024-53704](https://nvd.nist.gov/vuln/detail/CVE-2024-53704) | SonicWall SonicOS SSLVPN | Authentication bypass | Known |
| 2025-02-18 | [CVE-2025-0108](https://nvd.nist.gov/vuln/detail/CVE-2025-0108) | PAN-OS | Authentication bypass | Not listed |
| 2025-02-20 | [CVE-2025-0111](https://nvd.nist.gov/vuln/detail/CVE-2025-0111) | PAN-OS | Authenticated file read | Not listed |
| 2025-02-20 | [CVE-2025-23209](https://nvd.nist.gov/vuln/detail/CVE-2025-23209) | Craft CMS | Code injection | Not listed |
| 2025-02-21 | [CVE-2025-24989](https://nvd.nist.gov/vuln/detail/CVE-2025-24989) | Microsoft Power Pages | Improper access control | Not listed |

## Major Breaches, Ransomware & Threat Campaigns

On **21 February 2025**, attackers stole about **401,000 ETH**, reported as **$1.46 billion to $1.5 billion**, from Bybit's cold wallet. It is the largest cryptocurrency theft on record. The path was not a broken contract on the chain. Attackers compromised a **Safe{Wallet}** developer workflow and manipulated the multisignature signing interface so signers approved a transaction that did not match the one they thought they were seeing. The FBI attributed the theft to North Korea's **Lazarus Group**, also tracked as **TraderTraitor**. The operational lesson for any organization that moves treasury through a multisig is that the signing UI and the workstation that renders it are in scope. A correct on-chain verification of a hash the UI lied about does not happen if nobody compares the hash outside that UI.

On **3 February 2025**, **Lee Enterprises**, a large U.S. newspaper publisher, suffered a disruptive cyberattack that knocked out printing, distribution, and internal corporate networks across dozens of local publications. No threat-actor name is part of the summary used here. The effect is the one that matters for a publisher: the production path from newsroom to press stopped.

**DISA Global Solutions**, a U.S. background-screening and drug-testing provider, disclosed on **24 February 2025** a breach affecting **3.3 million** people. Screening files are identity data plus employment and medical-adjacent results. No exploit CVE is named in the summary used here.

## Defender Takeaways

1. **Keep PAN-OS management interfaces off the internet and patch CVE-2025-0108 and CVE-2025-0111 together.** The bypass without the file-read fix, or the reverse, leaves half of a chain that was exploited as soon as a proof of concept existed. This is the third month in this series where the management plane of the firewall is the vulnerability. Inventory should answer "who can reach the management interface," not only "what version is installed."

2. **Patch SonicWall SonicOS SSLVPN for CVE-2024-53704 and invalidate existing sessions after the upgrade.** The bug hijacks a tunnel that is already authenticated, so a password reset alone does not evict the attacker. It is marked for known ransomware use, and exploitation followed the public proof of concept immediately. SimpleHelp CVE-2024-57727 gets the same week: an RMM path traversal with known ransomware use is initial access to every enrolled endpoint.

3. **Update 7-Zip for CVE-2025-0411 and Outlook for CVE-2024-21413 on the endpoints that open mail.** Double archives are how MotW is stripped before Windows sees the payload. A gateway that detonates only the outer zip will miss it. MonikerLink is code execution from a mail link; user training does not replace the patch. While that client cycle runs, patch CVE-2025-21418 and CVE-2025-21391 so a foothold does not become SYSTEM through AFD or Storage.

4. **For treasury and custody workflows, treat the signing interface as production.** The Bybit theft manipulated a Safe{Wallet} developer workflow so the multisig UI lied. Controls that only watch the chain after signatures are collected arrive too late. Separately, Apple's CVE-2025-24200 is a physical-access bypass of USB Restricted Mode used in targeted attacks: people who travel with iPhones or iPads, and who are realistic targets, need that update even though it is not a remote exploit. PostgreSQL CVE-2025-1094 stays on the BeyondTrust follow-up from December, even though it was not added to the February KEV.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [BleepingComputer — the biggest cybersecurity stories of 2025](https://www.bleepingcomputer.com/news/security/the-biggest-cybersecurity-and-cyberattack-stories-of-2025/)
- [CM Alliance — February 2025 cyber attacks, ransomware, and breaches](https://www.cm-alliance.com/cybersecurity-blog/february-2025-major-cyber-attacks-ransomware-attacks-data-breaches)
- [Palo Alto Networks — CVE-2025-0108](https://security.paloaltonetworks.com/CVE-2025-0108)
- [Palo Alto Networks — CVE-2025-0111](https://security.paloaltonetworks.com/CVE-2025-0111)
- [SonicWall — SNWLID-2025-0003 (CVE-2024-53704)](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2025-0003)
- [Apple — support article 122173](https://support.apple.com/en-us/122173)
- [Microsoft — CVE-2025-21418](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-21418)
- [Microsoft — CVE-2025-21391](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-21391)
- [Microsoft — CVE-2024-21413](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-21413)
- [Microsoft — CVE-2025-24989](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2025-24989)
- [7-Zip history (CVE-2025-0411)](https://www.7-zip.org/history.txt)
- [Linux kernel CVE announcement — CVE-2024-53104](https://lore.kernel.org/linux-cve-announce/2024120232-CVE-2024-53104-d781@gregkh/)
- [SimpleHelp — January 2025 security vulnerabilities](https://simple-help.com/kb---security-vulnerabilities-01-2025)
- [Trimble Cityworks customer communication, 5 February 2025](https://learn.assetlifecycle.trimble.com/i/1532182-cityworks-customer-communication-2025-02-05-docx/0?)
- [Craft CMS — GHSA-x684-96hh-833x](https://github.com/craftcms/cms/security/advisories/GHSA-x684-96hh-833x)
