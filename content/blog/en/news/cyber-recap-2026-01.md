---
id: "NEWS-2026-01"
title: "Cybersecurity Recap — January 2026: SmarterMail Zero-Days, Cisco UCM & SoundCloud"
seoTitle: "Cyber Recap Jan 2026: SmarterMail & Cisco"
seoDescription: "January 2026 cyber recap: 17 CISA KEVs, SmarterMail CVE-2025-52691 and CVE-2026-23760, Cisco UCM CVE-2026-20045, SoundCloud 29.8M and ShinyHunters."
excerpt: "January 2026 cyber recap: 17 CISA KEVs, SmarterMail CVE-2025-52691 and CVE-2026-23760, Cisco UCM CVE-2026-20045, SoundCloud 29.8M and ShinyHunters."
date: "2026-01-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2025-52691", "CVE-2026-23760", "CVE-2026-20045", "CISCO"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

January 2026 saw 17 CISA KEV additions, led by two ransomware-exploited SmarterMail zero-days (CVE-2025-52691 and CVE-2026-23760) and Cisco Unified Communications Manager CVE-2026-20045. Major breaches included SoundCloud (29.8M accounts), ShinyHunters vishing across Match Group, Crunchbase, and Edmunds, plus a 1.4 TB Nike claim.

## Critical Vulnerabilities & KEVs

CISA added 17 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in January 2026. Two are linked to known ransomware use, and both are in SmarterMail.

### SmarterMail

On 26 January, CISA added [CVE-2025-52691](https://www.smartertools.com/smartermail/release-notes/current) and [CVE-2026-23760](https://www.smartertools.com/smartermail/release-notes/current). The first is an unrestricted upload of a dangerous file type. The second is an authentication bypass using an alternate path. Both carry the known-ransomware flag. Mail servers are a familiar ransomware door because they are meant to accept content from the outside. An upload bug plus an auth bypass on the same product is two ways in, and patching only one of them leaves the other.

### Cisco Unified Communications and HPE OneView

[CVE-2026-20045](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-voice-rce-mORhqY4b) was added on 21 January. The catalog calls it code injection in Cisco unified communications products. Cisco's advisory identifier, cisco-sa-voice-rce, describes remote code execution. Voice and collaboration servers are often reachable from places a data-center firewall does not treat as the internet. [CVE-2025-37164](https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbgn04985en_us&docLocale=en_US) is code injection in HPE OneView, added on 7 January. OneView is the management plane for servers. A code-injection bug there is not a single-host issue.

### Microsoft, developer tools, and late-month edge bugs

[CVE-2026-20805](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-20805), a Windows information disclosure, was added on 13 January. [CVE-2026-21509](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21509), a Microsoft Office security-feature bypass, was added on 26 January.

The developer-toolchain KEVs are easy to miss in an infrastructure queue. Prettier's eslint-config-prettier package, CVE-2025-54313, was added on 22 January for embedded malicious code. Gogs path traversal CVE-2025-8110 was added on 12 January. Vite improper access control CVE-2025-31125 was added on 22 January. GNU InetUtils argument injection CVE-2026-24061 was added on 26 January. Versa Concerto improper authentication CVE-2025-34026 and Zimbra PHP remote file inclusion CVE-2025-68645 were added on 22 January. VMware vCenter out-of-bounds write CVE-2024-37079 was added on 23 January.

At the end of the month, Fortinet authentication bypass [CVE-2026-24858](https://fortiguard.fortinet.com/psirt/FG-IR-26-060) was added on 27 January, and Ivanti Endpoint Manager Mobile code injection [CVE-2026-1281](https://nvd.nist.gov/vuln/detail/CVE-2026-1281) on 29 January.

## Major Breaches & Ransomware/Threats

On 27 January, SoundCloud confirmed that personal and contact data for 29.8 million accounts was exposed, following ShinyHunters extortion. December had carried a claim. January is the confirmation, with the account count attached.

The same actor ran a voice-phishing spree. ShinyHunters claimed more than 10 million records from Match Group properties Match.com, Hinge, and OkCupid. Crunchbase confirmed a breach. Edmunds was hit for 146,000 users. Vishing is the technique named in the record: a phone call, not a CVE.

On 24 January, Nike was investigating a WorldLeaks extortion claim of 1.4 TB, about 190,000 corporate and manufacturing files. The month's sources describe a claim under investigation, not a confirmed theft of that volume. Brief it as a claim.

Ransomware claims for the month sit between 677 and 711, up 33% year over year, across 58 active groups. Qilin is listed at 107 to 108 victims, Akira at 71 to 72, Cl0p at 68 to 90, and Sinobi, a newer name, at 56. Covenant Health confirmed 478,188 patients affected in a Qilin incident. On 2 January, researchers were still tracking millions in cryptocurrency drained from vaults cracked out of the 2022 LastPass breach. The sources say "millions," not a precise dollar total.

## Defender Takeaways

SmarterMail is the ransomware priority. Patch CVE-2025-52691 and CVE-2026-23760 together, and do not leave the admin or upload surface on the internet while one fix is "scheduled." For a team in France or the EU, a mail gateway in the KEV catalog with a ransomware flag is the case CERT-FR and ANSSI expect ahead of the normal change window.

Cisco Unified Communications CVE-2026-20045 and HPE OneView CVE-2025-37164 are management-plane bugs. Find every UCM and OneView instance, including labs, and patch them. A voice server that "only" talks to desk phones can still be the way onto the campus network.

Treat eslint-config-prettier CVE-2025-54313 as a supply-chain incident: identify where the package was installed, which versions, and what those builds shipped. Gogs CVE-2025-8110, Vite CVE-2025-31125, and InetUtils CVE-2026-24061 belong in the same developer-platform pass. Fortinet CVE-2026-24858 and Ivanti EPMM CVE-2026-1281 close the month on remote-access products and should not slip into February's backlog.

SoundCloud's 29.8 million accounts and the Match Group, Crunchbase, and Edmunds cases are a vishing and extortion pattern, not a patch. Help desks need a callback rule for password and MFA resets. Nike's 1.4 TB figure stays labeled as WorldLeaks' claim until a confirmation exists. Covenant Health's 478,188 patients is the confirmed healthcare count for the month.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [SmarterMail release notes, CVE-2025-52691 and CVE-2026-23760](https://www.smartertools.com/smartermail/release-notes/current)
- [Cisco cisco-sa-voice-rce, CVE-2026-20045](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-voice-rce-mORhqY4b)
- [HPE OneView security bulletin, CVE-2025-37164](https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbgn04985en_us&docLocale=en_US)
- [Microsoft CVE-2026-20805](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-20805)
- [Microsoft CVE-2026-21509](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21509)
- [npm, eslint-config-prettier versions](https://www.npmjs.com/package/eslint-config-prettier?activeTab=versions)
- [Gogs commit for CVE-2025-8110](https://github.com/gogs/gogs/commit/553707f3fd5f68f47f531cfcff56aa3ec294c6f6)
- [Fortinet FG-IR-26-060, CVE-2026-24858](https://fortiguard.fortinet.com/psirt/FG-IR-26-060)
- [NVD, Ivanti EPMM CVE-2026-1281](https://nvd.nist.gov/vuln/detail/CVE-2026-1281)
- [CM Alliance, January 2026 attacks and breaches](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-in-january-2026)
- [Comparitech, ransomware roundup: January 2026](https://www.comparitech.com/news/ransomware-roundup-january-2026/)
- [Breachsense, January 2026 ransomware report](https://www.breachsense.com/ransomware-reports/january-2026/)
- [Cybernews, January 2026's biggest data breaches](https://cybernews.com/security/january-2026-biggest-data-breaches/)
