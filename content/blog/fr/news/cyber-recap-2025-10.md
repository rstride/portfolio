---
id: "NEWS-2025-10"
title: "Veille cybersécurité — Octobre 2025 : Cl0p sur Oracle EBS, F5 et RediShell"
seoTitle: "Veille cyber oct 2025 : Oracle EBS & F5"
seoDescription: "Veille cyber octobre 2025 : 31 KEV CISA, Cl0p sur Oracle EBS CVE-2025-61882, code source F5 BIG-IP, GitLab Red Hat, RediShell et DDoS 29,6 Tbps."
excerpt: "Veille cyber octobre 2025 : 31 KEV CISA, Cl0p sur Oracle EBS CVE-2025-61882, code source F5 BIG-IP, GitLab Red Hat, RediShell et DDoS 29,6 Tbps."
date: "2025-10-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "CVE-2025-61882", "CVE-2025-49844", "ORACLE", "F5", "REDIS"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Octobre 2025 a grimpé à 31 ajouts KEV CISA, dominés par les zero-days Oracle EBS exploités par Cl0p (CVE-2025-61882 et CVE-2025-61884) et Redis RediShell (CVE-2025-49844). Incidents majeurs : vol de code source F5 BIG-IP, fuite GitLab Red Hat (570 Go) et attaque DDoS Aisuru de 29,6 Tbps.

## Vulnérabilités critiques et KEV

La CISA a ajouté 31 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en octobre 2025. Trois sont liées à un usage rançongiciel connu : les deux failles Oracle E-Business Suite ci-dessous, et l'ancienne élévation Windows CVE-2021-43226.

### Oracle E-Business Suite

[CVE-2025-61882](https://www.oracle.com/security-alerts/alert-cve-2025-61882.html) entre au KEV le 6 octobre. C'est une exécution de code à distance pré-authentification, notée CVSS 9,8. [CVE-2025-61884](https://www.oracle.com/security-alerts/alert-cve-2025-61884.html), un SSRF, suit le 20 octobre. Les deux portent le drapeau rançongiciel du catalogue. Cl0p exploitait ces failles EBS depuis août 2025, chez des dizaines de clients entreprises et universités, avec des demandes de rançon signalées jusqu'à 50 millions de dollars. Harvard a été la première victime confirmée publiquement.

### Patch Tuesday Microsoft d'octobre

Les correctifs d'octobre couvrent plus de 170 CVE, dont trois zero-days exploités, ajoutés au KEV le 14 octobre. [CVE-2025-24990](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24990) est un déréférencement de pointeur non fiable dans le pilote de modem Agere ; le correctif retire le pilote. [CVE-2025-59230](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-59230) est un contrôle d'accès incorrect dans le service RAS de Windows, donc une élévation de privilèges. [CVE-2025-47827](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-47827) contourne Secure Boot d'IGEL OS par l'usage d'une clé périmée. Le 20 octobre, la CISA ajoute aussi le client SMB Windows [CVE-2025-33073](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2025-33073). Le 24 octobre, la désérialisation WSUS [CVE-2025-59287](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-59287) rejoint le catalogue. Une faille dans le service qui distribue les correctifs n'est pas un zero-day de poste de travail : elle touche chaque hôte qui fait confiance au serveur de mise à jour.

### Redis RediShell

Le 3 octobre, Wiz publie CVE-2025-49844, dit RediShell : un use-after-free vieux de 13 ans dans le moteur Lua de Redis, noté CVSS 10,0. La table KEV d'octobre ne contient pas ce CVE. La divulgation reste dans la liste de correctifs partout où Redis accepte du Lua depuis le réseau.

Autres ajouts KEV utiles sur un parc d'entreprise : exécution de code Adobe Experience Manager Forms [CVE-2025-54253](https://helpx.adobe.com/security/products/aem-forms/apsb25-82.html) (15 octobre), écriture hors limites Samsung CVE-2025-21043 (2 octobre), contournements d'authentification Kentico Xperience CVE-2025-2746 et CVE-2025-2747 (20 octobre), XSS Zimbra CVE-2025-27915 (7 octobre), Motex LANSCOPE CVE-2025-61932 (22 octobre), Adobe Commerce et Magento CVE-2025-54236 (24 octobre), DELMIA Apriso CVE-2025-6204 et CVE-2025-6205 (28 octobre), injection eval XWiki CVE-2025-24893 (30 octobre), et VMware Aria Operations / VMware Tools CVE-2025-41244 (30 octobre). Les 31 incluent aussi d'anciennes failles réinscrites, dont Bash CVE-2014-6278 et Juniper ScreenOS CVE-2015-7755.

## Fuites, rançongiciels et menaces

F5 a confirmé que des acteurs soupçonnés d'être étatiques ont volé le code source BIG-IP et le détail de vulnérabilités pas encore corrigées. Le NCSC britannique a confirmé une exploitation active, et la CISA a publié une directive d'urgence. Les sources avancent plus de 260 000 équipements exposés. Elles ne donnent pas d'identifiant CVE pour ces détails volés : aucun n'est déduit ici.

Le 1er octobre, Crimson Collective vole 570 Go sur le GitLab de Red Hat Consulting : plus de 28 000 dépôts privés et plus de 5 000 Customer Engagement Reports qui citent plus de 800 organisations. Un dépôt de conseil est une carte des réseaux des autres. Un client nommé dans ces rapports a un problème de rotation de secrets même si son propre Git n'a pas été touché.

Le 6 octobre, le botnet Aisuru produit une attaque par déni de service de 29,6 Tbps, décrite comme le plus gros DDoS volumétrique enregistré à cette date. Les sources nomment le botnet et le débit, pas une organisation victime.

Autres fuites divulguées : Prosper (plus de 17 millions de comptes), Conduent (plus de 10,5 millions de personnes, via des dépôts auprès de procureurs d'État américains), SimonMed Imaging (plus de 1,2 million de patients, rançongiciel Medusa). Après des échéances de rançon le 10 octobre, ShinyHunters, LAPSUS$ et Scattered Spider ouvrent un site de fuite Salesforce commun, dans le prolongement de la campagne OAuth Drift de septembre. Les 19 et 20 octobre, une panne AWS US-EAST-1 sur DynamoDB part d'une condition de course DNS et se propage à EC2 et aux Network Load Balancers. C'est une panne de disponibilité dont la cause logicielle est énoncée, pas une intrusion nommée.

## Priorités pour les défenseurs

Les clients Oracle EBS corrigent CVE-2025-61882 et CVE-2025-61884 et partent du principe que Cl0p a déjà cherché la faille pré-authentification. La confirmation publique de Harvard et des demandes signalées jusqu'à 50 millions de dollars donnent l'échelle. Pour un opérateur en France ou dans l'UE, une instance EBS joignable depuis Internet est la même urgence que celle qu'un avis CERT-FR ou une priorité ANSSI attache à un équipement de bord exploité : corriger, retirer la console d'Internet, et chercher des traces d'accès depuis août, date à laquelle l'exploitation par Cl0p est signalée.

Les parcs F5 BIG-IP appliquent les correctifs courants et réduisent l'exposition. Les faits confirmés sont le vol de code source et de vulnérabilités non corrigées, l'exploitation confirmée par le NCSC, une directive d'urgence CISA, et plus de 260 000 équipements exposés. Le dossier du mois ne fournit pas de numéro CVE à coller sur un ticket : le sujet est « exposition BIG-IP et correctifs manquants ».

Toute organisation citée dans un rapport d'engagement Red Hat Consulting fait tourner les secrets et jetons qui vivaient dans ces dépôts. 570 Go, plus de 28 000 dépôts et plus de 800 organisations citées sont les chiffres à donner à la direction.

Corriger Redis pour CVE-2025-49844 là où le scripting Lua est actif, et ne pas exposer Redis à des clients non fiables. Sous Windows, vérifier que le pilote de modem Agere de CVE-2025-24990 est retiré, pas seulement « mis à jour », puis corriger RASMan CVE-2025-59230, IGEL CVE-2025-47827, le client SMB CVE-2025-33073 et WSUS CVE-2025-59287. Un serveur de mise à jour vulnérable est un canal de distribution pour la suite.

## Sources

- [Catalogue CISA des vulnérabilités exploitées](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Alerte Oracle, CVE-2025-61882](https://www.oracle.com/security-alerts/alert-cve-2025-61882.html)
- [Alerte Oracle, CVE-2025-61884](https://www.oracle.com/security-alerts/alert-cve-2025-61884.html)
- [Microsoft CVE-2025-24990](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-24990)
- [Microsoft CVE-2025-59230](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-59230)
- [Microsoft CVE-2025-47827](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-47827)
- [Microsoft CVE-2025-33073](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2025-33073)
- [Microsoft CVE-2025-59287](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2025-59287)
- [Adobe APSB25-82, Experience Manager Forms CVE-2025-54253](https://helpx.adobe.com/security/products/aem-forms/apsb25-82.html)
- [SOCRadar, principales attaques d'octobre 2025](https://socradar.io/major-cyber-attacks-october-2025/)
- [Cloud Security Partners, This Month in Security : octobre 2025](https://www.cloudsecuritypartners.com/blog/this-month-in-security-october-2025)
- [CyberScoop, vols Cl0p chez des clients Oracle EBS](https://cyberscoop.com/oracle-customers-attacks-clop-google-mandiant/)
