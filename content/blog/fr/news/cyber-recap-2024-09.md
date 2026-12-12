---
id: "NEWS-2024-09"
title: "Veille cybersécurité — Septembre 2024 : zero-days Microsoft, Ivanti et SonicWall"
seoTitle: "Veille cyber sept 2024 : Ivanti, SonicWall"
seoDescription: "Veille cyber septembre 2024 : 25 KEV CISA, 4 zero-days Microsoft, chaîne Ivanti CSA, SonicWall CVE-2024-40766, fuites MC2 Data, Slim CD et Microchip."
excerpt: "Veille cyber septembre 2024 : 25 KEV CISA, 4 zero-days Microsoft, chaîne Ivanti CSA, SonicWall CVE-2024-40766, fuites MC2 Data, Slim CD et Microchip."
date: "2024-09-30"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2024", "CVE-2024-40766", "CVE-2024-8190", "IVANTI", "SONICWALL"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

En septembre 2024, la CISA a ajouté 25 vulnérabilités à son catalogue KEV, dont quatre zero-days Microsoft, une chaîne Ivanti CSA (CVE-2024-8190 et CVE-2024-8963) et la faille SonicWall CVE-2024-40766 exploitée par ransomware. Côté incidents : fuite MC2 Data (2,2 To), compromission Slim CD et attaque Play contre Microchip Technology.

## Vulnérabilités critiques et ajouts CISA KEV

La CISA a inscrit **25 CVE** au catalogue Known Exploited Vulnerabilities en septembre 2024. **Quatre** sont marquées comme déjà utilisées par des ransomwares. Le risque du mois se concentre sur deux surfaces que les inventaires ratent souvent : les postes Windows, où un correctif de maintenance incomplet peut annuler des correctifs plus anciens, et les appliances réseau, où un plan d’administration exposé suffit comme accès initial.

### Patch Tuesday Microsoft du 10 septembre

La mise à jour du 10 septembre corrige **79 CVE**, dont quatre zero-days déjà exploités. Trois entrent au KEV le jour même.

**CVE-2024-38014** est une élévation de privilèges dans Windows Installer jusqu’à SYSTEM. Après une exécution au niveau utilisateur, un second exploit noyau n’est pas nécessaire : le chemin d’installation est lui-même la frontière de privilèges. C’est l’étape entre un hameçonnage réussi et un outillage de ransomware.

**CVE-2024-38217** contourne la Mark of the Web. Ce marqueur indique à Windows qu’un fichier vient d’Internet, et c’est lui qui déclenche SmartScreen et le mode protégé. Sans le marqueur, une charge téléchargée passe pour un fichier local. **CVE-2024-38226** est le même type de défaillance dans Microsoft Publisher : un document que l’utilisateur accepte d’ouvrir ne rencontre plus le contrôle qui devait le contenir.

**CVE-2024-43491** est celui que les tableaux de bord masquent. Il s’agit d’une exécution de code à distance dans Windows Update (CVSS 8,5) qui annule des correctifs antérieurs sur Windows 10 version 1507. Microsoft exige **à la fois KB5043936 et KB5043083**. Un seul des deux laisse la machine dans un état de maintenance où des mises à jour de sécurité précédentes ont été retirées. « Corrigé ce mois-ci » ne prouve pas que le cumul est en place. Ce CVE fait partie des quatre zero-days activement exploités du 10 septembre ; il ne figure pas parmi les 25 ajouts KEV datés de septembre.

Le 16 septembre, **CVE-2024-43461** rejoint le catalogue : usurpation dans la plateforme MSHTML, exploitée par **Void Banshee**. Le problème opérationnel est simple : le leurre ne ressemble plus au fichier que l’utilisateur s’apprête à approuver.

### Ivanti CSA et Virtual Traffic Manager

L’appliance Cloud Services d’Ivanti a été exploitée en chaîne. **CVE-2024-8190** (KEV le 13 septembre) est une injection de commande système. **CVE-2024-8963** (KEV le 19 septembre) est la traversée de chemin qui complète la chaîne. CSA porte des flux d’accès distant et d’administration. Une exécution de commande à cet endroit est un pied sur l’équipement qui court-circuite les sessions, pas sur un poste isolé.

**CVE-2024-7593** (KEV le 24 septembre) est un contournement d’authentification sur Ivanti Virtual Traffic Manager. Un répartiteur de trafic est en coupure. Contourner son authentification permet à un client non authentifié de modifier l’aiguillage, y compris de flux que les applications considèrent comme internes.

### Failles déjà liées à des ransomwares

**CVE-2024-40766** (KEV le 9 septembre, usage ransomware connu) est un contrôle d’accès incorrect dans SonicWall SonicOS, exploité par **Akira**. Sur un pare-feu ou un SSL-VPN, le contrôle d’accès est la porte d’entrée. Sa défaillance donne une session sans hameçonnage.

**CVE-2024-6670** (KEV le 16 septembre, usage ransomware connu) est une injection SQL dans Progress WhatsUp Gold. Un serveur de supervision détient des identifiants, la topologie, et souvent le droit d’agir sur les hôtes qu’il surveille. Une injection sur cette console est une carte du réseau.

**CVE-2020-0618** (KEV le 18 septembre, usage ransomware connu) est une exécution de code à distance dans SQL Server Reporting Services. L’identifiant date de 2020. Son retour au KEV signifie qu’une instance SSRS non corrigée reste un chemin de ransomware actif.

Le reste du catalogue de septembre est surtout constitué de failles plus anciennes pour lesquelles la CISA dispose désormais d’une preuve d’exploitation : traversée de chemin DrayTek VigorConnect (CVE-2021-20123, CVE-2021-20124), Kingsoft WPS Office (CVE-2024-7262), ImageMagick (CVE-2016-3714), corruption de pile PIE du noyau Linux avec usage ransomware connu (CVE-2017-1000253), failles Adobe Flash en fin de vie, Oracle WebLogic (CVE-2020-14644) et ADF Faces (CVE-2022-21445), Apache HugeGraph-Server (CVE-2024-27348), SAP Commerce Cloud (CVE-2019-0344), injection de commande DrayTek (CVE-2020-15415) et D-Link DIR-820 (CVE-2023-25280). L’âge n’est pas une raison de les laisser sur un plan d’administration joignable.

| Ajout | CVE | Produit | Problème | Usage ransomware |
| --- | --- | --- | --- | --- |
| 2024-09-09 | [CVE-2024-40766](https://nvd.nist.gov/vuln/detail/CVE-2024-40766) | SonicWall SonicOS | Contrôle d’accès incorrect | Connu |
| 2024-09-10 | [CVE-2024-38014](https://nvd.nist.gov/vuln/detail/CVE-2024-38014) | Windows Installer | Élévation vers SYSTEM | Non signalé |
| 2024-09-10 | [CVE-2024-38217](https://nvd.nist.gov/vuln/detail/CVE-2024-38217) | Windows | Contournement Mark of the Web | Non signalé |
| 2024-09-10 | [CVE-2024-38226](https://nvd.nist.gov/vuln/detail/CVE-2024-38226) | Microsoft Publisher | Contournement de fonction de sécurité | Non signalé |
| 2024-09-13 | [CVE-2024-8190](https://nvd.nist.gov/vuln/detail/CVE-2024-8190) | Ivanti CSA | Injection de commande | Non signalé |
| 2024-09-16 | [CVE-2024-43461](https://nvd.nist.gov/vuln/detail/CVE-2024-43461) | Windows MSHTML | Usurpation | Non signalé |
| 2024-09-16 | [CVE-2024-6670](https://nvd.nist.gov/vuln/detail/CVE-2024-6670) | WhatsUp Gold | Injection SQL | Connu |
| 2024-09-18 | [CVE-2020-0618](https://nvd.nist.gov/vuln/detail/CVE-2020-0618) | SQL Server Reporting Services | Exécution de code à distance | Connu |
| 2024-09-19 | [CVE-2024-8963](https://nvd.nist.gov/vuln/detail/CVE-2024-8963) | Ivanti CSA | Traversée de chemin | Non signalé |
| 2024-09-24 | [CVE-2024-7593](https://nvd.nist.gov/vuln/detail/CVE-2024-7593) | Ivanti vTM | Contournement d’authentification | Non signalé |

« Non signalé » signifie que la fiche KEV ne marque pas d’usage ransomware connu. Cela ne veut pas dire que la faille est théorique. Le quatrième ajout de septembre lié aux ransomwares est CVE-2017-1000253 dans le noyau Linux.

## Fuites de données, ransomwares et campagnes majeures

**MC2 Data**, incident divulgué en septembre, a laissé une base de **2,2 To** accessible sans protection sur Internet. L’exposition couvre des dossiers sensibles de **plus de 100 millions d’Américains** : noms, adresses e-mail, adresses IP, et des extraits de dossiers d’antécédents et de comptes. Aucun CVE n’est en cause. La défaillance est un entrepôt de données ouvert. Un attaquant n’a pas besoin d’un zero-day quand un export de vérification d’antécédents répond sans authentification. Le préjudice arrive ensuite, sous forme de fraude et de réutilisation d’identifiants, chez des personnes qui n’avaient pas de compte chez MC2.

**Slim CD** a notifié environ **1,7 million** de personnes le **6 septembre 2024**. Le prestataire de paiement décrit une **intrusion de dix mois, d’août 2023 au 15 juin 2024**, exposant des données personnelles et de cartes. Une telle durée de présence change la question : ce ne sont plus « quel CVE », mais quelles données de carte, quels journaux et quels comptes de support de cette fenêtre sont encore considérés comme fiables.

**Avis Budget Group** a notifié ses clients le **5 septembre 2024** d’une compromission d’**août 2024** dans une application cloud tierce. Les données personnelles d’environ **300 000** clients ont été exposées. La leçon utile est la frontière de confiance : le dossier client de la marque de location était joignable via l’application d’un fournisseur.

**Microchip Technology** a divulgué un incident de septembre attribué au groupe de ransomware **Play**, portant sur des données personnelles de salariés et des documents financiers de l’entreprise. Pour un fabricant de semi-conducteurs, la perte est double : les données (paie, finance) et l’impact opérationnel si c’est l’informatique de production qui a été chiffrée. Aucun décompte public de victimes ne figure dans la synthèse retenue ici.

## Priorités défensives

1. **Traiter Windows 10 version 1507 comme un incident de maintenance, pas comme une ligne de Patch Tuesday.** Là où CVE-2024-43491 s’applique, vérifier KB5043936 et KB5043083 ensemble, puis confirmer que les mises à jour de sécurité antérieures sont réellement présentes. Corriger dans la même passe CVE-2024-38014, CVE-2024-38217, CVE-2024-38226 et CVE-2024-43461. Côté détection, une exécution de fichier téléchargé sans marqueur Mark of the Web est le signal.

2. **Corriger et isoler Ivanti CSA et Virtual Traffic Manager.** CVE-2024-8190 plus CVE-2024-8963 forment une chaîne sur l’appliance ; CVE-2024-7593 contourne l’authentification de vTM. Si l’administration est joignable depuis Internet, revoir les comptes administrateurs créés et les exports de configuration, pas seulement la chaîne de version.

3. **Corriger SonicOS pour CVE-2024-40766 et chercher un accès VPN du type de ceux utilisés par Akira.** Prioriser les appliances avec SSL-VPN actif. Revoir les authentifications réussies depuis des lieux inattendus et les utilisateurs locaux créés récemment.

4. **Donner à WhatsUp Gold et aux anciennes instances SQL Server Reporting Services la même semaine que les équipements de bordure.** CVE-2024-6670 et CVE-2020-0618 sont tous deux marqués pour un usage ransomware connu. Les serveurs de supervision et de reporting manquent souvent à l’inventaire « exposé Internet » et restent joignables depuis un poste compromis. Dans la même revue d’exposition, trouver les bases sans authentification : la fuite de 2,2 To de MC2 Data n’a pas eu besoin d’un CVE.

## Sources

- [Catalogue CISA des vulnérabilités exploitées connues](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Dark Reading — Microsoft divulgue 4 zero-days dans la mise à jour de septembre (10 septembre 2024)](https://www.darkreading.com/application-security/microsoft-discloses-4-zero-days-in-september-update)
- [Findings — bilan des fuites de septembre 2024](https://findings.co/september-2024-data-breach-round-up/)
- [Microsoft — CVE-2024-38014](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-38014)
- [Microsoft — CVE-2024-38217](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-38217)
- [Microsoft — CVE-2024-38226](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-38226)
- [Microsoft — CVE-2024-43461](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-43461)
- [Microsoft — CVE-2020-0618](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2020-0618)
- [SonicWall — SNWLID-2024-0015 (CVE-2024-40766)](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2024-0015)
- [Ivanti — CSA CVE-2024-8190](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Cloud-Service-Appliance-CSA-CVE-2024-8190)
- [Ivanti — CSA CVE-2024-8963](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-CSA-4-6-Cloud-Services-Appliance-CVE-2024-8963)
- [Ivanti — Virtual Traffic Manager CVE-2024-7593](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-Virtual-Traffic-Manager-vTM-CVE-2024-7593)
- [Progress — bulletin WhatsUp Gold, août 2024](https://community.progress.com/s/article/WhatsUp-Gold-Security-Bulletin-August-2024)
