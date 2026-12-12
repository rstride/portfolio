---
id: "NEWS-2026-08"
title: "Veille cybersécurité — Août 2026 : McKesson (284 M), Lazarus AFD et 964 attaques"
seoTitle: "Veille cyber août 2026 : McKesson & Lazarus"
excerpt: "Veille cyber août 2026 : 31 KEV CISA, 964 victimes ransomware, McKesson (284 M), zero-day Lazarus CVE-2026-68820, TeamCity, vCenter et Metabase."
seoDescription: "Veille cyber août 2026 : 31 KEV CISA, 964 victimes ransomware, McKesson (284 M), zero-day Lazarus CVE-2026-68820, TeamCity, vCenter et Metabase."
date: "2026-08-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2026-68820", "CVE-2026-63077", "CVE-2026-59310", "LAZARUS"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Août 2026 a atteint 31 KEV CISA et 964 victimes ransomware, dominés par la revendication ShinyHunters sur McKesson (284 M via Snowflake) et le zero-day Windows AFD CVE-2026-68820 exploité par Lazarus, aux côtés de TeamCity CVE-2026-63077, vCenter CVE-2026-59310 et Metabase CVE-2026-72898.

## Vulnérabilités critiques et KEV

La CISA a ajouté **31** vulnérabilités en août 2026. **Trois** sont liées à des campagnes de rançongiciel connues. Une quatrième, la faille Windows AFD, est celle que le dossier rattache nommément au groupe Lazarus.

Les trois liées au rançongiciel :

- **CVE-2026-63077**, désérialisation JetBrains TeamCity (5 août). [JetBrains](https://blog.jetbrains.com/teamcity/2026/07/cve-2026-63077/). Un serveur de build que l’on peut désérialiser est une usine de logiciels signés pour l’attaquant.
- **CVE-2026-72898**, injection SQL Metabase (11 août). [Metabase](https://www.metabase.com/blog/security-update). Les bases de business intelligence sont l’endroit où vivent les identifiants de l’entrepôt.
- **CVE-2026-59310**, traversée de chemin Broadcom VMware vCenter (18 août). [Broadcom](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/38017). vCenter est le plan de contrôle du parc virtuel. Une traversée de chemin à cet endroit n’est pas une seule machine invitée.

**CVE-2026-68820**, use-after-free dans le pilote Windows Ancillary Function Driver pour WinSock, a été ajouté le 11 août. Le dossier le relie à une exploitation zero-day par **Lazarus**. La ligne de catalogue elle-même n’est pas marquée comme usage rançongiciel connu ; l’attribution de l’acteur est la raison de le placer malgré tout avec le trio rançongiciel. [Microsoft](https://portal.msrc.microsoft.com/en-US/security-guidance/advisory/CVE-2026-68820). La même vague Windows et SharePoint comprend le double-free Internet Key Exchange **CVE-2026-33824** (18 août) et l’authentification faible SharePoint **CVE-2026-55040** (18 août). Le dossier groupe ces failles avec le bug AFD comme des zero-days.

KEV d’administration à distance et d’infrastructure qui ne doivent pas attendre le cycle mensuel : contournements d’authentification N-able N-central **CVE-2026-18577** (3 août) et **CVE-2026-18556** (4 août) ; inspection de tas Cisco Secure Firewall ASA et FTD **CVE-2026-20349** (11 août) ; injection de commandes Progress LoadMaster **CVE-2026-8037** (7 août) ; absence de chiffrement de données sensibles Apache Tomcat **CVE-2026-34486** (4 août). L’injection de code côté plateformes d’IA est arrivée avec IBM Langflow **CVE-2026-9198** (4 août) et Ray **CVE-2025-62593** (17 août). PaperCut NG/MF a fermé le mois avec une authentification manquante **CVE-2026-81578** et une réflexion non sûre **CVE-2026-82078** (31 août).

## Fuites, rançongiciels et menaces

**ShinyHunters** a revendiqué le vol de **284 millions** d’enregistrements liés à des patients dans l’environnement Snowflake de **McKesson**, après du hameçonnage vocal. « Revendiqué » est le verbe du dossier vérifié. Cela reste la plus grande exposition nommée du mois, et le chemin est assez précis pour agir : du hameçonnage vocal vers une identité Snowflake, pas un zero-day mystérieux dans la clinique. Quiconque fédère l’identité des collaborateurs vers Snowflake doit partir du principe qu’un appel au support ou à l’IT peut devenir une connexion à l’entrepôt.

Les sites de fuite de rançongiciel ont listé **964** victimes, le mois le plus chargé de 2026 jusqu’alors, dans la logistique, la santé, l’énergie et l’industrie. **Shell** et **General Electric** sont les divulgations énergie et industrie nommées. Le dossier source ne donne pas de décompte séparé pour ces deux-là.

## Priorités pour les défenseurs

- Ordre de correctifs : vCenter **CVE-2026-59310**, TeamCity **CVE-2026-63077**, Metabase **CVE-2026-72898**, puis le correctif Windows AFD pour **CVE-2026-68820** sur tout ce qui intéresse Lazarus (postes joints au domaine, bastions, postes d’administration). Confronter la date KEV, le 11 août, à vos numéros de build plutôt qu’à une étiquette générique de « Patch Tuesday d’août ».
- **CVE-2026-18577** et **CVE-2026-18556** sur N-central sont des contournements d’authentification d’outil d’administration à distance, à deux jours d’intervalle. Si un RMM peut être ouvert sans le vrai facteur, chaque tenant client derrière lui est dans le périmètre. Le retirer d’Internet jusqu’à la fermeture des contournements.
- Pour la revendication McKesson, le contrôle qui aurait compté n’est pas un réglage Snowflake inventé après coup. C’est une MFA résistante au hameçonnage sur l’identité qui peut interroger des tables à l’échelle des patients, plus une liste revue de qui le peut. Le hameçonnage vocal bat les facteurs de connaissance et les réinitialisations par le support.
- Les lecteurs énergie et industrie dans l’UE, avec Shell nommé à côté de l’industrie et de la logistique dans le mois des 964 victimes, peuvent aligner cela sur ce qu’attendent l’ANSSI et le CERT-FR des opérateurs critiques : vCenter et le RMM sont les chemins d’administration, et une identité cloud hameçonnée par la voix est un incident de disponibilité quand l’entrepôt alimente les opérations.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [JetBrains TeamCity, CVE-2026-63077](https://blog.jetbrains.com/teamcity/2026/07/cve-2026-63077/)
- [Mise à jour de sécurité Metabase](https://www.metabase.com/blog/security-update)
- [Broadcom vCenter, CVE-2026-59310](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/38017)
- [Microsoft, CVE-2026-68820](https://portal.msrc.microsoft.com/en-US/security-guidance/advisory/CVE-2026-68820)
- [Microsoft, CVE-2026-33824](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-33824)
- [Microsoft, CVE-2026-55040](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-55040)
- [N-able N-central 2026.3 HF1](https://documentation.n-able.com/N-central/Release_Notes/GA/Content/N-central_2026.3_HF1_Release_Notes.htm)
- [Cisco ASA/FTD, CVE-2026-20349](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-dos-dzv4mQFF)
- [Ray, GHSA-q279-jhrf-cc6v](https://github.com/ray-project/ray/security/advisories/GHSA-q279-jhrf-cc6v)
- [CM Alliance — août 2026](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-in-august-2026)
- [Strobes — fuites d’août 2026](https://strobes.co/blog/biggest-data-breaches-august-2026/)
- [RSecurity — août 2026](https://rsecurity.tech/august-2026-cyber-attacks-data-breaches-report/)
