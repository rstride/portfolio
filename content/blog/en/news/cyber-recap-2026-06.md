---
id: "NEWS-2026-06"
title: "Cybersecurity Recap — June 2026: Record 208-CVE Patch, FortiBleed & Op Endgame"
seoTitle: "Cyber Recap Jun 2026: FortiBleed & 208 CVEs"
excerpt: "June 2026 cyber recap: 23 CISA KEVs, record 208-CVE Microsoft Patch Tuesday, FortiBleed (86K firewalls), Ubiquiti CVSS 10.0, Check Point and Endgame."
seoDescription: "June 2026 cyber recap: 23 CISA KEVs, record 208-CVE Microsoft Patch Tuesday, FortiBleed (86K firewalls), Ubiquiti CVSS 10.0, Check Point and Endgame."
date: "2026-06-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "FORTIBLEED", "CVE-2026-50751", "OPERATION-ENDGAME", "CISCO"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

June 2026 delivered a record 208-CVE Microsoft Patch Tuesday and 23 CISA KEVs, alongside FortiBleed hitting 86K firewalls, a CVSS 10.0 Ubiquiti flaw, Check Point CVE-2026-50751, and active Cisco SD-WAN exploitation. Law enforcement countered with Operation Endgame targeting StealC, Amadey, and SocGholish.

## Critical Vulnerabilities & KEVs

CISA added **23** vulnerabilities in June 2026. **Three** are linked to known ransomware campaigns. Microsoft shipped its largest Patch Tuesday on record, **208** CVEs. The patch volume is not the priority list. The priority list is the KEV subset plus the edge exposures that already had a public victim count.

The three ransomware-linked additions:

- **CVE-2026-50751**, Check Point Security Gateway improper authentication (8 June), in a deprecated IKEv1 VPN path. [Check Point hotfix note](https://blog.checkpoint.com/security/check-point-releases-important-hotfix-for-vulnerabilities-in-deprecated-ikev1-vpn-protocol/).
- **CVE-2026-35273**, Oracle PeopleSoft Enterprise PeopleTools, missing authentication for a critical function (12 June). [Oracle alert](https://www.oracle.com/security-alerts/alert-cve-2026-35273.html).
- **CVE-2026-12569**, PTC Windchill and FlexPLM improper input validation (25 June). [PTC CS473270](https://www.ptc.com/en/support/article/CS473270).

**FortiBleed** exposed about **86,000** Fortinet firewalls. The verified record uses that exposure figure and does not attach a CVE identifier to the name FortiBleed, so this recap does not invent one. Separately, Ubiquiti patched CVSS 10.0 zero-days. CISA added three UniFi OS entries on 23 June, without a per-CVE score in the catalog extract: **CVE-2026-34908** (improper access control), **CVE-2026-34909** (path traversal), and **CVE-2026-34910** (improper input validation). [Ubiquiti bulletin 064](https://community.ui.com/releases/Security-Advisory-Bulletin-064-064/84811c09-4cf4-42ab-bd61-cc994445963b). Do not assume each of those three is the CVSS 10.0 issue. Patch the bulletin, and track the KEV dates.

**Cisco** continued the SD-WAN campaign. Mandiant described a months-long SD-WAN zero-day campaign, alongside active Cisco Unified Communications Manager webshell exploitation. The KEV entries to map carefully: **CVE-2026-20245** (9 June) is SD-WAN Manager improper encoding or escaping of output. [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sdwan-privesc-4uxFrdzx). **CVE-2026-20262** (15 June) is SD-WAN Manager path traversal. [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sdwan-arbfw-c2rZvQ). **CVE-2026-20230** (25 June) is Unified CM server-side request forgery, which is a different bug from the webshell reporting. [Cisco](https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-cucm-ssrf-cXPnHcW.html).

Other June KEVs with a clear enterprise owner: LiteLLM command injection **CVE-2026-42271** (8 June), Chromium V8 out-of-bounds read and write **CVE-2026-11645** (9 June), Ivanti Sentry command injection **CVE-2026-10520** (11 June), Arista EOS **CVE-2026-7473** (9 June), SolarWinds Serv-U uncontrolled resource consumption **CVE-2026-28318** (5 June), and LiteSpeed cPanel plugin symlink following **CVE-2026-54420** (15 June). Splunk Enterprise missing authentication **CVE-2026-20253** was added on 18 June.

## Major Breaches & Ransomware

**Operation Endgame** returned as an international law-enforcement action against malware and loader infrastructure supporting **StealC**, **Amadey**, and **SocGholish**. For defenders this is a detection window, not a reason to stand down: loaders that fed ransomware access were disrupted, and the affiliates who already had footholds were not.

Identity-driven enterprise breaches dominated initial access. June disclosures included **DentaQuest** and follow-on **Nobitex** incidents. The June record does not publish a victim count for either; July's later DentaQuest figure belongs in the July recap, not retrofitted here. The access pattern named for the month is identity and OAuth compromise.

## Defender Takeaways

- Emergency-patch anything that matches FortiBleed exposure on Fortinet firewalls, then the three UniFi OS KEV IDs, then Check Point **CVE-2026-50751** on gateways that still speak deprecated IKEv1. Disable IKEv1 where the hotfix guidance allows it. An authentication bug in a deprecated VPN is a reason to turn the protocol off, not only to patch it.
- Give Cisco SD-WAN Manager **CVE-2026-20245** and **CVE-2026-20262** the same change window as Unified CM **CVE-2026-20230**, and look for webshells on Unified CM as a separate hypothesis from the SSRF KEV. The reporting names both. The CVE table does not collapse them into one identifier.
- PeopleSoft, Windchill, and FlexPLM are the ransomware-linked application bugs. They are often "internal ERP" and therefore late in the queue. A KEV flag with known ransomware use means they are late only if you accept encryption of the system of record.
- French and EU teams running Fortinet at the edge should treat FortiBleed's roughly 86,000 exposed firewalls as a census of the attack surface, then confirm their own management interfaces against CERT-FR and ANSSI expectations: no Internet-facing admin, named owners, and a tested backup that is not the firewall itself. OAuth and identity alerts deserve the same week, because that is how June's named breaches started.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Check Point, CVE-2026-50751](https://blog.checkpoint.com/security/check-point-releases-important-hotfix-for-vulnerabilities-in-deprecated-ikev1-vpn-protocol/)
- [Oracle alert, CVE-2026-35273](https://www.oracle.com/security-alerts/alert-cve-2026-35273.html)
- [PTC CS473270, CVE-2026-12569](https://www.ptc.com/en/support/article/CS473270)
- [Ubiquiti Security Advisory Bulletin 064](https://community.ui.com/releases/Security-Advisory-Bulletin-064-064/84811c09-4cf4-42ab-bd61-cc994445963b)
- [Cisco SD-WAN, CVE-2026-20245](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sdwan-privesc-4uxFrdzx)
- [Cisco SD-WAN, CVE-2026-20262](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sdwan-arbfw-c2rZvQ)
- [Cisco Unified CM, CVE-2026-20230](https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-cucm-ssrf-cXPnHcW.html)
- [LiteLLM, GHSA-v4p8-mg3p-g94g](https://github.com/BerriAI/litellm/security/advisories/GHSA-v4p8-mg3p-g94g)
- [Ivanti Sentry, CVE-2026-10520](https://hub.ivanti.com/s/article/Security-Advisory-Ivanti-Sentry-CVE-2026-10520-CVE-2026-10523?language=en_US)
- [Cloud Security Partners — June 2026](https://www.cloudsecuritypartners.com/blog/this-month-in-security-june-2026)
- [CM Alliance — June 2026](https://www.cm-alliance.com/cybersecurity-blog/june-2026-biggest-cyber-attacks-data-breaches-ransomware-attacks)
- [PlayCISO — June 2026 roundup](https://playciso.com/blog/june-2026-cybersecurity-breaches-roundup)
