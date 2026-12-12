---
id: "NEWS-2024-10"
title: "Veille cybersécurité — Octobre 2024 : FortiJump, Veeam, fuite Free et Internet Archive"
seoTitle: "Veille cyber oct 2024 : FortiJump & Free"
seoDescription: "Veille cyber octobre 2024 : 17 KEV CISA, FortiManager CVE-2024-47575, Firefox CVE-2024-9680, Veeam CVE-2024-40711, fuite Free France et Internet Archive."
excerpt: "Veille cyber octobre 2024 : 17 KEV CISA, FortiManager CVE-2024-47575, Firefox CVE-2024-9680, Veeam CVE-2024-40711, fuite Free France et Internet Archive."
date: "2024-10-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2024", "CVE-2024-47575", "CVE-2024-9680", "CVE-2024-40711", "FORTINET", "FREE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Octobre 2024 a totalisé 17 ajouts au catalogue KEV CISA, marqués par FortiJump sur FortiManager (CVE-2024-47575), le zero-day Firefox CVE-2024-9680, Veeam CVE-2024-40711 et ScienceLogic SL1 chez Rackspace. En France, Free a confirmé une fuite massive d'abonnés, tandis qu'Internet Archive et Game Freak étaient compromis.

## Vulnérabilités critiques et ajouts CISA KEV

La CISA a ajouté **17 CVE** au catalogue KEV en octobre 2024. **Quatre** sont marquées pour un usage ransomware connu. Le schéma du mois : des plans d’administration en bordure (FortiManager, Ivanti, Veeam) et des bugs client qui transforment un navigateur ou un fichier de console en exécution de code.

### FortiManager « FortiJump » et une seconde faille Fortinet

**CVE-2024-47575** (KEV le 23 octobre) est une absence d’authentification sur une fonction critique du démon `fgfmd` de FortiManager. Un attaquant non authentifié peut exécuter du code ou des commandes sur une appliance exposée. FortiManager n’est pas un poste de travail : il détient la configuration de chaque FortiGate qu’il administre. Compromettre le gestionnaire, c’est compromettre le parc de pare-feu. C’est pour cela que ce zero-day compte parmi les plus lourds du quatrième trimestre 2024 sur la bordure.

Plus tôt dans le mois, **CVE-2024-23113** (KEV le 9 octobre) entre au catalogue : vulnérabilité de chaîne de format sur plusieurs produits Fortinet. Sur une appliance de sécurité, une chaîne de format est une primitive de corruption mémoire sur l’hôte qui est censé être la frontière de confiance.

### Mise à jour Microsoft du 8 octobre

Le Patch Tuesday du 8 octobre couvre **117 CVE**, avec deux zero-days activement exploités et trois vulnérabilités déjà publiques. Les deux failles exploitées ajoutées au KEV le jour même :

**CVE-2024-43572** (CVSS 7,8) est une exécution de code à distance dans Microsoft Management Console via un fichier `.msc` non fiable. Un `.msc` est un composant logiciel enfichable d’administration. L’utilisateur le traite comme un document ; Windows le traite comme une console. Cet écart est l’exploit.

**CVE-2024-43573** (CVSS 6,5) est une nouvelle usurpation MSHTML, dans la même famille que CVE-2024-43461 en septembre. Le score est modéré. La condition préalable est un utilisateur qu’on peut convaincre d’ouvrir un leurre, ce qui suffit pour une entrée au KEV.

La même mise à jour corrige **CVE-2024-43468**, exécution de code à distance critique dans Microsoft Configuration Manager (CVSS 9,8). Elle ne figure pas dans les ajouts KEV d’octobre. ConfigMgr reste un plan d’administration de niveau zéro : exécuter du code là, c’est viser les clients auxquels il déploie.

Deux autres failles Microsoft sont cataloguées plus tard dans le mois avec un usage ransomware connu. **CVE-2024-30088** (KEV le 15 octobre) est une course time-of-check/time-of-use dans le noyau Windows, donc une élévation locale une fois qu’un code tourne déjà. **CVE-2024-38094** (KEV le 22 octobre) est une désérialisation dans SharePoint. Une désérialisation SharePoint est une exécution sur le serveur qui porte l’intranet, souvent avec des comptes de service qui voient le reste de l’Active Directory.

### Zero-days navigateur, sauvegarde et supervision

**CVE-2024-9680** (KEV le 15 octobre, usage ransomware connu) est un use-after-free dans la timeline d’animation de Firefox, qui touche aussi Tor Browser. Le zero-day a été exploité et chaîné. Un bug navigateur marqué ransomware signifie que le pied initial est une visite, pas un mot de passe VPN volé. Le retard de correctif sur Firefox et Tor Browser est la fenêtre d’exposition.

**CVE-2024-40711** (KEV le 17 octobre, usage ransomware connu) est une désérialisation non authentifiée menant à une exécution de code à distance dans Veeam Backup & Replication. Le serveur de sauvegarde est ce que les affiliés visent après le premier hôte : il détient des identifiants, et le détruire supprime le chemin de reprise. Non authentifié veut dire que la console n’a pas besoin d’un utilisateur hameçonné.

**CVE-2024-9537** (KEV le 21 octobre) est le zero-day ScienceLogic SL1 exploité dans l’intrusion de l’infrastructure de supervision de **Rackspace**, confirmée par Rackspace le **2 octobre**. Une plateforme de supervision est à côté du parc de production et en détient en général les identifiants d’API. Le CVE est l’accès initial ; le rayon est chaque client que cette instance SL1 pouvait voir.

Ivanti continue sur septembre. **CVE-2024-29824** (KEV le 2 octobre) est une injection SQL dans Endpoint Manager. **CVE-2024-9379** et **CVE-2024-9380** (KEV le 9 octobre) sont une injection SQL et une injection de commande dans Cloud Services Appliance. CSA était déjà sous exploitation chaînée en septembre ; octobre ajoute deux failles sur la même ligne de produits.

Autres entrées KEV d’octobre à mettre à l’inventaire : exécution de commande Zimbra (CVE-2024-45519), use-after-free Qualcomm (CVE-2024-43047), identifiants en dur dans SolarWinds Web Help Desk (CVE-2024-28987), déni de service Cisco ASA et FTD (CVE-2024-20481), et XSS Roundcube (CVE-2024-37383). Des identifiants en dur sur un portail d’assistance ne sont pas subtils : quiconque connaît le secret est authentifié.

| Ajout | CVE | Produit | Problème | Usage ransomware |
| --- | --- | --- | --- | --- |
| 2024-10-02 | [CVE-2024-29824](https://nvd.nist.gov/vuln/detail/CVE-2024-29824) | Ivanti Endpoint Manager | Injection SQL | Non signalé |
| 2024-10-08 | [CVE-2024-43572](https://nvd.nist.gov/vuln/detail/CVE-2024-43572) | Console de gestion Windows | RCE via `.msc` | Non signalé |
| 2024-10-08 | [CVE-2024-43573](https://nvd.nist.gov/vuln/detail/CVE-2024-43573) | Windows MSHTML | Usurpation | Non signalé |
| 2024-10-09 | [CVE-2024-23113](https://nvd.nist.gov/vuln/detail/CVE-2024-23113) | Produits Fortinet | Chaîne de format | Non signalé |
| 2024-10-09 | [CVE-2024-9379](https://nvd.nist.gov/vuln/detail/CVE-2024-9379) | Ivanti CSA | Injection SQL | Non signalé |
| 2024-10-09 | [CVE-2024-9380](https://nvd.nist.gov/vuln/detail/CVE-2024-9380) | Ivanti CSA | Injection de commande | Non signalé |
| 2024-10-15 | [CVE-2024-30088](https://nvd.nist.gov/vuln/detail/CVE-2024-30088) | Noyau Windows | Course TOCTOU | Connu |
| 2024-10-15 | [CVE-2024-9680](https://nvd.nist.gov/vuln/detail/CVE-2024-9680) | Firefox | Use-after-free | Connu |
| 2024-10-17 | [CVE-2024-40711](https://nvd.nist.gov/vuln/detail/CVE-2024-40711) | Veeam Backup & Replication | RCE par désérialisation | Connu |
| 2024-10-21 | [CVE-2024-9537](https://nvd.nist.gov/vuln/detail/CVE-2024-9537) | ScienceLogic SL1 | Zero-day exploité | Non signalé |
| 2024-10-22 | [CVE-2024-38094](https://nvd.nist.gov/vuln/detail/CVE-2024-38094) | Microsoft SharePoint | Désérialisation | Connu |
| 2024-10-23 | [CVE-2024-47575](https://nvd.nist.gov/vuln/detail/CVE-2024-47575) | FortiManager | Authentification manquante | Non signalé |

## Fuites de données, ransomwares et campagnes majeures

**Free**, deuxième opérateur internet en France, a confirmé le **24 octobre 2024** une fuite majeure de données clients. Un acteur nommé `drussellx` a mis aux enchères sur BreachForums des fiches d’abonnés volées, y compris des IBAN pour une partie des clients, en revendiquant des données sur près d’un tiers de la population française. Le fait confirmé est la divulgation de Free. Le chiffre de population est la revendication de l’acteur, pas un décompte à prendre pour celui de l’opérateur. Opérationnellement, des IBAN plus des données d’identité, c’est de la fraude et de l’hameçonnage pour les abonnés, et un risque fournisseur pour toute organisation qui stocke des identifiants télécoms ou réutilise ces coordonnées.

**Internet Archive** encaisse trois coups en octobre : une fuite de la base d’authentification de **31 millions de comptes**, un déni de service prolongé, et une troisième intrusion confirmée le **20 octobre** via des jetons Zendesk de support exposés. Un jeton de helpdesk est un identifiant de production. Un outil de tickets qui voit les comptes utilisateurs n’est pas un SaaS à faible sensibilité.

**Game Freak**, studio de Pokémon, confirme le **14 octobre 2024** une intrusion datée d’août 2024, après la fuite en ligne de code source, de dossiers de salariés et de maquettes de titres Pokémon non sortis. Le code et le travail créatif non publié sont l’actif ; les dossiers salariés sont le vol d’identité de second ordre.

**Rackspace** confirme le **2 octobre 2024** que l’intrusion est passée par **CVE-2024-9537** dans ScienceLogic SL1. C’est l’exemple le plus net du mois d’un éditeur de supervision qui devient l’incident du client.

**FBCS**, collecteur de créances tiers, divulgue le **6 octobre 2024** une fuite touchant environ **4,2 millions** de personnes, dont des clients Comcast et Truist. La relation des personnes était avec la banque ou l’opérateur ; la défaillance était chez le collecteur.

**Nidec** (18 octobre) et **Interbank Peru** (30 octobre) ont divulgué des extorsions par vol de données après la fuite de données d’entreprise ou de clients. Aucun décompte public de victimes ne figure dans la synthèse utilisée ici.

## Priorités défensives

1. **Traiter un FortiManager exposé comme un incident tant que CVE-2024-47575 n’est pas corrigé et que `fgfmd` n’est pas joignable depuis des réseaux non fiables.** Revoir les changements de configuration des pare-feu gérés et les nouveaux comptes d’administration sur le gestionnaire. Corriger CVE-2024-23113 sur les produits Fortinet de l’avis en même temps. FortiManager est une autorité de configuration : un gestionnaire oublié annule le travail de correction fait pare-feu par pare-feu.

2. **Corriger Veeam Backup & Replication pour CVE-2024-40711 et retirer la console de sauvegarde de tout réseau qu’un attaquant atteint déjà.** Une désérialisation non authentifiée sur le serveur de backup est la façon dont un ransomware supprime le plan de reprise. La même logique vaut pour SharePoint CVE-2024-38094 et pour ConfigMgr CVE-2024-43468 : les serveurs d’administration et de collaboration ne sont pas « internes, donc plus tard ».

3. **Mettre à jour Firefox et Tor Browser pour CVE-2024-9680, et empêcher l’ouverture de fichiers `.msc` non fiables (CVE-2024-43572).** Un zero-day navigateur marqué ransomware est un accès initial. Un composant MMC reçu par e-mail est l’équivalent Windows d’un document à macros.

4. **En France, la fuite Free est un précurseur de fraude, pas seulement un titre.** Les abonnés doivent considérer que des coordonnées et, pour une partie d’entre eux, des IBAN circulent, et surveiller l’hameçonnage qui cite de vrais éléments de compte. Les entreprises doivent demander quels fournisseurs détiennent des identifiants télécoms ou des données de paiement, sur le modèle de FBCS pour les clients Comcast et Truist. À part, inventorier les plateformes de supervision (ScienceLogic SL1, SolarWinds Web Help Desk avec CVE-2024-28987) comme systèmes d’accès initial : l’intrusion Rackspace du 2 octobre a commencé dans la supervision, pas dans l’application du client. Aucun numéro d’avis CERT-FR n’est cité ici : le fait opérationnel français vérifié est la confirmation de Free le 24 octobre.

## Sources

- [Catalogue CISA des vulnérabilités exploitées connues](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Dark Reading — mise à jour Microsoft d’octobre 2024 (8 octobre 2024)](https://www.darkreading.com/vulnerabilities-threats/5-cves-microsofts-october-2024-update-patch-now)
- [TechTarget — Microsoft corrige 2 zero-days au Patch Tuesday d’octobre](https://www.techtarget.com/it-infrastructure/news/366613059/Microsoft-repairs-2-zero-days-on-October-Patch-Tuesday)
- [Pomerium — fuites de données d’octobre 2024](https://www.pomerium.com/blog/october-2024-data-breaches-list)
- [Fortinet — FG-IR-24-423 (CVE-2024-47575)](https://fortiguard.fortinet.com/psirt/FG-IR-24-423)
- [Fortinet — FG-IR-24-029 (CVE-2024-23113)](https://www.fortiguard.com/psirt/FG-IR-24-029)
- [Microsoft — CVE-2024-43572](https://msrc.microsoft.com/update-guide/advisory/CVE-2024-43572)
- [Microsoft — CVE-2024-43573](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-43573)
- [Microsoft — CVE-2024-30088](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2024-30088)
- [Microsoft — CVE-2024-38094](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-38094)
- [Mozilla — MFSA2024-51 (CVE-2024-9680)](https://www.mozilla.org/en-US/security/advisories/mfsa2024-51/)
- [Veeam — KB4649 (CVE-2024-40711)](https://www.veeam.com/kb4649)
- [ScienceLogic — CVE-2024-9537](https://support.sciencelogic.com/s/article/15527)
- [Ivanti — avis Endpoint Manager](https://forums.ivanti.com/s/article/Security-Advisory-May-2024)
- [Ivanti — CSA CVE-2024-9379, CVE-2024-9380, CVE-2024-9381](https://forums.ivanti.com/s/article/Security-Advisory-Ivanti-CSA-Cloud-Services-Appliance-CVE-2024-9379-CVE-2024-9380-CVE-2024-9381)
