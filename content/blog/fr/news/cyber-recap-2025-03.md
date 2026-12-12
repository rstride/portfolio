---
id: "NEWS-2025-03"
title: "Veille cybersécurité — Mars 2025 : évasion VMware ESXi, tj-actions et Oracle"
seoTitle: "Veille cyber mars 2025 : ESXi & GitHub"
excerpt: "Veille cyber mars 2025 : 32 KEV CISA, évasion VMware ESXi CVE-2025-22224, tj-actions CVE-2025-30066, Chrome CVE-2025-2783, Oracle et PowerSchool."
seoDescription: "Veille cyber mars 2025 : 32 KEV CISA, évasion VMware ESXi CVE-2025-22224, tj-actions CVE-2025-30066, Chrome CVE-2025-2783, Oracle et PowerSchool."
date: "2025-03-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-22224", "CVE-2025-30066", "CVE-2025-2783", "VMWARE", "GITHUB-ACTIONS"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Mars 2025 a totalisé 32 ajouts KEV CISA, marqués par la chaîne d'évasion VMware ESXi (CVE-2025-22224/22225/22226), la compromission supply-chain tj-actions sur GitHub Actions (CVE-2025-30066), six zero-days Microsoft et Chrome CVE-2025-2783, ainsi que les incidents Oracle et le bilan PowerSchool (62,4 M d'élèves).

## Vulnérabilités critiques et KEV

La CISA a ajouté 32 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en mars 2025. Quatre sont liées à des campagnes de ransomware connues : Win32k [CVE-2018-8639](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2018-8639), VMware ESXi [CVE-2025-22225](https://nvd.nist.gov/vuln/detail/CVE-2025-22225), la console MMC [CVE-2025-26633](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-26633) et Fortinet [CVE-2025-24472](https://fortiguard.fortinet.com/psirt/FG-IR-24-535).

### VMware ESXi, Workstation et Fusion

Le 4 mars, la CISA a catalogué une chaîne de trois zero-days signalée par Microsoft Threat Intelligence. Un attaquant qui dispose déjà des droits d'administrateur local dans une machine virtuelle peut en sortir et atteindre l'hyperviseur. Plus de 37 000 instances ESXi exposées ont été signalées au moment de la divulgation. Broadcom documente la chaîne dans un [avis unique](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25390).

| CVE | Produits | Faiblesse | Ransomware |
| --- | --- | --- | --- |
| CVE-2025-22224 | ESXi et Workstation | Course TOCTOU | Inconnu |
| CVE-2025-22225 | ESXi | Écriture arbitraire | Connu |
| CVE-2025-22226 | ESXi, Workstation et Fusion | Divulgation d'information | Inconnu |

### GitHub Actions : tj-actions et reviewdog

[CVE-2025-30066](https://nvd.nist.gov/vuln/detail/CVE-2025-30066) entre au catalogue le 18 mars, et [CVE-2025-30154](https://nvd.nist.gov/vuln/detail/CVE-2025-30154) le 24 mars. Du code malveillant dans `tj-actions/changed-files` et `reviewdog/action-setup@v1` a écrit des secrets CI/CD dans des journaux de workflows publics. La compromission a touché plus de 218 dépôts et 4 000 organisations. L'[alerte supply chain de la CISA](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-tj-actionschanged-files-cve-2025-30066-and-reviewdogaction) couvre les deux actions.

### Six zero-days Microsoft

Les ajouts du Patch Tuesday du 11 mars sont six failles Windows déjà exploitées :

| CVE | Composant | Faiblesse | Ransomware |
| --- | --- | --- | --- |
| CVE-2025-26633 | Management Console | Neutralisation incorrecte | Connu |
| CVE-2025-24983 | Win32k | Use-after-free | Inconnu |
| CVE-2025-24985 | Fast FAT | Dépassement d'entier | Inconnu |
| CVE-2025-24984 | NTFS | Divulgation d'information | Inconnu |
| CVE-2025-24991 | NTFS | Lecture hors limites | Inconnu |
| CVE-2025-24993 | NTFS | Dépassement de tas | Inconnu |

Le guide Microsoft détaille [CVE-2025-24983](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24983), [CVE-2025-24984](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24984), [CVE-2025-24985](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24985), [CVE-2025-24991](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24991) et [CVE-2025-24993](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24993), à côté de l'avis MMC ci-dessus.

### Chrome, Apple, Fortinet et les autres KEV de mars

[CVE-2025-2783](https://chromereleases.googleblog.com/2025/03/stable-channel-update-for-desktop_25.html), échappement de sandbox Chromium Mojo sous Windows, rejoint le catalogue le 27 mars. Elle a servi dans des campagnes d'espionnage ciblé. Apple [CVE-2025-24201](https://support.apple.com/en-us/122281), écriture hors limites dans WebKit ajoutée le 13 mars, a été exploitée dans des attaques ciblées sophistiquées. Fortinet [CVE-2025-24472](https://fortiguard.fortinet.com/psirt/FG-IR-24-535), contournement d'authentification FortiOS et FortiProxy ajouté le 18 mars, est liée au ransomware et a été instrumentée rapidement.

Le catalogue du mois comprend aussi les traversées de chemin absolu Ivanti Endpoint Manager [CVE-2024-13159](https://nvd.nist.gov/vuln/detail/CVE-2024-13159), [CVE-2024-13160](https://nvd.nist.gov/vuln/detail/CVE-2024-13160) et [CVE-2024-13161](https://nvd.nist.gov/vuln/detail/CVE-2024-13161) (10 mars) ; Juniper Junos OS [CVE-2025-21590](https://nvd.nist.gov/vuln/detail/CVE-2025-21590) (13 mars), où un attaquant local avec un shell peut exécuter du code arbitraire ; le noyau Linux [CVE-2024-50302](https://nvd.nist.gov/vuln/detail/CVE-2024-50302) (4 mars) ; et l'identifiant statique de Cisco Smart Licensing Utility [CVE-2024-20439](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-cslu-7gHMzWmw) (31 mars).

## Fuites majeures, ransomwares et menaces

### Oracle Cloud et Oracle Health

Fin mars, l'acteur `rose87168` a revendiqué le vol d'environ 6 millions d'enregistrements SSO, LDAP et JKS sur une infrastructure Oracle Cloud héritée. Cette revendication est considérée comme liée à CVE-2021-35587. Une fuite distincte chez Oracle Health a exposé des données de patients d'hôpitaux américains stockées sur des serveurs hérités.

### PowerSchool

Le 10 mars, l'enquête CrowdStrike sur la fuite PowerSchool de décembre 2024 a fixé le périmètre. Des accès avaient aussi eu lieu en août et en septembre 2024. Le bilan confirmé est de 6 505 districts scolaires, 62 488 628 élèves et 9 506 624 enseignants.

### NYU, Jaguar Land Rover et Tata Technologies

Le 22 mars, un attaquant a détourné un sous-domaine de l'université de New York et a divulgué les dossiers d'admission de plus de 3 millions de candidats, jusqu'en 1989. Le ransomware HELLCAT a revendiqué des documents internes et du code source de Jaguar Land Rover. Hunters International a publié 1,4 To, soit plus de 730 000 fichiers, provenant de Tata Technologies.

### Medusa, VanHelsing, Ukrzaliznytsia et X

Le 12 mars, un avis conjoint de la CISA indiquait que Medusa avait frappé plus de 300 organisations d'infrastructures critiques. VanHelsing, un ransomware-as-a-service multiplateforme (Windows, Linux, ESXi, BSD et ARM), a fait ses débuts début mars. Le 23 mars, une cyberattaque a bloqué la billetterie en ligne de la compagnie ferroviaire nationale ukrainienne, Ukrzaliznytsia. X a subi des pannes DDoS mondiales revendiquées par Dark Storm.

## Priorités pour les défenseurs

1. **Corriger l'hyperviseur, puis revoir les administrateurs invités.** Appliquer les correctifs Broadcom pour CVE-2025-22224, CVE-2025-22225 et CVE-2025-22226 sur ESXi, Workstation et Fusion. La chaîne part d'un administrateur local dans la VM, et CVE-2025-22225 est associée au ransomware. Les hébergeurs et les clouds privés en France et dans l'UE peuvent traiter l'ESXi joignable depuis Internet comme le CERT-FR et l'ANSSI traitent un plan d'administration exposé : l'inventorier, le corriger, et sortir la gestion d'Internet. Plus de 37 000 instances exposées étaient déjà signalées à la divulgation.

2. **Épingler les GitHub Actions et renouveler les secrets tombés dans les journaux publics.** Remplacer les tags flottants de `tj-actions/changed-files` et `reviewdog/action-setup` par un SHA de commit complet. CVE-2025-30066 et CVE-2025-30154 ont déversé des secrets CI/CD dans des journaux publics, sur plus de 218 dépôts et 4 000 organisations. Renouveler tout secret que ces journaux ont pu capturer.

3. **Installer les mises à jour Windows de mars, y compris l'ancienne KEV liée au ransomware.** Commencer par la MMC CVE-2025-26633, puis Win32k CVE-2025-24983, Fast FAT CVE-2025-24985 et les trois failles NTFS. CVE-2018-8639, faille Win32k de 2018 ajoutée le 3 mars, est l'autre KEV du mois associée au ransomware et entre dans le même cycle.

4. **Mettre à jour navigateurs et équipements Fortinet.** Chrome CVE-2025-2783 et Apple CVE-2025-24201 ont servi dans des campagnes ciblées. Le contournement d'authentification FortiOS et FortiProxy CVE-2025-24472 a été repris rapidement par des opérateurs de ransomware. Les traversées de chemin Ivanti EPM CVE-2024-13159, CVE-2024-13160 et CVE-2024-13161 rejoignent la même liste d'exposition pour les équipes qui suivent les alertes du CERT-FR.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Alerte CISA : tj-actions/changed-files et reviewdog/action-setup](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-tj-actionschanged-files-cve-2025-30066-and-reviewdogaction)
- [Avis Broadcom pour CVE-2025-22224, CVE-2025-22225 et CVE-2025-22226](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25390)
- [Microsoft CVE-2025-26633](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-26633)
- [Chrome, canal stable du 25 mars 2025](https://chromereleases.googleblog.com/2025/03/stable-channel-update-for-desktop_25.html)
- [Apple : CVE-2025-24201](https://support.apple.com/en-us/122281)
- [Fortinet PSIRT FG-IR-24-535 (CVE-2025-24472)](https://fortiguard.fortinet.com/psirt/FG-IR-24-535)
- [Avis Cisco Smart Licensing Utility (CVE-2024-20439)](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-cslu-7gHMzWmw)
- [CM Alliance — attaques et fuites de mars 2025](https://www.cm-alliance.com/cybersecurity-blog/biggest-cyber-attacks-ransomware-attacks-data-breaches-of-march-2025)
- [SOCRadar — mars 2025](https://socradar.io/blog/major-cyber-attacks-in-review-march-2025/)
- [PKWARE — rapport de fuites, mars 2025](https://www.pkware.com/blog/data-breach-report-march-2025-edition)
- [Pomerium — fuites de mars 2025](https://www.pomerium.com/blog/march-2025-data-breaches-list)
