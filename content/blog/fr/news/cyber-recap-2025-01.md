---
id: "NEWS-2025-01"
title: "Veille cybersécurité — Janvier 2025 : Ivanti CVE-2025-0282, FortiOS et PowerSchool"
seoTitle: "Veille cyber janv 2025 : Ivanti & FortiOS"
seoDescription: "Veille cyber janvier 2025 : 14 KEV CISA, Ivanti CVE-2025-0282 (Nominet), FortiOS CVE-2024-55591, zero-days Hyper-V, fuite PowerSchool et SimpleHelp."
excerpt: "Veille cyber janvier 2025 : 14 KEV CISA, Ivanti CVE-2025-0282 (Nominet), FortiOS CVE-2024-55591, zero-days Hyper-V, fuite PowerSchool et SimpleHelp."
date: "2025-01-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-0282", "CVE-2024-55591", "IVANTI", "FORTINET", "POWERSCHOOL"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Janvier 2025 a ouvert l'année avec 14 ajouts KEV CISA (dont 6 liés aux ransomwares) : le zero-day Ivanti Connect Secure CVE-2025-0282 (compromission de Nominet), FortiOS CVE-2024-55591, trois zero-days Hyper-V, l'exploitation massive de SimpleHelp RMM et la fuite scolaire PowerSchool.

## Vulnérabilités critiques et ajouts CISA KEV

La CISA a ajouté **14 CVE** en janvier 2025, et **six** fiches du catalogue sont marquées pour un usage ransomware connu : les deux traversées de chemin Mitel MiCollab, Ivanti Connect Secure, Qlik Sense, FortiOS/FortiProxy et SonicWall SMA1000. Les trois bugs Hyper-V ont été activement exploités, mais le KEV ne les marque pas comme usage ransomware connu. L’exploitation de SimpleHelp commence ce mois-ci ; sa date KEV tombe en février.

### Ivanti Connect Secure, Policy Secure et ZTA

**CVE-2025-0282** (KEV le 8 janvier, usage ransomware connu) est un dépassement de tampon dans la pile, non authentifié, avec exécution de code à distance sur les passerelles Ivanti Connect Secure, Policy Secure et ZTA. L’exploitation était déjà en cours à la **mi-décembre 2024**. Une appliance VPN est la frontière d’accès distant. Une corruption mémoire pré-authentification à cet endroit est une session à l’intérieur du réseau que l’appliance devait protéger. Le **12 janvier 2025**, le registre britannique du `.uk`, **Nominet**, confirme que des attaquants ont utilisé cette faille sur une appliance VPN Ivanti. Nominet indique que les opérations DNS et de registre n’ont pas été interrompues. La leçon européenne n’est pas « les registres sont spéciaux ». C’est que la même classe d’appliance est devant les accès distants français et européens, et qu’une fenêtre d’exploitation en décembre rend le correctif de janvier potentiellement tardif.

### FortiOS, FortiProxy, et les autres bugs marqués ransomware

**CVE-2024-55591** (KEV le 14 janvier, usage ransomware connu) est un contournement d’authentification dans le module websocket Node.js de FortiOS et FortiProxy. Il permet une prise de contrôle super-admin d’une interface d’administration exposée. Super-admin sur le pare-feu ou le proxy, c’est changer la politique, créer des comptes, et lire ce que l’équipement déchiffre ou relaie. L’exposition du websocket d’administration est la condition ; le contournement retire le mot de passe.

**CVE-2024-41713** et **CVE-2024-55550** (KEV le 7 janvier, usage ransomware connu pour les deux) sont des traversées de chemin dans Mitel MiCollab. Une suite collaborative détient l’annuaire et souvent une relation de confiance vers l’identité. Une traversée de chemin sur ce serveur est une lecture ou une écriture hors de la racine prévue.

**CVE-2023-48365** (KEV le 13 janvier, usage ransomware connu) est un défaut de tunnel HTTP dans Qlik Sense. L’identifiant date de 2023. Le cataloguer maintenant signifie qu’un Qlik non corrigé est encore un chemin d’accès utilisé par des affiliés.

**CVE-2025-23006** (KEV le 24 janvier, usage ransomware connu) est une désérialisation pré-authentification menant à une exécution de code à distance sur les appliances SonicWall SMA1000. Désérialiser avant l’ouverture de session, sur une appliance SSL-VPN, a la même forme d’accès initial que la faille SonicOS de septembre, sur un autre produit.

### Hyper-V, Apple, et le reste de la liste de janvier

Les mises à jour Microsoft du 14 janvier comprennent trois zero-days Hyper-V activement exploités, tous dans le VSP d’intégration du noyau NT, tous vers SYSTEM : **CVE-2025-21333** (dépassement de tas), **CVE-2025-21334** (use-after-free) et **CVE-2025-21335** (use-after-free). Ils entrent au KEV le jour même. Une élévation invité vers hôte compte partout où des charges de confiance inégale partagent un hôte Hyper-V. Elles ne sont pas marquées pour un usage ransomware connu. Ce sont tout de même des élévations locales vers SYSTEM sur un hôte qui exécute les machines virtuelles des autres.

**CVE-2024-12686** (KEV le 13 janvier) est l’injection de commande BeyondTrust Privileged Remote Access et Remote Support qui complète la chaîne du Trésor de décembre, aux côtés de CVE-2024-12356. **CVE-2024-50603** (KEV le 16 janvier) est une injection de commande dans les contrôleurs Aviatrix. Un contrôleur de réseau cloud avec injection de commande, c’est l’exécution de la politique de chaque VPC qu’il possède.

Le premier zero-day Apple de l’année, **CVE-2025-24085**, est corrigé le **27 janvier** et ajouté au KEV le **29 janvier**. C’est un use-after-free CoreMedia exploité contre des versions d’iOS antérieures à iOS 17.2. Les appareils restés sous cette ligne étaient la cible, ce qui plaide pour un plancher de version mobile, pas seulement un cycle de correctifs pour les portables.

Le catalogue de janvier ajoute aussi un ancien bug Oracle WebLogic (CVE-2020-2883) et un XSS jQuery (CVE-2020-11023). Les vieilles bibliothèques reviennent quand un produit les a embarquées et n’a jamais été reconstruit.

| Ajout | CVE | Produit | Problème | Usage ransomware |
| --- | --- | --- | --- | --- |
| 2025-01-07 | [CVE-2024-41713](https://nvd.nist.gov/vuln/detail/CVE-2024-41713) | Mitel MiCollab | Traversée de chemin | Connu |
| 2025-01-07 | [CVE-2024-55550](https://nvd.nist.gov/vuln/detail/CVE-2024-55550) | Mitel MiCollab | Traversée de chemin | Connu |
| 2025-01-08 | [CVE-2025-0282](https://nvd.nist.gov/vuln/detail/CVE-2025-0282) | Ivanti Connect Secure | Dépassement de pile | Connu |
| 2025-01-13 | [CVE-2023-48365](https://nvd.nist.gov/vuln/detail/CVE-2023-48365) | Qlik Sense | Tunnel HTTP | Connu |
| 2025-01-13 | [CVE-2024-12686](https://nvd.nist.gov/vuln/detail/CVE-2024-12686) | BeyondTrust PRA et RS | Injection de commande | Non signalé |
| 2025-01-14 | [CVE-2024-55591](https://nvd.nist.gov/vuln/detail/CVE-2024-55591) | FortiOS et FortiProxy | Contournement d’authentification | Connu |
| 2025-01-14 | [CVE-2025-21333](https://nvd.nist.gov/vuln/detail/CVE-2025-21333) | Windows Hyper-V | Dépassement de tas vers SYSTEM | Non signalé |
| 2025-01-14 | [CVE-2025-21334](https://nvd.nist.gov/vuln/detail/CVE-2025-21334) | Windows Hyper-V | Use-after-free vers SYSTEM | Non signalé |
| 2025-01-14 | [CVE-2025-21335](https://nvd.nist.gov/vuln/detail/CVE-2025-21335) | Windows Hyper-V | Use-after-free vers SYSTEM | Non signalé |
| 2025-01-16 | [CVE-2024-50603](https://nvd.nist.gov/vuln/detail/CVE-2024-50603) | Contrôleurs Aviatrix | Injection de commande | Non signalé |
| 2025-01-24 | [CVE-2025-23006](https://nvd.nist.gov/vuln/detail/CVE-2025-23006) | SonicWall SMA1000 | Désérialisation pré-auth | Connu |
| 2025-01-29 | [CVE-2025-24085](https://nvd.nist.gov/vuln/detail/CVE-2025-24085) | Apple CoreMedia | Use-after-free | Non signalé |

## Fuites de données, ransomwares et campagnes majeures

**PowerSchool** divulgue une compromission les **7 et 22 janvier 2025**. Des identifiants de support compromis ont exposé des dossiers d’élèves et d’enseignants dans des milliers de districts scolaires. L’extorqueur **revendique** le vol de données sur **62,4 millions d’élèves** et **9,5 millions d’enseignants**, y compris des numéros de sécurité sociale, des informations médicales et des notes pour certains districts. Le chiffre est celui de l’acteur ; le mécanisme confirmé est l’abus d’identifiants de support contre une plateforme scolaire partagée. Un compte de support éditeur avec lecture en production est un accès initial qu’aucun hameçonnage d’élève n’est nécessaire pour expliquer.

La confirmation de **Nominet** le **12 janvier** est l’incident européen du mois : **CVE-2025-0282** sur une appliance VPN Ivanti, sans interruption des opérations DNS ni du registre. L’intégrité du registre et un accès discret au réseau d’entreprise sont deux issues différentes. « Le DNS répond encore » ne dit pas si l’appliance a servi de pied.

Le **5 janvier**, des articles nomment d’autres réseaux télécoms américains compromis par **Salt Typhoon** : **Charter Communications**, **Consolidated Communications** et **Windstream**. Cela prolonge la confirmation de novembre, qui décrivait plusieurs fournisseurs sans nommer ces trois-là.

Le cabinet **Wolf Haldenstein** divulgue le **15 janvier 2025** une fuite touchant près de **3,5 millions** de personnes. Aucun chemin d’attaque ne figure dans la synthèse utilisée ici. Un cabinet de plaignants détient le type de données d’identité qui rend la fraude ultérieure spécifique.

Fin janvier, des acteurs commencent à exploiter **CVE-2024-57726**, **CVE-2024-57727** et **CVE-2024-57728** sur les serveurs de télésurveillance SimpleHelp, pour l’accès initial et le déploiement de ransomware. **CVE-2024-57727** est celui qui entre au KEV, le 13 février, avec un usage ransomware connu. Les outils de supervision et de gestion à distance sont conçus pour exécuter des commandes sur chaque poste enrôlé. Une faille du serveur RMM est une faille du canal d’administration.

## Priorités défensives

1. **Traiter comme suspects les passerelles Ivanti Connect Secure, Policy Secure et ZTA exposées à Internet si elles l’étaient de la mi-décembre jusqu’au correctif CVE-2025-0282.** Appliquer le correctif éditeur, puis chercher des anomalies d’intégrité sur l’appliance, pas seulement une bannière de version. Nominet est l’exemple européen public ; toute organisation de l’UE avec la même appliance sur Internet était sur le même chemin d’exploit. Cette note ne fabrique pas de numéro d’avis CERT-FR.

2. **Retirer d’un réseau non fiable les interfaces d’administration FortiOS et FortiProxy, y compris le websocket Node.js, et corriger CVE-2024-55591.** Un super-admin par contournement d’authentification est une compromission complète de la politique. Même traitement pour SonicWall SMA1000 (CVE-2025-23006) : une désérialisation pré-authentification sur une appliance SSL-VPN est un accès initial de ransomware, et le KEV le dit.

3. **Corriger les trois élévations Hyper-V (CVE-2025-21333, CVE-2025-21334, CVE-2025-21335) sur les hôtes qui exécutent plus d’un niveau de confiance.** SYSTEM de l’invité vers l’hôte est la rupture entre une VM de laboratoire et la partition d’administration. Dans le même cycle Windows, terminer la chaîne BeyondTrust avec CVE-2024-12686 si le travail de décembre sur CVE-2024-12356 est encore ouvert.

4. **Inventorier les comptes de support éditeur et les serveurs RMM.** PowerSchool, ce sont des identifiants de support compromis. SimpleHelp, c’est une vague d’exploitation RMM (CVE-2024-57726, CVE-2024-57727, CVE-2024-57728) qui continue dans le KEV de février. Un login de support et un agent RMM sont la même classe de privilège : quelqu’un hors de l’organisation peut déjà agir en administrateur. Qlik Sense (CVE-2023-48365), Mitel MiCollab et les contrôleurs Aviatrix vont sur la même liste s’ils sont déployés.

## Sources

- [Catalogue CISA des vulnérabilités exploitées connues](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Consignes de mitigation CISA pour CVE-2025-0282](https://www.cisa.gov/cisa-mitigation-instructions-CVE-2025-0282)
- [CM Alliance — attaques, fuites et ransomwares, janvier 2025](https://www.cm-alliance.com/cybersecurity-blog/january-2025-recent-cyber-attacks-data-breaches-ransomware-attacks)
- [Dark Reading — la CISA sur la compromission tierce du Trésor (7 janvier 2025)](https://www.darkreading.com/cyberattacks-data-breaches/cisa-third-party-data-breach-limited-treasury-dept)
- [Fortinet — FG-IR-24-535 (CVE-2024-55591)](https://fortiguard.fortinet.com/psirt/FG-IR-24-535)
- [Microsoft — CVE-2025-21333](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-21333)
- [Microsoft — CVE-2025-21334](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-21334)
- [Microsoft — CVE-2025-21335](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-21335)
- [SonicWall — SNWLID-2025-0002 (CVE-2025-23006)](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2025-0002)
- [Apple — article de support 122066](https://support.apple.com/en-us/122066)
- [Mitel — MISA-2024-0029](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2024-0029)
- [BeyondTrust — BT24-11 (CVE-2024-12686)](https://www.beyondtrust.com/trust-center/security-advisories/bt24-11)
- [Qlik — CVE-2023-48365](https://community.qlik.com/t5/Official-Support-Articles/Critical-Security-fixes-for-Qlik-Sense-Enterprise-for-Windows/tac-p/2120510)
- [Avis PSIRT Aviatrix](https://docs.aviatrix.com/documentation/latest/release-notices/psirt-advisories/psirt-advisories.html?expand=true)
