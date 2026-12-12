---
id: "NEWS-2025-07"
title: "Veille cybersécurité — Juillet 2025 : SharePoint ToolShell, Citrix Bleed 2 et Qantas"
seoTitle: "Veille cyber juil 2025 : ToolShell & Citrix"
excerpt: "Veille cyber juillet 2025 : 20 KEV CISA, SharePoint ToolShell CVE-2025-53770, Citrix Bleed 2 CVE-2025-5777, Cisco ISE, Ingram Micro et Qantas."
seoDescription: "Veille cyber juillet 2025 : 20 KEV CISA, SharePoint ToolShell CVE-2025-53770, Citrix Bleed 2 CVE-2025-5777, Cisco ISE, Ingram Micro et Qantas."
date: "2025-07-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-53770", "CVE-2025-5777", "SHAREPOINT", "CITRIX"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Juillet 2025 a vu 20 ajouts KEV CISA dominés par la chaîne SharePoint ToolShell (CVE-2025-53770/49704/49706), Citrix Bleed 2 (CVE-2025-5777), deux zero-days Chrome et Cisco ISE. Côté incidents : ransomware SafePay chez Ingram Micro et fuites chez Qantas (6 M), Co-op UK (6,5 M) et Allianz Life.

## Vulnérabilités critiques et KEV

La CISA a ajouté 20 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en juillet 2025. Quatre sont liées à des campagnes de ransomware connues : SharePoint [CVE-2025-53770](https://www.cisa.gov/news-events/alerts/2025/07/20/microsoft-releases-guidance-exploitation-sharepoint-vulnerability-cve-2025-53770), [CVE-2025-49704](https://nvd.nist.gov/vuln/detail/CVE-2025-49704) et [CVE-2025-49706](https://nvd.nist.gov/vuln/detail/CVE-2025-49706), plus Citrix [CVE-2025-5777](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX693420).

### SharePoint ToolShell

ToolShell est une chaîne d'exécution de code à distance non authentifiée contre SharePoint sur site. [CVE-2025-53770](https://www.cisa.gov/news-events/alerts/2025/07/20/microsoft-releases-guidance-exploitation-sharepoint-vulnerability-cve-2025-53770) a été ajoutée le 20 juillet. C'est une désérialisation de données non fiables, notée CVSS 9.8, et elle contourne le correctif de [CVE-2025-49704](https://nvd.nist.gov/vuln/detail/CVE-2025-49704). [CVE-2025-49704](https://nvd.nist.gov/vuln/detail/CVE-2025-49704) (injection de code) et [CVE-2025-49706](https://nvd.nist.gov/vuln/detail/CVE-2025-49706) (authentification incorrecte) ont été ajoutées le 22 juillet. Les trois sont liées à des ransomwares connus.

Les attaquants volent les secrets cryptographiques MachineKey, ce qui maintient l'accès après un premier nettoyage, et déploient des webshells. La CISA a publié des consignes d'urgence. L'exploitation est venue à la fois d'opérateurs étatiques et de groupes de ransomware. Les organisations touchées comprennent la National Nuclear Security Administration américaine.

### Citrix Bleed 2

[CVE-2025-5777](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX693420) a été ajoutée le 10 juillet. C'est une lecture hors limites sur NetScaler ADC et Gateway qui fait fuir des jetons de session actifs et permet de contourner le MFA. La CISA la relie à des ransomwares connus. Citrix la documente dans CTX693420. Elle suit le dépassement NetScaler exploité en juin, CVE-2025-6543.

### Deux zero-days Chrome

[CVE-2025-6554](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_30.html?m=1), confusion de type dans V8, a été ajoutée le 2 juillet. [CVE-2025-6558](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_15.html), échappement de sandbox ANGLE et GPU par validation d'entrée incorrecte, a été ajoutée le 22 juillet. Les deux ont été exploitées.

### Cisco Identity Services Engine

[CVE-2025-20281](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-unauth-rce-ZAd2GnJ6) et [CVE-2025-20337](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-unauth-rce-ZAd2GnJ6) ont été ajoutées le 28 juillet. Ce sont des injections notées CVSS 10.0, exploitées avant authentification sur des déploiements Cisco ISE d'entreprise. L'avis Cisco cisco-sa-ise-unauth-rce-ZAd2GnJ6 couvre les deux.

### Autres ajouts KEV de juillet

L'injection SQL Fortinet FortiWeb [CVE-2025-25257](https://fortiguard.fortinet.com/psirt/FG-IR-25-151) a été ajoutée le 18 juillet. CrushFTP [CVE-2025-54309](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=CompromiseJuly2025), canal alternatif non protégé et zero-day, a été ajoutée le 22 juillet. Wing FTP Server [CVE-2025-47812](https://www.wftpserver.com/serverhistory.htm), neutralisation incorrecte d'un octet nul, a été ajoutée le 14 juillet. Les failles d'entité externe XML SysAid On-Prem [CVE-2025-2775](https://documentation.sysaid.com/docs/24-40-60) et [CVE-2025-2776](https://documentation.sysaid.com/docs/24-40-60) ont été ajoutées le 22 juillet. TeleMessage TM SGNL [CVE-2025-48927](https://nvd.nist.gov/vuln/detail/CVE-2025-48927) et [CVE-2025-48928](https://nvd.nist.gov/vuln/detail/CVE-2025-48928) ont été ajoutées le 1er juillet.

## Fuites majeures, ransomwares et menaces

### Ingram Micro

Du 3 au 9 juillet, le distributeur informatique mondial Ingram Micro a arrêté des systèmes clés après que le ransomware SafePay a compromis son VPN. SafePay a revendiqué le vol d'environ 3,5 To. Les commandes et les licences en aval ont été perturbées pendant plusieurs jours.

### Qantas, Co-op et Allianz Life

Début juillet, une cyberattaque contre une plateforme tierce de centre d'appels a exposé les données personnelles de jusqu'à 6 millions de clients Qantas. Le 16 juillet, Co-op UK a confirmé le vol des données personnelles de 6,5 millions de membres dans son attaque Scattered Spider. Le 26 juillet, Allianz Life a confirmé une fuite touchant la majorité de ses 1,4 million de clients américains, via l'ingénierie sociale d'une plateforme cloud et CRM tierce.

### Données de relocalisation afghane du ministère britannique de la Défense

En juillet, la levée d'une super-injonction britannique a révélé une fuite de tableur de 2022 touchant des milliers d'alliés afghans et de personnels britanniques.

### Interlock, World Leaks et le tableau ransomware de juillet

Un avis conjoint CISA et FBI a décrit le ciblage du secteur de la santé par Interlock. World Leaks a publié 1,3 To présenté comme provenant des Dell Customer Solution Centers. Gunra a frappé Seoul Guarantee Insurance. Rhysida a frappé l'ONG allemande Welthungerhilfe, qui a refusé une demande de 20 BTC. Qilin a mené les revendications de juillet avec 62 à 73 victimes, devant INC Ransom à 55 à 59.

## Priorités pour les défenseurs

1. **Corriger SharePoint sur site, renouveler le matériel MachineKey et chercher des webshells.** CVE-2025-53770, CVE-2025-49704 et CVE-2025-49706 sont toutes liées au ransomware, et CVE-2025-53770 contourne le correctif de CVE-2025-49704. Les secrets MachineKey volés sont ce qui fait survivre l'accès à un premier nettoyage. Suivre les [consignes d'urgence ToolShell de la CISA](https://www.cisa.gov/news-events/alerts/2025/07/20/microsoft-releases-guidance-exploitation-sharepoint-vulnerability-cve-2025-53770). SharePoint Server reste courant dans le secteur public et l'industrie en France et dans l'UE ; les fermes sur site joignables depuis Internet sont la priorité CERT-FR et ANSSI pour une exécution de code non authentifiée de ce type.

2. **Invalider les sessions NetScaler après Citrix Bleed 2.** CVE-2025-5777 fait fuir des jetons de session actifs et contourne le MFA. Corriger via CTX693420, puis considérer les sessions existantes comme exposées. C'est la suite de juillet à CVE-2025-6543 en juin : une passerelle corrigée seulement en juin a encore besoin de ce changement.

3. **Corriger Cisco ISE tant qu'elle est joignable.** CVE-2025-20281 et CVE-2025-20337 sont des injections CVSS 10.0 exploitées sans authentification. ISE décide qui entre sur le réseau. La même semaine, FortiWeb CVE-2025-25257, CrushFTP CVE-2025-54309, Wing FTP CVE-2025-47812 et SysAid CVE-2025-2775 et CVE-2025-2776 rejoignent le catalogue. Chrome CVE-2025-6554 et CVE-2025-6558 entrent dans le correctif navigateur d'urgence.

4. **Prévoir qu'une panne fournisseur ou un export de centre d'appels soit l'incident.** La compromission du VPN d'Ingram Micro a arrêté commandes et licences en aval. Qantas a perdu jusqu'à 6 millions de dossiers clients sur une plateforme de centre d'appels. Allianz Life a perdu la majorité de 1,4 million de clients américains via un CRM tiers. Revoir ce que ces tiers peuvent exporter, et ce qui arrive à vos opérations quand leur VPN tombe.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Alerte CISA : SharePoint CVE-2025-53770](https://www.cisa.gov/news-events/alerts/2025/07/20/microsoft-releases-guidance-exploitation-sharepoint-vulnerability-cve-2025-53770)
- [Citrix CTX693420 (CVE-2025-5777)](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX693420)
- [Mise à jour Chrome couvrant CVE-2025-6554](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_30.html?m=1)
- [Mise à jour Chrome couvrant CVE-2025-6558](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_15.html)
- [Avis Cisco ISE cisco-sa-ise-unauth-rce-ZAd2GnJ6](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-unauth-rce-ZAd2GnJ6)
- [Fortinet PSIRT FG-IR-25-151 (CVE-2025-25257)](https://fortiguard.fortinet.com/psirt/FG-IR-25-151)
- [Note CrushFTP de juillet 2025 (CVE-2025-54309)](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=CompromiseJuly2025)
- [Historique Wing FTP Server (CVE-2025-47812)](https://www.wftpserver.com/serverhistory.htm)
- [Cloud Security Partners — juillet 2025](https://www.cloudsecuritypartners.com/blog/this-month-in-security-july-2025)
- [CM Alliance — juillet 2025](https://www.cm-alliance.com/cybersecurity-blog/july-2025-biggest-cyber-attacks-ransomware-attacks-and-data-breaches)
- [Comparitech — tour d'horizon ransomware, juillet 2025](https://www.comparitech.com/news/ransomware-roundup-july-2025/)
- [Cyble — paysage ransomware, juillet 2025](https://cyble.com/blog/ransomware-groups-july-2025-attacks)
