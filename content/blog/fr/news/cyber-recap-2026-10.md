---
id: "NEWS-2026-10"
title: "Veille cybersécurité — Octobre 2026 : PHP2Shell, vol Binance (6,34 Md$) et GitLab"
seoTitle: "Veille cyber oct 2026 : PHP2Shell & Binance"
excerpt: "Veille cyber octobre 2026 : 36 KEV CISA, PHP2Shell CVE-2026-109618, vol Binance de 6,34 Md$, GitLab CVSS 10.0 CVE-2026-110264, eMudhra et LiteLLM."
seoDescription: "Veille cyber octobre 2026 : 36 KEV CISA, PHP2Shell CVE-2026-109618, vol Binance de 6,34 Md$, GitLab CVSS 10.0 CVE-2026-110264, eMudhra et LiteLLM."
date: "2026-10-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "PHP2SHELL", "CVE-2026-109618", "CVE-2026-110264", "BINANCE", "GITLAB"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

« Octobre noir » 2026 a enregistré 36 KEV CISA et 953 victimes ransomware, secoué par un vol record de 6,34 Md$ sur Binance, PHP2Shell (CVE-2026-109618/109619), GitLab CVSS 10.0 (CVE-2026-110264), Brotli node2shell, EDK II PXE RCE, LiteLLM v1.107.0 et la crise de l'AC eMudhra.

## Vulnérabilités critiques et KEV

La CISA a ajouté **36** vulnérabilités en octobre 2026. **Aucune** n’est marquée comme usage rançongiciel connu. Les équipes ont quand même appelé le mois **octobre noir** : la recherche de vulnérabilités assistée par IA a produit un groupe de failles critiques dans l’infrastructure Internet, et plusieurs des plus graves n’attendaient pas une ligne KEV pour être réelles.

**PHP2Shell** est la paire que les défenseurs nettoieront le plus longtemps. **CVE-2026-109618** (corruption mémoire PHP) et **CVE-2026-109619** (état de requête interne périmé) ont été divulguées le 21 octobre et ajoutées au KEV le 26 octobre. Ce sont des failles d’exécution de code à distance dans la gestion mémoire, découvertes avec l’aide de l’IA, touchant environ **70 %** des sites web, dont WordPress, Drupal et Joomla. L’exploitation active contre Apache **mod_php** était confirmée au 24 octobre, et la NSA et la CISA ont fixé des échéances de remédiation d’urgence. [PHP](https://www.php.net/). Un bug mémoire dans le runtime du langage n’est pas une mise à jour d’extension. C’est chaque hôte virtuel de la machine, y compris ceux que personne n’inventorie parce que « ce n’est qu’un site vitrine ».

La même semaine de fin octobre, toujours depuis le titre vérifié plutôt que depuis un drapeau KEV :

- **Brotli « node2shell », CVE-2026-111497**, divulgué le 21 octobre, KEV le 27 octobre, catalogué comme valeur de retour non contrôlée. [Brotli 1.2.1](https://github.com/google/brotli/releases/tag/v1.2.1).
- **GitLab CVE-2026-110264**, divulgué le 21 octobre, décrit comme une exécution de code à distance de CVSS 10.0. Il n’est pas dans la table KEV d’octobre utilisée ici.
- **EDK II CVE-2026-97631**, 22 octobre, CVSS 9.5, exécution de code à distance avant démarrage via PXE UEFI. Pas dans cette table KEV.
- **Noyau Linux CVE-2026-98432**, exécution de code à distance sur TCP, CVSS 9.8. Pas dans cette table KEV.
- **Oracle E-Business Suite CVE-2026-101767**, 20 octobre, injection SQL non authentifiée. Pas dans cette table KEV.

Le catalogue a bien enregistré une longue liste de périmètre. À prioriser selon ce qu’ils protègent : Citrix NetScaler **CVE-2026-88779** (4 octobre) ; contournement d’authentification par usurpation Ivanti Connect Secure **CVE-2026-104935** (13 octobre), avec d’autres entrées Connect Secure **CVE-2026-111357** et **CVE-2026-118527** le 30 octobre ; injection de code Palo Alto PAN-OS **CVE-2026-0322** (14 octobre) ; traversée de chemin Cisco Secure Email Gateway **CVE-2026-76519** (14 octobre) ; traversée de chemin Fortinet FortiMail **CVE-2026-104286** (1er octobre) ; injection de commandes Microsoft Windows **CVE-2026-96951** (13 octobre) ; accès arbitraire à des fichiers Atlassian **CVE-2026-21589** (15 octobre).

## Fuites, rançongiciels et menaces

Le 29 octobre, un vol de portefeuille chaud **Binance** de **6,34 milliards de dollars** est devenu le plus grand vol de cryptomonnaie de l’histoire. Environ **2,85 milliards de dollars** ont été gelés ou interceptés. Le FBI a désigné la Corée du Nord. La chaîne, telle que vérifiée, commence par de faux entretiens d’embauche, puis un paquet malveillant, puis un outil d’IA interne compromis, puis un jeton de déploiement volé sur le portable d’un ingénieur du moteur de portefeuille. C’est un incident de recrutement et de poste de développeur qui s’est terminé dans un portefeuille chaud. L’outil d’IA est dans le chemin ; il ne remplace pas l’explication du jeton volé.

**eMudhra** avait des clés cryptographiquement faibles sur **huit** certificats d’AC intermédiaires entre le 17 et le 22 octobre. Chrome a poussé des révocations CRLSet d’urgence et Mozilla des révocations OneCRL. Le 22 octobre, eMudhra a quitté le métier mondial d’autorité de certification SSL/TLS. Ce sont les magasins de confiance, pas un seul site, qui étaient à réparer.

**LiteLLM 1.107.0** a été compromis le 21 octobre. Des identifiants de développeur volés ont servi à publier des paquets voleurs d’identifiants sur PyPI et des images sur Docker Hub, visant les clés d’API d’IA et les secrets cloud. C’est une version différente des copies TeamPCP 1.82.7 et 1.82.8 de mars. Un contrôle de pin doit nommer la version, pas le projet.

Également nommés, sans chiffres supplémentaires dans le dossier source : un incident **ConnectWise Cloud Backup** du 13 au 20 octobre, un rançongiciel cloud chez **IDC Frontier**, une interruption **Ahold Delhaize**, et un piratage de réfrigérateurs dans un supermarché français. Les sites de fuite ont listé **953** victimes de rançongiciel, en hausse de 21 % sur un mois, ce qui fait passer 2026 au-delà de toute l’année 2025 avec encore deux mois devant.

## Priorités pour les défenseurs

- PHP est l’urgence. Corriger **CVE-2026-109618** et **CVE-2026-109619** sur chaque hôte mod_php, y compris les appliances et les sites de campagne « temporaires », et le faire dans les échéances NSA et CISA plutôt qu’au prochain sprint. WordPress, Drupal et Joomla sont concernés parce qu’ils tournent sur PHP, pas parce que chaque projet a publié un bug d’extension séparé.
- Traiter GitLab **CVE-2026-110264**, EDK II PXE **CVE-2026-97631**, le bug TCP du noyau **CVE-2026-98432** et Oracle EBS **CVE-2026-101767** comme des correctifs immédiats même si l’extrait KEV de ce mois ne les liste pas. Le dossier vérifié donne les dates de divulgation et, quand ils sont indiqués, les scores CVSS. L’exécution de code PXE avant démarrage est un problème de firmware et de réseau d’image : segmenter le PXE, et ne pas le laisser sur un VLAN utilisateur en attendant une ligne de catalogue.
- Pour LiteLLM, retirer **1.107.0**, partir du principe que les consommateurs PyPI et Docker Hub de cette version ont fui des clés d’IA et cloud, et faire tourner ces clés. Vérifier la source d’installation, pas seulement la version qu’un lockfile affirme.
- Le cas des réfrigérateurs de supermarché français est la leçon OT pour les enseignes européennes : un automate de chaîne du froid est dans le périmètre quand il est sur le même réseau que le magasin. Les lecteurs de l’ANSSI et du CERT-FR doivent aussi tirer la révocation eMudhra dans la même semaine que la surveillance TLS. Huit AC intermédiaires faibles, c’est un inventaire de certificats, pas un seul nom d’hôte. Le chemin Binance (faux entretien, paquet malveillant, outil d’IA interne, jeton de déploiement) est la liste de contrôles pour toute équipe qui recrute des ingénieurs capables de livrer en production.

## Sources

- [Catalogue KEV de la CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [PHP](https://www.php.net/)
- [Brotli 1.2.1, CVE-2026-111497](https://github.com/google/brotli/releases/tag/v1.2.1)
- [Citrix NetScaler, CVE-2026-88779](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX697174)
- [Palo Alto, CVE-2026-0322](https://security.paloaltonetworks.com/CVE-2026-0322)
- [Cisco Secure Email Gateway, CVE-2026-76519](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-afw-zqYJkjxp)
- [Fortinet FortiMail, FG-IR-26-175](https://fortiguard.fortinet.com/psirt/FG-IR-26-175)
- [Atlassian, CVE-2026-21589](https://confluence.atlassian.com/security/cve-2026-21589-arbitrary-file-access-vulnerability-impacts-multiple-products-1870495748.html?ref=labs.watchtowr.com)
- [Wikipedia — Black October (information security)](https://en.wikipedia.org/wiki/Black_October_(information_security))
- [Vgentive — octobre et novembre 2026](https://www.vgentive.com/insights/biggest-cyber-attacks-october-november-2026)
- [CM Alliance — octobre 2026](https://www.cm-alliance.com/cybersecurity-blog/biggest-cyber-attacks-data-breaches-ransomware-attacks-october-2026)
- [RSecurity — octobre 2026](https://rsecurity.tech/october-2026-cyber-attacks-data-breaches/)
