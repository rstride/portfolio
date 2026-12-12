---
id: "NEWS-2025-09"
title: "Cybersecurity Recap — September 2025: Cisco ASA Zero-Days, GoAnywhere & JLR Shutdown"
seoTitle: "Cyber Recap Sep 2025: Cisco ASA & JLR"
seoDescription: "September 2025 cyber recap: 16 CISA KEVs, Cisco ASA CVE-2025-20333 and CVE-2025-20362, GoAnywhere CVE-2025-10035, WhatsApp zero-click and JLR."
excerpt: "September 2025 cyber recap: 16 CISA KEVs, Cisco ASA CVE-2025-20333 and CVE-2025-20362, GoAnywhere CVE-2025-10035, WhatsApp zero-click and JLR."
date: "2025-09-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-20333", "CVE-2025-10035", "CISCO", "JLR"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

September 2025 logged 16 CISA KEV entries, headlined by Cisco ASA/FTD zero-days CVE-2025-20333 and CVE-2025-20362, GoAnywhere MFT CVE-2025-10035, and WhatsApp zero-click flaw CVE-2025-55177. Operational fallout widened across 760 organizations in the Salesloft Drift OAuth breach alongside Jaguar Land Rover's factory shutdown.

## Critical Vulnerabilities & KEVs

CISA added 16 vulnerabilities to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in September 2025. One of them, Fortra GoAnywhere CVE-2025-10035, is flagged for known ransomware use.

### Cisco Secure Firewall and IOS SNMP

On 25 September, CISA added two flaws in Cisco Secure Firewall Adaptive Security Appliance (ASA) and Secure Firewall Threat Defense (FTD). [CVE-2025-20333](https://www.cisa.gov/news-events/directives/ed-25-03-identify-and-mitigate-potential-compromise-cisco-devices) is a buffer overflow. [CVE-2025-20362](https://www.cisa.gov/news-events/directives/ed-25-03-identify-and-mitigate-potential-compromise-cisco-devices) is missing authorization. Both were already being used against perimeter firewalls. CISA's reference for the pair is emergency directive ED 25-03, on identifying and mitigating potential compromise of Cisco devices.

Four days later, CISA added [CVE-2025-20352](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-snmp-x4LPhte), an SNMP denial-of-service and remote code execution bug in Cisco IOS and IOS XE. Treat internet-reachable ASA, FTD, and IOS devices as one perimeter problem: the firewall bugs and the SNMP bug landed in KEV in the same week.

### Fortra GoAnywhere MFT

[CVE-2025-10035](https://www.fortra.com/security/advisories/product-security/fi-2025-012) is a deserialization flaw in Fortra GoAnywhere MFT, scored CVSS 10.0. CISA added it on 29 September and marked known ransomware use. Storm-1175, described as Medusa ransomware affiliates, exploited it from 11 September, eight days before the patch shipped. File-transfer gateways sit on the same trust boundary as VPN concentrators: a pre-auth or low-friction bug there is an intrusion path, not a back-office defect.

### WhatsApp, Chrome, and Sitecore

[CVE-2025-55177](https://www.whatsapp.com/security/advisories/2025/) is an incorrect-authorization bug in WhatsApp, added on 2 September. It was chained with an Apple operating-system zero-day in targeted zero-click spyware against specific people. The public record for the month does not name that Apple CVE, so it should not be guessed.

[CVE-2025-10585](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_17.html) is a type-confusion bug in Chromium V8, added on 23 September after exploitation in the wild. [CVE-2025-53690](https://support.sitecore.com/kb?id=kb_article_view&sysparm_article=KB1003865) is a Sitecore deserialization flaw, added on 4 September and used to deploy the WeepSteel reconnaissance malware and backdoors.

The same catalog update also included sudo local privilege escalation [CVE-2025-32463](https://www.sudo.ws/security/advisories/chroot_bug/) (29 September), Dassault Systèmes DELMIA Apriso deserialization [CVE-2025-5086](https://www.3ds.com/trust-center/security/security-advisories/cve-2025-5086) (11 September), a Linux kernel time-of-check/time-of-use race [CVE-2025-38352](https://nvd.nist.gov/vuln/detail/CVE-2025-38352) (4 September), and an Android Runtime use-after-free [CVE-2025-48543](https://source.android.com/docs/security/bulletin/2025-09-01) (4 September). Libraesva Email Security Gateway command injection CVE-2025-59689, Adminer SSRF CVE-2021-21311, and TP-Link issues CVE-2020-24363, CVE-2023-50224, and CVE-2025-9377 were added as well.

## Major Breaches & Ransomware/Threats

ShinyHunters, also tracked as UNC6395, claimed theft of 1.5 billion Salesforce records across 760 organizations. The tokens came from a compromise of Salesloft Drift's GitHub account, then reused as OAuth access into customer Salesforce tenants. Organizations that disclosed related breaches in September included Zscaler, Palo Alto Networks, Cloudflare, and Stellantis. The figure to retain is the pair of counts — 1.5 billion records and 760 organizations — not a single-tenant leak.

Early in the month, a cyberattack forced Jaguar Land Rover to shut down critical retail and manufacturing IT worldwide. Public reporting for September does not attach a named actor, a CVE, or a victim-record count to that shutdown. The operational fact is the production and retail stop.

Check Point Research tracked 562 publicly reported ransomware victims in September, a 46% rise year over year. Qilin accounted for 14.1% of those reports and Play for 9.3%. Separate disclosures the same month included a FinWise insider breach affecting 689,000 customers, a Kido International childcare ransomware incident covering more than 8,000 children's records in the UK, a Boyd Gaming breach, and a KillSec attack on Brazilian healthcare software provider MedicSolution.

## Defender Takeaways

Patch Cisco ASA and FTD, then decide whether the device was exposed while CVE-2025-20333 and CVE-2025-20362 were in the wild. ED 25-03 is the CISA starting point. The same week, patch IOS and IOS XE for CVE-2025-20352 and restrict SNMP to management hosts. For a team in France or elsewhere in the EU, this is the CERT-FR / ANSSI pattern for an exploited edge device: inventory what faces the internet, apply the vendor fix, and review whether the management plane was already reached. Do not wait for a local bulletin number before the firewall change window.

GoAnywhere is the month's ransomware-linked KEV. If an MFT admin interface was reachable around 11 September, patch CVE-2025-10035, remove it from the internet, and look for new administrative accounts or unexpected archive jobs. Storm-1175 is the actor name tied to that exploitation.

The Salesloft Drift case is an OAuth supply-chain failure, not a Salesforce zero-day. Revoke Drift-related connected-app tokens, narrow scopes, and alert on bulk export. Disclosures from security vendors themselves (Zscaler, Palo Alto Networks, Cloudflare) show the blast radius was not limited to one industry.

Close the client and content bugs on a shorter cycle than a quarterly browser baseline: Chrome CVE-2025-10585, WhatsApp CVE-2025-55177 for high-risk users, Android CVE-2025-48543, Sitecore CVE-2025-53690, and DELMIA Apriso CVE-2025-5086 if those products are in the estate. Sudo CVE-2025-32463 belongs on Linux fleets the same week, because local privilege escalation is what turns a foothold into host control.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CISA ED 25-03, Cisco ASA/FTD CVE-2025-20333 and CVE-2025-20362](https://www.cisa.gov/news-events/directives/ed-25-03-identify-and-mitigate-potential-compromise-cisco-devices)
- [Cisco advisory cisco-sa-snmp-x4LPhte, CVE-2025-20352](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-snmp-x4LPhte)
- [Fortra FI-2025-012, GoAnywhere CVE-2025-10035](https://www.fortra.com/security/advisories/product-security/fi-2025-012)
- [WhatsApp security advisories, 2025](https://www.whatsapp.com/security/advisories/2025/)
- [Chrome stable channel update, 17 September 2025](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_17.html)
- [Sitecore KB1003865, CVE-2025-53690](https://support.sitecore.com/kb?id=kb_article_view&sysparm_article=KB1003865)
- [Sudo advisory, CVE-2025-32463](https://www.sudo.ws/security/advisories/chroot_bug/)
- [Dassault Systèmes advisory, DELMIA Apriso CVE-2025-5086](https://www.3ds.com/trust-center/security/security-advisories/cve-2025-5086)
- [Android security bulletin, 1 September 2025](https://source.android.com/docs/security/bulletin/2025-09-01)
- [Check Point, Global Cyber Threats September 2025](https://blog.checkpoint.com/security/global-cyber-threats-september-2025-attack-volumes-ease-slightly-but-genai-risks-intensify-as-ransomware-surges-46/)
- [CM Alliance, September 2025 attacks and breaches](https://www.cm-alliance.com/cybersecurity-blog/sept-2025-biggest-cyber-attacks-ransomware-attacks-and-data-breaches)
- [Tanner Security, biggest cyber attacks in September 2025](https://tannersecurity.com/biggest-cyber-attacks-september-2025/)
