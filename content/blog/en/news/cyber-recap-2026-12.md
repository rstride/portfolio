---
id: "NEWS-2026-12"
title: "Cybersecurity Recap — December 2026: 73 CISA KEVs, PaperCut & Woolworths"
seoTitle: "Cyber Recap Dec 2026: 73 KEVs & PaperCut"
excerpt: "December 2026 cyber recap: 73 CISA KEVs, active attacks on PaperCut and Trellix HX, Citrix and Ivanti cloud incidents, Woolworths disruption, and the operation against Akira."
seoDescription: "December 2026 cyber recap: 73 CISA KEVs, PaperCut and Trellix HX attacks, Citrix and Ivanti cloud incidents, Woolworths disruption, and the operation against Akira."
date: "2026-12-31"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "PAPERCUT", "TRELLIX", "RANSOMWARE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

As of CISA's December 31 snapshot, **73 vulnerabilities had been added to its Known Exploited Vulnerabilities (KEV) catalog** during the month, up from November's 44. That is a count by *catalog addition date*, not 73 newly discovered bugs or 73 separate attacks. Two batches alone accounted for 32 additions: 22 on December 16 and 10 on December 18. Meanwhile, incidents at software suppliers and a major retailer showed the consequences of compromised management systems and interrupted operations.

## The patch queue: exposed control planes first

The count comes from [CISA's December 31 catalog snapshot](https://github.com/cisagov/kev-data/blob/8480c62a1851ed79b5f76a8ea4180f740f279553/known_exploited_vulnerabilities.json), released at 16:00 UTC. Older CVE identifiers appear alongside 2026 ones because KEV records when CISA added evidence of exploitation. Only **one** December addition is marked as having *known* ransomware campaign use: **Microsoft .NET Framework CVE-2026-142748**, an ASP.NET code injection issue added December 9. An “Unknown” ransomware field does not mean a flaw is unexploited; every KEV entry already has evidence of exploitation.

For administrators, the most consequential entries sit on systems that control other systems:

- **Cisco ASA/FTD CVE-2026-131524** and **Fortinet FortiWeb CVE-2026-142383** reached KEV on December 16. They affect security gateways, so check the [Cisco advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) and [Fortinet advisory](https://www.fortiguard.com/psirt/FG-IR-26-280) against the actual deployed builds.
- **Veeam Service Provider Console CVE-2026-58072 and CVE-2026-58073**, also added December 16, concern arbitrary file write and agent impersonation. [Veeam fixes both in version 9.3.0.35057](https://www.veeam.com/kb4893). Treat access to the console and managed-agent credentials as part of the same review.
- **VMware vCenter CVE-2026-123903** was added December 15; **SonicWall SMA1000 CVE-2026-152654** was added December 28. The [Broadcom notice](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626) covers the vCenter directory-service authentication issue; the [SonicWall notice](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024) covers the SMA1000 management API. The December 30 vCenter entry, **CVE-2026-149566**, is a *different*, authenticated command-injection flaw requiring administrator privileges. Assess the two vCenter issues separately.
- **Exchange Server CVE-2026-145693** reached KEV on December 7. Microsoft reports exploitation of the Outlook on the web issue and [provides an emergency mitigation for Exchange Server Subscription Edition](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588). Verify that the mitigation is actually applied; the December security update does not provide its permanent fix.
- The latest addition in that December 31 snapshot was **HaloPSA CVE-2026-160777**. [NHS England reports confirmed exploitation of unpatched, self-hosted instances](https://digital.nhs.uk/cyber-alerts/2026/cc-4931) and lists fixed stable version 2.250.115 and beta version 2.264.9. Self-hosted operators should follow [Halo's compromise-check guidance](https://www.usehalo.com/checking-for-a-halo2shell-exploit) even if they have since upgraded.

## PaperCut and Trellix: investigate as well as patch

[PaperCut's December 29 bulletin](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/) reports targeted attacks on internet-facing NG/MF servers and confirms that chaining multiple flaws can lead to remote code execution. It provides fixed releases **26.0.8** and **25.0.15** for the issues in that bulletin; version 24 and earlier must move to 26.0.8, and the vendor recommends 26.0.8 for macOS and Linux because the 25.x branch lacks earlier Print Provider fixes. CISA added four PaperCut flaws on December 30. The vendor asks operators to keep public access blocked during the upgrade and check for signs of compromise, including unexpected accounts, configuration changes and server plug-ins. A version check alone cannot answer whether a server was already accessed.

[Trellix reported exploitation at a small number of HX customers](https://www.trellix.com/trust/security-update-for-trellix-hx-appliances/). Its advisory describes a zero-day affecting internet-facing HX controllers and names **CVE-2026-13403, CVE-2026-107105 and CVE-2026-107101**. CISA added all three on December 30. Trellix says it deployed automated hotfixes and additional detection and removal measures. HX operators should confirm those updates arrived and examine the appliance; the advisory says the three CVEs do not affect other Trellix products.

## Cloud incidents and business interruption

On December 24, an attacker entered the [Citrix Endpoint Management cloud service](https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/) through a vulnerable third-party component, then reached customer data and service credentials. Citrix says it rebuilt the environment, rotated its own secrets and notified affected customers. It is treating credentials and keys stored for affected customers as exposed, including encrypted values. The notice does not establish access to other Citrix services.

Separately, [Ivanti suspended its IT Service Management cloud environments](https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US) after suspicious activity that it first recorded on December 17. Ivanti advised commercial cloud customers to rotate shared credentials and said harvested credentials had been used against a limited number of customer environments. Its December 29 update did **not** identify a zero-day as the cause. The Citrix and Ivanti events therefore call for tenant-specific credential and log reviews, not an assumed common exploit.

The operational cost was clearest at [Woolworths Group](https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/ASX-annoucement-31-dec-update-on-Woolworths-Group-cyber-incidents.html). After incidents reported on December 4 and 8, the retailer isolated systems, disrupting stores, distribution and online shopping. Its December 31 statement estimated **about A$1.0 billion in sales impact** from December 8–30, with Australian online shopping expected back by the end of January. That figure is affected sales, not a confirmed final loss or a ransom payment.

In France, [the National Assembly said its main website and a past-elections website were attacked on December 29–30](https://lcp.fr/actualites/piratage-du-site-de-l-assemblee-nationale-l-institution-porte-plainte-une-enquete). It said the systems used for parliamentary work were unaffected. The institution was still assessing possible exposure of website visitor data on December 31; large data-theft claims circulating online were not confirmed.

According to [Eurojust](https://www.eurojust.europa.eu/news/targeted-action-against-akira-global-ransomware-threat), a December 9 operation against Akira led to one arrest and the seizure or disruption of more than 300 servers and domains. It disrupted part of a ransomware network; affected organizations still need their own controls.

## Priorities for January

- Reconcile the KEV list with **internet-facing gateways, hypervisor management, backup consoles, print servers and security appliances**. Start with affected products you actually run, then verify the vendor's fixed build and review pre-patch activity.
- For **PaperCut NG/MF and Trellix HX**, follow the vendors' compromise checks even after installing updates. For **Citrix CEM and Ivanti ITSM cloud**, rotate exposed integration secrets and review the systems those secrets could access.
- Test continuity plans for **distribution, online sales and supplier-hosted services**. Woolworths' disclosure shows why a safe shutdown and a staged return to service belong in the same incident plan as containment.

## Sources

- [CISA KEV catalog, December 31, 2026 snapshot](https://github.com/cisagov/kev-data/blob/8480c62a1851ed79b5f76a8ea4180f740f279553/known_exploited_vulnerabilities.json)
- [PaperCut NG/MF security bulletin, December 29](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/)
- [Trellix HX security update](https://www.trellix.com/trust/security-update-for-trellix-hx-appliances/)
- [Veeam Service Provider Console KB4893](https://www.veeam.com/kb4893)
- [Citrix Endpoint Management cloud incident notice](https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/)
- [Ivanti IT Service Management cloud incident notice](https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US)
- [Woolworths Group, December 31 ASX update](https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/ASX-annoucement-31-dec-update-on-Woolworths-Group-cyber-incidents.html)
- [LCP, National Assembly website incident](https://lcp.fr/actualites/piratage-du-site-de-l-assemblee-nationale-l-institution-porte-plainte-une-enquete)
- [Eurojust, operation against Akira](https://www.eurojust.europa.eu/news/targeted-action-against-akira-global-ransomware-threat)
