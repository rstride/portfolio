---
id: "NEWS-2024-11"
title: "Cybersecurity Recap — November 2024: PAN-OS Zero-Days, Salt Typhoon & Hot Topic"
seoTitle: "Cyber Recap Nov 2024: PAN-OS & Salt Typhoon"
seoDescription: "November 2024 cyber recap: 22 CISA KEVs, PAN-OS CVE-2024-0012 and CVE-2024-9474, Apple macOS zero-days, VMware vCenter, Salt Typhoon and Hot Topic."
excerpt: "November 2024 cyber recap: 22 CISA KEVs, PAN-OS CVE-2024-0012 and CVE-2024-9474, Apple macOS zero-days, VMware vCenter, Salt Typhoon and Hot Topic."
date: "2024-11-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2024", "CVE-2024-0012", "CVE-2024-9474", "PAN-OS", "SALT-TYPHOON"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

November 2024 logged 22 CISA KEV entries, dominated by Palo Alto Networks PAN-OS auth bypass CVE-2024-0012 chained with CVE-2024-9474, Apple Intel macOS zero-days, and VMware vCenter exploitation. Threat highlights included FBI/CISA confirming Salt Typhoon telecom intrusions and Hot Topic's 56.9M-record breach.

## Critical Vulnerabilities & CISA KEV Highlights

CISA added **22 CVEs** in November 2024. **Five** are marked for known ransomware use. The month is dominated by management interfaces that were never meant to face the internet: PAN-OS, Expedition, and vCenter.

### PAN-OS management interface and Expedition

**CVE-2024-0012** is an authentication bypass on the PAN-OS management web interface. **CVE-2024-9474** is a privilege escalation implemented as OS command injection on the same interface. Palo Alto Networks published both under **PAN-SA-2024-0015**. Both entered the KEV on **18 November**, and both are marked for known ransomware use. Chained, they turn an exposed management interface into code execution as a privileged user on the firewall. The firewall is then a place to read decrypted traffic policy, VPN material, and a path into the networks it was bought to separate.

The migration tool Expedition was hit by three further actively exploited bugs. **CVE-2024-5910** (KEV 7 November) is missing authentication. **CVE-2024-9463** and **CVE-2024-9465** (KEV 14 November, advisory PAN-SA-2024-0010) are OS command injection and SQL injection. Expedition holds the configuration of the firewalls it migrates. It is often left running after the project ends, on a network that can reach production management planes. That is a worse place to be unauthenticated than a marketing CMS.

### Microsoft, Apple, and vCenter

On 12 November the KEV took two Windows bugs from that month's Patch Tuesday. **CVE-2024-49039** (known ransomware use) is a privilege escalation in Windows Task Scheduler. After a foothold, the scheduler is how an attacker gets a persistent SYSTEM context without a kernel exploit. **CVE-2024-43451** is NTLMv2 hash disclosure via spoofing. The user does not have to type a password. A crafted interaction is enough for the client to authenticate to an attacker-controlled endpoint and leak the hash. Those hashes are offline-crackable or relayable, which is why this class of bug shows up next to ransomware entries even when the KEV line itself is not marked "known ransomware."

Apple shipped fixes on **19 November** for Intel-based Macs. **CVE-2024-44308** (JavaScriptCore remote code execution) and **CVE-2024-44309** (WebKit cross-site scripting) entered the KEV on **21 November**. Both were actively exploited against Intel-based Mac systems. WebKit on macOS is the browser engine and a system component; a code-execution bug there is not confined to one browser profile.

**CVE-2024-38812** and **CVE-2024-38813** (KEV 20 November) are a heap-based buffer overflow with remote code execution, and a privilege escalation, in vCenter's DCERPC implementation. vCenter is the control plane for the virtual estate. DCERPC on that service is not a user-facing website, which is why it gets forgotten in external scans and why a pre-auth memory corruption there is a data-center incident.

### The other ransomware-linked November entries

**CVE-2024-51567** (KEV 7 November, known ransomware use) is an incorrect default permissions flaw in CyberPanel. **CVE-2023-28461** (KEV 25 November, known ransomware use) is missing authentication for a critical function in Array Networks AG and vxAG ArrayOS. With the two PAN-OS bugs and Task Scheduler, that is the five.

Also catalogued, and worth patching if the product is present: Android Framework privilege escalation **CVE-2024-43093** (KEV 7 November), OS command injection in Progress Kemp LoadMaster **CVE-2024-1212** (KEV 18 November), and incorrect authorization in Oracle Agile PLM **CVE-2024-21287** (KEV 21 November). Load balancers and PLM systems are the same shape as the firewall bugs: a management service, often exposed, with authority over traffic or product data.

The November list also re-catalogues older issues still seen in exploitation, including Cisco ASA XSS (CVE-2014-2120), Atlassian Jira path traversal (CVE-2021-26086), Metabase local file inclusion (CVE-2021-41277), Nostromo directory traversal (CVE-2019-16278), and PTZOptics camera authentication bypass plus command injection (CVE-2024-8956, CVE-2024-8957). Cameras with command injection are a physical-security and a network problem at once.

| Added | CVE | Product | Issue | Ransomware use |
| --- | --- | --- | --- | --- |
| 2024-11-07 | [CVE-2024-51567](https://nvd.nist.gov/vuln/detail/CVE-2024-51567) | CyberPanel | Incorrect default permissions | Known |
| 2024-11-07 | [CVE-2024-5910](https://nvd.nist.gov/vuln/detail/CVE-2024-5910) | PAN Expedition | Missing authentication | Not listed |
| 2024-11-12 | [CVE-2024-43451](https://nvd.nist.gov/vuln/detail/CVE-2024-43451) | Windows | NTLMv2 hash disclosure | Not listed |
| 2024-11-12 | [CVE-2024-49039](https://nvd.nist.gov/vuln/detail/CVE-2024-49039) | Windows Task Scheduler | Privilege escalation | Known |
| 2024-11-14 | [CVE-2024-9463](https://nvd.nist.gov/vuln/detail/CVE-2024-9463) | PAN Expedition | OS command injection | Not listed |
| 2024-11-14 | [CVE-2024-9465](https://nvd.nist.gov/vuln/detail/CVE-2024-9465) | PAN Expedition | SQL injection | Not listed |
| 2024-11-18 | [CVE-2024-0012](https://nvd.nist.gov/vuln/detail/CVE-2024-0012) | PAN-OS management | Authentication bypass | Known |
| 2024-11-18 | [CVE-2024-9474](https://nvd.nist.gov/vuln/detail/CVE-2024-9474) | PAN-OS management | OS command injection | Known |
| 2024-11-18 | [CVE-2024-1212](https://nvd.nist.gov/vuln/detail/CVE-2024-1212) | Kemp LoadMaster | OS command injection | Not listed |
| 2024-11-20 | [CVE-2024-38812](https://nvd.nist.gov/vuln/detail/CVE-2024-38812) | VMware vCenter | Heap buffer overflow | Not listed |
| 2024-11-20 | [CVE-2024-38813](https://nvd.nist.gov/vuln/detail/CVE-2024-38813) | VMware vCenter | Privilege escalation | Not listed |
| 2024-11-21 | [CVE-2024-44308](https://nvd.nist.gov/vuln/detail/CVE-2024-44308) | Apple (Intel Mac) | JavaScriptCore RCE | Not listed |
| 2024-11-21 | [CVE-2024-44309](https://nvd.nist.gov/vuln/detail/CVE-2024-44309) | Apple (Intel Mac) | WebKit XSS | Not listed |
| 2024-11-25 | [CVE-2023-28461](https://nvd.nist.gov/vuln/detail/CVE-2023-28461) | Array Networks ArrayOS | Missing authentication | Known |

## Major Breaches, Ransomware & Threat Campaigns

On **11–13 November 2024**, the FBI and CISA officially confirmed that the Chinese state-sponsored actor **Salt Typhoon** had breached multiple U.S. broadband and telecom providers. The same cluster is also tracked as Earth Estries, FamousSparrow, and Ghost Emperor. The compromise covered customer call records, law-enforcement wiretap request systems, and the private communications of a limited number of U.S. government officials. This is not a ransomware encryption event. It is collection against the systems that carry other people's traffic and the systems that are supposed to serve lawful intercept. Any organization that depends on those carriers inherits uncertainty about call metadata and about the integrity of lawful-access tooling, even when its own endpoints were not the initial victim.

On **11 November 2024**, Have I Been Pwned notified roughly **56.9 million** accounts — the counted figure is **56,904,909** — after a BreachForums actor using the name `Satanic` leaked customer data from **Hot Topic**, **BoxLunch**, and **Torrid**. The set included personal data, purchase history, and partial payment-card data. Retail breaches of this size matter less as a single login reset and more as a long-lived corpus for targeted fraud: purchase history makes a phishing lure specific.

## Defender Takeaways

1. **Take PAN-OS management interfaces off the internet and patch CVE-2024-0012 and CVE-2024-9474.** Both are marked for known ransomware use and were chained on exposed management planes. Then find Expedition instances and patch CVE-2024-5910, CVE-2024-9463, and CVE-2024-9465, or shut the tool down if the migration is finished. A migration VM with firewall configs is a second management plane.

2. **Patch vCenter for CVE-2024-38812 and CVE-2024-38813 and restrict DCERPC to the administration network.** Heap overflow plus privilege escalation on the virtual control plane is a data-center event. Scan for the service from the network an attacker would actually use, not only from a jump host that is already trusted.

3. **Treat CVE-2024-43451 as credential theft.** NTLMv2 disclosure does not need a typed password. Prefer Kerberos, reduce NTLM where the environment allows it, and watch for authentication to unexpected hosts after a user opens a document or a share. Patch CVE-2024-49039 in the same Windows cycle: Task Scheduler elevation is the next step once a hash or a phish has landed.

4. **Patch Intel-based Macs for CVE-2024-44308 and CVE-2024-44309.** The exploitation was specifically against Intel-based Mac systems. WebKit bugs are not "browser only" on Apple platforms. For telecom-dependent operations, Salt Typhoon is a reason to assume call-detail records held by a breached U.S. carrier may be exposed, and to separate that risk from endpoint patching. No vendor patch on a laptop fixes a wiretap-system intrusion at the carrier.

## Sources

- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CM Alliance — Cyber attacks, breaches and ransomware, November 2024](https://www.cm-alliance.com/cybersecurity-blog/november-2024-recent-cyber-attacks-data-breaches-ransomware-attacks)
- [Palo Alto Networks — CVE-2024-0012](https://security.paloaltonetworks.com/CVE-2024-0012)
- [Palo Alto Networks — CVE-2024-9474](https://security.paloaltonetworks.com/CVE-2024-9474)
- [Palo Alto Networks — CVE-2024-5910](https://security.paloaltonetworks.com/CVE-2024-5910)
- [Palo Alto Networks — PAN-SA-2024-0010 (Expedition)](https://security.paloaltonetworks.com/PAN-SA-2024-0010)
- [Microsoft — CVE-2024-49039](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2024-49039)
- [Microsoft — CVE-2024-43451](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-43451)
- [Apple — support article 121752](https://support.apple.com/en-us/121752)
- [Broadcom — vCenter advisory](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/24968)
- [Android security bulletin, 1 November 2024](https://source.android.com/docs/security/bulletin/2024-11-01)
- [CyberPanel — CVE-2024-51567](https://cyberpanel.net/blog/detials-and-fix-of-recent-security-issue-and-patch-of-cyberpanel)
- [Progress — Kemp LoadMaster CVE-2024-1212](https://community.progress.com/s/article/Release-Notice-LMOS-7-2-59-2-7-2-54-8-7-2-48-10-CVE-2024-1212)
- [Oracle — CVE-2024-21287](https://www.oracle.com/security-alerts/alert-cve-2024-21287.html)
