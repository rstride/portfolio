---
id: "NEWS-2024-10"
title: "Cybersecurity Recap — October 2024: FortiJump, Veeam RCE, Free ISP & Internet Archive"
seoTitle: "Cyber Recap Oct 2024: FortiJump & Free"
seoDescription: "October 2024 cyber recap: 17 CISA KEVs, FortiManager CVE-2024-47575, Firefox CVE-2024-9680, Veeam CVE-2024-40711, Free ISP France and Internet Archive."
excerpt: "October 2024 cyber recap: 17 CISA KEVs, FortiManager CVE-2024-47575, Firefox CVE-2024-9680, Veeam CVE-2024-40711, Free ISP France and Internet Archive."
date: "2024-10-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2024", "CVE-2024-47575", "CVE-2024-9680", "CVE-2024-40711", "FORTINET", "FREE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

October 2024 brought 17 CISA KEV additions led by Fortinet's FortiManager zero-day CVE-2024-47575 (FortiJump), Firefox UAF zero-day CVE-2024-9680, Veeam RCE CVE-2024-40711, and ScienceLogic SL1 CVE-2024-9537 behind the Rackspace intrusion. Major breaches hit France's Free ISP, the Internet Archive (31M accounts), and Pokémon developer Game Freak.

## Critical Vulnerabilities & CISA KEV Highlights

CISA added **17 CVEs** to the KEV catalog in October 2024. **Four** are marked for known ransomware use. The pattern is edge management planes (FortiManager, Ivanti, Veeam) plus client bugs that turn a browser or a console file into code execution.

### FortiManager "FortiJump" and a second Fortinet bug

**CVE-2024-47575** (KEV 23 October) is missing authentication for a critical function in the FortiManager `fgfmd` daemon. An unauthenticated attacker can execute code or commands on an exposed appliance. FortiManager is not a workstation: it holds the configuration of every FortiGate it manages. Compromise of the manager is compromise of the firewall estate, which is why this was one of the highest-impact edge zero-days of the fourth quarter of 2024.

Earlier in the month, **CVE-2024-23113** (KEV 9 October) entered the catalog as a format-string vulnerability across multiple Fortinet products. Format-string bugs on a security appliance are memory-corruption primitives on a host that is supposed to be the trust boundary.

### Microsoft's 8 October update

The 8 October Patch Tuesday covered **117 CVEs**, with two actively exploited zero-days and three vulnerabilities already public. The two exploited issues added to the KEV that day:

**CVE-2024-43572** (CVSS 7.8) is remote code execution in Microsoft Management Console via an untrusted `.msc` file. An `.msc` file is an administrative snap-in. Users treat it as a document; Windows treats it as a console. That mismatch is the exploit.

**CVE-2024-43573** (CVSS 6.5) is another Windows MSHTML spoofing bug, in the same family as September's CVE-2024-43461. The score is moderate. The precondition is a user who can be convinced to open a lure, which is why it still lands in the KEV.

The same update fixed **CVE-2024-43468**, a critical remote code execution in Microsoft Configuration Manager (CVSS 9.8). It is not in the October KEV addition list. ConfigMgr is still a tier-zero management plane: code execution there is code execution on the clients it deploys to.

Two further Microsoft issues were catalogued later in the month with known ransomware use. **CVE-2024-30088** (KEV 15 October) is a time-of-check/time-of-use race in the Windows kernel, a local elevation once an attacker already has code running. **CVE-2024-38094** (KEV 22 October) is a deserialization bug in SharePoint. SharePoint deserialization is remote code execution on the server that holds the intranet, often with service accounts that reach the rest of Active Directory.

### Browser, backup, and monitoring zero-days

**CVE-2024-9680** (KEV 15 October, known ransomware use) is a use-after-free in the Firefox animation timeline, also affecting Tor Browser. It was exploited as a browser zero-day and chained in the wild. A browser bug marked for ransomware use means the foothold is a visit, not a stolen VPN password. Patch lag on Firefox and Tor Browser is the exposure window.

**CVE-2024-40711** (KEV 17 October, known ransomware use) is unauthenticated deserialization leading to remote code execution in Veeam Backup & Replication. Backup servers are the target ransomware affiliates want after the first host falls: they hold credentials, and destroying them removes the recovery path. Unauthenticated means the console does not need a phished user.

**CVE-2024-9537** (KEV 21 October) is the ScienceLogic SL1 zero-day exploited in the **Rackspace** monitoring-infrastructure intrusion, confirmed by Rackspace on **2 October**. A monitoring platform sits beside the production fleet and usually holds API credentials for it. The CVE is the initial access; the blast radius is every tenant whose gear that SL1 instance could see.

Ivanti continued from September. **CVE-2024-29824** (KEV 2 October) is SQL injection in Endpoint Manager. **CVE-2024-9379** and **CVE-2024-9380** (KEV 9 October) are SQL injection and OS command injection in Cloud Services Appliance. CSA was already under chained exploitation in September; October adds two more bugs on the same product line.

Other October KEV entries worth an inventory check: Synacor Zimbra command execution (CVE-2024-45519), a Qualcomm use-after-free (CVE-2024-43047), hardcoded credentials in SolarWinds Web Help Desk (CVE-2024-28987), a denial of service in Cisco ASA and FTD (CVE-2024-20481), and cross-site scripting in Roundcube (CVE-2024-37383). Hardcoded credentials on a help-desk portal are not subtle: anyone who knows the secret is authenticated.

| Added | CVE | Product | Issue | Ransomware use |
| --- | --- | --- | --- | --- |
| 2024-10-02 | [CVE-2024-29824](https://nvd.nist.gov/vuln/detail/CVE-2024-29824) | Ivanti Endpoint Manager | SQL injection | Not listed |
| 2024-10-08 | [CVE-2024-43572](https://nvd.nist.gov/vuln/detail/CVE-2024-43572) | Windows Management Console | RCE via `.msc` | Not listed |
| 2024-10-08 | [CVE-2024-43573](https://nvd.nist.gov/vuln/detail/CVE-2024-43573) | Windows MSHTML | Spoofing | Not listed |
| 2024-10-09 | [CVE-2024-23113](https://nvd.nist.gov/vuln/detail/CVE-2024-23113) | Fortinet products | Format string | Not listed |
| 2024-10-09 | [CVE-2024-9379](https://nvd.nist.gov/vuln/detail/CVE-2024-9379) | Ivanti CSA | SQL injection | Not listed |
| 2024-10-09 | [CVE-2024-9380](https://nvd.nist.gov/vuln/detail/CVE-2024-9380) | Ivanti CSA | OS command injection | Not listed |
| 2024-10-15 | [CVE-2024-30088](https://nvd.nist.gov/vuln/detail/CVE-2024-30088) | Windows kernel | TOCTOU race | Known |
| 2024-10-15 | [CVE-2024-9680](https://nvd.nist.gov/vuln/detail/CVE-2024-9680) | Firefox | Use-after-free | Known |
| 2024-10-17 | [CVE-2024-40711](https://nvd.nist.gov/vuln/detail/CVE-2024-40711) | Veeam Backup & Replication | Deserialization RCE | Known |
| 2024-10-21 | [CVE-2024-9537](https://nvd.nist.gov/vuln/detail/CVE-2024-9537) | ScienceLogic SL1 | Exploited zero-day | Not listed |
| 2024-10-22 | [CVE-2024-38094](https://nvd.nist.gov/vuln/detail/CVE-2024-38094) | Microsoft SharePoint | Deserialization | Known |
| 2024-10-23 | [CVE-2024-47575](https://nvd.nist.gov/vuln/detail/CVE-2024-47575) | FortiManager | Missing authentication | Not listed |

## Major Breaches, Ransomware & Threat Campaigns

**Free**, France's second-largest ISP, confirmed a major customer-data breach on **24 October 2024**. A threat actor using the name `drussellx` put stolen subscriber records up for auction on BreachForums, including IBANs for a subset of customers, and claimed the set covered nearly a third of France's population. The confirmed fact is Free's breach disclosure. The population figure is the actor's claim, not a figure to treat as Free's own count. Operationally, IBAN exposure plus identity data is a fraud and phishing problem for subscribers, and a supplier-risk problem for any organization that stores telecom account data or reuses those contact details.

The **Internet Archive** took three hits in October: a **31-million-account** authentication-database breach, prolonged DDoS downtime, and a third intrusion confirmed on **20 October** through exposed Zendesk support tokens. Support-desk tokens are production credentials. A ticket system that can see user accounts is not a low-sensitivity SaaS.

**Game Freak**, the Pokémon developer, confirmed on **14 October 2024** an intrusion dated to August 2024, after source code, employee records, and designs for unreleased Pokémon titles leaked online. Source and unreleased creative work are the asset; the employee records are the second-order identity theft.

**Rackspace** confirmed on **2 October 2024** that the intrusion came through **CVE-2024-9537** in ScienceLogic SL1. This is the cleanest example of the month of a monitoring vendor becoming the customer's incident.

**FBCS**, a third-party debt collector, disclosed on **6 October 2024** a breach affecting about **4.2 million** people, including Comcast and Truist customers. The data subjects' relationship was with the bank or the ISP; the failure was at the collector.

**Nidec** (18 October) and **Interbank Peru** (30 October) disclosed data-theft extortion after threat actors leaked stolen corporate or customer data. No public victim counts are part of the summary used here.

## Defender Takeaways

1. **Treat exposed FortiManager as an incident until CVE-2024-47575 is patched and `fgfmd` is not reachable from untrusted networks.** Review managed-firewall config changes and new admin accounts on the manager. Patch CVE-2024-23113 on the Fortinet products in the advisory at the same time. FortiManager is a configuration authority: a missed manager undoes the work of patching each FortiGate by hand.

2. **Patch Veeam Backup & Replication for CVE-2024-40711 and remove the backup console from any network an attacker can already reach.** Unauthenticated deserialization on the backup server is how ransomware deletes the recovery plan. The same logic applies to SharePoint CVE-2024-38094 and to ConfigMgr CVE-2024-43468: management and collaboration servers are not "internal, therefore later."

3. **Update Firefox and Tor Browser for CVE-2024-9680, and stop users opening untrusted `.msc` files (CVE-2024-43572).** A browser zero-day marked for ransomware use is an initial-access vector. An MMC snap-in from email is the Windows equivalent of a macro document.

4. **For organizations in France, the Free breach is a fraud precursor, not only a headline.** Subscribers should assume contact data and, for a subset, IBANs are in criminal circulation, and should watch for phishing that quotes real account details. Enterprises should ask which suppliers hold telecom identifiers or payment data the way FBCS held Comcast and Truist customers. Separately, inventory monitoring platforms (ScienceLogic SL1, SolarWinds Web Help Desk with CVE-2024-28987) as initial-access systems: Rackspace's 2 October intrusion started in the monitor, not in the tenant application.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Dark Reading — Microsoft's October 2024 update (8 October 2024)](https://www.darkreading.com/vulnerabilities-threats/5-cves-microsofts-october-2024-update-patch-now)
- [TechTarget — Microsoft repairs 2 zero-days on October Patch Tuesday](https://www.techtarget.com/it-infrastructure/news/366613059/Microsoft-repairs-2-zero-days-on-October-Patch-Tuesday)
- [Pomerium — October 2024 data breaches](https://www.pomerium.com/blog/october-2024-data-breaches-list)
- [Fortinet — FG-IR-24-423 (CVE-2024-47575)](https://fortiguard.fortinet.com/psirt/FG-IR-24-423)
- [Fortinet — FG-IR-24-029 (CVE-2024-23113)](https://www.fortiguard.com/psirt/FG-IR-24-029)
- [Microsoft — CVE-2024-43572](https://msrc.microsoft.com/update-guide/advisory/CVE-2024-43572)
- [Microsoft — CVE-2024-43573](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-43573)
- [Microsoft — CVE-2024-30088](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2024-30088)
- [Microsoft — CVE-2024-38094](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-38094)
- [Mozilla — MFSA2024-51 (CVE-2024-9680)](https://www.mozilla.org/en-US/security/advisories/mfsa2024-51/)
- [Veeam — KB4649 (CVE-2024-40711)](https://www.veeam.com/kb4649)
- [ScienceLogic — CVE-2024-9537](https://support.sciencelogic.com/s/article/15527)
- [Ivanti — Endpoint Manager advisory](https://forums.ivanti.com/s/article/Security-Advisory-May-2024)
- [Ivanti — CSA CVE-2024-9379, CVE-2024-9380, CVE-2024-9381](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-CSA-Cloud-Services-Appliance-CVE-2024-9379-CVE-2024-9380-CVE-2024-9381)
