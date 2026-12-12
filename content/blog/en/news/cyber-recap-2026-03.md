---
id: "NEWS-2026-03"
title: "Cybersecurity Recap — March 2026: TeamPCP Supply Chain, Cisco FMC & n8n RCE"
seoTitle: "Cyber Recap Mar 2026: TeamPCP & Cisco FMC"
excerpt: "March 2026 cyber recap: 26 CISA KEVs, TeamPCP supply-chain hit (Trivy, LiteLLM, Telnyx), Cisco FMC CVE-2026-20131, VMware Aria, n8n and Marquis."
seoDescription: "March 2026 cyber recap: 26 CISA KEVs, TeamPCP supply-chain hit (Trivy, LiteLLM, Telnyx), Cisco FMC CVE-2026-20131, VMware Aria, n8n and Marquis."
date: "2026-03-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "TEAMPCP", "CVE-2026-20131", "CVE-2026-22719", "CVE-2025-68613"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

March 2026 logged 26 CISA KEVs and roughly 780 to 808 ransomware claims, headlined by the TeamPCP supply-chain attack hitting Trivy, LiteLLM, and Telnyx. Key flaws included Cisco FMC CVE-2026-20131, VMware Aria CVE-2026-22719, and n8n CVE-2025-68613, alongside Marquis's 672K-record breach.

## Critical Vulnerabilities & KEVs

CISA added **26** vulnerabilities to the Known Exploited Vulnerabilities catalog in March 2026. **Two** of them are linked to known ransomware campaigns. Those two belong at the top of any enterprise patch queue, because the catalog is already recording ransomware use rather than theoretical risk.

**Cisco Secure Firewall Management Center, CVE-2026-20131** (added 19 March, known ransomware use) is deserialization of untrusted data in FMC software and in Security Cloud Control firewall management. A firewall manager is not one more appliance. It is the console that can push policy, credentials, and changes to the estate. [Cisco advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc-rce-NKhnULJh).

**SolarWinds Web Help Desk, CVE-2025-26399** (added 9 March, known ransomware use) is the other ransomware-linked entry: deserialization of untrusted data on a service-desk product that often holds internal reach and privileged workflows. [SolarWinds advisory](https://www.solarwinds.com/trust-center/security-advisories/cve-2025-26399).

**Broadcom VMware Aria Operations, CVE-2026-22719** (added 3 March) is command injection in the virtualization operations platform. [Broadcom advisory](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/36947). **n8n, CVE-2025-68613** (added 11 March) is improper control of dynamically managed code resources in the workflow engine. Automation hosts routinely store API tokens for everything they orchestrate, so code execution there is a secret-harvesting problem as much as a host problem. [n8n advisory](https://github.com/n8n-io/n8n/security/advisories/GHSA-v98v-ff95-f3cp).

The same month also catalogued active exploitation of:

- Ivanti Endpoint Manager authentication bypass, **CVE-2026-1603** (9 March), and Microsoft SharePoint deserialization, **CVE-2026-20963** (18 March).
- Browser and device bugs: Google Skia out-of-bounds write **CVE-2026-3909** and Chromium V8 **CVE-2026-3910** (13 March), Qualcomm chipset memory corruption **CVE-2026-21385** (3 March), and Apple buffer overflow **CVE-2025-31277** (20 March).
- Supply-chain and edge follow-ups: Trivy embedded malicious code **CVE-2026-33634** (26 March), Langflow code injection **CVE-2026-33017** (25 March), and Citrix NetScaler out-of-bounds read **CVE-2026-3055** (30 March).

## Major Breaches & Ransomware

**TeamPCP** ran a coordinated developer and AI supply-chain campaign. It compromised **Trivy**, **LiteLLM** versions **1.82.7** and **1.82.8**, and **Telnyx** packages to harvest developer and cloud secrets. The Trivy KEV above is the catalog entry for embedded malicious code in that scanner. Any CI job or laptop that installed those releases should be treated as a credential-exposure event: rotate the cloud keys, registry tokens, and API secrets that build ran with, then rebuild from a known-good pin.

Ransomware claims hit a year-to-date peak. Comparitech logged **780** attacks, up 13% month over month. Breachsense tracked **808** claimed victims across **65** groups.

On 18 March, Texas fintech **Marquis** confirmed that a ransomware gang stole data on **672,000** people, and Marquis sued SonicWall over a backup breach. The European Commission was reported among the month's headline public-sector incidents in Europe and the United States. The verified record used here does not add a victim count for that incident.

## Defender Takeaways

- Patch **CVE-2026-20131** on Cisco FMC and **CVE-2025-26399** on SolarWinds Web Help Desk before the rest of the March backlog. Both are KEV entries tied to ransomware use. Keep firewall and help-desk management interfaces off the public internet, and require a jump host or VPN for administrators.
- Inventory n8n, VMware Aria Operations, Ivanti Endpoint Manager, and SharePoint Server, including instances that are "internal only." A KEV date means exploitation is already observed. Internal management planes are how ransomware operators move once they have a foothold.
- Rebuild trust in the developer toolchain. Pin **Trivy** and **LiteLLM**, explicitly exclude **1.82.7** and **1.82.8**, and review Telnyx-related dependencies. **CVE-2026-33634** is the KEV marker for malicious code in Trivy. Rotate secrets that those tools could read.
- French and EU public-sector teams should read the European Commission report as a scoping reminder, not as a distant headline. Cross-check CISA KEV dates with CERT-FR advisories and ANSSI hardening priorities: exposed administration consoles, backup appliances, and CI secrets are the paths March actually used.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Cisco advisory, CVE-2026-20131](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc-rce-NKhnULJh)
- [SolarWinds advisory, CVE-2025-26399](https://www.solarwinds.com/trust-center/security-advisories/cve-2025-26399)
- [Broadcom advisory, CVE-2026-22719](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/36947)
- [n8n advisory, GHSA-v98v-ff95-f3cp](https://github.com/n8n-io/n8n/security/advisories/GHSA-v98v-ff95-f3cp)
- [Trivy advisory, GHSA-69fq-xp46-6x23](https://github.com/advisories/GHSA-69fq-xp46-6x23)
- [Ivanti EPM advisory, CVE-2026-1603](https://hub.ivanti.com/s/article/Security-Advisory-EPM-February-2026-for-EPM-2024?language=en_US)
- [Microsoft advisory, CVE-2026-20963](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-20963)
- [BleepingComputer — Marquis](https://www.bleepingcomputer.com/news/security/marquis-ransomware-gang-stole-data-of-672-000-people-in-2025-cyberattack/)
- [Comparitech — Ransomware roundup: March 2026](https://www.comparitech.com/news/ransomware-roundup-march-2026/)
- [PlayCISO — March 2026 recap](https://playciso.com/blog/march-2026-cybersecurity-breaches-roundup)
- [CM Alliance — March 2026](https://www.cm-alliance.com/cybersecurity-blog/biggest-cyber-attacks-data-breaches-ransomware-attacks-of-march-2026)
