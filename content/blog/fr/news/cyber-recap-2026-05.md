---
id: "NEWS-2026-05"
title: "Veille cybersécurité — Mai 2026 : offensive TeamPCP, PAN-OS, Foxconn et Zara"
seoTitle: "Veille cyber mai 2026 : TeamPCP & PAN-OS"
excerpt: "Veille cyber mai 2026 : 21 KEV CISA, offensive TeamPCP (Checkmarx/npm), Nx CVE-2026-48027, PAN-OS CVE-2026-0257, LiteLLM, Foxconn et Zara."
seoDescription: "Veille cyber mai 2026 : 21 KEV CISA, offensive TeamPCP (Checkmarx/npm), Nx CVE-2026-48027, PAN-OS CVE-2026-0257, LiteLLM, Foxconn et Zara."
date: "2026-05-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "TEAMPCP", "CVE-2026-0257", "CVE-2026-48027", "CVE-2026-42208"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Mai 2026 a vu 21 ajouts KEV CISA alors que TeamPCP intensifiait sa campagne supply chain sur Checkmarx, GitHub et npm. Failles majeures : Nx Console CVE-2026-48027, TanStack CVE-2026-45321, PAN-OS CVE-2026-0257 et LiteLLM CVE-2026-42208, plus des incidents chez Instructure Canvas, Foxconn et Zara.

## Vulnérabilités critiques et KEV

La CISA a ajouté **21** vulnérabilités en mai 2026. **Trois** sont liées à des campagnes de rançongiciel connues, et deux de ces trois se trouvent dans la chaîne JavaScript et TypeScript plutôt que sur un équipement de périmètre classique.

**Nx Console, CVE-2026-48027** (ajout le 27 mai, usage rançongiciel connu) est du code malveillant embarqué. [GHSA-c9j4-9m59-847w](https://github.com/nrwl/nx-console/security/advisories/GHSA-c9j4-9m59-847w). **TanStack, CVE-2026-45321** (même jour, usage rançongiciel connu également) est l’entrée jumelle côté chaîne d’approvisionnement. [GHSA-g7cv-rxg3-hmpx](https://github.com/TanStack/router/security/advisories/GHSA-g7cv-rxg3-hmpx). Un outil de développement qui tourne sur les postes et dans la CI est un coffre d’identifiants avec un clavier. Le lien avec le rançongiciel signifie que le rayon d’impact est le vol de secrets de build et le déploiement en aval, pas seulement une extension d’IDE vulnérable.

**Palo Alto Networks PAN-OS** porte le troisième KEV lié au rançongiciel et une seconde faille de périmètre. **CVE-2026-0257** (ajout le 29 mai, usage rançongiciel connu) est un contournement d’authentification. [Avis PAN](https://security.paloaltonetworks.com/CVE-2026-0257). **CVE-2026-0300** (ajout le 6 mai) est une écriture hors limites. [Avis PAN](https://security.paloaltonetworks.com/CVE-2026-0300). Le dossier décrit les deux comme des zero-days critiques de pare-feu exploités dans la nature. Un contournement d’authentification sur le pare-feu est un accès initial vers tout ce que le pare-feu devait protéger.

**BerriAI LiteLLM, CVE-2026-42208** (ajout le 8 mai) est une injection SQL dans la passerelle d’IA. [GHSA-r75f-5x8p-qvmc](https://github.com/BerriAI/litellm/security/advisories/GHSA-r75f-5x8p-qvmc). Le défaut de validation d’origine Langflow **CVE-2025-34291** a été ajouté le 21 mai. Une passerelle d’IA termine les clés de nombreux fournisseurs de modèles : une injection y devient un vol de clés.

À nommer aussi dans la réunion de correctifs :

- contournement d’authentification du contrôleur Cisco Catalyst SD-WAN **CVE-2026-20182** (14 mai), sous la même directive CISA **ED 26-03** que les failles SD-WAN Manager d’avril. [ED 26-03](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems) ;
- validation d’entrée incorrecte Ivanti EPMM **CVE-2026-6973** (7 mai). [Ivanti](https://hub.ivanti.com/s/article/May-2026-Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM-Multiple-CVEs?language=en_US) ;
- XSS Microsoft Exchange **CVE-2026-42897** (15 mai), plus le suivi de liens Defender **CVE-2026-41091** et le déni de service Defender **CVE-2026-45498** (20 mai) ;
- injection SQL Drupal Core **CVE-2026-9082** (22 mai) et traversée de répertoire Trend Micro Apex One on-prem **CVE-2026-34926** (21 mai).

## Fuites, rançongiciels et menaces

**TeamPCP** a étendu la campagne de chaîne d’approvisionnement vers **Checkmarx**, les workflows **GitHub** et les paquets **npm**. Mars avait déjà touché Trivy, LiteLLM et Telnyx. Mai déplace le même acteur vers l’outillage de sécurité applicative et vers le registre que ces outils font confiance. La question utile pour une équipe sécurité n’est pas « avons-nous lancé Nx ». C’est quelles identités de CI, quels jetons GitHub et quels droits de publication npm étaient présents sur les machines qui ont installé l’outillage compromis.

**ShinyHunters** a compromis la plateforme éducative **Instructure Canvas** en abusant d’un programme de comptes à faible friction, avec les dossiers du secteur éducatif pour cible. Des divulgations distinctes ont nommé **Foxconn** et **Zara**. Le volume mondial de rançongiciel a progressé d’environ 3 % sur un mois par rapport à avril. Le décompte vérifié d’avril est de 628 incidents ; cette veille ne transforme pas le pourcentage en un nouveau chiffre absolu.

## Priorités pour les défenseurs

- Traiter **CVE-2026-48027** et **CVE-2026-45321** comme des incidents d’identité, pas comme des tickets de dépendance. Retirer les versions malveillantes de Nx Console et de TanStack, puis faire tourner les jetons GitHub, les jetons npm et les clés cloud utilisés sur les postes de développement et les runners.
- Corriger PAN-OS **CVE-2026-0257** et **CVE-2026-0300** sur chaque pare-feu qui termine du trafic non fiable, et confirmer que le plan de management n’est pas joignable depuis Internet. Le lien rançongiciel sur le contournement d’authentification explique pourquoi cela passe devant les mises à jour de signatures de routine.
- Clore **ED 26-03** si le travail d’avril sur SD-WAN Manager n’incluait pas déjà le contournement contrôleur de mai, **CVE-2026-20182**. Une directive, deux mois d’ajouts au KEV.
- Les enseignes et industriels européens (Zara et Foxconn sont les cas d’entreprise nommés du mois) doivent partir de l’hypothèse que l’accès initial est soit un équipement de périmètre, soit un jeton de développeur. Les équipes françaises et européennes peuvent séquencer le travail comme le font en pratique le CERT-FR et l’ANSSI : d’abord l’administration exposée, ensuite la chaîne de build, ensuite la longue traîne Drupal, Exchange et gestion de postes.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Nx Console, GHSA-c9j4-9m59-847w](https://github.com/nrwl/nx-console/security/advisories/GHSA-c9j4-9m59-847w)
- [TanStack, GHSA-g7cv-rxg3-hmpx](https://github.com/TanStack/router/security/advisories/GHSA-g7cv-rxg3-hmpx)
- [Palo Alto, CVE-2026-0257](https://security.paloaltonetworks.com/CVE-2026-0257)
- [Palo Alto, CVE-2026-0300](https://security.paloaltonetworks.com/CVE-2026-0300)
- [LiteLLM, GHSA-r75f-5x8p-qvmc](https://github.com/BerriAI/litellm/security/advisories/GHSA-r75f-5x8p-qvmc)
- [CISA ED 26-03, Cisco SD-WAN](https://www.cisa.gov/news-events/directives/ed-26-03-mitigate-vulnerabilities-cisco-sd-wan-systems)
- [Ivanti EPMM, mai 2026](https://hub.ivanti.com/s/article/May-2026-Security-Advisory-Ivanti-Endpoint-Manager-Mobile-EPMM-Multiple-CVEs?language=en_US)
- [Drupal SA-CORE-2026-004](https://www.drupal.org/sa-core-2026-004)
- [SOCRadar — TeamPCP, mai 2026](https://socradar.io/blog/major-cyber-attacks-may-2026/)
- [Comparitech — bilan rançongiciel de mai 2026](https://www.comparitech.com/news/ransomware-roundup-may-2026/)
- [CM Alliance — mai 2026](https://www.cm-alliance.com/cybersecurity-blog/biggest-cyber-attacks-data-breaches-ransomware-attacks-of-may-2026)
