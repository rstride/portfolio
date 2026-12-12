---
id: "NEWS-2025-12"
title: "Veille cybersécurité — Décembre 2025 : React2Shell (CVSS 10.0), FortiCloud et Coupang"
seoTitle: "Veille cyber déc 2025 : React2Shell & SSO"
seoDescription: "Veille cyber décembre 2025 : 20 KEV CISA, React2Shell CVE-2025-55182 (CVSS 10.0), FortiCloud SSO CVE-2025-59718, WatchGuard, Coupang et 700Credit."
excerpt: "Veille cyber décembre 2025 : 20 KEV CISA, React2Shell CVE-2025-55182 (CVSS 10.0), FortiCloud SSO CVE-2025-59718, WatchGuard, Coupang et 700Credit."
date: "2025-12-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-55182", "CVE-2025-59718", "REACT2SHELL", "FORTINET"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Décembre 2025 a clos l'année avec 20 ajouts KEV CISA, dominés par React2Shell CVSS 10.0 (CVE-2025-55182), le contournement FortiCloud SSO CVE-2025-59718 et WatchGuard CVE-2025-14733. Incidents majeurs : Coupang (34 M), 700Credit (5,8 M), University of Phoenix et ransomware sur l'agence roumaine de l'eau.

## Vulnérabilités critiques et KEV

La CISA a ajouté 20 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en décembre 2025. Deux sont liées à un usage rançongiciel connu : React2Shell et une faille WatchGuard Firebox.

### React2Shell

[CVE-2025-55182](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components) est une exécution de code à distance sans authentification dans les React Server Components, notée CVSS 10,0. Elle concerne les déploiements React et Next.js. La CISA l'ajoute le 5 décembre et marque l'usage rançongiciel. L'exploitation est signalée dans les heures qui suivent la divulgation, y compris dans le cloud. L'avis React est daté du 3 décembre : la fenêtre vulnérable et la date KEV ne sont pas le même jour. Toute application exposée qui rend avec les React Server Components avait besoin des versions corrigées tout de suite, y compris les hôtes « seulement » derrière un défaut de plateforme.

### Équipements de bord en fin d'année

La défaillance SSO FortiCloud est suivie comme CVE-2025-59718 et CVE-2025-59719, décrite comme un contournement d'authentification SAML. [CVE-2025-59718](https://fortiguard.fortinet.com/psirt/FG-IR-25-647) entre au KEV le 16 décembre. Le catalogue la classe comme une vérification incorrecte de signature cryptographique. CVE-2025-59719 fait partie du même contournement signalé et n'est pas une ligne KEV distincte en décembre.

[CVE-2025-14733](https://www.watchguard.com/wgrd-psirt/advisory/wgsa-2025-00027) est une faille WatchGuard Firebox ajoutée le 19 décembre avec le drapeau rançongiciel. Le catalogue parle d'écriture hors limites. Les comptes rendus parlent d'exécution de code à distance sur IKEv2. Les deux libellés visent la même entrée KEV. [CVE-2025-20393](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sma-attack-N9bf4) est une validation d'entrée incorrecte sur des produits Cisco, ajoutée le 17 décembre ; l'identifiant d'avis Cisco est cisco-sa-sma-attack. L'injection de commande ArrayOS AG CVE-2025-66644 est ajoutée le 8 décembre. L'autorisation manquante SonicWall SMA1000 CVE-2025-40602 est ajoutée le 17 décembre.

### Navigateurs, Windows et applications

Microsoft ajoute le use-after-free du pilote Cloud Files Mini Filter [CVE-2025-62221](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-62221) au KEV le 9 décembre. Le use-after-free WebKit [CVE-2025-43529](https://support.apple.com/en-us/125884) suit le 15 décembre. [CVE-2025-14174](https://chromereleases.googleblog.com/2025/12/stable-channel-update-for-desktop_10.html), un accès mémoire hors limites dans Chromium, est ajouté le 12 décembre et décrit comme le huitième zero-day Chrome de 2025. Deux failles du framework Android, l'élévation CVE-2025-48572 et la divulgation CVE-2025-48633, entrent le 2 décembre.

Également ajoutés : clé cryptographique en dur Gladinet CentreStack et Triofox CVE-2025-14611 (15 décembre ; les comptes rendus parlent d'une clé AES en dur), path traversal WinRAR [CVE-2025-6218](https://nvd.nist.gov/vuln/detail/CVE-2025-6218) (9 décembre), entité externe XML GeoServer [CVE-2025-58360](https://github.com/geoserver/geoserver/security/advisories/GHSA-fjf5-xgmq-5525) (11 décembre), et incohérence de paramètre de longueur MongoDB CVE-2025-14847 (29 décembre). Gogs CVE-2025-8110 est divulgué le 11 décembre comme une exécution de code à distance zero-day. Il ne figure pas parmi les ajouts KEV de décembre.

## Fuites, rançongiciels et menaces

Le 1er décembre, Coupang confirme l'exposition des données personnelles de près de 34 millions de clients, parce qu'un ancien employé avait encore accès aux systèmes. C'est un échec de départ d'employé à l'échelle d'un détaillant national sud-coréen, pas un CVE logiciel.

Le 15 décembre, 700Credit indique qu'une API de partenaire compromise a exposé numéros de sécurité sociale, dates de naissance et données de crédit pour 5,6 à 5,8 millions de personnes. Le 3 décembre, l'University of Phoenix indique que près de 3,5 millions d'étudiants, de personnels et de fournisseurs sont touchés dans la campagne Cl0p sur Oracle E-Business Suite, aux côtés de l'University of Pennsylvania.

Autour de la veille de Noël, un rançongiciel fondé sur BitLocker frappe l'Administrația Națională Apele Române, l'agence nationale de l'eau en Roumanie. Environ 1 000 systèmes informatiques sont paralysés, dont le SIG, la facturation et la messagerie. L'exploitation physique de l'eau est restée en ligne. La distinction compte dans un point de situation : perte informatique et conduite de procédé ne sont pas le même résultat.

ShinyHunters a revendiqué des intrusions chez SoundCloud et Pornhub. Les sources de décembre enregistrent les revendications, pas des volumes confirmés. Nissan a divulgué 21 000 clients touchés via des serveurs Red Hat tiers. LockBit 5.0 a publié plus de 80 victimes en décembre. Qilin et Akira ferment 2025 avec plus de 1 500 victimes à eux deux.

## Priorités pour les défenseurs

Les applications React et Next.js qui utilisent les React Server Components corrigent CVE-2025-55182 avant tout autre sujet de décembre. CVSS 10,0, sans authentification, KEV le 5 décembre, drapeau rançongiciel, exploitation en quelques heures. Inventorier les services qui activent vraiment RSC. Une montée de dépendance qui n'atteint pas le build en production ne ferme rien. Une équipe en France ou dans l'UE traite cela comme CERT-FR et l'ANSSI traitent une exécution de code exposée sur Internet : changement d'urgence, puis vérification que le build corrigé est celui qui sert le trafic.

FortiCloud SSO CVE-2025-59718, WatchGuard CVE-2025-14733, Cisco CVE-2025-20393, ArrayOS CVE-2025-66644 et SonicWall SMA1000 CVE-2025-40602 forment une seule vague d'équipements de bord. On les corrige ensemble. CVE-2025-14733 est la faille Firebox liée au rançongiciel : on ne reporte pas les équipements IKEv2 à janvier parce que les bureaux ferment.

Coupang est un contrôle d'arrivée et de départ : un accès qui survit au départ est l'incident. 700Credit est une revue d'API partenaire, en particulier quel tiers peut lire des numéros de sécurité sociale et des champs de crédit. Les clients Oracle EBS ajoutent l'University of Phoenix et l'University of Pennsylvania à la liste de victimes Cl0p quand ils mesurent leur propre exposition. Apele Române montre pourquoi un rançongiciel informatique et un système opérationnel se présentent séparément quand les sources disent que l'exploitation physique est restée en service.

Les correctifs poste de travail partent la même semaine : Windows CVE-2025-62221, Apple CVE-2025-43529, Chrome CVE-2025-14174, Android CVE-2025-48572 et CVE-2025-48633, et WinRAR CVE-2025-6218 sur tout hôte qui ouvre des archives non fiables.

## Sources

- [Catalogue CISA des vulnérabilités exploitées](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Avis React, CVE-2025-55182](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components)
- [Fortinet FG-IR-25-647, CVE-2025-59718](https://fortiguard.fortinet.com/psirt/FG-IR-25-647)
- [WatchGuard WGSA-2025-00027, CVE-2025-14733](https://www.watchguard.com/wgrd-psirt/advisory/wgsa-2025-00027)
- [Cisco cisco-sa-sma-attack, CVE-2025-20393](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sma-attack-N9bf4)
- [Microsoft CVE-2025-62221](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-62221)
- [Support Apple, CVE-2025-43529](https://support.apple.com/en-us/125884)
- [Mise à jour Chrome stable, 10 décembre 2025](https://chromereleases.googleblog.com/2025/12/stable-channel-update-for-desktop_10.html)
- [Bulletin de sécurité Android, 1er décembre 2025](https://source.android.com/docs/security/bulletin/2025-12-01)
- [NVD, WinRAR CVE-2025-6218](https://nvd.nist.gov/vuln/detail/CVE-2025-6218)
- [GeoServer GHSA-fjf5-xgmq-5525, CVE-2025-58360](https://github.com/geoserver/geoserver/security/advisories/GHSA-fjf5-xgmq-5525)
- [Cloud Security Partners, This Month in Security : décembre 2025](https://www.cloudsecuritypartners.com/blog/this-month-in-security-december-2025)
- [CM Alliance, attaques et fuites de décembre 2025](https://www.cm-alliance.com/cybersecurity-blog/dec-2025-biggest-cyber-attacks-ransomware-attacks-and-data-breaches)
- [MOXFIVE, éclairages de décembre 2025](https://www.moxfive.com//resources/moxfive-monthly-insights-december-2025)
