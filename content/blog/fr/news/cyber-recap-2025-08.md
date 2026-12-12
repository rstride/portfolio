---
id: "NEWS-2025-08"
title: "Veille cybersécurité — Août 2025 : Bouygues Telecom, Auchan, Salesloft et WinRAR"
seoTitle: "Veille cyber août 2025 : Bouygues & WinRAR"
excerpt: "Veille cyber août 2025 : 15 KEV CISA, WinRAR CVE-2025-8088, Citrix CVE-2025-7775, Salesloft Drift, Bouygues Telecom (6,4 M d'IBAN) et Auchan France."
seoDescription: "Veille cyber août 2025 : 15 KEV CISA, WinRAR CVE-2025-8088, Citrix CVE-2025-7775, Salesloft Drift, Bouygues Telecom (6,4 M d'IBAN) et Auchan France."
date: "2025-08-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-8088", "CVE-2025-7775", "BOUYGUES", "SALESFORCE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Août 2025 a totalisé 15 ajouts KEV CISA, dont WinRAR CVE-2025-8088, Citrix NetScaler CVE-2025-7775, Apple ImageIO CVE-2025-43300 et Git CVE-2025-48384. En France, Bouygues Telecom (6,4 M de clients et IBAN) et Auchan ont été touchés, parallèlement à la vague CRM Salesloft Drift / ShinyHunters.

## Vulnérabilités critiques et KEV

La CISA a ajouté 15 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en août 2025. Une seule est liée à des campagnes de ransomware connues : la traversée de chemin WinRAR [CVE-2025-8088](https://nvd.nist.gov/vuln/detail/CVE-2025-8088), ajoutée le 12 août.

### WinRAR

[CVE-2025-8088](https://nvd.nist.gov/vuln/detail/CVE-2025-8088) est une traversée de répertoire dans des archives malveillantes. Le code s'exécute à l'extraction. Elle a servi dans l'espionnage et dans la cybercriminalité, et la CISA la marque comme utilisée par des ransomwares connus. Le NVD enregistre l'entrée du catalogue.

### Citrix NetScaler, troisième zero-day de l'été

[CVE-2025-7775](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX694938) a été ajoutée le 26 août. C'est un dépassement mémoire critique et non authentifié sur NetScaler ADC et Gateway, exploité dans la nature. C'est la troisième crise zero-day NetScaler majeure de l'été 2025, après CVE-2025-6543 en juin et CVE-2025-5777 en juillet. Citrix la documente dans CTX694938.

Le 25 août, le catalogue a aussi reçu Citrix Session Recording [CVE-2024-8068](https://support.citrix.com/external/article/691941/citrix-session-recording-security-bullet.html) (gestion des privilèges incorrecte) et [CVE-2024-8069](https://support.citrix.com/external/article/691941/citrix-session-recording-security-bullet.html) (désérialisation de données non fiables).

### Apple ImageIO et Git

[CVE-2025-43300](https://support.apple.com/en-us/124925) a été ajoutée le 21 août. C'est une écriture hors limites ImageIO déclenchée par un fichier image malveillant, exploitée dans des attaques ciblées extrêmement sophistiquées sur iOS, iPadOS et macOS.

[CVE-2025-48384](https://github.com/git/git/security/advisories/GHSA-vwqx-4fm8-6qc9) a été ajoutée le 25 août. C'est un suivi de lien dans la gestion par Git de la configuration et des sous-modules, qui permet une exécution de code à distance quand quelqu'un clone un dépôt malveillant. L'avis Git est GHSA-vwqx-4fm8-6qc9.

### N-able N-Central et les autres KEV d'août

[CVE-2025-8875](https://status.n-able.com/2025/08/13/announcing-the-ga-of-n-central-2025-3-1/) (désérialisation non sûre) et [CVE-2025-8876](https://status.n-able.com/2025/08/13/announcing-the-ga-of-n-central-2025-3-1/) (injection de commande) ont été ajoutées le 13 août. Les deux ont été exploitées contre des serveurs N-able N-Central utilisés par des prestataires de services managés pour la supervision et l'administration à distance.

L'injection de commande Trend Micro Apex One [CVE-2025-54948](https://success.trendmicro.com/en-US/solution/KA-0020652) a été ajoutée le 18 août. Le contournement d'authentification Sangoma FreePBX [CVE-2025-57819](https://github.com/FreePBX/security-reporting/security/advisories/GHSA-m42g-xg4c-5f3h) a été ajouté le 29 août.

## Fuites majeures, ransomwares et menaces

### Salesloft Drift, ShinyHunters et Salesforce

Pendant août, des acteurs ont volé des jetons OAuth et ont abusé d'applications connectées Salesforce approuvées par ingénierie sociale. Ils ont exporté en masse des données CRM d'entreprise et ont cherché des secrets AWS et Snowflake enfouis dans ces enregistrements. La vague a atteint des centaines d'entreprises. Les divulgations confirmées dans le mois comprennent Google les 5 et 6 août (une instance Salesforce SMB d'entreprise), Workday le 18 août, et TransUnion le 28 août (plus de 4,4 millions de clients).

### Bouygues Telecom

Les 7 et 8 août, l'opérateur français Bouygues Telecom a confirmé une cyberattaque exposant des informations personnelles — noms, coordonnées et IBAN — de 6,4 millions de clients.

### Auchan France

Le 25 août, l'enseigne Auchan France a confirmé une deuxième cyberattaque en moins d'un an. Elle a compromis les données de comptes de fidélité de centaines de milliers de clients.

### Bureau du procureur général de Pennsylvanie

Le bureau du procureur général de Pennsylvanie a subi une panne majeure et une fuite de données revendiquée par INC Ransom.

## Priorités pour les défenseurs

1. **Mettre à jour WinRAR sur les postes.** CVE-2025-8088 est la KEV du mois liée au ransomware, et l'extraction d'une archive malveillante suffit à exécuter du code. Elle est en dehors du canal de correctifs du système d'exploitation : les responsables de postes doivent la déployer exprès. Pour les parcs français et européens, les outils d'archivage entrent dans le même contrôle des logiciels clients que le CERT-FR attend pour tout ce qui est largement installé.

2. **Corriger NetScaler encore une fois, Session Recording compris.** CVE-2025-7775 est un dépassement mémoire non authentifié, le troisième zero-day NetScaler de l'été après CVE-2025-6543 et CVE-2025-5777. CVE-2024-8068 et CVE-2024-8069 sur Session Recording ont rejoint le catalogue la veille. Une passerelle mise à jour en juin ou en juillet a encore besoin de l'avis d'août, CTX694938.

3. **Mettre à jour Git avant tout clone d'un dépôt non fiable.** CVE-2025-48384 suit des liens dans la configuration et les sous-modules et mène à l'exécution de code au clone. Les portables de développeurs sont dans le périmètre, pas seulement les serveurs. Apple CVE-2025-43300, déclenchée par une image malveillante sur iOS, iPadOS et macOS, entre dans la même vague postes.

4. **Traiter les serveurs d'administration à distance des MSP comme un multiplicateur, et les divulgations françaises comme des événements de fraude client.** CVE-2025-8875 et CVE-2025-8876 sur N-Central ont été exploitées sur des serveurs RMM de MSP ; une console compromise, ce sont tous les clients derrière. Apex One CVE-2025-54948 et FreePBX CVE-2025-57819 sont les autres produits d'administration ajoutés ce mois-ci. En France, Bouygues Telecom a exposé les IBAN de 6,4 millions de clients : la surveillance de la fraude au paiement et l'information des clients sont la réponse. Les comptes de fidélité d'Auchan ont de nouveau été touchés en moins d'un an. Les clients Salesforce peuvent revoir les applications connectées et les jetons OAuth, et chercher dans les champs CRM des secrets AWS et Snowflake : c'est ce qu'a fait la vague Salesloft Drift et ShinyHunters sur des centaines d'entreprises.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [NVD : WinRAR CVE-2025-8088](https://nvd.nist.gov/vuln/detail/CVE-2025-8088)
- [Citrix CTX694938 (CVE-2025-7775)](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX694938)
- [Bulletin Citrix Session Recording (CVE-2024-8068 et CVE-2024-8069)](https://support.citrix.com/external/article/691941/citrix-session-recording-security-bullet.html)
- [Apple : CVE-2025-43300](https://support.apple.com/en-us/124925)
- [Avis Git GHSA-vwqx-4fm8-6qc9 (CVE-2025-48384)](https://github.com/git/git/security/advisories/GHSA-vwqx-4fm8-6qc9)
- [N-able N-central 2025.3.1 (CVE-2025-8875 et CVE-2025-8876)](https://status.n-able.com/2025/08/13/announcing-the-ga-of-n-central-2025-3-1/)
- [Trend Micro Apex One KA-0020652 (CVE-2025-54948)](https://success.trendmicro.com/en-US/solution/KA-0020652)
- [Avis FreePBX GHSA-m42g-xg4c-5f3h (CVE-2025-57819)](https://github.com/FreePBX/security-reporting/security/advisories/GHSA-m42g-xg4c-5f3h)
- [SecurityWeek — campagne de vol Salesforce](https://www.securityweek.com/hundreds-of-salesforce-customers-hit-by-widespread-data-theft-campaign)
- [SecurityWeek — divulgation Salesforce de Google](https://www.securityweek.com/google-discloses-salesforce-hack/)
- [Dark Reading — TransUnion](https://www.darkreading.com/cyberattacks-data-breaches/hackers-transunion-customer-data)
- [SecurityWeek — Bouygues Telecom](https://www.securityweek.com/french-telecom-firm-bouygues-says-data-breach-affects-6-4m-customers/)
- [TechCrunch — Bouygues Telecom](https://techcrunch.com/2025/08/07/data-breach-at-french-telecom-giant-bouygues-affects-millions-of-customers/)
- [CM Alliance — août 2025](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-ransomware-attacks-and-data-breaches-august-2025)
