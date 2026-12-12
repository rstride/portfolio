---
id: "NEWS-2025-11"
title: "Veille cybersécurité — Novembre 2025 : FortiWeb, WatchGuard et vague Cl0p EBS"
seoTitle: "Veille cyber nov 2025 : FortiWeb & Cl0p"
seoDescription: "Veille cyber novembre 2025 : 11 KEV CISA, FortiWeb CVE-2025-64446, Windows CVE-2025-62215, WatchGuard CVE-2025-9242, vague Cl0p EBS et DoorDash."
excerpt: "Veille cyber novembre 2025 : 11 KEV CISA, FortiWeb CVE-2025-64446, Windows CVE-2025-62215, WatchGuard CVE-2025-9242, vague Cl0p EBS et DoorDash."
date: "2025-11-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-64446", "CVE-2025-62215", "FORTINET", "CL0P"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Novembre 2025 a enregistré 11 ajouts KEV CISA, marqués par Fortinet FortiWeb (CVE-2025-64446 et CVE-2025-58034), Windows Kernel CVE-2025-62215 et WatchGuard CVE-2025-9242. Côté victimes : vague Cl0p Oracle EBS (Washington Post, Logitech, Allianz UK), Checkout.com, DoorDash et Princeton.

## Vulnérabilités critiques et KEV

La CISA a ajouté 11 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en novembre 2025. Aucune des onze n'est marquée pour un usage rançongiciel connu. La pression du mois porte sur des équipements exposés et un bug du noyau Windows, pas sur une nouvelle ligne KEV de rançongiciel.

### Fortinet FortiWeb

[CVE-2025-64446](https://www.fortiguard.com/psirt/FG-IR-25-910) est un path traversal dans FortiWeb, ajouté le 14 novembre. [CVE-2025-58034](https://fortiguard.fortinet.com/psirt/FG-IR-25-513) est une injection de commande système sur le même produit, ajoutée le 18 novembre. Les deux ont été exploitées contre des pare-feu applicatifs FortiWeb joignables depuis Internet. Un WAF est censé être le contrôle devant l'application. Quand le WAF lui-même accepte un path traversal et une injection de commande, il devient le point d'accès initial. Corriger les deux CVE : ne fermer que celle qui a fait la une laisse la seconde porte ouverte.

### Noyau Windows et Patch Tuesday de novembre

[CVE-2025-62215](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-62215) est une condition de course dans le noyau Windows, une élévation locale, ajoutée au KEV le 12 novembre et corrigée dans le Patch Tuesday du mois. Les mêmes mises à jour traitent aussi l'exécution de code à distance GDI+ CVE-2025-60724, notée CVSS 9,8. Cette faille GDI+ ne figure pas dans les ajouts KEV de novembre. Elle reste un correctif critique de la même livraison, à suivre à part de la course noyau exploitée.

### WatchGuard, Oracle Fusion, et le reste de la liste

[CVE-2025-9242](https://www.watchguard.com/wgrd-psirt/advisory/wgsa-2025-00015) est une écriture hors limites sur WatchGuard Firebox, ajoutée le 12 novembre. [CVE-2025-61757](https://www.oracle.com/security-alerts/cpuoct2025.html) est une authentification manquante sur une fonction critique d'Oracle Fusion Middleware, ajoutée le 21 novembre. L'alerte Oracle citée est le Critical Patch Update d'octobre ; la date KEV est en novembre. Le travail consiste à vérifier que le CPU d'octobre est bien installé, pas à attendre un numéro de correctif de novembre.

La confusion de type V8 [CVE-2025-13223](https://chromereleases.googleblog.com/2025/11/stable-channel-update-for-desktop_17.html) est ajoutée le 19 novembre. Gladinet CentreStack et Triofox CVE-2025-11371 (fichiers accessibles à des tiers) entre le 4 novembre, et le contrôle d'accès incorrect Triofox CVE-2025-12480 le 12 novembre. L'écriture hors limites Samsung CVE-2025-21042 est ajoutée le 10 novembre, l'injection de commande CWP Control Web Panel CVE-2025-48703 le 4 novembre, et le XSS OpenPLC ScadaBR CVE-2021-26829 le 28 novembre.

## Fuites, rançongiciels et menaces

L'extorsion Cl0p sur Oracle E-Business Suite, appuyée sur CVE-2025-61882, continue de produire des victimes nommées en novembre : The Washington Post, Logitech, Allianz UK et GlobalLogic. Les décomptes revendiqués du mois placent Cl0p à 94, Qilin à 107 et Akira à 100. Ce sont des revendications, et elles se présentent comme telles.

Le volume de rançongiciels reste élevé. Comparitech enregistre 659 attaques, dont 38 confirmées, et Check Point suit 727 revendications de double extorsion dans le monde. Ensemble, ces deux décomptes forment la fourchette signalée de 659 à 727, en hausse de 22 % sur un an.

Checkout.com a divulgué une intrusion ShinyHunters sur un stockage cloud hérité qui n'avait pas été décommissionné. Environ 25 % des marchands actuels sont concernés. L'entreprise indique que les cartes de paiement et les fonds n'ont pas été exposés. La leçon est le cycle de vie, pas une nouvelle classe de bug de paiement : un système « plus utilisé » reste dans le périmètre tant qu'il existe.

DoorDash a confirmé le vol de données de contact clients par ingénierie sociale d'un employé, avec un impact aux États-Unis, au Canada, en Australie et en Nouvelle-Zélande. Les sources du mois ne donnent pas de volume. Princeton a divulgué une intrusion de 24 heures sur sa base Advancement. Le 18 novembre, le bureau du procureur général de Pennsylvanie confirme l'exposition de données personnelles, de numéros de sécurité sociale et d'informations médicales après l'attaque INC Ransom d'août. Les attaquants avaient revendiqué 5,7 To, et l'incident est relié à Citrix Bleed 2. Le dossier de novembre n'attache pas de numéro CVE à cette référence Citrix.

## Priorités pour les défenseurs

Les FortiWeb exposés sur Internet prennent CVE-2025-64446 et CVE-2025-58034, puis une vérification que l'interface d'administration n'est pas joignable par tous. Pour une équipe en France ou dans l'UE, un pare-feu ou un WAF au catalogue KEV est le cas où CERT-FR et l'ANSSI font passer le correctif devant la file de changements habituelle : correctif éditeur, puis exposition, puis traces d'accès antérieur.

WatchGuard Firebox CVE-2025-9242 est la même classe d'équipement de bord. Il se corrige dans la même fenêtre que FortiWeb, pas dans un « mois pare-feu » ultérieur. Oracle Fusion Middleware CVE-2025-61757 veut dire vérifier que le CPU d'octobre est déployé sur chaque nœud Fusion, y compris ceux censés être internes.

Les parcs Windows prennent CVE-2025-62215 avec la cumulative de novembre, et suivent CVE-2025-60724 comme correctif GDI+ CVSS 9,8 de la même livraison, même s'il n'est pas une ligne KEV de novembre. Gladinet CentreStack et Triofox (CVE-2025-11371, CVE-2025-12480) et CWP CVE-2025-48703 rejoignent la liste des services externes s'ils sont publiés.

Côté incidents, un client Oracle EBS corrigé en octobre doit encore savoir si Cl0p l'a listé en novembre. Les nouveaux noms sont The Washington Post, Logitech, Allianz UK et GlobalLogic. Checkout.com rappelle qu'il faut supprimer, pas seulement débrancher, un stockage cloud hérité. DoorDash est un chemin d'ingénierie sociale au support : le vol de contacts n'a pas exigé de CVE.

## Sources

- [Catalogue CISA des vulnérabilités exploitées](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Fortinet FG-IR-25-910, FortiWeb CVE-2025-64446](https://www.fortiguard.com/psirt/FG-IR-25-910)
- [Fortinet FG-IR-25-513, FortiWeb CVE-2025-58034](https://fortiguard.fortinet.com/psirt/FG-IR-25-513)
- [Microsoft CVE-2025-62215](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-62215)
- [WatchGuard WGSA-2025-00015, CVE-2025-9242](https://www.watchguard.com/wgrd-psirt/advisory/wgsa-2025-00015)
- [Oracle Critical Patch Update d'octobre 2025, CVE-2025-61757](https://www.oracle.com/security-alerts/cpuoct2025.html)
- [Mise à jour Chrome stable, 17 novembre 2025](https://chromereleases.googleblog.com/2025/11/stable-channel-update-for-desktop_17.html)
- [Check Point Research, rapport du 17 novembre 2025](https://research.checkpoint.com/2025/17th-november-threat-intelligence-report/)
- [Check Point, attaques mondiales de novembre 2025](https://blog.checkpoint.com/research/global-cyber-attacks-increase-in-november-2025-driven-by-ransomware-surge-and-genai-risks/)
- [Comparitech, bilan rançongiciel de novembre 2025](https://www.comparitech.com/news/ransomware-roundup-november-2025/)
