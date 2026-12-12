---
id: "NEWS-2026-05"
title: "Cybersecurity Recap — May 2026: TeamPCP npm Blitz, PAN-OS, Foxconn & Zara"
seoTitle: "Cyber Recap May 2026: TeamPCP & PAN-OS"
excerpt: "May 2026 cyber recap: 21 CISA KEVs, TeamPCP Checkmarx/npm blitz, Nx CVE-2026-48027, PAN-OS CVE-2026-0257, LiteLLM CVE-2026-42208, Foxconn and Zara."
seoDescription: "May 2026 cyber recap: 21 CISA KEVs, TeamPCP Checkmarx/npm blitz, Nx CVE-2026-48027, PAN-OS CVE-2026-0257, LiteLLM CVE-2026-42208, Foxconn and Zara."
date: "2026-05-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "TEAMPCP", "CVE-2026-0257", "CVE-2026-48027", "CVE-2026-42208"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

May 2026 added 21 CISA KEVs as TeamPCP expanded its developer supply-chain blitz across Checkmarx, GitHub, and npm. Key flaws included Nx Console CVE-2026-48027, TanStack CVE-2026-45321, PAN-OS CVE-2026-0257, and LiteLLM CVE-2026-42208, alongside breaches at Instructure Canvas, Foxconn, and Zara.

## Critical Vulnerabilities & KEVs

CISA added **21** vulnerabilities in May 2026. **Three** are linked to known ransomware campaigns, and two of those three sit inside the JavaScript and TypeScript toolchain rather than on a classic edge appliance.

**Nx Console, CVE-2026-48027** (added 27 May, known ransomware use) is embedded malicious code. [GHSA-c9j4-9m59-847w](https://github.com/nrwl/nx-console/security/advisories/GHSA-c9j4-9m59-847w). **TanStack, CVE-2026-45321** (added the same day, also known ransomware use) is the paired supply-chain entry. [GHSA-g7cv-rxg3-hmpx](https://github.com/TanStack/router/security/advisories/GHSA-g7cv-rxg3-hmpx). A developer tool that runs on laptops and in CI is a credential store with a keyboard attached. Ransomware linkage on these two means the blast radius is stolen build secrets and downstream deployment, not only a vulnerable IDE extension.

**Palo Alto Networks PAN-OS** accounted for the third ransomware-linked KEV and a second perimeter bug. **CVE-2026-0257** (added 29 May, known ransomware use) is an authentication bypass. [PAN advisory](https://security.paloaltonetworks.com/CVE-2026-0257). **CVE-2026-0300** (added 6 May) is an out-of-bounds write. [PAN advisory](https://security.paloaltonetworks.com/CVE-2026-0300). The fact pack describes both as critical firewall zero-days exploited in the wild. An auth bypass on the firewall is initial access for everything the firewall was meant to protect.

**BerriAI LiteLLM, CVE-2026-42208** (added 8 May) is SQL injection in the AI gateway. [GHSA-r75f-5x8p-qvmc](https://github.com/BerriAI/litellm/security/advisories/GHSA-r75f-5x8p-qvmc). Langflow origin-validation failure **CVE-2025-34291** was added on 21 May. AI gateways terminate keys for many model providers; injection there is a key-theft problem.

Also added, and worth a named owner in the patch meeting:

- Cisco Catalyst SD-WAN Controller authentication bypass **CVE-2026-20182** (14 May), under the same CISA directive **ED 26-03** that covered April's SD-WAN Manager flaws. [ED 26-03](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems).
- Ivanti EPMM improper input validation **CVE-2026-6973** (7 May). [Ivanti](https://hub.ivanti.com/s/article/May-2026-Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM-Multiple-CVEs?language=en_US).
- Microsoft Exchange cross-site scripting **CVE-2026-42897** (15 May), plus Defender link following **CVE-2026-41091** and Defender denial of service **CVE-2026-45498** (20 May).
- Drupal Core SQL injection **CVE-2026-9082** (22 May) and Trend Micro Apex One on-prem directory traversal **CVE-2026-34926** (21 May).

## Major Breaches & Ransomware

**TeamPCP** escalated the developer supply-chain campaign into **Checkmarx**, **GitHub** workflows, and **npm** packages. March had already hit Trivy, LiteLLM, and Telnyx. May moved the same actor onto application-security tooling and the package registry those tools trust. The practical question for a security team is not "did we run Nx." It is which CI identities, GitHub tokens, and npm publish rights were present on machines that installed the compromised tooling.

**ShinyHunters** breached the **Instructure Canvas** education platform by abusing a low-friction account program, with education records as the target. Separate headline disclosures named **Foxconn** and **Zara**. Global ransomware volume edged up about 3% month over month from April. April's verified count was 628 incidents; this recap does not convert the percentage into a new absolute figure.

## Defender Takeaways

- Treat **CVE-2026-48027** and **CVE-2026-45321** as identity incidents, not dependency tickets. Remove the malicious Nx Console and TanStack releases, then rotate GitHub tokens, npm tokens, and cloud keys used on developer workstations and runners.
- Patch PAN-OS **CVE-2026-0257** and **CVE-2026-0300** on every firewall that terminates untrusted traffic, and confirm the management plane is not reachable from the Internet. Ransomware linkage on the authentication bypass is the reason this outranks routine signature updates.
- Close **ED 26-03** if April's SD-WAN Manager work did not already include the May controller bypass **CVE-2026-20182**. One directive, two months of KEV additions.
- EU retailers and manufacturers (Zara and Foxconn are the month's named corporate cases) should assume the initial access is either a perimeter appliance or a developer token. French and EU teams can sequence the work the way CERT-FR and ANSSI usually do: exposed administration first, then the build chain, then the long tail of Drupal, Exchange, and endpoint-management bugs.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Nx Console, GHSA-c9j4-9m59-847w](https://github.com/nrwl/nx-console/security/advisories/GHSA-c9j4-9m59-847w)
- [TanStack, GHSA-g7cv-rxg3-hmpx](https://github.com/TanStack/router/security/advisories/GHSA-g7cv-rxg3-hmpx)
- [Palo Alto, CVE-2026-0257](https://security.paloaltonetworks.com/CVE-2026-0257)
- [Palo Alto, CVE-2026-0300](https://security.paloaltonetworks.com/CVE-2026-0300)
- [LiteLLM, GHSA-r75f-5x8p-qvmc](https://github.com/BerriAI/litellm/security/advisories/GHSA-r75f-5x8p-qvmc)
- [CISA ED 26-03, Cisco SD-WAN](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems)
- [Ivanti EPMM, May 2026](https://hub.ivanti.com/s/article/May-2026-Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM-Multiple-CVEs?language=en_US)
- [Drupal SA-CORE-2026-004](https://www.drupal.org/sa-core-2026-004)
- [SOCRadar — TeamPCP, May 2026](https://socradar.io/blog/major-cyber-attacks-may-2026/)
- [Comparitech — Ransomware roundup: May 2026](https://www.comparitech.com/news/ransomware-roundup-may-2026/)
- [CM Alliance — May 2026](https://www.cm-alliance.com/cybersecurity-blog/biggest-cyber-attacks-data-breaches-ransomware-attacks-of-may-2026)
