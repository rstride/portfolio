---
id: "NEWS-2025-04"
title: "Veille cybersécurité — Avril 2025 : SAP NetWeaver, Ivanti, M&S et SK Telecom"
seoTitle: "Veille cyber avr 2025 : SAP, Ivanti & M&S"
excerpt: "Veille cyber avril 2025 : 15 KEV CISA, SAP NetWeaver CVE-2025-31324, Ivanti CVE-2025-22457, CrushFTP CVE-2025-31161, M&S, SK Telecom et DaVita."
seoDescription: "Veille cyber avril 2025 : 15 KEV CISA, SAP NetWeaver CVE-2025-31324, Ivanti CVE-2025-22457, CrushFTP CVE-2025-31161, M&S, SK Telecom et DaVita."
date: "2025-04-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-31324", "CVE-2025-22457", "CVE-2025-31161", "SAP", "IVANTI"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Avril 2025 a compté 15 ajouts KEV CISA, dont SAP NetWeaver CVE-2025-31324, Ivanti Connect Secure CVE-2025-22457, CrushFTP CVE-2025-31161 et Windows CLFS CVE-2025-29824. Côté attaques : début de la crise Marks & Spencer, fuite USIM chez SK Telecom (23 M), Yale New Haven Health et disparition de RansomHub.

## Vulnérabilités critiques et KEV

La CISA a ajouté 15 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en avril 2025. Quatre sont liées à des campagnes de ransomware connues, et ce sont le cœur opérationnel du mois : SAP NetWeaver [CVE-2025-31324](https://me.sap.com/notes/3594142), Ivanti [CVE-2025-22457](https://www.cisa.gov/cisa-mitigation-instructions-cve-2025-22457), CrushFTP [CVE-2025-31161](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=Update) et Windows CLFS [CVE-2025-29824](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-29824).

### SAP NetWeaver Visual Composer

[CVE-2025-31324](https://me.sap.com/notes/3594142) entre au catalogue le 29 avril. C'est un téléversement de fichiers non authentifié et non restreint sur SAP NetWeaver, qui permet de déposer un webshell et d'obtenir une exécution de code à distance sur les serveurs exposés à Internet. Des opérateurs d'espionnage et des groupes de ransomware l'ont instrumentée rapidement. La note SAP 3594142 est la référence éditeur.

### Ivanti Connect Secure

[CVE-2025-22457](https://www.cisa.gov/cisa-mitigation-instructions-cve-2025-22457) a été ajoutée le 4 avril. Il s'agit d'un dépassement de tampon dans la pile sur Ivanti Connect Secure, Policy Secure et les passerelles ZTA, exploitable avant authentification. Des acteurs soupçonnés d'être liés à la Chine, suivis sous le nom UNC5221, et des affiliés ransomware s'en sont servis pour déployer des logiciels persistants. La CISA a publié des consignes de mitigation dédiées.

### CrushFTP

[CVE-2025-31161](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=Update) a été ajoutée le 7 avril. Les synthèses du mois l'identifient aussi comme CVE-2025-2825. La faille permet à un attaquant non authentifié d'usurper un administrateur. L'exploitation s'est accélérée après la publication d'une preuve de concept. L'entrée KEV du 7 avril est CVE-2025-31161, et la CISA la marque comme utilisée dans des campagnes de ransomware connues.

### Windows CLFS, divulgation NTLM et Apple

[CVE-2025-29824](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-29824), use-after-free dans le pilote Common Log File System, a été ajoutée le 8 avril. Le groupe Storm-2460 l'a utilisée, avec PipeMagic, pour passer SYSTEM. [CVE-2025-24054](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-24054), ajoutée le 17 avril, est une usurpation qui divulgue des condensats NTLM, abusée en hameçonnage pour faire fuir des condensats NTLMv2.

La même mise à jour du 17 avril ajoute Apple [CVE-2025-31200](https://support.apple.com/en-us/122282) (corruption de mémoire CoreAudio) et [CVE-2025-31201](https://support.apple.com/en-us/122282) (lecture et écriture arbitraires RPAC). Elles ont été enchaînées dans des attaques ciblées extrêmement sophistiquées contre iOS et macOS.

### Autres ajouts KEV d'avril

[CVE-2025-24813](https://lists.apache.org/thread/j5fkjv2k477os90nczf2v9l61fb0kkgq), équivalence de chemin Apache Tomcat pouvant mener à une exécution de code à distance, a été ajoutée le 1er avril. Gladinet CentreStack et Triofox [CVE-2025-30406](https://nvd.nist.gov/vuln/detail/CVE-2025-30406), clé cryptographique codée en dur, a été ajoutée le 8 avril. Commvault Web Server [CVE-2025-3928](https://documentation.commvault.com/securityadvisories/CV_2025_03_1.html) a été ajoutée le 28 avril et exploitée dans des environnements Azure. Broadcom Brocade Fabric OS [CVE-2025-1976](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25602), injection de code, a été ajoutée le même jour. Le reste du catalogue d'avril comprend le noyau Linux [CVE-2024-53150](https://nvd.nist.gov/vuln/detail/CVE-2024-53150) et [CVE-2024-53197](https://nvd.nist.gov/vuln/detail/CVE-2024-53197), l'injection de commande SonicWall SMA100 [CVE-2021-20035](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2021-0022) et Qualitia Active! Mail [CVE-2025-42599](https://nvd.nist.gov/vuln/detail/CVE-2025-42599).

## Fuites majeures, ransomwares et menaces

### Marks & Spencer

Fin avril, Marks & Spencer a subi une forte perturbation des paiements sans contact, du click-and-collect et des commandes en ligne. La campagne est attribuée à Scattered Spider et au ransomware DragonForce. La perte de bénéfice d'exploitation a ensuite été estimée à environ 300 millions de livres.

### SK Telecom

Le premier opérateur mobile sud-coréen a confirmé une intrusion majeure exposant les données d'authentification USIM de l'ensemble de sa base clients, de l'ordre de 23 millions d'abonnés et au-delà.

### Yale New Haven Health et DaVita

Yale New Haven Health a indiqué le 23 avril que les données personnelles et médicales de 5,5 millions de patients avaient été compromises après une intrusion le 8 mars. DaVita, grand prestataire américain de dialyse, a été touché en avril par le ransomware Interlock. L'exploitation a été perturbée et 1,5 To de données ont été dérobés.

### VeriSource, Hertz, RansomHub et 4chan

L'administrateur d'avantages sociaux VeriSource a notifié 4 millions de personnes, dans des divulgations datées du 14 au 17 avril, d'une fuite de février 2024. Hertz a commencé à notifier les clients touchés par la campagne Cl0p contre le zero-day Cleo. RansomHub, alors un ransomware-as-a-service dominant, est passé hors ligne après le 1er avril au cours d'un conflit interne avec DragonForce. Qilin est passé en tête des revendications mondiales, avec 67 à 74 victimes revendiquées en avril. Le même mois, l'opération Soyclipse a compromis 4chan et exposé des outils d'administration, des informations sur le personnel et le code source PHP.

## Priorités pour les défenseurs

1. **Traiter SAP NetWeaver exposé comme un correctif d'urgence.** CVE-2025-31324 est un téléversement non authentifié menant à l'exécution de code, et la CISA la relie à des ransomwares connus. Appliquer la note SAP 3594142 et chercher des webshells sur les systèmes Visual Composer joignables depuis Internet. Les parcs SAP sont courants dans les entreprises françaises et européennes : c'est la classe d'application métier exposée que le CERT-FR et l'ANSSI attendent de voir corrigée ou isolée tout de suite.

2. **Corriger les VPN Ivanti avec les consignes CISA.** CVE-2025-22457 touche Connect Secure, Policy Secure et les passerelles ZTA avant authentification. UNC5221 et des affiliés ransomware s'en sont servis pour du malware persistant. Les VPN de bordure restent une priorité durable du CERT-FR : si l'équipement est le chemin d'accès distant, il est aussi le chemin d'intrusion.

3. **Fermer l'usurpation d'administrateur CrushFTP.** CVE-2025-31161 (aussi suivie comme CVE-2025-2825) permet à un attaquant non authentifié d'usurper un administrateur, et une preuve de concept publique a accéléré l'exploitation. Corriger via la note CrushFTP et revoir les comptes administrateurs créés autour du 7 avril.

4. **Déployer les correctifs CLFS et Apple, et surveiller l'hameçonnage NTLM.** CVE-2025-29824 a donné SYSTEM à Storm-2460 via le pilote CLFS. CVE-2025-24054 fait fuir des condensats NTLMv2 par hameçonnage. CVE-2025-31200 et CVE-2025-31201 ont été enchaînées contre iOS et macOS dans des attaques extrêmement sophistiquées. Les enseignes qui observent la panne de Marks & Spencer peuvent aussi répéter la reprise des paiements sans contact, du click-and-collect et des commandes en ligne, tombés ensemble dans cette campagne Scattered Spider / DragonForce.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Note SAP 3594142 (CVE-2025-31324)](https://me.sap.com/notes/3594142)
- [Consignes de mitigation CISA pour CVE-2025-22457](https://www.cisa.gov/cisa-mitigation-instructions-cve-2025-22457)
- [Note de mise à jour CrushFTP (CVE-2025-31161)](https://www.crushftp.com/crush11wiki/Wiki.jsp?page=Update)
- [Microsoft CVE-2025-29824](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-29824)
- [Microsoft CVE-2025-24054](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-24054)
- [Apple : CVE-2025-31200 et CVE-2025-31201](https://support.apple.com/en-us/122282)
- [Liste Apache Tomcat (CVE-2025-24813)](https://lists.apache.org/thread/j5fkjv2k477os90nczf2v9l61fb0kkgq)
- [Avis Commvault CV_2025_03_1 (CVE-2025-3928)](https://documentation.commvault.com/securityadvisories/CV_2025_03_1.html)
- [CM Alliance — avril 2025](https://www.cm-alliance.com/cybersecurity-blog/april-2025-major-cyber-attacks-ransomware-attacks-and-data-breaches)
- [SOCRadar — avril 2025](https://socradar.io/blog/major-cyber-attacks-in-review-april-2025/)
- [Comparitech — tour d'horizon ransomware, avril 2025](https://www.comparitech.com/news/ransomware-roundup-april-2025/)
- [Cyble — Qilin en tête en avril 2025](https://cyble.com/blog/qilin-tops-april-2025-ransomware-report/)
