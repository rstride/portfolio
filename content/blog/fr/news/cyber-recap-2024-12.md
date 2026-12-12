---
id: "NEWS-2024-12"
title: "Veille cybersécurité — Décembre 2024 : Cl0p sur Cleo et compromission BeyondTrust"
seoTitle: "Veille cyber déc 2024 : Cleo & BeyondTrust"
seoDescription: "Veille cyber décembre 2024 : 16 KEV CISA, exploitation massive Cleo par Cl0p (CVE-2024-50623, CVE-2024-55956), BeyondTrust CVE-2024-12356 et BadBox."
excerpt: "Veille cyber décembre 2024 : 16 KEV CISA, exploitation massive Cleo par Cl0p (CVE-2024-50623, CVE-2024-55956), BeyondTrust CVE-2024-12356 et BadBox."
date: "2024-12-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2024", "CVE-2024-50623", "CVE-2024-55956", "CVE-2024-12356", "CL0P", "BEYONDTRUST"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Décembre 2024 compte 16 ajouts KEV CISA, dominés par l'exploitation massive de Cleo par Cl0p (CVE-2024-50623 et CVE-2024-55956) et la faille BeyondTrust CVE-2024-12356 liée à l'intrusion au Trésor américain. Le mois a aussi vu une campagne supply-chain sur extensions Chrome et le démantèlement de BadBox par le BSI.

## Vulnérabilités critiques et ajouts CISA KEV

La CISA a ajouté **16 CVE** en décembre 2024. **Quatre** sont marquées pour un usage ransomware connu. Deux de ces quatre sont les failles Cleo que **Cl0p** a utilisées pour un vol de données de masse. Le mois est une histoire de transfert de fichiers et d’accès privilégié, avec des élévations noyau Windows en second étage.

### Cleo Harmony, VLTrader et LexiCom

**CVE-2024-50623** (KEV le 13 décembre, usage ransomware connu) et **CVE-2024-55956** (KEV le 17 décembre, usage ransomware connu) sont des envois de fichiers non authentifiés menant à une exécution de code à distance sur Cleo Harmony, VLTrader et LexiCom. Le transfert de fichiers managé est une catégorie que les attaquants savent déjà industrialiser : le serveur est exposé par conception, il a le droit de recevoir des fichiers, et il est souvent à côté des flux financiers. L’envoi non authentifié retire la seule barrière. Du **12 au 17 décembre**, **Cl0p** revendique l’exploitation massive de ces produits dans le monde, sur le même schéma opérationnel que la campagne MOVEit de 2023. La question utile n’est pas de savoir si Cl0p a envoyé une note de rançon. C’est de savoir si une instance Cleo non corrigée était joignable pendant cette fenêtre, et si de nouveaux fichiers, tâches ou comptes d’administration y sont apparus.

### BeyondTrust et la chaîne du Trésor

**CVE-2024-12356** (KEV le 19 décembre) est une injection de commande dans BeyondTrust Privileged Remote Access et Remote Support. La chaîne rapportée utilise aussi **CVE-2024-12686** (ajouté au KEV le 13 janvier 2025) et la faille PostgreSQL **CVE-2025-1094**, divulguée plus tard (le 13 février 2025 par Rapid7, comme maillon de cette intrusion). L’entrée KEV de décembre est CVE-2024-12356. Le résultat décrit avec elle est la compromission d’une clé d’API SaaS Remote Support, puis l’accès aux environnements clients qui avaient installé le client de support. L’accès distant privilégié est conçu pour contourner les contrôles qui arrêteraient une session distante ordinaire. Une injection de commande dans ce produit est un passe-partout partagé entre l’éditeur et le client.

### Bordure et élévations Windows

**CVE-2024-11667** (KEV le 3 décembre, usage ransomware connu) est une traversée de chemin sur plusieurs pare-feu Zyxel. **CVE-2024-51378** (KEV le 4 décembre, usage ransomware connu) est un autre défaut de permissions par défaut dans CyberPanel, quelques jours après CVE-2024-51567 en novembre. **CVE-2024-3393** (KEV le 30 décembre) est un déni de service PAN-OS déclenché par un paquet DNS malveillant. Un pare-feu qui tombe sur un paquet DNS est un incident de disponibilité ; combiné à la chaîne d’administration de novembre, PAN-OS porte à la fois des bugs de confidentialité et de disponibilité en fin d’année.

Côté Windows, **CVE-2024-49138** (KEV le 10 décembre) est un dépassement de tampon dans le tas du pilote Common Log File System, utilisé pour une élévation de privilèges. **CVE-2024-35250** (KEV le 16 décembre) est un déréférencement de pointeur non fiable dans un pilote en mode noyau. Les deux sont des élévations locales : elles comptent après qu’autre chose — un shell Cleo, un hameçonnage — a déjà produit une exécution de code.

Le catalogue reprend aussi ce mois-ci des failles plus anciennes, dont une XXE North Grid Proself (CVE-2023-45727), une authentification incorrecte ProjectSend (CVE-2024-11680), un contrôle d’accès incorrect Adobe ColdFusion (CVE-2024-20767), des injections de commande sur des caméras NUUO et Reolink, et des identifiants en dur Acclaim Systems USAHERDS (CVE-2021-44207). Injection sur caméra et identifiants en dur sont la même leçon que les bugs de pare-feu : l’équipement a été déployé puis oublié.

| Ajout | CVE | Produit | Problème | Usage ransomware |
| --- | --- | --- | --- | --- |
| 2024-12-03 | [CVE-2024-11667](https://nvd.nist.gov/vuln/detail/CVE-2024-11667) | Pare-feu Zyxel | Traversée de chemin | Connu |
| 2024-12-04 | [CVE-2024-51378](https://nvd.nist.gov/vuln/detail/CVE-2024-51378) | CyberPanel | Permissions par défaut incorrectes | Connu |
| 2024-12-10 | [CVE-2024-49138](https://nvd.nist.gov/vuln/detail/CVE-2024-49138) | Pilote CLFS Windows | Dépassement de tampon | Non signalé |
| 2024-12-13 | [CVE-2024-50623](https://nvd.nist.gov/vuln/detail/CVE-2024-50623) | Produits Cleo | Envoi de fichier non restreint | Connu |
| 2024-12-16 | [CVE-2024-35250](https://nvd.nist.gov/vuln/detail/CVE-2024-35250) | Pilote noyau Windows | Pointeur non fiable | Non signalé |
| 2024-12-17 | [CVE-2024-55956](https://nvd.nist.gov/vuln/detail/CVE-2024-55956) | Produits Cleo | Envoi de fichier non authentifié | Connu |
| 2024-12-19 | [CVE-2024-12356](https://nvd.nist.gov/vuln/detail/CVE-2024-12356) | BeyondTrust PRA et RS | Injection de commande | Non signalé |
| 2024-12-30 | [CVE-2024-3393](https://nvd.nist.gov/vuln/detail/CVE-2024-3393) | PAN-OS | Paquet DNS malveillant | Non signalé |

## Fuites de données, ransomwares et campagnes majeures

Le **30 décembre 2024**, le département du Trésor américain informe des parlementaires que des acteurs étatiques chinois ont compromis une clé d’API SaaS BeyondTrust Remote Support via **CVE-2024-12356**. L’accès a atteint des postes non classifiés du Trésor, dont des systèmes de l’Office of Foreign Assets Control. Une déclaration ultérieure de la CISA, rapportée le 7 janvier 2025, décrit la compromission du tiers comme limitée au département du Trésor. Le mécanisme est le point à retenir : les attaquants n’avaient pas besoin d’une vulnérabilité du Trésor. Ils avaient besoin d’une clé de support distant de l’éditeur et d’un bug dans le produit qui l’a émise.

La campagne Cleo de **Cl0p**, revendiquée du **12 au 17 décembre**, est le jumeau d’exploitation massive de cette intrusion ciblée. Même mois, forme opposée : une victime avec un éditeur d’accès privilégié, et un produit de transfert de fichiers frappé à l’échelle pour le vol de données.

Fin décembre, de l’hameçonnage contre des comptes développeurs du Chrome Web Store compromet **Cyberhaven** et au moins **35 autres extensions Chrome**, touchant **plus de 2,6 millions d’utilisateurs**. Les mises à jour malveillantes visaient le vol de cookies de session et de jetons OAuth. Une mise à jour d’extension est signée et livrée par la boutique. L’utilisateur ne clique pas sur Exécuter. Voler un cookie et un jeton dans le navigateur, c’est détourner la session de chaque SaaS que ces utilisateurs avaient ouvert. Une campagne d’extensions est un incident d’identité.

Le **13 décembre 2024**, l’Office fédéral allemand de la sécurité de l’information (BSI) sinkhole et démantèle le botnet **BadBox**. Le logiciel malveillant était préinstallé sur **plus de 30 000** appareils Android IoT vendus en Allemagne. Préinstallé veut dire que la chaîne d’approvisionnement était l’accès initial. Corriger l’appareil une fois sur le réseau local ne réécrit pas l’image avec laquelle il a été livré. Pour les équipes ailleurs dans l’UE, y compris en France, le fait vérifié est le démantèlement allemand d’appareils vendus en Allemagne, pas un décompte publié d’infections françaises. La conséquence défensive reste locale : des boîtiers Android TV bon marché et des objets connectés du même type peuvent arriver déjà enrôlés dans un botnet.

**Byte Federal** divulgue le **12 décembre 2024** une fuite exposant **58 000** dossiers clients via une vulnérabilité GitLab. La synthèse utilisée ici ne nomme pas le CVE GitLab. Le fichier clients d’un opérateur de distributeurs de bitcoin, ce sont des données d’identité plus une relation financière.

## Priorités défensives

1. **Trouver chaque instance Cleo Harmony, VLTrader et LexiCom exposée à Internet et corriger à la fois CVE-2024-50623 et CVE-2024-55956.** Si l’hôte était exposé entre le 12 et le 17 décembre, revoir les nouveaux fichiers, les tâches planifiées et les comptes d’administration avant de le déclarer sain. Un serveur de transfert a le droit de recevoir du contenu non fiable ; il n’a pas le droit de l’exécuter. Cette distinction est l’objectif de détection.

2. **Corriger BeyondTrust Privileged Remote Access et Remote Support pour CVE-2024-12356, et renouveler les clés d’API SaaS Remote Support.** L’intrusion au Trésor montre qu’une clé d’éditeur suffit pour atteindre les postes du client. CVE-2024-12686, catalogué en janvier, appartient à la même fenêtre de changement. Traiter le logiciel d’accès distant privilégié comme un équivalent administrateur de domaine dans l’inventaire.

3. **Contraindre les extensions de navigateur.** La campagne Cyberhaven est un hameçonnage du compte développeur, puis une mise à jour de boutique vers des millions de navigateurs, pour voler cookies de session et jetons OAuth. Liste blanche d’extensions, alerte sur la mise à jour soudaine d’une extension auparavant de confiance, et capacité à révoquer les sessions plutôt que de seulement réinitialiser les mots de passe. Un cookie volé n’a pas besoin du mot de passe.

4. **Corriger les pare-feu Zyxel pour CVE-2024-11667 et maintenir PAN-OS à jour pour CVE-2024-3393, sans traiter les élévations noyau comme prioritaires sur ces bordures.** CVE-2024-49138 et CVE-2024-35250 comptent une fois que du code tourne déjà. Les bugs marqués ransomware ce mois-ci sont la traversée de chemin du pare-feu, CyberPanel et Cleo. Côté UE, le démantèlement BadBox par le BSI est une raison d’inventorier les objets Android livrés avec une image préchargée, au lieu de supposer qu’une image d’usine est saine.

## Sources

- [Catalogue CISA des vulnérabilités exploitées connues](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [SOCRadar — revue des cyberattaques majeures, décembre 2024](https://socradar.io/major-cyber-attacks-in-review-december-2024/)
- [Dark Reading — la CISA limite la compromission tierce au Trésor (7 janvier 2025)](https://www.darkreading.com/cyberattacks-data-breaches/cisa-third-party-data-breach-limited-treasury-dept)
- [BleepingComputer — index de couverture de décembre 2024](https://www.bleepingcomputer.com/news/page/252/)
- [Cleo — mise à jour de sécurité (CVE-2024-50623)](https://support.cleo.com/hc/en-us/articles/28408134019735-Cleo-Product-Security-Update)
- [Cleo — CVE-2024-55956](https://support.cleo.com/hc/en-us/articles/28408134019735-Cleo-Product-Security-Update-CVE-2024-55956)
- [BeyondTrust — BT24-10 (CVE-2024-12356)](https://www.beyondtrust.com/trust-center/security-advisories/bt24-10)
- [Microsoft — CVE-2024-49138](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2024-49138)
- [Microsoft — CVE-2024-35250](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-35250)
- [Zyxel — avis pare-feu du 21 novembre 2024](https://www.zyxel.com/global/en/support/security-advisories/zyxel-security-advisory-protecting-against-recent-firewall-threats-11-21-2024)
- [Journal des modifications CyberPanel](https://cyberpanel.net/KnowledgeBase/home/change-logs/)
- [Palo Alto Networks — CVE-2024-3393](https://security.paloaltonetworks.com/CVE-2024-3393)
