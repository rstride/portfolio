---
id: "NEWS-2025-11"
title: "Cybersecurity Recap — November 2025: FortiWeb Zero-Days, WatchGuard & Cl0p Victims"
seoTitle: "Cyber Recap Nov 2025: FortiWeb & Cl0p Wave"
seoDescription: "November 2025 cyber recap: 11 CISA KEVs, FortiWeb CVE-2025-64446, Windows CVE-2025-62215, WatchGuard CVE-2025-9242, Cl0p Oracle EBS and DoorDash."
excerpt: "November 2025 cyber recap: 11 CISA KEVs, FortiWeb CVE-2025-64446, Windows CVE-2025-62215, WatchGuard CVE-2025-9242, Cl0p Oracle EBS and DoorDash."
date: "2025-11-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-64446", "CVE-2025-62215", "FORTINET", "CL0P"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

November 2025 added 11 CISA KEVs, centered on Fortinet FortiWeb zero-days (CVE-2025-64446 and CVE-2025-58034), Windows Kernel CVE-2025-62215, and WatchGuard CVE-2025-9242. Breach disclosures were led by Cl0p's Oracle EBS wave (Washington Post, Logitech, Allianz UK) alongside Checkout.com, DoorDash, and Princeton.

## Critical Vulnerabilities & KEVs

CISA added 11 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in November 2025. None of the eleven is flagged for known ransomware use. The month's pressure is on internet-facing appliances and a Windows kernel bug, not a new ransomware CVE entry.

### Fortinet FortiWeb

[CVE-2025-64446](https://www.fortiguard.com/psirt/FG-IR-25-910) is a path traversal in FortiWeb, added on 14 November. [CVE-2025-58034](https://fortiguard.fortinet.com/psirt/FG-IR-25-513) is an operating-system command injection in the same product, added on 18 November. Both were exploited against internet-facing FortiWeb web application firewalls. A WAF is supposed to be the control in front of an application. When the WAF itself accepts a path traversal and a command injection, it becomes the initial access point. Patch both CVEs; fixing only the one that made the news leaves the second door open.

### Windows kernel and the November Patch Tuesday

[CVE-2025-62215](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-62215) is a race condition in the Windows kernel, a local privilege escalation, added to KEV on 12 November and patched in that month's Patch Tuesday. The same updates also addressed GDI+ remote code execution CVE-2025-60724 at CVSS 9.8. That GDI+ flaw is not in November's KEV additions. It is still a critical patch from the same release, and it should be tracked separately from the exploited kernel race.

### WatchGuard, Oracle Fusion, and the rest of the list

[CVE-2025-9242](https://www.watchguard.com/wgrd-psirt/advisory/wgsa-2025-00015) is an out-of-bounds write in WatchGuard Firebox, added on 12 November. [CVE-2025-61757](https://www.oracle.com/security-alerts/cpuoct2025.html) is missing authentication for a critical function in Oracle Fusion Middleware, added on 21 November. Oracle's referenced alert is the October critical patch update; the KEV date is November, so the work item is "confirm the October CPU is actually installed," not "wait for a November patch number."

Chromium V8 type confusion [CVE-2025-13223](https://chromereleases.googleblog.com/2025/11/stable-channel-update-for-desktop_17.html) was added on 19 November. Gladinet CentreStack and Triofox CVE-2025-11371 (files reachable by external parties) was added on 4 November, and Triofox improper access control CVE-2025-12480 on 12 November. Samsung mobile out-of-bounds write CVE-2025-21042 was added on 10 November, CWP Control Web Panel command injection CVE-2025-48703 on 4 November, and OpenPLC ScadaBR cross-site scripting CVE-2021-26829 on 28 November.

## Major Breaches & Ransomware/Threats

Cl0p's Oracle E-Business Suite extortion, built on CVE-2025-61882, kept producing named victims in November: The Washington Post, Logitech, Allianz UK, and GlobalLogic. Claimed victim counts for the month put Cl0p at 94, Qilin at 107, and Akira at 100. Those are claims, and they should be briefed as claims.

Ransomware volume stayed high. Comparitech logged 659 attacks, of which 38 were confirmed, and Check Point tracked 727 double-extortion claims worldwide. Together the two counts are the reported band of 659 to 727, up 22% year over year.

Checkout.com disclosed a ShinyHunters breach of a legacy cloud storage system that had not been decommissioned. About 25% of current merchants were affected. The company said payment cards and funds were not exposed. The lesson is lifecycle, not a new payment-bug class: a system that is "no longer used" is still in scope until it is gone.

DoorDash confirmed theft of customer contact data through social engineering of an employee, with impact in the United States, Canada, Australia, and New Zealand. No record count is in the month's sources. Princeton University disclosed a breach of its Advancement database that lasted 24 hours. On 18 November, the Pennsylvania Office of Attorney General confirmed exposure of personal data, Social Security numbers, and medical information after the August INC Ransom attack. Attackers had claimed 5.7 TB, and the incident is linked to Citrix Bleed 2. The November record does not attach a CVE number to that Citrix reference.

## Defender Takeaways

FortiWeb appliances on the internet need both CVE-2025-64446 and CVE-2025-58034, then a check that the management interface is not world-reachable. For teams in France and the EU, a firewall or WAF in the KEV catalog is the case CERT-FR and ANSSI expect to jump the normal change queue: vendor fix first, exposure second, evidence of prior access third.

WatchGuard Firebox CVE-2025-9242 is the same class of edge device. Patch it in the same window as FortiWeb rather than in a later "firewall month." Oracle Fusion Middleware CVE-2025-61757 means verifying that the October CPU is deployed on every Fusion node, including ones that were thought to be internal.

Windows estates take CVE-2025-62215 with the November cumulative update, and they track CVE-2025-60724 as a separate CVSS 9.8 GDI+ fix from that release even though it is not a November KEV line. Gladinet CentreStack and Triofox (CVE-2025-11371, CVE-2025-12480) and CWP CVE-2025-48703 belong on the external-service list if those products are published.

On the incident side, Oracle EBS customers who patched in October still need to know whether Cl0p listed them in November. The new names are The Washington Post, Logitech, Allianz UK, and GlobalLogic. Checkout.com is the reminder to delete, not merely unplug, legacy cloud storage. DoorDash is a help-desk social-engineering path: contact-data theft did not require a CVE.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Fortinet FG-IR-25-910, FortiWeb CVE-2025-64446](https://www.fortiguard.com/psirt/FG-IR-25-910)
- [Fortinet FG-IR-25-513, FortiWeb CVE-2025-58034](https://fortiguard.fortinet.com/psirt/FG-IR-25-513)
- [Microsoft CVE-2025-62215](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-62215)
- [WatchGuard WGSA-2025-00015, CVE-2025-9242](https://www.watchguard.com/wgrd-psirt/advisory/wgsa-2025-00015)
- [Oracle Critical Patch Update, October 2025, CVE-2025-61757](https://www.oracle.com/security-alerts/cpuoct2025.html)
- [Chrome stable channel update, 17 November 2025](https://chromereleases.googleblog.com/2025/11/stable-channel-update-for-desktop_17.html)
- [Check Point Research, 17 November 2025 threat intelligence report](https://research.checkpoint.com/2025/17th-november-threat-intelligence-report/)
- [Check Point, global attacks in November 2025](https://blog.checkpoint.com/research/global-cyber-attacks-increase-in-november-2025-driven-by-ransomware-surge-and-genai-risks/)
- [Comparitech, ransomware roundup: November 2025](https://www.comparitech.com/news/ransomware-roundup-november-2025/)
