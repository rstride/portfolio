---
id: "NEWS-2026-09"
title: "Veille cybersécurité — Septembre 2026 : 43 KEV CISA, NetScaler et ShinyHunters"
seoTitle: "Veille cyber sept 2026 : 43 KEV & NetScaler"
excerpt: "Veille cyber septembre 2026 : 43 KEV CISA, deux zero-days NetScaler, détournement Cl0p par ShinyHunters, IDScan, CenterPoint Energy et Nutex Health."
seoDescription: "Veille cyber septembre 2026 : 43 KEV CISA, deux zero-days NetScaler, détournement Cl0p par ShinyHunters, IDScan, CenterPoint Energy et Nutex Health."
date: "2026-09-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "NETSCALER", "SHINYHUNTERS", "CL0P", "RANSOMWARE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Septembre 2026 a bondi à 43 ajouts KEV CISA, accompagnés de deux zero-days Citrix NetScaler et de 789 victimes ransomware. Le mois a été marqué par le détournement du site de fuite Cl0p par ShinyHunters, ainsi que les incidents IDScan, CenterPoint Energy et Nutex Health.

## Vulnérabilités critiques et KEV

La CISA a ajouté **43** vulnérabilités en septembre 2026, le mois KEV le plus lourd de l’année jusqu’alors, et **aucune** n’est marquée comme usage rançongiciel connu. L’absence de ce drapeau n’en fait pas un mois calme. La clé de tri est l’exposition : d’abord ce qui termine des sessions non fiables, ensuite ce qui détient des identifiants de build ou d’IA.

Les comptes rendus décrivent **deux zero-days Citrix NetScaler** en tête de cette vague. L’extrait de catalogue du mois contient trois ajouts NetScaler, et il ne dit pas quelle paire sont les zero-days. Cette veille liste donc les trois avec leur classe catalogue, sans deviner :

- **CVE-2026-19490**, contournement d’authentification par un chemin ou un canal alternatif (9 septembre). [CTX696939](https://support.citrix.com/external/article/CTX696939/netscaler-adc-and-netscaler-gateway-secu.html).
- **CVE-2026-88771**, validation d’entrée incorrecte, et **CVE-2026-88772**, restriction incorrecte d’opérations dans les bornes d’un tampon mémoire (tous deux le 27 septembre). [Bulletin Citrix](https://community.citrix.com/techzone-blogs/110_security-updates/netscaler-adc-and-netscaler-gateway-security-bulletin-for-cve-2026-88771-through-cve-2026-88778).

**SonicWall SMA1000** a ouvert le mois le 2 septembre avec la falsification de requête **CVE-2026-83548** et l’injection de commandes **CVE-2026-83549**. [SNWLID-2026-0016](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0016). Juillet avait déjà enchaîné SSRF et injection de code SMA1000 sous des CVE liés au rançongiciel. Septembre est une nouvelle paire sur la même ligne de produits. Corriger les nouveaux identifiants même si la fenêtre de juillet est déjà fermée.

Le groupe du 2 septembre a aussi touché la pile IA et DevOps le même jour : authentification incorrecte LiteLLM **CVE-2026-59822**, authentification incorrecte JFrog Artifactory **CVE-2026-82329**, injection de commandes Kestra OSS **CVE-2026-49869**, et contrebande de requêtes HTTP Starlette **CVE-2026-48710**. Artifactory est revenu le 11 septembre avec une autorisation incorrecte **CVE-2026-42016** et une autre authentification incorrecte, **CVE-2026-42018**.

À nommer dans la même réunion, côté navigateur, Windows et commerce : confusion de type Chromium V8 **CVE-2026-85046** (4 septembre) et écriture hors limites **CVE-2026-87491** (9 septembre) ; suivi de liens Windows **CVE-2026-81963** et dépassement de tampon sur le tas **CVE-2026-85880** (8 septembre) ; injection de modèle Adobe Commerce et Magento **CVE-2026-75650** (8 septembre) ; injection de code statique N-able N-central **CVE-2026-86218** (8 septembre). Le contournement d’authentification de la gestion de pare-feu Cisco **CVE-2026-20079** a été ajouté le 9 septembre, sur FMC et Security Cloud Control. [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-onprem-fmc-authbypass-5JPp45V2).

## Fuites, rançongiciels et menaces

**ShinyHunters** a détourné le site de fuite dark web de **Cl0p** et, quelques jours plus tard, a revendiqué une intrusion au FBI. Le dossier vérifié, c’est le détournement et la revendication. Il ne contient pas un jeu de données FBI confirmé ni un décompte d’enregistrements, et cette veille n’en ajoute pas. Ce que les défenseurs peuvent utiliser : la marque d’un site de fuite n’est pas un signal d’attribution fiable quand un groupe peut prendre le site d’un autre.

**IDScan**, prestataire de vérification d’identité, a exposé des pièces d’identité. Cette fuite a contribué à plus de **300 millions** d’enregistrements suivis sur environ **500** incidents de septembre. Le chiffre de 300 millions est le total suivi du mois, pas le seul décompte IDScan.

**CenterPoint Energy** a divulgué un incident de cybersécurité d’entreprise. **Nutex Health** et **Novocure** ont signalé des fuites dans la santé. Les groupes de rançongiciel ont listé **789** victimes. Énergie, santé et fuite d’identité à grande échelle forment le motif, pas trois titres sans lien.

## Priorités pour les défenseurs

- Mettre NetScaler et SMA1000 dans la même fenêtre d’urgence. Pour NetScaler, appliquer le contournement du 9 septembre et les correctifs de validation et de mémoire du 27 septembre, sans s’arrêter au CVE qu’un titre a appelé « le » zero-day. Pour SMA1000, confirmer **CVE-2026-83548** et **CVE-2026-83549** en plus des **CVE-2026-15409** et **CVE-2026-15410** de juillet.
- LiteLLM, Artifactory et Kestra sont l’endroit où se croisent clés d’IA, artefacts de build et commandes d’orchestration. Une authentification incorrecte sur un dépôt d’artefacts est une faille de chaîne d’approvisionnement : quiconque passe le contrôle peut publier ce que le build fera ensuite confiance. Faire tourner les secrets stockés dans ces systèmes après le correctif, pas seulement le compte de service qui l’applique.
- La contrebande de requêtes HTTP dans Starlette (**CVE-2026-48710**) compte partout où cette bibliothèque précède une route interne qui supposait que le proxy de bordure avait déjà authentifié la requête. Revoir le désaccord entre reverse proxy et serveur d’application, qui est le mode d’échec réel, plutôt que d’attendre un plugin de scanner.
- Les opérateurs énergie et santé en France et dans l’UE peuvent lire CenterPoint, Nutex et Novocure comme la semaine de travail que l’ANSSI et le CERT-FR demandent déjà : prestataires de preuve d’identité dans la chaîne (la leçon IDScan), et un circuit de divulgation répété quand un site de fuite vous nomme, que la marque soit celle de Cl0p ou non.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Citrix CTX696939, CVE-2026-19490](https://support.citrix.com/external/article/CTX696939/netscaler-adc-and-netscaler-gateway-secu.html)
- [Bulletin Citrix, CVE-2026-88771 à CVE-2026-88778](https://community.citrix.com/techzone-blogs/110_security-updates/netscaler-adc-and-netscaler-gateway-security-bulletin-for-cve-2026-88771-through-cve-2026-88778)
- [SonicWall SNWLID-2026-0016](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0016)
- [LiteLLM, GHSA-7488-6r32-c95q](https://github.com/BerriAI/litellm/security/advisories/GHSA-7488-6r32-c95q)
- [Kestra, GHSA-5vc5-wxxq-3fjx](https://github.com/kestra-io/kestra/security/advisories/GHSA-5vc5-wxxq-3fjx)
- [Starlette, GHSA-86qp-5c8j-p5mr](https://github.com/Kludex/starlette/security/advisories/GHSA-86qp-5c8j-p5mr)
- [Avis de sécurité JFrog](https://docs.jfrog.com/releases/docs/jfrog-security-advisories)
- [Cisco FMC, CVE-2026-20079](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-onprem-fmc-authbypass-5JPp45V2)
- [Adobe Commerce APSB26-146](https://helpx.adobe.com/security/products/magento/apsb26-146.html)
- [SOCRadar — septembre 2026](https://socradar.io/blog/major-cyber-attacks-september-2026/)
- [Foresiet — zero-days NetScaler de septembre 2026](https://foresiet.com/blog/42-exploited-flaws-and-two-netscaler-zero-days-september-2026s-cyber-attacks-explained/)
- [CM Alliance — septembre 2026](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-september-2026)
