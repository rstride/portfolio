---
id: "NEWS-2025-06"
title: "Veille cybersécurité — Juin 2025 : Citrix NetScaler, Roundcube et 16 Md d'accès"
seoTitle: "Veille cyber juin 2025 : Citrix & Roundcube"
excerpt: "Veille cyber juin 2025 : 20 KEV CISA, Citrix NetScaler CVE-2025-6543, WebDAV CVE-2025-33053, Erlang SSH, Roundcube CVE-2025-49113 et Nobitex."
seoDescription: "Veille cyber juin 2025 : 20 KEV CISA, Citrix NetScaler CVE-2025-6543, WebDAV CVE-2025-33053, Erlang SSH, Roundcube CVE-2025-49113 et Nobitex."
date: "2025-06-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-6543", "CVE-2025-49113", "CVE-2025-32433", "CITRIX"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Juin 2025 a enregistré 20 ajouts KEV CISA, dont Citrix NetScaler CVE-2025-6543, le zero-day WebDAV CVE-2025-33053 (Stealth Falcon), trois zero-days Qualcomm Adreno, Erlang/OTP SSH CVE-2025-32433 et Roundcube CVE-2025-49113, ainsi que 16 Md d'identifiants infostealers, Zoomcar, Episource et Nobitex (90 M$).

## Vulnérabilités critiques et KEV

La CISA a ajouté 20 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en juin 2025. Une seule est liée à des campagnes de ransomware connues : les identifiants codés en dur FortiOS [CVE-2019-6693](https://fortiguard.com/advisory/FG-IR-19-007), ajoutée le 25 juin.

### Citrix NetScaler

[CVE-2025-6543](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX694788), dépassement de tampon sur NetScaler ADC et Gateway, a été ajoutée le 30 juin et était déjà exploitée. Citrix l'a divulguée en même temps que [CVE-2025-5777](https://nvd.nist.gov/vuln/detail/CVE-2025-5777), ensuite appelée Citrix Bleed 2. La CISA a ajouté CVE-2025-5777 au catalogue en juillet. Citrix documente CVE-2025-6543 dans CTX694788.

### WebDAV Windows

[CVE-2025-33053](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-33053) a été ajoutée le 10 juin. Il s'agit d'un contrôle externe du nom ou du chemin de fichier sous Windows. Stealth Falcon l'a exploitée contre des cibles gouvernementales et de défense au Moyen-Orient.

### Qualcomm Adreno, Chrome et Apple

Trois failles du pilote GPU Adreno ont été ajoutées le 3 juin et exploitées dans des attaques Android ciblées : [CVE-2025-21479](https://docs.qualcomm.com/product/publicresources/securitybulletin/june-2025-bulletin.html) et [CVE-2025-21480](https://docs.qualcomm.com/product/publicresources/securitybulletin/june-2025-bulletin.html) (autorisation incorrecte) et [CVE-2025-27038](https://docs.qualcomm.com/product/publicresources/securitybulletin/june-2025-bulletin.html) (use-after-free). Le bulletin Qualcomm de juin 2025 couvre les trois.

Chromium V8 [CVE-2025-5419](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop.html), lecture et écriture hors limites, a été ajoutée le 5 juin. Apple [CVE-2025-43200](https://support.apple.com/en-us/122174) a été ajoutée le 16 juin et reliée à des campagnes de logiciels espions ciblés.

### SSH Erlang/OTP

[CVE-2025-32433](https://github.com/erlang/otp/security/advisories/GHSA-37cp-fgq5-7wc2) a été ajoutée le 9 juin. C'est un défaut d'authentification dans le serveur SSH d'Erlang/OTP, noté CVSS 10.0, exploité dans la nature. L'avis OTP est GHSA-37cp-fgq5-7wc2.

### Roundcube et les autres KEV de juin

Le cross-site scripting Roundcube Webmail [CVE-2024-42009](https://roundcube.net/news/2024/08/04/security-updates-1.6.8-and-1.5.8) a été ajouté le 9 juin. L'exécution de code critique Roundcube CVE-2025-49113 a été divulguée en juin et concernait plus de 84 000 instances.

Les autres ajouts majeurs du mois comprennent l'authentification incorrecte ConnectWise ScreenConnect [CVE-2025-3935](https://www.connectwise.com/company/trust/security-bulletins/screenconnect-security-patch-2025.4) (2 juin) ; l'injection de code Craft CMS [CVE-2024-56145](https://github.com/craftcms/cms/security/advisories/GHSA-2p6p-9rc9-62j9) et [CVE-2025-35939](https://nvd.nist.gov/vuln/detail/CVE-2025-35939) (2 juin) ; la désérialisation Wazuh Server [CVE-2025-24016](https://wazuh.com/blog/addressing-the-cve-2025-24016-vulnerability/) (10 juin) ; et le contournement d'authentification AMI MegaRAC SPx [CVE-2024-54085](https://go.ami.com/hubfs/Security%20Advisories/2025/AMI-SA-2025003.pdf) (25 juin).

## Fuites majeures, ransomwares et menaces

### Une compilation de 16 milliards d'identifiants

Des chercheurs ont signalé des jeux de données exposés totalisant environ 16 milliards d'enregistrements d'identifiants, agrégés à partir d'années de journaux d'infostealers et de fuites antérieures. Cette compilation alimente le credential stuffing et la prise de contrôle de comptes.

### Zoomcar, Episource et Ahold Delhaize

Zoomcar, plateforme indienne d'autopartage, a confirmé un accès non autorisé divulgué le 16 juin et détecté le 9 juin. Il a exposé les données personnelles de 8,4 millions d'utilisateurs. Le prestataire informatique de santé américain Episource a signalé 5 418 866 personnes touchées par une intrusion ransomware en janvier et février 2025, la deuxième plus grande fuite de santé déclarée au HHS américain en 2025 à cette date. Le 26 juin, le groupe de distribution Ahold Delhaize a confirmé que son attaque ransomware de novembre 2024 aux États-Unis, attribuée à INC Ransom, avait exposé les données personnelles, financières et de santé de 2,2 millions de personnes.

### Predatory Sparrow, Nobitex et Bank Sepah

Le groupe hacktiviste pro-israélien Predatory Sparrow a perturbé l'infrastructure bancaire iranienne et a brûlé 90 millions de dollars de cryptomonnaie chez l'échange iranien Nobitex.

### Suites Roundcube, Qilin et Lee Enterprises

Cock.li a confirmé que plus d'un million de comptes avaient été compromis via d'anciennes failles Roundcube. Qilin est resté le premier groupe de ransomware au monde, avec 81 victimes revendiquées, en exploitant Fortinet CVE-2024-21762 et CVE-2024-55591. Lee Enterprises a arrêté le décompte de sa fuite Qilin de février à 39 779 personnes.

## Priorités pour les défenseurs

1. **Corriger NetScaler, et garder CVE-2025-5777 pour la liste de juillet.** CVE-2025-6543 est un dépassement mémoire exploité sur ADC et Gateway. Citrix a divulgué Citrix Bleed 2, CVE-2025-5777, dans la même fenêtre, et la CISA a catalogué ce second bug en juillet. Les passerelles d'accès distant sont une priorité durable du CERT-FR pour les opérateurs français et européens : un changement de juin ne ferme pas la série Citrix de l'été.

2. **Retrouver chaque serveur SSH Erlang/OTP exposé.** CVE-2025-32433 est notée CVSS 10.0 et saute l'authentification. Les piles télécom, de messagerie et embarquées qui livrent le SSH OTP ont besoin du correctif GHSA-37cp-fgq5-7wc2, ou du retrait du service des réseaux non fiables. C'est la question pratique façon ANSSI : quels protocoles d'administration sont joignables, et lesquels acceptent encore une session sans authentification ?

3. **Mettre à jour Roundcube pour le XSS catalogué et pour la RCE de juin.** CVE-2024-42009 est entrée au catalogue KEV le 9 juin. CVE-2025-49113, divulguée le même mois, concernait plus de 84 000 instances. La perte de plus d'un million de comptes chez Cock.li montre ce que coûtent encore les failles de webmail hérité.

4. **Retirer les identifiants FortiOS codés en dur, puis vider la liste des outils d'admin.** La seule KEV du mois liée au ransomware est CVE-2019-6693. Les mêmes semaines ajoutent ScreenConnect CVE-2025-3935, Wazuh CVE-2025-24016, Craft CMS CVE-2024-56145 et CVE-2025-35939, et MegaRAC CVE-2024-54085. Sur les postes, déployer le correctif WebDAV CVE-2025-33053 (Stealth Falcon), les trois correctifs GPU Adreno, Chrome CVE-2025-5419 et Apple CVE-2025-43200. La compilation de 16 milliards d'identifiants est une raison d'imposer le MFA là où des journaux d'infostealer peuvent déjà contenir des mots de passe réutilisés.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Citrix CTX694788 (CVE-2025-6543)](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX694788)
- [Microsoft CVE-2025-33053](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-33053)
- [Bulletin de sécurité Qualcomm, juin 2025](https://docs.qualcomm.com/product/publicresources/securitybulletin/june-2025-bulletin.html)
- [Chrome, canal stable, juin 2025](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop.html)
- [Apple : CVE-2025-43200](https://support.apple.com/en-us/122174)
- [Avis Erlang/OTP GHSA-37cp-fgq5-7wc2 (CVE-2025-32433)](https://github.com/erlang/otp/security/advisories/GHSA-37cp-fgq5-7wc2)
- [Mises à jour Roundcube 1.6.8 et 1.5.8 (CVE-2024-42009)](https://roundcube.net/news/2024/08/04/security-updates-1.6.8-and-1.5.8)
- [Avis Fortinet FG-IR-19-007 (CVE-2019-6693)](https://fortiguard.com/advisory/FG-IR-19-007)
- [Wazuh sur CVE-2025-24016](https://wazuh.com/blog/addressing-the-cve-2025-24016-vulnerability/)
- [Avis AMI MegaRAC AMI-SA-2025003 (CVE-2024-54085)](https://go.ami.com/hubfs/Security%20Advisories/2025/AMI-SA-2025003.pdf)
- [CM Alliance — juin 2025](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-ransomware-attacks-and-data-breaches-of-june-2025)
- [IT Governance — juin 2025](https://www.itgovernance.co.uk/blog/global-data-breaches-and-cyber-attacks-in-june-2025-over-16-billion-records-exposed)
- [SOCRadar — juin 2025](https://socradar.io/blog/major-cyber-attacks-june-2025/)
- [CYFIRMA — ransomware, juin 2025](https://www.cyfirma.com/research/tracking-ransomware-june-2025/)
