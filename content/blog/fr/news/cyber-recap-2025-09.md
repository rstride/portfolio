---
id: "NEWS-2025-09"
title: "Veille cybersécurité — Septembre 2025 : zero-days Cisco ASA, GoAnywhere et JLR"
seoTitle: "Veille cyber sept 2025 : Cisco ASA & JLR"
seoDescription: "Veille cyber septembre 2025 : 16 KEV CISA, Cisco ASA CVE-2025-20333 et CVE-2025-20362, GoAnywhere CVE-2025-10035, WhatsApp et arrêt de JLR."
excerpt: "Veille cyber septembre 2025 : 16 KEV CISA, Cisco ASA CVE-2025-20333 et CVE-2025-20362, GoAnywhere CVE-2025-10035, WhatsApp et arrêt de JLR."
date: "2025-09-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-20333", "CVE-2025-10035", "CISCO", "JLR"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Septembre 2025 a compté 16 ajouts KEV CISA, marqués par les zero-days Cisco ASA/FTD (CVE-2025-20333 et CVE-2025-20362), GoAnywhere MFT CVE-2025-10035 et la faille zéro-clic WhatsApp CVE-2025-55177. Côté incidents : répercussions OAuth Salesloft Drift sur 760 organisations et arrêt de production chez Jaguar Land Rover.

## Vulnérabilités critiques et KEV

La CISA a ajouté 16 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en septembre 2025. Une seule, Fortra GoAnywhere CVE-2025-10035, est reliée à un usage connu en rançongiciel.

### Pare-feu Cisco et SNMP IOS

Le 25 septembre, la CISA a ajouté deux failles de Cisco Secure Firewall ASA et Threat Defense (FTD). [CVE-2025-20333](https://www.cisa.gov/news-events/directives/ed-25-03-identify-and-mitigate-potential-compromise-cisco-devices) est un dépassement de tampon. [CVE-2025-20362](https://www.cisa.gov/news-events/directives/ed-25-03-identify-and-mitigate-potential-compromise-cisco-devices) est un défaut d'autorisation. Les deux étaient déjà exploitées sur des pare-feu de périmètre. La référence CISA est la directive d'urgence ED 25-03, consacrée à l'identification et à la réduction d'une compromission possible d'équipements Cisco.

Quatre jours plus tard, [CVE-2025-20352](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-snmp-x4LPhte) entre au catalogue : déni de service et exécution de code à distance via SNMP sur Cisco IOS et IOS XE. ASA, FTD et IOS exposés sur Internet forment un seul sujet de périmètre, pas trois tickets séparés.

### Fortra GoAnywhere MFT

[CVE-2025-10035](https://www.fortra.com/security/advisories/product-security/fi-2025-012) est une désérialisation dans Fortra GoAnywhere MFT, notée CVSS 10,0. Ajout KEV le 29 septembre, avec usage rançongiciel connu. Storm-1175, décrit comme affilié au rançongiciel Medusa, l'exploite à partir du 11 septembre, huit jours avant la publication du correctif. Une passerelle de transfert de fichiers est une frontière de confiance : une faille de ce niveau est un chemin d'intrusion, pas un défaut de back-office.

### WhatsApp, Chrome et Sitecore

[CVE-2025-55177](https://www.whatsapp.com/security/advisories/2025/) est un défaut d'autorisation dans WhatsApp, ajouté le 2 septembre. La faille a été enchaînée avec un zero-day du système Apple dans des attaques de logiciel espion zéro-clic visant des personnes précises. Le mois ne nomme pas le CVE Apple : il ne faut pas l'inventer.

[CVE-2025-10585](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_17.html) est une confusion de type dans V8, ajoutée le 23 septembre après exploitation constatée. [CVE-2025-53690](https://support.sitecore.com/kb?id=kb_article_view&sysparm_article=KB1003865) est une désérialisation Sitecore, ajoutée le 4 septembre et utilisée pour déployer le logiciel de reconnaissance WeepSteel et des portes dérobées.

Le même mois, le catalogue accueille aussi l'élévation locale sudo [CVE-2025-32463](https://www.sudo.ws/security/advisories/chroot_bug/) (29 septembre), la désérialisation DELMIA Apriso [CVE-2025-5086](https://www.3ds.com/trust-center/security/security-advisories/cve-2025-5086) (11 septembre), une course TOCTOU du noyau Linux [CVE-2025-38352](https://nvd.nist.gov/vuln/detail/CVE-2025-38352) (4 septembre) et un use-after-free d'Android Runtime [CVE-2025-48543](https://source.android.com/docs/security/bulletin/2025-09-01) (4 septembre). S'y ajoutent l'injection de commande Libraesva CVE-2025-59689, le SSRF Adminer CVE-2021-21311, et les failles TP-Link CVE-2020-24363, CVE-2023-50224 et CVE-2025-9377.

## Fuites, rançongiciels et menaces

ShinyHunters, aussi suivi sous le nom UNC6395, a revendiqué le vol de 1,5 milliard d'enregistrements Salesforce dans 760 organisations. Les jetons OAuth provenaient d'une compromission du compte GitHub de Salesloft Drift, puis ont servi à lire les tenants Salesforce des clients. Parmi les organisations qui ont divulgué une fuite liée en septembre : Zscaler, Palo Alto Networks, Cloudflare et Stellantis. Le fait à retenir est le couple de chiffres, 1,5 milliard d'enregistrements et 760 organisations, pas une fuite limitée à un seul client.

Début septembre, une cyberattaque a contraint Jaguar Land Rover à arrêter des systèmes informatiques critiques de vente et de production dans le monde. Les sources du mois ne donnent ni acteur nommé, ni CVE, ni volume d'enregistrements pour cet arrêt. Le fait opérationnel est l'interruption elle-même.

Check Point Research a suivi 562 victimes de rançongiciel signalées publiquement en septembre, soit +46 % sur un an. Qilin représente 14,1 % de ces signalements et Play 9,3 %. Autres divulgations du mois : fuite interne FinWise (689 000 clients), rançongiciel chez Kido International au Royaume-Uni (plus de 8 000 dossiers d'enfants), fuite Boyd Gaming, et frappe de KillSec contre l'éditeur brésilien de logiciel de santé MedicSolution.

## Priorités pour les défenseurs

Corriger Cisco ASA et FTD, puis trancher si l'équipement était exposé pendant l'exploitation de CVE-2025-20333 et CVE-2025-20362. ED 25-03 est le point de départ CISA. La même semaine, corriger IOS et IOS XE pour CVE-2025-20352 et limiter SNMP aux hôtes d'administration. Pour une équipe en France ou dans l'UE, c'est le réflexe attendu face à un équipement de bord exploité, dans l'esprit des avis CERT-FR et des priorités ANSSI : inventorier ce qui est sur Internet, appliquer le correctif éditeur, et vérifier si le plan d'administration a déjà été atteint. On n'attend pas un numéro de bulletin local pour ouvrir la fenêtre de changement du pare-feu.

GoAnywhere est le KEV du mois lié au rançongiciel. Si l'interface d'administration MFT était joignable autour du 11 septembre, corriger CVE-2025-10035, la retirer d'Internet, et chercher des comptes d'administration nouveaux ou des travaux d'archive inattendus. Storm-1175 est le nom d'acteur associé à cette exploitation.

Le cas Salesloft Drift est une défaillance de chaîne d'approvisionnement OAuth, pas un zero-day Salesforce. Révoquer les jetons des applications connectées liées à Drift, resserrer les portées, et alerter sur les exports massifs. Les divulgations de Zscaler, Palo Alto Networks et Cloudflare montrent que le rayon ne se limitait pas à un secteur.

Fermer plus vite qu'un cycle trimestriel les failles poste de travail et contenu : Chrome CVE-2025-10585, WhatsApp CVE-2025-55177 pour les personnes exposées, Android CVE-2025-48543, Sitecore CVE-2025-53690 et DELMIA Apriso CVE-2025-5086 si ces produits sont dans le parc. Sudo CVE-2025-32463 suit le même rythme sur les hôtes Linux : une élévation locale transforme un pied dans la place en contrôle de l'hôte.

## Sources

- [Catalogue CISA des vulnérabilités exploitées](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CISA ED 25-03, Cisco ASA/FTD CVE-2025-20333 et CVE-2025-20362](https://www.cisa.gov/news-events/directives/ed-25-03-identify-and-mitigate-potential-compromise-cisco-devices)
- [Avis Cisco cisco-sa-snmp-x4LPhte, CVE-2025-20352](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-snmp-x4LPhte)
- [Fortra FI-2025-012, GoAnywhere CVE-2025-10035](https://www.fortra.com/security/advisories/product-security/fi-2025-012)
- [Avis de sécurité WhatsApp, 2025](https://www.whatsapp.com/security/advisories/2025/)
- [Mise à jour Chrome stable, 17 septembre 2025](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_17.html)
- [Sitecore KB1003865, CVE-2025-53690](https://support.sitecore.com/kb?id=kb_article_view&sysparm_article=KB1003865)
- [Avis sudo, CVE-2025-32463](https://www.sudo.ws/security/advisories/chroot_bug/)
- [Avis Dassault Systèmes, DELMIA Apriso CVE-2025-5086](https://www.3ds.com/trust-center/security/security-advisories/cve-2025-5086)
- [Bulletin de sécurité Android, 1er septembre 2025](https://source.android.com/docs/security/bulletin/2025-09-01)
- [Check Point, menaces mondiales de septembre 2025](https://blog.checkpoint.com/security/global-cyber-threats-september-2025-attack-volumes-ease-slightly-but-genai-risks-intensify-as-ransomware-surges-46/)
- [CM Alliance, attaques et fuites de septembre 2025](https://www.cm-alliance.com/cybersecurity-blog/sept-2025-biggest-cyber-attacks-ransomware-attacks-and-data-breaches)
- [Tanner Security, principales attaques de septembre 2025](https://tannersecurity.com/biggest-cyber-attacks-september-2025/)
