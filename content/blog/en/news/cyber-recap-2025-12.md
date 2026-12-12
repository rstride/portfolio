---
id: "NEWS-2025-12"
title: "Cybersecurity Recap — December 2025: React2Shell (CVSS 10.0), FortiCloud SSO & Coupang"
seoTitle: "Cyber Recap Dec 2025: React2Shell CVSS 10"
seoDescription: "December 2025 cyber recap: 20 CISA KEVs, React2Shell CVE-2025-55182 (CVSS 10.0), FortiCloud SSO CVE-2025-59718, WatchGuard, Coupang 34M and 700Credit."
excerpt: "December 2025 cyber recap: 20 CISA KEVs, React2Shell CVE-2025-55182 (CVSS 10.0), FortiCloud SSO CVE-2025-59718, WatchGuard, Coupang 34M and 700Credit."
date: "2025-12-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-55182", "CVE-2025-59718", "REACT2SHELL", "FORTINET"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

December 2025 closed the year with 20 CISA KEVs, dominated by CVSS 10.0 'React2Shell' RCE (CVE-2025-55182), FortiCloud SSO bypass CVE-2025-59718, and WatchGuard CVE-2025-14733. Major incidents included Coupang (34M), 700Credit (5.8M), University of Phoenix (3.5M), and ransomware hitting Romania's water agency.

## Critical Vulnerabilities & KEVs

CISA added 20 CVEs to the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) in December 2025. Two are linked to known ransomware use: React2Shell and a WatchGuard Firebox flaw.

### React2Shell

[CVE-2025-55182](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components) is an unauthenticated remote code execution bug in React Server Components, scored CVSS 10.0. It affects React and Next.js deployments. CISA added it on 5 December and flagged known ransomware use. Exploitation was reported within hours of disclosure, across cloud environments. The React advisory is dated 3 December, so the vulnerable window and the KEV date are not the same day. Any internet-facing app that renders with React Server Components needed the fixed releases immediately, including hosts that were "only" behind a platform default.

### Edge devices at year end

Fortinet's FortiCloud single sign-on failure is tracked as CVE-2025-59718 and CVE-2025-59719, described as a SAML authentication bypass. [CVE-2025-59718](https://fortiguard.fortinet.com/psirt/FG-IR-25-647) was added to KEV on 16 December. The catalog classifies it as improper verification of a cryptographic signature. CVE-2025-59719 is part of the same reported bypass and is not a separate December KEV line.

[CVE-2025-14733](https://www.watchguard.com/wgrd-psirt/advisory/wgsa-2025-00027) is a WatchGuard Firebox bug added on 19 December with the known-ransomware flag. The catalog calls it an out-of-bounds write. Reporting describes it as remote code execution over IKEv2. Both labels refer to the same KEV entry. [CVE-2025-20393](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sma-attack-N9bf4) is improper input validation in Cisco products, added on 17 December; Cisco's advisory identifier is cisco-sa-sma-attack. Array Networks ArrayOS AG command injection CVE-2025-66644 was added on 8 December. SonicWall SMA1000 missing authorization CVE-2025-40602 was added on 17 December.

### Browsers, Windows, and application bugs

Microsoft added Windows Cloud Files Mini Filter Driver use-after-free [CVE-2025-62221](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-62221) to KEV on 9 December. Apple WebKit use-after-free [CVE-2025-43529](https://support.apple.com/en-us/125884) followed on 15 December. [CVE-2025-14174](https://chromereleases.googleblog.com/2025/12/stable-channel-update-for-desktop_10.html), an out-of-bounds memory access in Chromium, was added on 12 December and is described as Chrome's eighth zero-day of 2025. Two Android Framework bugs, privilege escalation CVE-2025-48572 and information disclosure CVE-2025-48633, were added on 2 December.

Also added: Gladinet CentreStack and Triofox hard-coded cryptographic key CVE-2025-14611 (15 December; reporting describes a hard-coded AES key), WinRAR path traversal [CVE-2025-6218](https://nvd.nist.gov/vuln/detail/CVE-2025-6218) (9 December), OSGeo GeoServer XML external entity [CVE-2025-58360](https://github.com/geoserver/geoserver/security/advisories/GHSA-fjf5-xgmq-5525) (11 December), and MongoDB improper handling of a length-parameter inconsistency CVE-2025-14847 (29 December). Gogs CVE-2025-8110 was disclosed on 11 December as a zero-day remote code execution bug. It is not among December's KEV additions.

## Major Breaches & Ransomware/Threats

On 1 December, Coupang confirmed that personal data of nearly 34 million customers was exposed because a former employee still had system access. That is an offboarding failure at national scale for a South Korean retailer, not a software CVE.

On 15 December, 700Credit said a compromised third-party partner API exposed Social Security numbers, dates of birth, and credit data for 5.6 million to 5.8 million people. On 3 December, the University of Phoenix said nearly 3.5 million students, staff, and suppliers were affected in Cl0p's Oracle E-Business Suite campaign, alongside the University of Pennsylvania.

Around Christmas Eve, BitLocker-based ransomware hit Administrația Națională Apele Române, Romania's national water agency. About 1,000 IT systems were paralyzed, including GIS, billing, and email. Physical water operations stayed online. The distinction matters for briefing: IT loss and process control were not the same outcome.

ShinyHunters claimed breaches at SoundCloud and Pornhub. December's sources record the claims, not confirmed record counts. Nissan disclosed that 21,000 customers were affected through third-party Red Hat servers. LockBit 5.0 posted more than 80 victims in December. Qilin and Akira closed 2025 with more than 1,500 victims combined.

## Defender Takeaways

React and Next.js apps that use React Server Components patch CVE-2025-55182 before any other December item. CVSS 10.0, no authentication, KEV on 5 December, ransomware flag, exploitation within hours. Inventory which services actually enable RSC. A dependency bump that never reaches the running build does not close it. French and EU teams should treat this the way CERT-FR and ANSSI treat an exploited internet-facing RCE: emergency change, then a check that the fixed build is the one serving traffic.

FortiCloud SSO CVE-2025-59718, WatchGuard CVE-2025-14733, Cisco CVE-2025-20393, ArrayOS CVE-2025-66644, and SonicWall SMA1000 CVE-2025-40602 are one edge-device wave. Patch them together. CVE-2025-14733 is the ransomware-linked Firebox bug; do not leave IKEv2 appliances for January because the office is closing.

Coupang is a joiner-mover-leaver control: access that survives departure is the incident. 700Credit is a partner-API review, specifically which third party can read SSNs and credit fields. Oracle EBS customers add University of Phoenix and the University of Pennsylvania to the Cl0p victim list when they scope their own exposure. Apele Române shows why IT ransomware and operational technology should be briefed separately when the sources say physical operations stayed up.

Ship the client fixes in the same week: Windows CVE-2025-62221, Apple CVE-2025-43529, Chrome CVE-2025-14174, Android CVE-2025-48572 and CVE-2025-48633, and WinRAR CVE-2025-6218 on any host that opens untrusted archives.

## Sources

- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [React advisory, CVE-2025-55182](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components)
- [Fortinet FG-IR-25-647, CVE-2025-59718](https://fortiguard.fortinet.com/psirt/FG-IR-25-647)
- [WatchGuard WGSA-2025-00027, CVE-2025-14733](https://www.watchguard.com/wgrd-psirt/advisory/wgsa-2025-00027)
- [Cisco cisco-sa-sma-attack, CVE-2025-20393](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sma-attack-N9bf4)
- [Microsoft CVE-2025-62221](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-62221)
- [Apple support, CVE-2025-43529](https://support.apple.com/en-us/125884)
- [Chrome stable channel update, 10 December 2025](https://chromereleases.googleblog.com/2025/12/stable-channel-update-for-desktop_10.html)
- [Android security bulletin, 1 December 2025](https://source.android.com/docs/security/bulletin/2025-12-01)
- [NVD, WinRAR CVE-2025-6218](https://nvd.nist.gov/vuln/detail/CVE-2025-6218)
- [GeoServer GHSA-fjf5-xgmq-5525, CVE-2025-58360](https://github.com/geoserver/geoserver/security/advisories/GHSA-fjf5-xgmq-5525)
- [Cloud Security Partners, This Month in Security: December 2025](https://www.cloudsecuritypartners.com/blog/this-month-in-security-december-2025)
- [CM Alliance, December 2025 attacks and breaches](https://www.cm-alliance.com/cybersecurity-blog/dec-2025-biggest-cyber-attacks-ransomware-attacks-and-data-breaches)
- [MOXFIVE monthly insights, December 2025](https://www.moxfive.com//resources/moxfive-monthly-insights-december-2025)
