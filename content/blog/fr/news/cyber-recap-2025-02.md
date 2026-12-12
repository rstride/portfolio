---
id: "NEWS-2025-02"
title: "Veille cybersécurité — Février 2025 : casse Bybit (1,5 Md$), PAN-OS et 7-Zip"
seoTitle: "Veille cyber fév 2025 : Bybit & PAN-OS"
seoDescription: "Veille cyber février 2025 : 27 KEV CISA, vol Bybit de 1,5 Md$ par Lazarus, PAN-OS CVE-2025-0108, SonicWall CVE-2024-53704, 7-Zip CVE-2025-0411 et DISA."
excerpt: "Veille cyber février 2025 : 27 KEV CISA, vol Bybit de 1,5 Md$ par Lazarus, PAN-OS CVE-2025-0108, SonicWall CVE-2024-53704, 7-Zip CVE-2025-0411 et DISA."
date: "2025-02-28"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2025", "BYBIT", "LAZARUS", "CVE-2025-0108", "CVE-2024-53704", "CVE-2025-0411"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Février 2025 a enregistré 27 ajouts KEV CISA et le plus grand vol crypto de l'histoire : ~1,5 Md$ en ETH dérobés à Bybit par Lazarus via Safe{Wallet}. Failles majeures : PAN-OS CVE-2025-0108, SonicWall CVE-2024-53704, Apple CVE-2025-24200, 7-Zip CVE-2025-0411 et Linux/Android CVE-2024-53104.

## Vulnérabilités critiques et ajouts CISA KEV

La CISA a ajouté **27 CVE** en février 2025. **Trois** sont marquées pour un usage ransomware connu : une injection SQL Sophos CyberoamOS (CVE-2020-29574), une traversée de chemin SimpleHelp (CVE-2024-57727) et un contournement d’authentification SSLVPN SonicWall SonicOS (CVE-2024-53704). Les autres failles majeures du mois ont été exploitées vite après la publication de détails, ce qui est une autre horloge qu’un zero-day silencieux : une fois la preuve de concept sortie, la fenêtre de correctif se compte en jours.

### Contournement d’authentification PAN-OS chaîné à une lecture de fichier

**CVE-2025-0108** (KEV le 18 février) est un contournement d’authentification sur l’interface web d’administration PAN-OS. **CVE-2025-0111** (KEV le 20 février) est une lecture de fichier authentifiée. Ensemble, elles forment un chemin non authentifié vers des fichiers d’un pare-feu dont l’administration est exposée. La chaîne a été exploitée rapidement après la publication d’une preuve de concept. Les CVE-2024-0012 et CVE-2024-9474 de novembre étaient déjà la leçon : cette interface ne doit pas faire face à Internet. Février, c’est la même interface, deux nouveaux bugs, et une preuve de concept publique. Lire des fichiers sur un pare-feu, c’est la configuration, des identifiants et du matériel VPN, pas une page web.

### Détournement de session SSLVPN SonicWall

**CVE-2024-53704** (KEV le 18 février, usage ransomware connu) est un contournement d’authentification dans le SSLVPN SonicWall SonicOS. Il a été exploité immédiatement après une preuve de concept publique, pour détourner des sessions SSLVPN déjà actives. Détourner une session saute le mot de passe et le second facteur : l’attaquant hérite d’un tunnel qu’un utilisateur a déjà authentifié. C’est pour cela qu’un bug VPN avec preuve de concept publique et marque ransomware passe devant une élévation de poste le même jour.

### Apple, Microsoft, 7-Zip et le noyau

**CVE-2025-24200**, corrigé le **10 février** et ajouté au KEV le **12 février**, est un défaut d’autorisation dans iOS et iPadOS. Avec un accès physique, un attaquant peut désactiver le mode restreint USB sur un appareil verrouillé. Apple a indiqué que la faille servait dans des attaques ciblées extrêmement sophistiquées. Le mode restreint USB est le contrôle qui empêche un téléphone verrouillé de faire confiance à un nouvel ordinateur. Le désactiver est l’étape d’avant qu’un outil d’extraction ou d’implant parle à l’appareil. Ce n’est pas une attaque déclenchée à distance par une simple visite. C’est un contournement ciblé, les mains sur l’appareil, ce qui change qui doit corriger en premier : les personnes qui voyagent avec des appareils qu’un adversaire peut atteindre physiquement.

Les mises à jour Microsoft du 11 février font entrer deux élévations activement exploitées au KEV le jour même. **CVE-2025-21418** est un dépassement de tampon dans le tas du pilote Ancillary Function Driver for WinSock, une élévation de privilèges. **CVE-2025-21391** est une élévation par suivi de lien dans Windows Storage. Également catalogués en février : **CVE-2024-21413** (KEV le 6 février), le bug Outlook « MonikerLink », exécution de code à distance par validation incorrecte d’un lien forgé, et **CVE-2025-24989** (KEV le 21 février), contrôle d’accès incorrect dans Microsoft Power Pages. MonikerLink compte parce que l’action utilisateur est d’ouvrir ou de cliquer dans le courrier, et le résultat est une exécution de code, pas un avertissement d’aperçu. Power Pages est un site public construit sur une plateforme qui peut être trop permissive ; un contrôle d’accès incorrect y est une exposition de données sur un site que l’organisation a publié volontairement.

**CVE-2025-0411** (KEV le 6 février) est un contournement de Mark of the Web dans 7-Zip, exploité dans des campagnes d’hameçonnage. Les charges doublement archivées échappent au marqueur que Windows aurait posé sur une archive téléchargée seule. Les passerelles de messagerie qui n’inspectent que le fichier externe ratent le fichier interne, et la charge extraite s’exécute sans SmartScreen. C’est la même propriété défensive que CVE-2024-38217 en septembre, implémentée dans un archiveur plutôt que dans le système. Les postes qui ne mettent pas 7-Zip à jour restent vulnérables après le correctif de Windows.

**CVE-2024-53104** (KEV le 5 février) est une écriture hors limites dans le pilote USB Video Class du noyau Linux, exploitée sur des appareils Android. Un périphérique vidéo USB malveillant, ou une fonction qui en émule un, corrompt la mémoire noyau. Sur un téléphone, l’USB est un chemin physique ou d’accessoire. Sur un hôte Linux qui charge le même pilote, c’est un bug noyau dont le déclencheur est un périphérique.

### Entrées de février marquées ransomware et autres impacts

**CVE-2024-57727** (KEV le 13 février, usage ransomware connu) est la traversée de chemin SimpleHelp qui suit la vague de janvier contre CVE-2024-57726, CVE-2024-57727 et CVE-2024-57728. Le serveur RMM est le canal d’administration. Une traversée de chemin à cet endroit est le moyen, pour un appelant non authentifié ou peu privilégié, de lire ou d’écrire des fichiers auxquels l’agent fera confiance.

**CVE-2025-0994** (KEV le 7 février) est une désérialisation dans Trimble Cityworks. **CVE-2025-23209** (KEV le 20 février) est une injection de code dans Craft CMS. Une désérialisation sur un serveur de gestion d’actifs est une exécution de code sur le système qui détient ces dossiers. Un bug d’injection dans un CMS, c’est le site public qui devient un shell.

**CVE-2025-1094**, faille PostgreSQL, a été divulguée le **13 février** par Rapid7 comme maillon de la chaîne d’intrusion BeyondTrust de décembre 2024. Elle ne fait pas partie des 27 ajouts KEV de février. Elle reste sur la liste de remédiation BeyondTrust de décembre et janvier, parce que la chaîne ne s’est pas arrêtée à CVE-2024-12356.

Le reste des 27 comprend d’anciens bugs d’administration réseau et de bordure : Paessler PRTG (CVE-2018-19410, CVE-2018-9276), Sophos XG (CVE-2020-15069) et CyberoamOS (CVE-2020-29574, usage ransomware connu), injection de commande sur des CPE DSL Zyxel (CVE-2024-40890, CVE-2024-40891), et une longue traîne d’appliances et de gestion de contenu. Les portails d’administration PRTG et de pare-feu sont la même classe de plan d’administration oublié que FortiManager et PAN-OS.

| Ajout | CVE | Produit | Problème | Usage ransomware |
| --- | --- | --- | --- | --- |
| 2025-02-05 | [CVE-2024-53104](https://nvd.nist.gov/vuln/detail/CVE-2024-53104) | Noyau Linux UVC | Écriture hors limites | Non signalé |
| 2025-02-06 | [CVE-2024-21413](https://nvd.nist.gov/vuln/detail/CVE-2024-21413) | Microsoft Outlook | RCE MonikerLink | Non signalé |
| 2025-02-06 | [CVE-2025-0411](https://nvd.nist.gov/vuln/detail/CVE-2025-0411) | 7-Zip | Contournement Mark of the Web | Non signalé |
| 2025-02-06 | [CVE-2020-29574](https://nvd.nist.gov/vuln/detail/CVE-2020-29574) | Sophos CyberoamOS | Injection SQL | Connu |
| 2025-02-07 | [CVE-2025-0994](https://nvd.nist.gov/vuln/detail/CVE-2025-0994) | Trimble Cityworks | Désérialisation | Non signalé |
| 2025-02-11 | [CVE-2025-21391](https://nvd.nist.gov/vuln/detail/CVE-2025-21391) | Windows Storage | Élévation par suivi de lien | Non signalé |
| 2025-02-11 | [CVE-2025-21418](https://nvd.nist.gov/vuln/detail/CVE-2025-21418) | Pilote AFD Windows | Élévation par dépassement de tas | Non signalé |
| 2025-02-12 | [CVE-2025-24200](https://nvd.nist.gov/vuln/detail/CVE-2025-24200) | iOS et iPadOS | Contournement du mode USB restreint | Non signalé |
| 2025-02-13 | [CVE-2024-57727](https://nvd.nist.gov/vuln/detail/CVE-2024-57727) | SimpleHelp | Traversée de chemin | Connu |
| 2025-02-18 | [CVE-2024-53704](https://nvd.nist.gov/vuln/detail/CVE-2024-53704) | SSLVPN SonicWall SonicOS | Contournement d’authentification | Connu |
| 2025-02-18 | [CVE-2025-0108](https://nvd.nist.gov/vuln/detail/CVE-2025-0108) | PAN-OS | Contournement d’authentification | Non signalé |
| 2025-02-20 | [CVE-2025-0111](https://nvd.nist.gov/vuln/detail/CVE-2025-0111) | PAN-OS | Lecture de fichier authentifiée | Non signalé |
| 2025-02-20 | [CVE-2025-23209](https://nvd.nist.gov/vuln/detail/CVE-2025-23209) | Craft CMS | Injection de code | Non signalé |
| 2025-02-21 | [CVE-2025-24989](https://nvd.nist.gov/vuln/detail/CVE-2025-24989) | Microsoft Power Pages | Contrôle d’accès incorrect | Non signalé |

## Fuites de données, ransomwares et campagnes majeures

Le **21 février 2025**, des attaquants dérobent environ **401 000 ETH**, soit **1,46 à 1,5 milliard de dollars**, du cold wallet de Bybit. C’est le plus grand vol de cryptomonnaie enregistré. Le chemin n’est pas un contrat cassé sur la chaîne. Les attaquants ont compromis un flux de développement **Safe{Wallet}** et manipulé l’interface de signature multisignature pour que les signataires approuvent une transaction qui ne correspondait pas à celle qu’ils croyaient voir. Le FBI attribue le vol au **groupe Lazarus** de Corée du Nord, aussi suivi sous le nom **TraderTraitor**. La leçon opérationnelle, pour toute organisation qui déplace une trésorerie via un multisig, est que l’interface de signature et le poste qui l’affiche sont dans le périmètre. Une vérification correcte, sur la chaîne, d’un condensat sur lequel l’interface a menti n’a pas lieu si personne ne compare ce condensat en dehors de cette interface.

Le **3 février 2025**, **Lee Enterprises**, grand éditeur de presse américain, subit une cyberattaque disruptive qui coupe l’impression, la distribution et les réseaux internes sur des dizaines de publications locales. Aucun nom d’acteur ne figure dans la synthèse utilisée ici. L’effet est celui qui compte pour un éditeur : le chemin de production, de la rédaction à la rotative, s’est arrêté.

**DISA Global Solutions**, prestataire américain de vérification d’antécédents et de dépistage, divulgue le **24 février 2025** une fuite touchant **3,3 millions** de personnes. Un dossier de screening, ce sont des données d’identité plus des résultats liés à l’emploi et, pour une part, au médical. Aucun CVE d’exploit n’est nommé dans la synthèse utilisée ici.

## Priorités défensives

1. **Garder les interfaces d’administration PAN-OS hors d’Internet et corriger ensemble CVE-2025-0108 et CVE-2025-0111.** Le contournement sans le correctif de lecture de fichier, ou l’inverse, laisse la moitié d’une chaîne exploitée dès qu’une preuve de concept a existé. C’est le troisième mois de cette série où le plan d’administration du pare-feu est la vulnérabilité. L’inventaire doit répondre à « qui peut joindre l’interface d’administration », pas seulement à « quelle version est installée ».

2. **Corriger le SSLVPN SonicWall SonicOS pour CVE-2024-53704 et invalider les sessions existantes après la mise à jour.** Le bug détourne un tunnel déjà authentifié : une réinitialisation de mot de passe seule ne déloge pas l’attaquant. Il est marqué pour un usage ransomware connu, et l’exploitation a suivi immédiatement la preuve de concept publique. SimpleHelp CVE-2024-57727 prend la même semaine : une traversée de chemin RMM avec usage ransomware connu est un accès initial vers chaque poste enrôlé.

3. **Mettre à jour 7-Zip pour CVE-2025-0411 et Outlook pour CVE-2024-21413 sur les postes qui ouvrent le courrier.** Les doubles archives sont le moyen de retirer la Mark of the Web avant que Windows voie la charge. Une passerelle qui ne fait détoner que le zip externe la ratera. MonikerLink est une exécution de code depuis un lien de courrier ; la sensibilisation ne remplace pas le correctif. Pendant ce cycle client, corriger CVE-2025-21418 et CVE-2025-21391 pour qu’un pied initial ne devienne pas SYSTEM via AFD ou Storage.

4. **Pour les flux de trésorerie et de conservation, traiter l’interface de signature comme de la production.** Le vol Bybit a manipulé un flux de développement Safe{Wallet} pour que l’interface multisig mente. Des contrôles qui ne regardent la chaîne qu’après la collecte des signatures arrivent trop tard. À part, CVE-2025-24200 chez Apple est un contournement physique du mode restreint USB, utilisé dans des attaques ciblées : les personnes qui voyagent avec un iPhone ou un iPad, et qui sont des cibles réalistes, ont besoin de cette mise à jour même si ce n’est pas un exploit distant. Le PostgreSQL CVE-2025-1094 reste sur le suivi BeyondTrust de décembre, même s’il n’a pas été ajouté au KEV de février.

## Sources

- [Catalogue CISA des vulnérabilités exploitées connues](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [BleepingComputer — les plus grandes affaires cybersécurité de 2025](https://www.bleepingcomputer.com/news/security/the-biggest-cybersecurity-and-cyberattack-stories-of-2025/)
- [CM Alliance — attaques, ransomwares et fuites, février 2025](https://www.cm-alliance.com/cybersecurity-blog/february-2025-major-cyber-attacks-ransomware-attacks-data-breaches)
- [Palo Alto Networks — CVE-2025-0108](https://security.paloaltonetworks.com/CVE-2025-0108)
- [Palo Alto Networks — CVE-2025-0111](https://security.paloaltonetworks.com/CVE-2025-0111)
- [SonicWall — SNWLID-2025-0003 (CVE-2024-53704)](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2025-0003)
- [Apple — article de support 122173](https://support.apple.com/en-us/122173)
- [Microsoft — CVE-2025-21418](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-21418)
- [Microsoft — CVE-2025-21391](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-21391)
- [Microsoft — CVE-2024-21413](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-21413)
- [Microsoft — CVE-2025-24989](https://msrc.microsoft.com/update-guide/en-US/advisory/CVE-2025-24989)
- [Historique 7-Zip (CVE-2025-0411)](https://www.7-zip.org/history.txt)
- [Annonce noyau Linux — CVE-2024-53104](https://lore.kernel.org/linux-cve-announce/2024120232-CVE-2024-53104-d781@gregkh/)
- [SimpleHelp — vulnérabilités de janvier 2025](https://simple-help.com/kb---security-vulnerabilities-01-2025)
- [Communication clients Trimble Cityworks, 5 février 2025](https://learn.assetlifecycle.trimble.com/i/1532182-cityworks-customer-communication-2025-02-05-docx/0?)
- [Craft CMS — GHSA-x684-96hh-833x](https://github.com/craftcms/cms/security/advisories/GHSA-x684-96hh-833x)
