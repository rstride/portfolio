---
id: "NEWS-2025-05"
title: "Veille cybersécurité — Mai 2025 : Coinbase, Cetus (223 M$) et Langflow RCE"
seoTitle: "Veille cyber mai 2025 : Coinbase & Langflow"
excerpt: "Veille cyber mai 2025 : 24 KEV CISA, Langflow CVE-2025-3248, Fortinet CVE-2025-32756, Ivanti EPMM, fuite interne Coinbase, Cetus (223 M$) et Dior."
seoDescription: "Veille cyber mai 2025 : 24 KEV CISA, Langflow CVE-2025-3248, Fortinet CVE-2025-32756, Ivanti EPMM, fuite interne Coinbase, Cetus (223 M$) et Dior."
date: "2025-05-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-3248", "CVE-2025-32756", "COINBASE", "LOCKBIT"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Mai 2025 a ajouté 24 KEV CISA : cinq zero-days Microsoft, Langflow CVE-2025-3248, Fortinet CVE-2025-32756, SAP NetWeaver CVE-2025-42999 et Ivanti EPMM. Côté incidents : fuite interne Coinbase (extorsion de 20 M$), vol DeFi Cetus (223 M$), vague retail UK/Dior et piratage du panneau LockBit.

## Vulnérabilités critiques et KEV

La CISA a ajouté 24 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en mai 2025. Deux sont liées à des campagnes de ransomware connues : Langflow [CVE-2025-3248](https://github.com/advisories/GHSA-c995-4fw3-j39m) et SAP NetWeaver [CVE-2025-42999](https://me.sap.com/notes/3604119).

### Cinq zero-days Microsoft

Le 13 mai, la CISA a catalogué cinq failles Windows déjà exploitées. Deux portent sur le pilote Common Log File System, le même composant touché en avril par CVE-2025-29824, elle-même liée au ransomware.

| CVE | Composant | Faiblesse |
| --- | --- | --- |
| CVE-2025-32701 | Pilote CLFS | Use-after-free |
| CVE-2025-32706 | Pilote CLFS | Dépassement de tas |
| CVE-2025-32709 | Ancillary Function Driver pour WinSock | Use-after-free |
| CVE-2025-30397 | Moteur de script | Confusion de type |
| CVE-2025-30400 | Bibliothèque DWM Core | Use-after-free |

Le guide Microsoft documente [CVE-2025-32701](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-32701), [CVE-2025-32706](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-32706), [CVE-2025-32709](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-32709), [CVE-2025-30397](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-30397) et [CVE-2025-30400](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-30400).

### Langflow et SAP NetWeaver

[CVE-2025-3248](https://github.com/advisories/GHSA-c995-4fw3-j39m) a été ajoutée le 5 mai. L'absence d'authentification dans le constructeur de workflows d'IA Langflow permet une exécution de code non authentifiée. Elle a été exploitée rapidement et reliée à des activités de ransomware et de botnet. [CVE-2025-42999](https://me.sap.com/notes/3604119), désérialisation SAP NetWeaver ajoutée le 15 mai, a été exploitée en parallèle du téléversement non restreint d'avril, CVE-2025-31324. Les deux entrées de mai sont marquées comme utilisées par des ransomwares connus.

### Exécution de code Fortinet avant authentification

[CVE-2025-32756](https://fortiguard.fortinet.com/psirt/FG-IR-25-254) a été ajoutée le 14 mai. C'est un dépassement de tampon dans la pile et une exécution de code à distance critique avant authentification, sur FortiVoice, FortiMail, FortiNDR, FortiRecorder et FortiCamera, exploitée comme zero-day. Fortinet la suit sous FG-IR-25-254.

### Ivanti Endpoint Manager Mobile

[CVE-2025-4427](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM) (contournement d'authentification) et [CVE-2025-4428](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM) (injection de code) ont été ajoutées le 19 mai. Enchaînées, elles donnent une exécution de code à distance non authentifiée sur les appliances Ivanti EPMM, et cette chaîne a été exploitée.

### Autres ajouts KEV de mai

La traversée de chemin Commvault Command Center [CVE-2025-34028](https://documentation.commvault.com/securityadvisories/CV_2025_04_1.html) a été ajoutée le 2 mai. TeleMessage TM SGNL [CVE-2025-47729](https://nvd.nist.gov/vuln/detail/CVE-2025-47729), fonctionnalité cachée, a été ajoutée le 12 mai après des fuites très visibles de messages gouvernementaux archivés. L'écriture hors limites FreeType [CVE-2025-27363](https://nvd.nist.gov/vuln/detail/CVE-2025-27363) a été ajoutée le 6 mai. La traversée de chemin Samsung MagicINFO 9 Server [CVE-2025-4632](https://security.samsungtv.com/securityUpdates#SVP-MAY-2025) a été ajoutée le 22 mai.

## Fuites majeures, ransomwares et menaces

### Coinbase

Coinbase a indiqué le 15 mai que des criminels avaient soudoyé des prestataires de support client à l'étranger. Leur accès remontait à décembre 2024. Ils ont volé les données personnelles et KYC de 69 461 clients et ont exigé 20 millions de dollars. Coinbase a refusé de payer, a proposé une prime de 20 millions de dollars pour identifier les attaquants, et a estimé la remédiation et les remboursements entre 180 et 400 millions de dollars.

### Cetus Protocol

Le 22 mai, des attaquants ont exploité un bug de calcul et de bibliothèque dans un contrat intelligent des pools de liquidité Cetus, sur Sui, et ont drainé environ 223 millions de dollars d'actifs crypto.

### Commerce de luxe au Royaume-Uni et Dior

L'activité Scattered Spider et DragonForce s'est étendue à Marks & Spencer, Co-op et Harrods. Dior a confirmé en mai une fuite de données clients.

### Le panneau d'affiliation LockBit

Des attaquants non identifiés ont dégradé le panneau d'affiliation dark-web de LockBit, vraisemblablement via la faille PHP CGI CVE-2024-4577, et ont divulgué sa base MySQL. La fuite comprend près de 60 000 adresses Bitcoin, des échanges de négociation avec les victimes et des configurations d'affiliés.

### Kettering Health, Nova Scotia Power et autres divulgations

Interlock a frappé le réseau de santé de l'Ohio Kettering Health, touchant 1,69 million de personnes. L'électricien canadien Nova Scotia Power a confirmé une attaque par ransomware exposant les données d'environ 280 000 clients, et a indiqué avoir refusé de payer. MathWorks a confirmé une indisponibilité liée à un ransomware le 26 mai. LexisNexis Risk Solutions a divulgué le 28 mai une fuite touchant 364 000 personnes. La UK Legal Aid Agency a divulgué une fuite majeure de dossiers de demandeurs d'aide juridictionnelle.

## Priorités pour les défenseurs

1. **Retirer d'Internet les outils de workflow d'IA sans authentification.** Langflow CVE-2025-3248 n'exige pas d'authentification, mène à l'exécution de code, et est liée au ransomware et aux botnets. La corriger, et garder l'interface sur un réseau que les clients non fiables n'atteignent pas. Les équipes françaises et européennes qui déploient des constructeurs de workflows LLM peuvent les passer dans la même revue d'exposition du CERT-FR que n'importe quelle autre application d'administration exposée.

2. **Corriger les deux failles SAP NetWeaver ensemble.** CVE-2025-42999, en mai, a été exploitée en parallèle de CVE-2025-31324, en avril. Un serveur corrigé pour le téléversement et encore vulnérable à la désérialisation est la combinaison déjà utilisée. La note SAP 3604119 couvre la faille de mai.

3. **Enchaîner les correctifs Ivanti EPMM, et corriger la voix et la messagerie Fortinet.** CVE-2025-4427 et CVE-2025-4428 sont le contournement et l'injection de code. La gestion de flotte mobile est un plan de contrôle : une chaîne non authentifiée y devient un événement sur tout le parc. Fortinet CVE-2025-32756 est une exécution de code avant authentification sur FortiVoice, FortiMail, FortiNDR, FortiRecorder et FortiCamera. Le correctif des équipements de bordure reste le réflexe CERT-FR et ANSSI pour cette classe de produits.

4. **Installer les mises à jour Windows du 13 mai, en commençant par CLFS.** CVE-2025-32701 et CVE-2025-32706 sont les deuxième et troisième failles du pilote CLFS en deux mois, après CVE-2025-29824 en avril, liée au ransomware. La même vague couvre AFD CVE-2025-32709, le moteur de script CVE-2025-30397 et DWM CVE-2025-30400. À part, la corruption de prestataires chez Coinbase justifie de limiter ce que le support externalisé peut exporter depuis les systèmes KYC : le vol porte sur 69 461 clients, et l'extorsion demandait 20 millions de dollars.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Avis GitHub GHSA-c995-4fw3-j39m (Langflow CVE-2025-3248)](https://github.com/advisories/GHSA-c995-4fw3-j39m)
- [Note SAP 3604119 (CVE-2025-42999)](https://me.sap.com/notes/3604119)
- [Fortinet PSIRT FG-IR-25-254 (CVE-2025-32756)](https://fortiguard.fortinet.com/psirt/FG-IR-25-254)
- [Avis Ivanti EPMM (CVE-2025-4427 et CVE-2025-4428)](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM)
- [Microsoft CVE-2025-32701](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-32701)
- [Avis Commvault CV_2025_04_1 (CVE-2025-34028)](https://documentation.commvault.com/securityadvisories/CV_2025_04_1.html)
- [Mises à jour Samsung MagicINFO, mai 2025](https://security.samsungtv.com/securityUpdates#SVP-MAY-2025)
- [SOCRadar — mai 2025](https://socradar.io/blog/major-cyber-attacks-in-review-may-2025/)
- [CM Alliance — mai 2025](https://www.cm-alliance.com/cybersecurity-blog/may-2025-biggest-cyber-attacks-ransomware-attacks-and-data-breaches)
- [SecurityWeek — Nova Scotia Power](https://www.securityweek.com/nova-scotia-power-confirms-ransomware-attack-280k-notified-of-data-breach/)
- [PKWARE — rapport de fuites, mai 2025](https://www.pkware.com/blog/data-breach-report-may-2025)
