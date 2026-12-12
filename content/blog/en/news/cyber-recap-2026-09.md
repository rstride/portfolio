---
id: "NEWS-2026-09"
title: "Cybersecurity Recap — September 2026: 43 CISA KEVs, NetScaler & ShinyHunters"
seoTitle: "Cyber Recap Sep 2026: 43 KEVs & NetScaler"
excerpt: "September 2026 cyber recap: 43 CISA KEVs, dual Citrix NetScaler zero-days, ShinyHunters Cl0p hijack and FBI claim, IDScan, CenterPoint and Nutex."
seoDescription: "September 2026 cyber recap: 43 CISA KEVs, dual Citrix NetScaler zero-days, ShinyHunters Cl0p hijack and FBI claim, IDScan, CenterPoint and Nutex."
date: "2026-09-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "NETSCALER", "SHINYHUNTERS", "CL0P", "RANSOMWARE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

September 2026 jumped to 43 CISA KEV additions alongside two Citrix NetScaler zero-days and 789 ransomware victims. Threat drama centered on ShinyHunters hijacking Cl0p's leak site and claiming an FBI breach, plus major exposures at IDScan, CenterPoint Energy, and Nutex Health.

## Critical Vulnerabilities & KEVs

CISA added **43** vulnerabilities in September 2026, the heaviest KEV month of the year to that point, and **none** of them is flagged as known ransomware use. The absence of a ransomware flag does not make this a quiet month. It means the sorting key is exposure: anything that terminates untrusted sessions, then anything that holds build or AI credentials.

Reporting described **two Citrix NetScaler zero-days** at the front of that wave. The catalog extract for the month contains three NetScaler additions, and it does not label which pair are the zero-days, so this recap lists all three with their catalog classes rather than guessing:

- **CVE-2026-19490**, authentication bypass using an alternate path or channel (9 September). [CTX696939](https://support.citrix.com/external/article/CTX696939/netscaler-adc-and-netscaler-gateway-secu.html).
- **CVE-2026-88771**, improper input validation, and **CVE-2026-88772**, improper restriction of operations within the bounds of a memory buffer (both 27 September). [Citrix bulletin](https://community.citrix.com/techzone-blogs/110_security-updates/netscaler-adc-and-netscaler-gateway-security-bulletin-for-cve-2026-88771-through-cve-2026-88778).

**SonicWall SMA1000** opened the month on 2 September with server-side request forgery **CVE-2026-83548** and OS command injection **CVE-2026-83549**. [SNWLID-2026-0016](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0016). July had already chained SMA1000 SSRF and code injection under ransomware-linked CVE IDs. September is a new pair on the same product line. Patch the new IDs even if the July change window already closed.

The 2 September cluster also hit the AI and DevOps stack in one day: LiteLLM improper authentication **CVE-2026-59822**, JFrog Artifactory improper authentication **CVE-2026-82329**, Kestra OSS command injection **CVE-2026-49869**, and Starlette HTTP request smuggling **CVE-2026-48710**. Artifactory returned on 11 September with incorrect authorization **CVE-2026-42016** and another improper-authentication entry, **CVE-2026-42018**.

Browser, Windows, and commerce KEVs to name in the same meeting: Chromium V8 type confusion **CVE-2026-85046** (4 September) and out-of-bounds write **CVE-2026-87491** (9 September); Windows link following **CVE-2026-81963** and heap-based buffer overflow **CVE-2026-85880** (8 September); Adobe Commerce and Magento template injection **CVE-2026-75650** (8 September); N-able N-central static code injection **CVE-2026-86218** (8 September). Cisco firewall management authentication bypass **CVE-2026-20079** was added on 9 September, on FMC and Security Cloud Control. [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-onprem-fmc-authbypass-5JPp45V2).

## Major Breaches & Ransomware

**ShinyHunters** hijacked **Cl0p's** dark-web leak site and, days later, claimed an FBI breach. The verified record is the hijack and the claim. It does not include a confirmed FBI data set or a record count, and this recap does not add one. What defenders can use is the operational fact: leak-site branding is not a reliable attribution signal when one crew can take another's site.

**IDScan**, an identity-verification provider, exposed sensitive ID records. That breach contributed to more than **300 million** records tracked across about **500** September incidents. The 300 million figure is the month's tracked total, not an IDScan-only count.

**CenterPoint Energy** disclosed a corporate cybersecurity incident. **Nutex Health** and **Novocure** reported healthcare breaches. Ransomware gangs listed **789** victims. Energy plus healthcare plus a record-scale identity leak is the pattern, not three unrelated headlines.

## Defender Takeaways

- Put NetScaler and SMA1000 in the same emergency window. For NetScaler, apply the 9 September bypass and the 27 September input-validation and memory fixes, and do not stop at whichever CVE a headline called "the" zero-day. For SMA1000, confirm **CVE-2026-83548** and **CVE-2026-83549** on top of July's **CVE-2026-15409** and **CVE-2026-15410**.
- LiteLLM, Artifactory, and Kestra are where AI keys, build artifacts, and orchestration commands meet. Improper authentication on an artifact repository is a supply-chain bug: whoever passes the check can publish what your build will later trust. Rotate credentials stored in those systems after the patch, not only the service account that applies it.
- HTTP request smuggling in Starlette (**CVE-2026-48710**) matters wherever that library fronts an internal route that assumed the edge proxy had already authenticated the request. Review reverse-proxy and app-server disagreement, which is the actual failure mode, rather than waiting for a scanner plugin.
- French and EU operators in energy and health can read CenterPoint, Nutex, and Novocure as the same week of work ANSSI and CERT-FR already ask for: identity-proofing vendors in the supply chain (the IDScan lesson), and a rehearsed disclosure path when a leak site names you whether or not the branding is Cl0p's.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Citrix CTX696939, CVE-2026-19490](https://support.citrix.com/external/article/CTX696939/netscaler-adc-and-netscaler-gateway-secu.html)
- [Citrix bulletin, CVE-2026-88771 through CVE-2026-88778](https://community.citrix.com/techzone-blogs/110_security-updates/netscaler-adc-and-netscaler-gateway-security-bulletin-for-cve-2026-88771-through-cve-2026-88778)
- [SonicWall SNWLID-2026-0016](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0016)
- [LiteLLM, GHSA-7488-6r32-c95q](https://github.com/BerriAI/litellm/security/advisories/GHSA-7488-6r32-c95q)
- [Kestra, GHSA-5vc5-wxxq-3fjx](https://github.com/kestra-io/kestra/security/advisories/GHSA-5vc5-wxxq-3fjx)
- [Starlette, GHSA-86qp-5c8j-p5mr](https://github.com/Kludex/starlette/security/advisories/GHSA-86qp-5c8j-p5mr)
- [JFrog security advisories](https://docs.jfrog.com/releases/docs/jfrog-security-advisories)
- [Cisco FMC, CVE-2026-20079](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-onprem-fmc-authbypass-5JPp45V2)
- [Adobe Commerce APSB26-146](https://helpx.adobe.com/security/products/magento/apsb26-146.html)
- [SOCRadar — September 2026](https://socradar.io/blog/major-cyber-attacks-september-2026/)
- [Foresiet — September 2026 NetScaler zero-days](https://foresiet.com/blog/42-exploited-flaws-and-two-netscaler-zero-days-september-2026s-cyber-attacks-explained/)
- [CM Alliance — September 2026](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-september-2026)
