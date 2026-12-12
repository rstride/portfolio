---
id: "NEWS-2026-02"
title: "Veille cybersécurité — Février 2026 : 6 zero-days MS, BeyondTrust et Cisco SD-WAN"
seoTitle: "Veille cyber fév 2026 : Cisco SD-WAN, Dell"
seoDescription: "Veille cyber février 2026 : 28 KEV CISA, 6 zero-days Microsoft, BeyondTrust CVE-2026-1731, Cisco SD-WAN CVE-2026-20127, Dell RP4VMs et Panera."
excerpt: "Veille cyber février 2026 : 28 KEV CISA, 6 zero-days Microsoft, BeyondTrust CVE-2026-1731, Cisco SD-WAN CVE-2026-20127, Dell RP4VMs et Panera."
date: "2026-02-28"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2026-1731", "CVE-2026-20127", "CVE-2026-22769", "CISCO", "BEYONDTRUST"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Février 2026 a totalisé 28 ajouts KEV CISA, dont six zero-days Microsoft, BeyondTrust RS/PRA CVE-2026-1731, Cisco SD-WAN CVE-2026-20127 et Dell RP4VMs CVE-2026-22769. Côté incidents : fuite Panera Bread (5,1 M) et attaque ransomware contre Advantest.

## Vulnérabilités critiques et KEV

La CISA a ajouté 28 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en février 2026. Deux sont liées à un usage rançongiciel connu : le support distant BeyondTrust, et une nouvelle faille SmarterMail après la paire de janvier.

### Six zero-days Microsoft

Les six sont ajoutés le 10 février, avec le Patch Tuesday du mois. [CVE-2026-21510](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21510) est un échec de mécanisme de protection du Shell Windows. [CVE-2026-21513](https://msrc.microsoft.com/update-guide/advisory/CVE-2026-21513) est la même classe d'échec dans le framework MSHTML. [CVE-2026-21514](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21514) est la faille Office : Word s'appuie sur une entrée non fiable dans une décision de sécurité. Le catalogue KEV la classe sous Microsoft Office, pas sous Windows. [CVE-2026-21519](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21519) est une confusion de type Windows. [CVE-2026-21525](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21525) est un déréférencement de pointeur NULL Windows. [CVE-2026-21533](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21533) est une gestion de privilèges incorrecte dans Windows. Les cinq failles Windows se ferment avec la mise à jour Windows. CVE-2026-21514 exige la mise à jour Office de Word. Installer seulement la cumulative Windows laisse celle-là ouverte.

### BeyondTrust et SmarterMail

[CVE-2026-1731](https://www.beyondtrust.com/trust-center/security-advisories/bt26-02) est une injection de commande système dans BeyondTrust Remote Support et Privileged Remote Access, ajoutée le 13 février avec le drapeau rançongiciel. Les comptes rendus la décrivent comme pré-authentification. Un équipement de support distant est fait pour agir sur d'autres hôtes : une injection de commande n'y reste pas confinée. [CVE-2026-24423](https://www.smartertools.com/smartermail/release-notes/current) est une authentification manquante sur une fonction critique de SmarterMail, ajoutée le 5 février, elle aussi avec usage rançongiciel connu. Janvier portait déjà CVE-2025-52691 et CVE-2026-23760 sur le même produit. Février en ajoute un troisième au KEV. Une équipe messagerie qui a corrigé la paire de janvier a encore celui-ci.

### Cisco SD-WAN, Dell RecoverPoint et Chrome

Le 25 février, la CISA ajoute [CVE-2026-20127](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems), un contournement d'authentification sur Cisco Catalyst SD-WAN Controller et Manager, et [CVE-2022-20775](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems), un path traversal dans Cisco SD-WAN. Le regroupement du mois parle d'une vague de contournement d'authentification pour les deux. Le catalogue les distingue : contournement pour CVE-2026-20127, path traversal pour le CVE de 2022. La référence CISA est la directive d'urgence ED 26-03. [CVE-2026-22769](https://www.dell.com/support/kbdoc/en-us/000426773/dsa-2026-079) est un identifiant en dur dans Dell RecoverPoint for Virtual Machines, ajouté le 18 février. Un secret en dur ne « vieillit » pas parce que le produit ne sert qu'à la sauvegarde. [CVE-2026-2441](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_13.html) est un use-after-free CSS dans Chromium, ajouté le 17 février.

Autres lignes KEV de février à ticket si le produit est présent : désérialisation Roundcube CVE-2025-49113 et XSS CVE-2025-68461 (20 février), désérialisation SolarWinds Web Help Desk CVE-2025-40551 (3 février) et contournement de contrôle CVE-2025-40536 (12 février), téléchargement de code sans contrôle d'intégrité Notepad++ [CVE-2025-15556](https://notepad-plus-plus.org/news/clarification-security-incident/) (12 février), injection de commande React Native Community CLI CVE-2025-11953 (5 février), injection de commande Soliton FileZen CVE-2026-25108 (24 février), et Sangoma FreePBX CVE-2019-19006 et CVE-2025-64328 (3 février).

## Fuites, rançongiciels et menaces

Les 2 et 3 février, ShinyHunters diffuse des comptes Panera Bread. Have I Been Pwned en vérifie 5,1 millions. Les attaquants avaient revendiqué 14 millions. Le décompte vérifié est 5,1 millions ; le chiffre de 14 millions reste une revendication.

Le 20 février, Advantest, le fabricant japonais d'équipements de test de semiconducteurs, divulgue une intrusion rançongiciel perturbatrice. Elle est ensuite confirmée comme une fuite de données. Les sources du mois ne donnent ni volume d'enregistrements ni CVE.

Comparitech suit 692 incidents rançongiciel dans le monde en février. Les mêmes comptes rendus indiquent que le hameçonnage assisté par IA et l'exploitation d'équipements de bord restent élevés. 692 est le décompte d'incidents donné pour le mois, pas un pourcentage d'une année sur l'autre.

## Priorités pour les défenseurs

Installer les mises à jour Windows de février pour CVE-2026-21510, CVE-2026-21513, CVE-2026-21519, CVE-2026-21525 et CVE-2026-21533, et la mise à jour Office pour Word CVE-2026-21514. Le catalogue KEV classe ce CVE sous Microsoft Office, donc la cumulative Windows ne le couvre pas. Les bugs Word et Shell sont déclenchés par l'utilisateur. Le bug de gestion de privilèges est ce qui suit un pied dans la place. Pour une équipe en France ou dans l'UE, ces six bugs exploités du même Patch Tuesday sont le lot pour lequel la priorisation de style CERT-FR et ANSSI est faite : une fenêtre de changement qui inclut les canaux Windows et Office, puis la liste des hôtes où l'un des deux manque.

BeyondTrust Remote Support et Privileged Remote Access prennent CVE-2026-1731 tout de suite. C'est une injection de commande pré-authentification avec drapeau rançongiciel, sur un produit dont le métier est de contrôler d'autres systèmes. SmarterMail prend CVE-2026-24423 même si les deux CVE de janvier sont déjà corrigés.

Les contrôleurs et managers Cisco Catalyst SD-WAN suivent ED 26-03 pour CVE-2026-20127 et CVE-2022-20775. Dell RecoverPoint for VMs tourne et corrige au-delà des identifiants en dur de CVE-2026-22769 : les appliances de sauvegarde sont un endroit où les secrets se cachent. Notepad++ CVE-2025-15556 est un bug d'intégrité de mise à jour : les hôtes qui mettent l'éditeur à jour depuis Internet ont besoin de la version corrigée, pas d'une politique qui dit « ce n'est qu'un éditeur de texte ».

Panera est un sujet de réutilisation d'identifiants et de réinitialisation à 5,1 millions de comptes vérifiés, pas au 14 millions revendiqués. Advantest est une fuite de données par rançongiciel confirmée, sans volume public. On n'en invente pas un dans la chronologie interne.

## Sources

- [Catalogue CISA des vulnérabilités exploitées](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Microsoft CVE-2026-21510](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21510)
- [Microsoft CVE-2026-21513](https://msrc.microsoft.com/update-guide/advisory/CVE-2026-21513)
- [Microsoft CVE-2026-21514](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21514)
- [Microsoft CVE-2026-21519](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21519)
- [Microsoft CVE-2026-21525](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21525)
- [Microsoft CVE-2026-21533](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21533)
- [BeyondTrust BT26-02, CVE-2026-1731](https://www.beyondtrust.com/trust-center/security-advisories/bt26-02)
- [Notes de version SmarterMail, CVE-2026-24423](https://www.smartertools.com/smartermail/release-notes/current)
- [CISA ED 26-03, Cisco SD-WAN CVE-2026-20127 et CVE-2022-20775](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems)
- [Dell DSA-2026-079, RecoverPoint for VMs CVE-2026-22769](https://www.dell.com/support/kbdoc/en-us/000426773/dsa-2026-079)
- [Mise à jour Chrome stable, 13 février 2026](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_13.html)
- [Clarification Notepad++ sur l'incident, CVE-2025-15556](https://notepad-plus-plus.org/news/clarification-security-incident/)
- [Avis SolarWinds, Web Help Desk CVE-2025-40551](https://www.solarwinds.com/trust-center/security-advisories/cve-2025-40551)
- [BleepingComputer, fuite Panera Bread](https://www.bleepingcomputer.com/news/security/panera-bread-data-breach-impacts-51-million-accounts-not-14-million-customers/)
- [SecurityWeek, rançongiciel chez Advantest](https://www.securityweek.com/chip-testing-giant-advantest-hit-by-ransomware/)
- [CM Alliance, attaques et fuites de février 2026](https://www.cm-alliance.com/cybersecurity-blog/february-2026-recent-cyber-attacks-data-breaches-ransomware-attacks)
