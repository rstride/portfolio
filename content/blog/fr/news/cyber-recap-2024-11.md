---
id: "NEWS-2024-11"
title: "Veille cybersécurité — Novembre 2024 : zero-days PAN-OS, Salt Typhoon et Hot Topic"
seoTitle: "Veille cyber nov 2024 : PAN-OS, Salt Typhoon"
seoDescription: "Veille cyber novembre 2024 : 22 KEV CISA, PAN-OS CVE-2024-0012 et CVE-2024-9474, zero-days macOS, VMware vCenter, Salt Typhoon et fuite Hot Topic."
excerpt: "Veille cyber novembre 2024 : 22 KEV CISA, PAN-OS CVE-2024-0012 et CVE-2024-9474, zero-days macOS, VMware vCenter, Salt Typhoon et fuite Hot Topic."
date: "2024-11-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2024", "CVE-2024-0012", "CVE-2024-9474", "PAN-OS", "SALT-TYPHOON"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Novembre 2024 a vu 22 ajouts KEV CISA, dominés par la chaîne PAN-OS CVE-2024-0012 et CVE-2024-9474 chez Palo Alto Networks, deux zero-days Apple macOS Intel et VMware vCenter. Côté menaces : confirmation officielle des intrusions télécoms Salt Typhoon et fuite de 56,9 millions de comptes chez Hot Topic.

## Vulnérabilités critiques et ajouts CISA KEV

La CISA a ajouté **22 CVE** en novembre 2024. **Cinq** sont marquées pour un usage ransomware connu. Le mois est dominé par des interfaces d’administration qui n’auraient jamais dû être exposées à Internet : PAN-OS, Expedition et vCenter.

### Interface d’administration PAN-OS et Expedition

**CVE-2024-0012** est un contournement d’authentification sur l’interface web d’administration PAN-OS. **CVE-2024-9474** est une élévation de privilèges réalisée par injection de commande sur la même interface. Palo Alto Networks a publié les deux dans **PAN-SA-2024-0015**. Les deux entrent au KEV le **18 novembre**, et les deux sont marquées pour un usage ransomware connu. Enchaînées, elles transforment une interface d’administration exposée en exécution de code privilégiée sur le pare-feu. Le pare-feu devient alors un point de lecture des politiques de trafic, du matériel VPN, et un chemin vers les réseaux qu’il était censé séparer.

L’outil de migration Expedition encaisse trois autres failles activement exploitées. **CVE-2024-5910** (KEV le 7 novembre) est une authentification manquante. **CVE-2024-9463** et **CVE-2024-9465** (KEV le 14 novembre, avis PAN-SA-2024-0010) sont une injection de commande et une injection SQL. Expedition détient la configuration des pare-feu qu’il migre. Il est souvent laissé allumé après le projet, sur un réseau qui joint les plans d’administration de production. C’est un pire endroit pour être non authentifié qu’un CMS marketing.

### Microsoft, Apple et vCenter

Le 12 novembre, le KEV accueille deux bugs Windows du Patch Tuesday du mois. **CVE-2024-49039** (usage ransomware connu) est une élévation de privilèges dans le Planificateur de tâches. Après un pied initial, le planificateur est le moyen d’obtenir un contexte SYSTEM persistant sans exploit noyau. **CVE-2024-43451** est une divulgation de condensat NTLMv2 par usurpation. L’utilisateur n’a pas à saisir de mot de passe. Une interaction forgée suffit pour que le client s’authentifie vers un point contrôlé par l’attaquant et laisse fuir le condensat. Ces condensats se cassent hors ligne ou se relaient, ce qui explique que cette classe de bug côtoie les entrées ransomware même lorsque la ligne KEV n’est pas marquée « usage connu ».

Apple publie des correctifs le **19 novembre** pour les Mac à processeur Intel. **CVE-2024-44308** (exécution de code à distance dans JavaScriptCore) et **CVE-2024-44309** (XSS WebKit) entrent au KEV le **21 novembre**. Les deux ont été exploités contre des Mac Intel. WebKit sur macOS est le moteur de navigation et un composant système ; une exécution de code à cet endroit ne reste pas dans un profil de navigateur.

**CVE-2024-38812** et **CVE-2024-38813** (KEV le 20 novembre) sont un dépassement de tampon dans le tas avec exécution de code à distance, et une élévation de privilèges, dans l’implémentation DCERPC de vCenter. vCenter est le plan de contrôle du parc virtuel. DCERPC sur ce service n’est pas un site destiné aux utilisateurs, ce qui explique qu’il échappe aux scans externes et qu’une corruption mémoire pré-authentification y soit un incident de centre de données.

### Les autres entrées de novembre liées aux ransomwares

**CVE-2024-51567** (KEV le 7 novembre, usage ransomware connu) est un défaut de permissions par défaut dans CyberPanel. **CVE-2023-28461** (KEV le 25 novembre, usage ransomware connu) est une authentification manquante sur une fonction critique d’Array Networks AG et vxAG ArrayOS. Avec les deux failles PAN-OS et le Planificateur de tâches, cela fait les cinq.

À corriger si le produit est présent : élévation dans le framework Android **CVE-2024-43093** (KEV le 7 novembre), injection de commande dans Progress Kemp LoadMaster **CVE-2024-1212** (KEV le 18 novembre), et autorisation incorrecte dans Oracle Agile PLM **CVE-2024-21287** (KEV le 21 novembre). Répartiteurs de charge et PLM ont la même forme que les bugs de pare-feu : un service d’administration, souvent exposé, avec autorité sur le trafic ou sur les données produit.

La liste de novembre recatalogue aussi des failles plus anciennes encore vues en exploitation, dont un XSS Cisco ASA (CVE-2014-2120), une traversée de chemin Jira (CVE-2021-26086), une inclusion de fichier local Metabase (CVE-2021-41277), une traversée de répertoire Nostromo (CVE-2019-16278), et sur les caméras PTZOptics un contournement d’authentification plus une injection de commande (CVE-2024-8956, CVE-2024-8957). Une caméra avec injection de commande est à la fois un problème de sûreté physique et un problème réseau.

| Ajout | CVE | Produit | Problème | Usage ransomware |
| --- | --- | --- | --- | --- |
| 2024-11-07 | [CVE-2024-51567](https://nvd.nist.gov/vuln/detail/CVE-2024-51567) | CyberPanel | Permissions par défaut incorrectes | Connu |
| 2024-11-07 | [CVE-2024-5910](https://nvd.nist.gov/vuln/detail/CVE-2024-5910) | PAN Expedition | Authentification manquante | Non signalé |
| 2024-11-12 | [CVE-2024-43451](https://nvd.nist.gov/vuln/detail/CVE-2024-43451) | Windows | Divulgation de condensat NTLMv2 | Non signalé |
| 2024-11-12 | [CVE-2024-49039](https://nvd.nist.gov/vuln/detail/CVE-2024-49039) | Planificateur de tâches | Élévation de privilèges | Connu |
| 2024-11-14 | [CVE-2024-9463](https://nvd.nist.gov/vuln/detail/CVE-2024-9463) | PAN Expedition | Injection de commande | Non signalé |
| 2024-11-14 | [CVE-2024-9465](https://nvd.nist.gov/vuln/detail/CVE-2024-9465) | PAN Expedition | Injection SQL | Non signalé |
| 2024-11-18 | [CVE-2024-0012](https://nvd.nist.gov/vuln/detail/CVE-2024-0012) | Administration PAN-OS | Contournement d’authentification | Connu |
| 2024-11-18 | [CVE-2024-9474](https://nvd.nist.gov/vuln/detail/CVE-2024-9474) | Administration PAN-OS | Injection de commande | Connu |
| 2024-11-18 | [CVE-2024-1212](https://nvd.nist.gov/vuln/detail/CVE-2024-1212) | Kemp LoadMaster | Injection de commande | Non signalé |
| 2024-11-20 | [CVE-2024-38812](https://nvd.nist.gov/vuln/detail/CVE-2024-38812) | VMware vCenter | Dépassement de tampon | Non signalé |
| 2024-11-20 | [CVE-2024-38813](https://nvd.nist.gov/vuln/detail/CVE-2024-38813) | VMware vCenter | Élévation de privilèges | Non signalé |
| 2024-11-21 | [CVE-2024-44308](https://nvd.nist.gov/vuln/detail/CVE-2024-44308) | Apple (Mac Intel) | RCE JavaScriptCore | Non signalé |
| 2024-11-21 | [CVE-2024-44309](https://nvd.nist.gov/vuln/detail/CVE-2024-44309) | Apple (Mac Intel) | XSS WebKit | Non signalé |
| 2024-11-25 | [CVE-2023-28461](https://nvd.nist.gov/vuln/detail/CVE-2023-28461) | Array Networks ArrayOS | Authentification manquante | Connu |

## Fuites de données, ransomwares et campagnes majeures

Les **11, 12 et 13 novembre 2024**, le FBI et la CISA confirment officiellement que l’acteur étatique chinois **Salt Typhoon** a compromis plusieurs fournisseurs américains de haut débit et de télécoms. Le même groupe est aussi suivi sous les noms Earth Estries, FamousSparrow et Ghost Emperor. La compromission couvre des relevés d’appels clients, des systèmes de demandes d’interception judiciaire, et les communications privées d’un nombre limité de responsables du gouvernement américain. Ce n’est pas un chiffrement de ransomware. C’est de la collecte sur les systèmes qui transportent le trafic des autres, et sur les systèmes censés servir l’interception légale. Toute organisation qui dépend de ces opérateurs hérite d’une incertitude sur les métadonnées d’appels et sur l’intégrité de l’outillage d’accès légal, même si ses propres postes n’étaient pas la victime initiale.

Le **11 novembre 2024**, Have I Been Pwned notifie environ **56,9 millions** de comptes — le décompte est **56 904 909** — après qu’un acteur de BreachForums nommé `Satanic` a publié des données clients de **Hot Topic**, **BoxLunch** et **Torrid**. L’ensemble comprend des données personnelles, l’historique d’achats et des données partielles de carte. Une fuite retail de cette taille compte moins comme une réinitialisation de mot de passe unique que comme un corpus durable pour la fraude ciblée : l’historique d’achats rend un hameçonnage spécifique.

## Priorités défensives

1. **Retirer d’Internet les interfaces d’administration PAN-OS et corriger CVE-2024-0012 et CVE-2024-9474.** Les deux sont marquées pour un usage ransomware connu et ont été chaînées sur des plans d’administration exposés. Ensuite, trouver les instances Expedition et corriger CVE-2024-5910, CVE-2024-9463 et CVE-2024-9465, ou éteindre l’outil si la migration est terminée. Une VM de migration qui détient les configurations de pare-feu est un second plan d’administration.

2. **Corriger vCenter pour CVE-2024-38812 et CVE-2024-38813 et restreindre DCERPC au réseau d’administration.** Dépassement de tas plus élévation sur le plan de contrôle virtuel est un événement de centre de données. Scanner le service depuis le réseau qu’un attaquant utiliserait vraiment, pas seulement depuis un hôte de rebond déjà de confiance.

3. **Traiter CVE-2024-43451 comme un vol d’identifiants.** La divulgation NTLMv2 n’exige pas un mot de passe saisi. Préférer Kerberos, réduire NTLM là où l’environnement le permet, et surveiller les authentifications vers des hôtes inattendus après l’ouverture d’un document ou d’un partage. Corriger CVE-2024-49039 dans le même cycle Windows : l’élévation via le Planificateur de tâches est l’étape suivante une fois qu’un condensat ou un hameçonnage a pris.

4. **Corriger les Mac Intel pour CVE-2024-44308 et CVE-2024-44309.** L’exploitation visait spécifiquement les Mac à base Intel. Les bugs WebKit ne sont pas « navigateur seulement » sur les plateformes Apple. Pour les opérations qui dépendent des télécoms, Salt Typhoon est une raison de considérer que des relevés d’appels détenus par un opérateur américain compromis peuvent être exposés, et de séparer ce risque du correctif des postes. Aucun correctif de portable ne répare une intrusion sur un système d’interception chez l’opérateur. Les équipes françaises qui exploitent PAN-OS, vCenter ou Expedition sont sur la même surface technique, sans qu’un numéro d’avis CERT-FR soit fabriqué ici.

## Sources

- [Catalogue CISA des vulnérabilités exploitées connues](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CM Alliance — attaques, fuites et ransomwares, novembre 2024](https://www.cm-alliance.com/cybersecurity-blog/november-2024-recent-cyber-attacks-data-breaches-ransomware-attacks)
- [Palo Alto Networks — CVE-2024-0012](https://security.paloaltonetworks.com/CVE-2024-0012)
- [Palo Alto Networks — CVE-2024-9474](https://security.paloaltonetworks.com/CVE-2024-9474)
- [Palo Alto Networks — CVE-2024-5910](https://security.paloaltonetworks.com/CVE-2024-5910)
- [Palo Alto Networks — PAN-SA-2024-0010 (Expedition)](https://security.paloaltonetworks.com/PAN-SA-2024-0010)
- [Microsoft — CVE-2024-49039](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2024-49039)
- [Microsoft — CVE-2024-43451](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-43451)
- [Apple — article de support 121752](https://support.apple.com/en-us/121752)
- [Broadcom — avis vCenter](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/24968)
- [Bulletin de sécurité Android du 1er novembre 2024](https://source.android.com/docs/security/bulletin/2024-11-01)
- [CyberPanel — CVE-2024-51567](https://cyberpanel.net/blog/detials-and-fix-of-recent-security-issue-and-patch-of-cyberpanel)
- [Progress — Kemp LoadMaster CVE-2024-1212](https://community.progress.com/s/article/Release-Notice-LMOS-7-2-59-2-7-2-54-8-7-2-48-10-CVE-2024-1212)
- [Oracle — CVE-2024-21287](https://www.oracle.com/security-alerts/alert-cve-2024-21287.html)
