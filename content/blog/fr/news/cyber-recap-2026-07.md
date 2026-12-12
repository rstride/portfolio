---
id: "NEWS-2026-07"
title: "Veille cybersécurité — Juillet 2026 : SharePoint, SonicWall SMA1000 et Fairlife"
seoTitle: "Veille cyber juil 2026 : SharePoint, SMA1000"
excerpt: "Veille cyber juillet 2026 : 26 KEV CISA, SharePoint CVE-2026-45659, SonicWall SMA1000, Cisco FMC, arrêt Coca-Cola Fairlife, Paidwork et DentaQuest."
seoDescription: "Veille cyber juillet 2026 : 26 KEV CISA, SharePoint CVE-2026-45659, SonicWall SMA1000, Cisco FMC, arrêt Coca-Cola Fairlife, Paidwork et DentaQuest."
date: "2026-07-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2026-45659", "CVE-2026-15409", "CVE-2026-20316", "SONICWALL"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Juillet 2026 a totalisé 26 ajouts KEV CISA, marqués par SharePoint CVE-2026-45659, les zero-days SonicWall SMA1000 (CVE-2026-15409/15410) et Cisco FMC CVE-2026-20316. Incidents notables : arrêt d'usine chez Coca-Cola Fairlife, fuites Suno/Paidwork (78 M) et DentaQuest (23 M).

## Vulnérabilités critiques et KEV

La CISA a ajouté **26** vulnérabilités en juillet 2026. **Quatre** sont liées à des campagnes de rançongiciel connues, et elles se regroupent sur trois produits que les entreprises savent déjà inventorier : SharePoint, les appliances VPN SSL SonicWall, et la gestion des pare-feu Cisco.

- **CVE-2026-45659**, désérialisation Microsoft SharePoint Server (1er juillet, usage rançongiciel connu). [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-45659).
- **CVE-2026-15409**, falsification de requête côté serveur sur SonicWall SMA1000, et **CVE-2026-15410**, injection de code sur SMA1000 (tous deux le 14 juillet, tous deux liés au rançongiciel). Le dossier les décrit comme une chaîne. [SNWLID-2026-0008](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0008).
- **CVE-2026-20316**, mot de passe codé en dur sur Cisco Secure Firewall Management Center (29 juillet, usage rançongiciel connu). [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc-static-cred-BET3Cjh). Mars avait déjà placé la désérialisation FMC **CVE-2026-20131** sur la liste KEV rançongiciel. Juillet ajoute un secret statique sur le même plan de management. Corriger les deux, et considérer que tout FMC joignable depuis Internet sur l’une ou l’autre fenêtre exige une rotation d’identifiants, pas seulement une mise à jour de paquet.

La pile identité et collaboration de Microsoft a ajouté deux entrées de juillet qui ne sont pas marquées rançongiciel mais collent à la faille SharePoint : granularité insuffisante du contrôle d’accès sur Active Directory Federation Services **CVE-2026-56155** (14 juillet), et absence d’authentification sur une fonction critique de SharePoint Server **CVE-2026-56164** (14 juillet). Plus tard dans le mois, la désérialisation SharePoint est revenue avec **CVE-2026-58644** (16 juillet) et **CVE-2026-50522** (22 juillet).

KEV IA et applications métier de la même fenêtre : contournement d’autorisation Langflow **CVE-2026-55255** (7 juillet), gestion de privilèges incorrecte Oracle E-Business Suite **CVE-2026-46817** (15 juillet), et traversée de chemin Adobe ColdFusion **CVE-2026-48282** (7 juillet). Un groupe de failles d’envoi de fichiers et de contrôle d’accès sur des extensions Joomla est arrivé ensemble : **CVE-2026-48908**, **CVE-2026-56290**, **CVE-2026-48939** et **CVE-2026-56291**. WordPress Core a ajouté l’injection SQL **CVE-2026-60137** et un conflit d’interprétation **CVE-2026-63030** (21 juillet). L’injection de commandes FortiSandbox est arrivée en **CVE-2026-25089** et **CVE-2026-39808** (16 juillet), et l’exposition d’informations FortiOS **CVE-2025-68686** le 27 juillet.

## Fuites, rançongiciels et menaces

Une attaque par rançongiciel a imposé l’arrêt de toute la production américaine de **Coca-Cola Fairlife**, la filiale laitière. C’est un effet sur l’outil de production, pas seulement un titre de vol de données : l’usine s’est arrêtée. Le plan de reprise d’un site agroalimentaire comparable doit dire combien de temps la production peut rester à l’arrêt pendant que l’identité, les sauvegardes et le réseau d’usine sont reconstruits.

**Suno** et **Paidwork** ont exposé ensemble **78 millions** de comptes utilisateurs. **DentaQuest** a été la divulgation santé du mois, avec jusqu’à **23 millions** de personnes potentiellement concernées, l’une des plus grandes expositions santé de 2026 dans le dossier vérifié. Juin avait déjà nommé DentaQuest sans chiffre ; le décompte appartient à cette divulgation de juillet.

**Medtronic** et l’opérateur télécom néerlandais **Odido** ferment la liste des incidents nommés. Odido est le cas télécom européen. Aucun décompte séparé de victimes pour l’un ou l’autre ne figure dans le dossier utilisé ici.

## Priorités pour les défenseurs

- Corriger d’abord les quatre CVE liés au rançongiciel : SharePoint **CVE-2026-45659**, la paire SMA1000 **CVE-2026-15409** et **CVE-2026-15410**, et Cisco FMC **CVE-2026-20316**. Sur FMC, faire tourner les identifiants après le retrait du mot de passe codé en dur. Un correctif qui laisse l’ancien secret statique dans une image de sauvegarde ne termine pas le travail.
- Traiter SharePoint et AD FS comme un seul système d’identité pour les ajouts du 14 juillet. **CVE-2026-56164** est une authentification manquante, **CVE-2026-56155** un contrôle d’accès trop large, et **CVE-2026-45659** une désérialisation déjà liée au rançongiciel. Confirmer quelles fermes sont exposées sur Internet, puis quelles fermes internes portent encore le même build.
- ColdFusion, Oracle E-Business Suite, WordPress et le jeu d’extensions Joomla sont la traîne contenu et ERP. Donner à chacun un propriétaire nommé. Une faille d’envoi de fichier dans une extension Joomla devient une exécution de code dès qu’un compte auteur, ou un contrôle d’authentification manquant, peut déposer un fichier.
- Pour les lecteurs en France et dans l’UE, Odido est le rappel télécom de proximité et Fairlife le rappel d’arrêt de production. Les priorités du CERT-FR et de l’ANSSI se posent clairement sur ce mois : appliances VPN (SMA1000), fédération (AD FS), et capacité à continuer d’opérer quand l’identité est indisponible. Les équipes santé peuvent utiliser le plafond DentaQuest, jusqu’à 23 millions de personnes, comme ordre de grandeur pour leurs propres procédures de notification.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Microsoft, CVE-2026-45659](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-45659)
- [SonicWall SNWLID-2026-0008](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0008)
- [Cisco, CVE-2026-20316](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc-static-cred-BET3Cjh)
- [Microsoft, CVE-2026-56155](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-56155)
- [Microsoft, CVE-2026-56164](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-56164)
- [Langflow, GHSA-qrpv-q767-xqq2](https://github.com/langflow-ai/langflow/security/advisories/GHSA-qrpv-q767-xqq2)
- [Adobe ColdFusion APSB26-68](https://helpx.adobe.com/security/products/coldfusion/apsb26-68.html)
- [Oracle CPU, mai 2026](https://www.oracle.com/security-alerts/cspumay2026.html)
- [CM Alliance — juillet 2026](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-in-july-2026)
- [Strobes — fuites de juillet 2026](https://strobes.co/blog/top-8-data-breaches-july-2026/)
- [FireCompass — 13-19 juillet 2026](https://firecompass.com/cyber-threats-breaches-report-13-19-jul-2026/)
