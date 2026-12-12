---
id: "NEWS-2026-03"
title: "Veille cybersécurité — Mars 2026 : supply chain TeamPCP, Cisco FMC et n8n"
seoTitle: "Veille cyber mars 2026 : TeamPCP, Cisco FMC"
excerpt: "Veille cyber mars 2026 : 26 KEV CISA, attaque supply chain TeamPCP (Trivy, LiteLLM, Telnyx), Cisco FMC CVE-2026-20131, VMware Aria et n8n."
seoDescription: "Veille cyber mars 2026 : 26 KEV CISA, attaque supply chain TeamPCP (Trivy, LiteLLM, Telnyx), Cisco FMC CVE-2026-20131, VMware Aria et n8n."
date: "2026-03-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "TEAMPCP", "CVE-2026-20131", "CVE-2026-22719", "CVE-2025-68613"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Mars 2026 a cumulé 26 ajouts KEV CISA et près de 800 revendications ransomware, dominés par l'attaque supply chain TeamPCP (Trivy, LiteLLM, Telnyx). Failles clés : Cisco FMC CVE-2026-20131, VMware Aria CVE-2026-22719 et n8n CVE-2025-68613, plus la fuite Marquis (672 K).

## Vulnérabilités critiques et KEV

La CISA a ajouté **26** vulnérabilités au catalogue KEV en mars 2026. **Deux** sont liées à des campagnes de rançongiciel connues. Ce sont elles qu’il faut traiter en premier : le catalogue ne signale plus un risque théorique, il enregistre un usage déjà observé dans des intrusions.

**Cisco Secure Firewall Management Center, CVE-2026-20131** (ajout le 19 mars, usage rançongiciel connu) est une désérialisation de données non fiables dans FMC et dans la gestion pare-feu Security Cloud Control. Une console de management n’est pas un équipement de plus : c’est le point qui pousse politiques, secrets et changements vers tout le parc. [Avis Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc-rce-NKhnULJh).

**SolarWinds Web Help Desk, CVE-2025-26399** (ajout le 9 mars, usage rançongiciel connu) est l’autre entrée liée au rançongiciel : désérialisation sur un outil de centre de services, souvent connecté au réseau interne et à des workflows privilégiés. [Avis SolarWinds](https://www.solarwinds.com/trust-center/security-advisories/cve-2025-26399).

**Broadcom VMware Aria Operations, CVE-2026-22719** (ajout le 3 mars) est une injection de commandes dans la plateforme d’exploitation de la virtualisation. [Avis Broadcom](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/36947). **n8n, CVE-2025-68613** (ajout le 11 mars) concerne le contrôle insuffisant de code géré dynamiquement dans le moteur de workflows. Ces hôtes stockent en général les jetons d’API de tout ce qu’ils orchestrent : une exécution de code y devient une collecte de secrets. [Avis n8n](https://github.com/n8n-io/n8n/security/advisories/GHSA-v98v-ff95-f3cp).

Le même mois, le catalogue a aussi enregistré :

- le contournement d’authentification Ivanti Endpoint Manager, **CVE-2026-1603** (9 mars), et la désérialisation Microsoft SharePoint, **CVE-2026-20963** (18 mars) ;
- côté navigateurs et terminaux : écriture hors limites Google Skia **CVE-2026-3909** et Chromium V8 **CVE-2026-3910** (13 mars), corruption mémoire Qualcomm **CVE-2026-21385** (3 mars), dépassement de tampon Apple **CVE-2025-31277** (20 mars) ;
- chaîne d’approvisionnement et périmètre : code malveillant embarqué dans Trivy **CVE-2026-33634** (26 mars), injection de code Langflow **CVE-2026-33017** (25 mars), lecture hors limites Citrix NetScaler **CVE-2026-3055** (30 mars).

## Fuites, rançongiciels et menaces

**TeamPCP** a mené une campagne coordonnée contre la chaîne d’approvisionnement des développeurs et des outils d’IA. L’attaque a compromis **Trivy**, les versions **1.82.7** et **1.82.8** de **LiteLLM**, et des paquets **Telnyx**, pour collecter des secrets de développement et de cloud. L’entrée KEV Trivy ci-dessus est le marqueur catalogue du code malveillant embarqué dans ce scanner. Un job de CI ou un poste qui a installé ces versions doit être traité comme une exposition d’identifiants : faire tourner les clés cloud, les jetons de registre et les secrets d’API utilisés par le build, puis reconstruire depuis un pin connu sain.

Les revendications de rançongiciel ont atteint un pic depuis le début de l’année. Comparitech en a compté **780**, en hausse de 13 % sur un mois. Breachsense a suivi **808** victimes revendiquées chez **65** groupes.

Le 18 mars, la fintech texane **Marquis** a confirmé qu’un groupe de rançongiciel avait volé les données de **672 000** personnes, puis a engagé une action contre SonicWall au sujet d’une compromission de sauvegarde. La Commission européenne a figuré parmi les incidents publics marquants du mois en Europe et aux États-Unis. Le dossier vérifié utilisé ici ne donne pas de décompte de victimes pour cet incident.

## Priorités pour les défenseurs

- Corriger **CVE-2026-20131** sur Cisco FMC et **CVE-2025-26399** sur SolarWinds Web Help Desk avant le reste du backlog de mars. Les deux sont au KEV avec un usage rançongiciel connu. Les interfaces d’administration des pare-feu et du help desk ne doivent pas être exposées sur Internet ; un bastion ou un VPN suffit pour les administrateurs.
- Recenser n8n, VMware Aria Operations, Ivanti Endpoint Manager et SharePoint Server, y compris les instances « uniquement internes ». Une date d’ajout au KEV signifie que l’exploitation est déjà observée. Les plans de management internes sont précisément le chemin qu’emprunte un rançongiciel une fois le premier accès obtenu.
- Reprendre la confiance dans la chaîne de build. Épingler **Trivy** et **LiteLLM**, exclure explicitement **1.82.7** et **1.82.8**, et revoir les dépendances liées à Telnyx. **CVE-2026-33634** est le marqueur KEV du code malveillant dans Trivy. Faire tourner les secrets que ces outils pouvaient lire.
- Pour les équipes du secteur public en France et dans l’UE, le signal sur la Commission européenne sert de cadrage, pas de fait divers lointain. Croiser les dates KEV de la CISA avec les avis du CERT-FR et les priorités de durcissement de l’ANSSI : consoles d’administration exposées, appliances de sauvegarde et secrets de CI sont les chemins réellement utilisés en mars.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Avis Cisco, CVE-2026-20131](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc-rce-NKhnULJh)
- [Avis SolarWinds, CVE-2025-26399](https://www.solarwinds.com/trust-center/security-advisories/cve-2025-26399)
- [Avis Broadcom, CVE-2026-22719](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/36947)
- [Avis n8n, GHSA-v98v-ff95-f3cp](https://github.com/n8n-io/n8n/security/advisories/GHSA-v98v-ff95-f3cp)
- [Avis Trivy, GHSA-69fq-xp46-6x23](https://github.com/advisories/GHSA-69fq-xp46-6x23)
- [Avis Ivanti EPM, CVE-2026-1603](https://hub.ivanti.com/s/article/Security-Advisory-EPM-February-2026-for-EPM-2024?language=en_US)
- [Avis Microsoft, CVE-2026-20963](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-20963)
- [BleepingComputer — Marquis](https://www.bleepingcomputer.com/news/security/marquis-ransomware-gang-stole-data-of-672-000-people-in-2025-cyberattack/)
- [Comparitech — bilan rançongiciel de mars 2026](https://www.comparitech.com/news/ransomware-roundup-march-2026/)
- [PlayCISO — récapitulatif de mars 2026](https://playciso.com/blog/march-2026-cybersecurity-breaches-roundup)
- [CM Alliance — mars 2026](https://www.cm-alliance.com/cybersecurity-blog/biggest-cyber-attacks-data-breaches-ransomware-attacks-of-march-2026)
