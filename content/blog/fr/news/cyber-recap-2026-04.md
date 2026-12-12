---
id: "NEWS-2026-04"
title: "Veille cybersécurité — Avril 2026 : 9 KEV ransomware, Fortinet EMS et 167 CVE MS"
seoTitle: "Veille cyber avr 2026 : 9 KEV RW & Fortinet"
excerpt: "Veille cyber avril 2026 : 31 KEV CISA (9 ransomware), Fortinet EMS CVE-2026-35616, Patch Tuesday MS de 167 CVE, Context AI/Vercel, Medtronic et ADT."
seoDescription: "Veille cyber avril 2026 : 31 KEV CISA (9 ransomware), Fortinet EMS CVE-2026-35616, Patch Tuesday MS de 167 CVE, Context AI/Vercel, Medtronic et ADT."
date: "2026-04-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2026-35616", "CVE-2026-21643", "FORTINET", "RANSOMWARE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Avril 2026 a grimpé à 31 ajouts KEV CISA dont neuf liés aux ransomwares (Defender, Exchange, cPanel, SimpleHelp, ScreenConnect). Faits marquants : Fortinet EMS CVE-2026-35616/21643, Patch Tuesday Microsoft de 167 CVE et trois zero-days Windows, Context AI/Vercel, Medtronic et ADT.

## Vulnérabilités critiques et KEV

La CISA a ajouté **31** vulnérabilités en avril 2026, dont **neuf** liées à des campagnes de rançongiciel connues. C’est la clé de tri du mois : d’abord les entrées catalogue déjà associées au rançongiciel, ensuite les failles de périmètre exploitées à grande échelle, ensuite le reste de la fenêtre.

Les neuf ajouts liés au rançongiciel :

- **CVE-2026-33825**, Microsoft Defender, contrôle d’accès insuffisamment fin (22 avril). [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-33825).
- **CVE-2025-60710**, suivi de liens Windows (13 avril). [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-60710).
- **CVE-2023-21529**, désérialisation sur Microsoft Exchange Server (13 avril). [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2023-21529).
- **CVE-2026-41940**, WebPros cPanel & WHM et WP2, absence d’authentification sur une fonction critique (30 avril). [cPanel](https://support.cpanel.net/hc/en-us/articles/40073787579671-cPanel-WHM-Security-Update-04-28-2026).
- **CVE-2024-57726** (autorisation manquante) et **CVE-2024-57728** (traversée de chemin), SimpleHelp (24 avril). [SimpleHelp](https://simple-help.com/kb---security-vulnerabilities-01-2025#security-vulnerabilities-in-simplehelp-5-5-7-and-earlier).
- **CVE-2024-1708**, traversée de chemin ConnectWise ScreenConnect (28 avril). [ConnectWise](https://www.connectwise.com/company/trust/security-bulletins/connectwise-screenconnect-23.9.8).
- **CVE-2024-27199**, traversée de chemin JetBrains TeamCity (20 avril). [JetBrains](https://www.jetbrains.com/privacy-security/issues-fixed/).
- **CVE-2023-27351**, authentification incorrecte PaperCut NG/MF (20 avril). [PaperCut](https://www.papercut.com/kb/Main/PO-1216-and-PO-1219).

**Fortinet FortiClient EMS** a été exploité à grande échelle sur deux failles. **CVE-2026-35616** (ajout le 6 avril) est un contrôle d’accès incorrect. [FG-IR-26-099](https://fortiguard.fortinet.com/psirt/FG-IR-26-099). **CVE-2026-21643** (ajout le 13 avril) est une injection SQL. [FG-IR-25-1142](https://fortiguard.fortinet.com/psirt/FG-IR-25-1142). EMS administre la flotte d’agents de poste. Une injection SQL ou un contrôle d’accès cassé à cet endroit mène vers chaque client géré, pas vers un seul poste.

Le Patch Tuesday Microsoft du 14 avril a couvert **167** CVE, dont la validation d’entrée incorrecte SharePoint Server **CVE-2026-32201** (KEV le jour même). [Microsoft](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-32201). Entre le 14 et le 17 avril, trois zero-days d’élévation de privilèges Windows, fraîchement fuités, ont été exploités. Le dossier vérifié décrit la fuite et l’exploitation ; il ne publie pas les trois identifiants CVE. Cette veille ne les invente pas. [BleepingComputer](https://www.bleepingcomputer.com/news/security/recently-leaked-windows-zero-days-now-exploited-in-attacks/).

D’autres entrées KEV d’avril changent l’exposition, pas seulement le volume de correctifs : injection de code Ivanti EPMM **CVE-2026-1340** (8 avril), validation d’entrée Apache ActiveMQ **CVE-2026-34197** (16 avril), pollution de prototype Adobe Acrobat et Reader **CVE-2026-34621** (13 avril), et use-after-free Google Dawn **CVE-2026-5281** (1er avril). La CISA a aussi ajouté trois failles Cisco Catalyst SD-WAN Manager au titre de la directive **ED 26-03** : **CVE-2026-20122** (API privilégiées), **CVE-2026-20128** (mots de passe stockés sous une forme récupérable) et **CVE-2026-20133** (exposition d’informations sensibles), toutes le 20 avril. [ED 26-03](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems).

## Fuites, rançongiciels et menaces

**Context AI / Vercel** a été l’incident développeur et cloud le plus visible du mois. Les comptes rendus le rattachent aux intégrations de plateformes d’IA et aux jetons tiers. Aucun décompte de victimes ne figure dans le dossier vérifié : la leçon utile est le chemin d’intégration. Un jeton détenu par un outil d’IA est un accès de production s’il peut appeler des API de production.

**ShinyHunters** a frappé **Medtronic** et **ADT**, prolongeant une vague d’extorsion vers les dispositifs médicaux et la sécurité résidentielle. La même fenêtre inclut des vols nord-coréens contre la finance décentralisée. Les faits vérifiés sont les cibles et le nom de l’acteur, pas un montant.

Le volume de revendications a pris le chemin inverse de mars. Comparitech a relevé **628** incidents de rançongiciel, en baisse de 22 % sur un mois, un plus bas sur six mois, alors même que l’armement du KEV s’intensifiait. Un mois plus calme sur les sites de fuite n’est pas un mois plus calme sur les vulnérabilités. Les neuf KEV liés au rançongiciel sont le meilleur signal de priorité.

## Priorités pour les défenseurs

- Trier le backlog d’avril par les neuf CVE ci-dessus, puis par les consoles exposées : FortiClient EMS, ScreenConnect, SimpleHelp, TeamCity, PaperCut, cPanel/WHM et Exchange. Les failles d’administration à distance et de gestion d’impression sont des accès initiaux, pas des sujets d’hygiène.
- Appliquer la publication Microsoft de 167 CVE, confirmer **CVE-2026-32201** sur SharePoint, et chercher des élévations de privilèges sur les hôtes Windows qui n’ont pas pu être corrigés entre le 14 et le 17 avril. Ne pas attendre une liste publique de CVE que ce dossier ne contient pas : un saut de privilèges local inattendu sur un build encore non corrigé est le signal.
- Pour Cisco SD-WAN Manager, suivre **ED 26-03** et faire tourner tout secret que **CVE-2026-20128** a pu exposer. Un mot de passe stocké de façon récupérable signifie qu’une copie disque ou une sauvegarde est une collecte d’identifiants.
- Fortinet EMS est courant dans les entreprises françaises et européennes. Pour les lecteurs du CERT-FR et de l’ANSSI, EMS, les contrôleurs SD-WAN et les outils de prise en main à distance sont la même classe d’actif : s’il administre d’autres machines, il entre dans la fenêtre d’urgence, pas dans le cycle mensuel.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CISA ED 26-03, Cisco SD-WAN](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems)
- [Fortinet FG-IR-26-099, CVE-2026-35616](https://fortiguard.fortinet.com/psirt/FG-IR-26-099)
- [Fortinet FG-IR-25-1142, CVE-2026-21643](https://fortiguard.fortinet.com/psirt/FG-IR-25-1142)
- [BleepingComputer — zero-days Windows fuités](https://www.bleepingcomputer.com/news/security/recently-leaked-windows-zero-days-now-exploited-in-attacks/)
- [Microsoft, CVE-2026-32201](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-32201)
- [Cloud Security Partners — avril 2026](https://www.cloudsecuritypartners.com/blog/this-month-in-security-april-2026)
- [SOCRadar — ShinyHunters, Medtronic et ADT](https://socradar.io/blog/april-2026-major-cyber-attacks/)
- [CM Alliance — avril 2026](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-in-april-2026)
