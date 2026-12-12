---
id: "NEWS-2026-11"
title: "Veille cybersécurité — Novembre 2026 : 44 KEV CISA et record de 1 123 ransomwares"
seoTitle: "Veille cyber nov 2026 : 44 KEV & record RW"
excerpt: "Veille cyber novembre 2026 : record de 44 KEV CISA et 1 123 attaques ransomware (n0n n°1), WordPress, SonicWall, OpenSSH, 1Password et Todoist."
seoDescription: "Veille cyber novembre 2026 : record de 44 KEV CISA et 1 123 attaques ransomware (n0n n°1), WordPress, SonicWall, OpenSSH, 1Password et Todoist."
date: "2026-11-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "RANSOMWARE", "WORDPRESS", "SONICWALL", "OPENSSH"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Novembre 2026 a battu tous les records de la série avec 44 ajouts KEV CISA et 1 122 à 1 123 attaques ransomware menées par n0n. Correctifs critiques sur WordPress Core, SonicWall SSLVPN, OpenSSH et Synology DSM, parallèlement aux incidents 1Password, Todoist, Optimizely, PLAID KARTE/ZOZO et SAP.

## Vulnérabilités critiques et KEV

La CISA a ajouté **44** vulnérabilités en novembre 2026, le plus haut décompte mensuel de cette série de veilles. **Une** est liée à un usage rançongiciel connu : **Synology DiskStation Manager CVE-2024-10441** (ajout le 18 novembre), encodage ou échappement de sortie incorrect. [Synology SA_24_20](https://www.synology.com/zh-tw/security/advisory/Synology_SA_24_20). L’année du CVE est 2024. Le signal d’exploitation est novembre 2026. Un NAS « déjà corrigé l’an dernier » a besoin d’un contrôle de version contre cet avis, pas d’un souvenir de la date de publication de l’identifiant.

Les autres têtes de liste sont actuelles et très répandues :

- **WordPress Core CVE-2026-119977** (3 novembre), une course time-of-check time-of-use. [WordPress 7.1.4](https://wordpress.org/news/2026/10/wordpress-7-1-4). Les failles PHP2Shell d’octobre étaient dans le runtime. Celle-ci est dans le cœur. Les deux peuvent coexister sur le même hôte.
- **SonicWall SonicOS SSLVPN CVE-2026-19868** (6 novembre), usage d’une authentification à facteur unique. [SNWLID-2026-0014](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0014). Un VPN qui accepte un seul facteur est un problème de support et de bourrage d’identifiants avec un réseau derrière. Juillet et septembre avaient déjà mis des chaînes SMA1000 au KEV ; ici c’est le produit SSLVPN SonicOS.
- **OpenSSH CVE-2026-123158** (9 novembre), code d’état ou valeur de retour inattendu. [Notes de version OpenSSH](https://www.openssh.org/releasenotes.html). SSH est le plan de management de tout ce qui n’est pas un domaine Windows. Corriger d’abord les bastions exposés, puis les appliances qui embarquent OpenSSH et n’apparaissent pas dans un rapport de paquets Linux.

Passerelles et clients d’entreprise de la même semaine, ajoutés le 10 novembre sauf mention :

- contournement d’authentification Barracuda Email Security Gateway **CVE-2026-116606** et injection de commandes **CVE-2026-111560** (la seconde est cataloguée sur plusieurs produits Barracuda). [Barracuda](https://trust.barracuda.com/security/pre-authentication-authorization-bypass-command-injection) ;
- Microsoft Outlook **CVE-2026-124194**, absence d’interaction utilisateur pour une action potentiellement dangereuse. [Microsoft](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-124194) ;
- use-after-free Google Chromium **CVE-2026-125350**. [Canal stable Chrome](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html) ;
- entité externe XML Cisco BroadWorks **CVE-2026-20320**. [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-bworks-xxe-uwUd7CEt).

Également nommés dans les têtes de KEV du mois : autorisation incorrecte IBM Aspera Faspex **CVE-2026-123218** (9 novembre), injection de code SignalWire FreeSwitch **CVE-2026-116779** (9 novembre), et authentification incorrecte GPUStack **CVE-2026-102895** (9 novembre). Lignes plus tardives qui appartiennent à une file d’entreprise : contournement d’authentification VMware vCenter **CVE-2026-123890** (20 novembre), identifiants codés en dur Cisco Expressway **CVE-2026-76466** (20 novembre), SAP NetWeaver **CVE-2025-42884** (20 novembre, neutralisation incorrecte d’éléments spéciaux dans une logique de requête), exécution de code à distance Drupal Core **CVE-2026-132165** (24 novembre), Optimizely Web Experimentation **CVE-2026-132224** (24 novembre, contrôle externe de données d’état critiques), et LiteLLM **CVE-2026-40217** (18 novembre).

## Fuites, rançongiciels et menaces

Novembre a établi le plus haut volume mensuel de rançongiciel jamais enregistré. Comparitech a compté **1 122** attaques. Check Point Research en a compté **1 123**. Les deux décrivent plus de **37 attaques par jour**. **n0n** a pris la première place mondiale, dans un mois que Check Point relie aussi à la montée du risque lié à l’IA générative. Deux compteurs, à une attaque près, sont assez proches pour traiter le même record. Ils n’autorisent pas à publier un troisième chiffre mélangé.

La vague d’identifiants a touché des outils auxquels on confie tout le reste. **1Password** a divulgué un incident parti d’un compte GitHub d’employé détourné. **Todoist** a subi un vol d’identifiant de dépôt de code. **SAP** a fait face à des jetons d’employés volés, signalés, en parallèle de l’exploitation d’une faille NetWeaver non corrigée. La ligne KEV NetWeaver de ce mois est **CVE-2025-42884**. Le récit de l’intrusion n’imprime pas cet identifiant à côté de la phrase sur la faille non corrigée ; cette veille n’affirme donc pas qu’il s’agit du même bug. Corriger le KEV. Enquêter sur le vol de jetons comme incident distinct.

Côté chaîne web, **Optimizely** avait une faille de parcours d’inscription permettant une injection dans un script de confiance. La CISA a ajouté **CVE-2026-132224** le 24 novembre ; le rapport d’incident de l’éditeur est l’avis de référence. **PLAID KARTE** et **ZOZO** ont été touchés via une vulnérabilité de route publique qui a exposé des dossiers clients. Le dossier source ne donne pas de décompte séparé pour cette exposition.

## Priorités pour les défenseurs

- Ordonner la semaine ainsi : Synology **CVE-2024-10441** (le seul KEV lié au rançongiciel), SSLVPN SonicWall **CVE-2026-19868** (couper le facteur unique), OpenSSH **CVE-2026-123158** sur les bastions, WordPress **CVE-2026-119977**, puis la paire pré-authentification Barracuda. Un mois de 44 CVE est la façon dont les équipes se noient. Ces cinq sont la façon de ne pas se noyer.
- 1Password et Todoist racontent une histoire d’identifiant GitHub. L’incident du gestionnaire de mots de passe a commencé par un compte GitHub d’employé. Faire tourner les jetons qu’une identité GitHub détournée aurait pu émettre, revoir le SSO d’organisation et les clés de déploiement, et ne pas supposer que le chiffrement du coffre répond à un secret de contrôle de source volé.
- Pour SAP, séparer deux chantiers : le correctif d’urgence de NetWeaver **CVE-2025-42884**, et une enquête de vol de jetons pour les jetons d’employés signalés. Expressway **CVE-2026-76466** est un identifiant codé en dur sur une bordure de collaboration. Même règle que le bug Cisco FMC de juillet : faire tourner après le correctif.
- Les entreprises françaises et européennes qui font tourner WordPress, des NAS et SAP doivent traiter ce mois record comme un problème de séquencement CERT-FR et ANSSI. Plus de 37 attaques de rançongiciel revendiquées par jour, cela fait remonter les tests de restauration de sauvegarde à côté de la liste KEV. L’injection de script de confiance chez Optimizely est une revue de tag manager : le JavaScript tiers sur le parcours d’inscription est du code de production.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Synology SA_24_20, CVE-2024-10441](https://www.synology.com/zh-tw/security/advisory/Synology_SA_24_20)
- [WordPress 7.1.4, CVE-2026-119977](https://wordpress.org/news/2026/10/wordpress-7-1-4)
- [SonicWall SNWLID-2026-0014](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0014)
- [Notes de version OpenSSH](https://www.openssh.org/releasenotes.html)
- [Avis pré-authentification Barracuda](https://trust.barracuda.com/security/pre-authentication-authorization-bypass-command-injection)
- [Microsoft Outlook, CVE-2026-124194](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-124194)
- [Cisco BroadWorks, CVE-2026-20320](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-bworks-xxe-uwUd7CEt)
- [Bulletin SAP, CVE-2025-42884](https://support.sap.com/en/my-support/knowledge-base/security-notes-news/bulletin-2025.html)
- [Rapport d’incident Optimizely, 17 novembre 2026](https://pages.optimizely.com/rs/947-RKE-048/images/Security%20Incident%20Report%20-%20Optimizely%20Web%20Experimentation%20-%20Nov%2017%202026.pdf)
- [Broadcom vCenter, CVE-2026-123890](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39495)
- [Check Point — paysage de novembre 2026](https://blog.checkpoint.com/security/november-2026-cyber-threat-landscape-record-ransomware-rising-genai-risk-and-n0n-taking-the-top-spot/)
- [Comparitech — bilan rançongiciel de novembre 2026](https://www.comparitech.com/news/ransomware-roundup-november-2026/)
- [Vgentive — octobre et novembre 2026](https://www.vgentive.com/insights/biggest-cyber-attacks-october-november-2026)
- [CM Alliance — novembre 2026](https://www.cm-alliance.com/cybersecurity-blog/cyber-attacks-breaches-ransomware-november-2026)
