---
id: "NEWS-2026-06"
title: "Veille cybersécurité — Juin 2026 : record de 208 CVE MS, FortiBleed et Op Endgame"
seoTitle: "Veille cyber juin 2026 : FortiBleed, 208 CVE"
excerpt: "Veille cyber juin 2026 : 23 KEV CISA, Patch Tuesday record de 208 CVE, FortiBleed (86 K pare-feu), Ubiquiti CVSS 10.0, Check Point et Op Endgame."
seoDescription: "Veille cyber juin 2026 : 23 KEV CISA, Patch Tuesday record de 208 CVE, FortiBleed (86 K pare-feu), Ubiquiti CVSS 10.0, Check Point et Op Endgame."
date: "2026-06-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "FORTIBLEED", "CVE-2026-50751", "OPERATION-ENDGAME", "CISCO"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Juin 2026 a battu un record avec 208 CVE corrigées au Patch Tuesday Microsoft et 23 ajouts KEV CISA, aux côtés de FortiBleed (86 K pare-feu), d'une faille Ubiquiti CVSS 10.0, de Check Point CVE-2026-50751 et d'Operation Endgame contre StealC, Amadey et SocGholish.

## Vulnérabilités critiques et KEV

La CISA a ajouté **23** vulnérabilités en juin 2026. **Trois** sont liées à des campagnes de rançongiciel connues. Microsoft a publié son plus gros Patch Tuesday enregistré, **208** CVE. Le volume de correctifs n’est pas la liste de priorités. La liste, c’est le sous-ensemble KEV plus les expositions de périmètre qui ont déjà un décompte public de cibles.

Les trois ajouts liés au rançongiciel :

- **CVE-2026-50751**, authentification incorrecte sur Check Point Security Gateway (8 juin), sur un chemin VPN IKEv1 déprécié. [Note de correctif Check Point](https://blog.checkpoint.com/security/check-point-releases-important-hotfix-for-vulnerabilities-in-deprecated-ikev1-vpn-protocol/).
- **CVE-2026-35273**, Oracle PeopleSoft Enterprise PeopleTools, absence d’authentification sur une fonction critique (12 juin). [Alerte Oracle](https://www.oracle.com/security-alerts/alert-cve-2026-35273.html).
- **CVE-2026-12569**, validation d’entrée incorrecte sur PTC Windchill et FlexPLM (25 juin). [PTC CS473270](https://www.ptc.com/en/support/article/CS473270).

**FortiBleed** a exposé environ **86 000** pare-feu Fortinet. Le dossier vérifié donne ce chiffre d’exposition et n’attache pas d’identifiant CVE au nom FortiBleed ; cette veille n’en invente pas. Par ailleurs, Ubiquiti a corrigé des zero-days de CVSS 10.0. La CISA a ajouté trois entrées UniFi OS le 23 juin, sans score par CVE dans l’extrait de catalogue : **CVE-2026-34908** (contrôle d’accès incorrect), **CVE-2026-34909** (traversée de chemin) et **CVE-2026-34910** (validation d’entrée incorrecte). [Bulletin Ubiquiti 064](https://community.ui.com/releases/Security-Advisory-Bulletin-064-064/84811c09-4cf4-42ab-bd61-cc994445963b). Ne pas supposer que chacune de ces trois est la faille CVSS 10.0. Appliquer le bulletin, et suivre les dates KEV.

**Cisco** a poursuivi la campagne SD-WAN. Mandiant a décrit une campagne zero-day SD-WAN étalée sur plusieurs mois, en parallèle d’une exploitation active de webshells sur Cisco Unified Communications Manager. Les entrées KEV se mappent avec précision : **CVE-2026-20245** (9 juin) est un encodage ou un échappement de sortie incorrect sur SD-WAN Manager. [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sdwan-privesc-4uxFrdzx). **CVE-2026-20262** (15 juin) est une traversée de chemin sur SD-WAN Manager. [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sdwan-arbfw-c2rZvQ). **CVE-2026-20230** (25 juin) est une falsification de requête côté serveur sur Unified CM, une faille distincte du signalement de webshell. [Cisco](https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-cucm-ssrf-cXPnHcW.html).

Autres KEV de juin avec un propriétaire d’entreprise clair : injection de commandes LiteLLM **CVE-2026-42271** (8 juin), lecture et écriture hors limites Chromium V8 **CVE-2026-11645** (9 juin), injection de commandes Ivanti Sentry **CVE-2026-10520** (11 juin), Arista EOS **CVE-2026-7473** (9 juin), consommation de ressources non contrôlée SolarWinds Serv-U **CVE-2026-28318** (5 juin), et suivi de lien symbolique du plugin LiteSpeed cPanel **CVE-2026-54420** (15 juin). L’absence d’authentification Splunk Enterprise **CVE-2026-20253** a été ajoutée le 18 juin.

## Fuites, rançongiciels et menaces

**Operation Endgame** est revenue comme une action internationale des forces de l’ordre contre l’infrastructure de malwares et de loaders qui alimentait **StealC**, **Amadey** et **SocGholish**. Pour les défenseurs, c’est une fenêtre de détection, pas une raison de baisser la garde : les loaders qui fournissaient l’accès aux rançongiciels ont été perturbés, pas les affiliés qui avaient déjà un pied dans le réseau.

Les intrusions d’entreprise pilotées par l’identité ont dominé l’accès initial. Les divulgations de juin incluent **DentaQuest** et des incidents de suivi sur **Nobitex**. Le dossier de juin ne publie de décompte de victimes pour aucun des deux ; le chiffre DentaQuest de juillet appartient à la veille de juillet, pas rétroprojeté ici. Le schéma d’accès nommé pour le mois est la compromission d’identité et d’OAuth.

## Priorités pour les défenseurs

- Corriger en urgence tout ce qui correspond à l’exposition FortiBleed sur les pare-feu Fortinet, puis les trois identifiants KEV UniFi OS, puis Check Point **CVE-2026-50751** sur les passerelles qui parlent encore IKEv1 déprécié. Désactiver IKEv1 quand la note de correctif le permet. Une faille d’authentification dans un VPN déprécié est une raison de couper le protocole, pas seulement de le patcher.
- Donner à Cisco SD-WAN Manager **CVE-2026-20245** et **CVE-2026-20262** la même fenêtre de changement que Unified CM **CVE-2026-20230**, et chercher des webshells sur Unified CM comme hypothèse séparée du KEV SSRF. Les comptes rendus nomment les deux. La table des CVE ne les fusionne pas en un seul identifiant.
- PeopleSoft, Windchill et FlexPLM sont les failles applicatives liées au rançongiciel. Elles sont souvent classées « ERP interne » et donc en fin de file. Un drapeau KEV avec usage rançongiciel connu signifie qu’elles ne sont en retard que si l’on accepte le chiffrement du système d’enregistrement.
- Les équipes françaises et européennes qui placent Fortinet en bordure doivent lire les quelque 86 000 pare-feu exposés de FortiBleed comme un recensement de la surface d’attaque, puis vérifier leurs propres interfaces d’administration au regard de ce qu’attendent le CERT-FR et l’ANSSI : pas d’admin exposée sur Internet, un propriétaire nommé, et une sauvegarde testée qui n’est pas le pare-feu lui-même. Les alertes OAuth et identité méritent la même semaine, parce que c’est ainsi que les intrusions nommées de juin ont commencé.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Check Point, CVE-2026-50751](https://blog.checkpoint.com/security/check-point-releases-important-hotfix-for-vulnerabilities-in-deprecated-ikev1-vpn-protocol/)
- [Alerte Oracle, CVE-2026-35273](https://www.oracle.com/security-alerts/alert-cve-2026-35273.html)
- [PTC CS473270, CVE-2026-12569](https://www.ptc.com/en/support/article/CS473270)
- [Bulletin de sécurité Ubiquiti 064](https://community.ui.com/releases/Security-Advisory-Bulletin-064-064/84811c09-4cf4-42ab-bd61-cc994445963b)
- [Cisco SD-WAN, CVE-2026-20245](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sdwan-privesc-4uxFrdzx)
- [Cisco SD-WAN, CVE-2026-20262](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-sdwan-arbfw-c2rZvQ)
- [Cisco Unified CM, CVE-2026-20230](https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-cucm-ssrf-cXPnHcW.html)
- [LiteLLM, GHSA-v4p8-mg3p-g94g](https://github.com/BerriAI/litellm/security/advisories/GHSA-v4p8-mg3p-g94g)
- [Ivanti Sentry, CVE-2026-10520](https://hub.ivanti.com/s/article/Security-Advisory-Ivanti-Sentry-CVE-2026-10520-CVE-2026-10523?language=en_US)
- [Cloud Security Partners — juin 2026](https://www.cloudsecuritypartners.com/blog/this-month-in-security-june-2026)
- [CM Alliance — juin 2026](https://www.cm-alliance.com/cybersecurity-blog/june-2026-biggest-cyber-attacks-data-breaches-ransomware-attacks)
- [PlayCISO — récapitulatif de juin 2026](https://playciso.com/blog/june-2026-cybersecurity-breaches-roundup)
