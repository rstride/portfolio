---
id: "NEWS-2026-01"
title: "Veille cybersécurité — Janvier 2026 : SmarterMail, Cisco UCM et SoundCloud"
seoTitle: "Veille cyber janv 2026 : SmarterMail, Cisco"
seoDescription: "Veille cyber janvier 2026 : 17 KEV CISA, SmarterMail CVE-2025-52691 et CVE-2026-23760, Cisco UCM CVE-2026-20045, SoundCloud (29,8 M) et ShinyHunters."
excerpt: "Veille cyber janvier 2026 : 17 KEV CISA, SmarterMail CVE-2025-52691 et CVE-2026-23760, Cisco UCM CVE-2026-20045, SoundCloud (29,8 M) et ShinyHunters."
date: "2026-01-31"
updated: "2026-12-12"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "CVE-2025-52691", "CVE-2026-23760", "CVE-2026-20045", "CISCO"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Janvier 2026 a compté 17 ajouts KEV CISA, menés par deux zero-days SmarterMail exploités par ransomware (CVE-2025-52691 et CVE-2026-23760) et Cisco Unified CM CVE-2026-20045. Fuites majeures : SoundCloud (29,8 M de comptes), vishing ShinyHunters (Match Group, Crunchbase, Edmunds) et revendication de 1,4 To sur Nike.

## Vulnérabilités critiques et KEV

La CISA a ajouté 17 CVE au [catalogue Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) en janvier 2026. Deux sont liées à un usage rançongiciel connu, et les deux concernent SmarterMail.

### SmarterMail

Le 26 janvier, la CISA ajoute [CVE-2025-52691](https://www.smartertools.com/smartermail/release-notes/current) et [CVE-2026-23760](https://www.smartertools.com/smartermail/release-notes/current). La première est un téléversement non restreint d'un type de fichier dangereux. La seconde est un contournement d'authentification par un autre chemin. Les deux portent le drapeau rançongiciel. Un serveur de messagerie est une porte classique pour un rançongiciel, parce qu'il est fait pour accepter du contenu de l'extérieur. Un bug de téléversement plus un contournement d'authentification sur le même produit, ce sont deux entrées : n'en corriger qu'une laisse l'autre.

### Cisco Unified Communications et HPE OneView

[CVE-2026-20045](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-voice-rce-mORhqY4b) est ajouté le 21 janvier. Le catalogue parle d'injection de code dans les produits de communications unifiées Cisco. L'identifiant d'avis Cisco, cisco-sa-voice-rce, décrit une exécution de code à distance. Les serveurs de voix sont souvent joignables depuis des zones qu'un pare-feu de centre de données ne traite pas comme Internet. [CVE-2025-37164](https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbgn04985en_us&docLocale=en_US) est une injection de code dans HPE OneView, ajoutée le 7 janvier. OneView est le plan d'administration des serveurs. Une injection de code à cet endroit n'est pas un sujet d'hôte isolé.

### Microsoft, outils de développement, et failles de bord en fin de mois

[CVE-2026-20805](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-20805), une divulgation d'information Windows, est ajouté le 13 janvier. [CVE-2026-21509](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21509), un contournement de fonction de sécurité dans Microsoft Office, est ajouté le 26 janvier.

Les KEV de la chaîne de développement passent facilement à côté d'une file d'infrastructure. Le paquet eslint-config-prettier, CVE-2025-54313, entre le 22 janvier pour du code malveillant embarqué. Le path traversal Gogs CVE-2025-8110 entre le 12 janvier. Le contrôle d'accès incorrect Vite CVE-2025-31125 entre le 22 janvier. L'injection d'argument GNU InetUtils CVE-2026-24061 entre le 26 janvier. L'authentification incorrecte Versa Concerto CVE-2025-34026 et l'inclusion de fichier distante PHP Zimbra CVE-2025-68645 entrent le 22 janvier. L'écriture hors limites VMware vCenter CVE-2024-37079 entre le 23 janvier.

En fin de mois, le contournement d'authentification Fortinet [CVE-2026-24858](https://fortiguard.fortinet.com/psirt/FG-IR-26-060) est ajouté le 27 janvier, et l'injection de code Ivanti Endpoint Manager Mobile [CVE-2026-1281](https://nvd.nist.gov/vuln/detail/CVE-2026-1281) le 29 janvier.

## Fuites, rançongiciels et menaces

Le 27 janvier, SoundCloud confirme l'exposition de données personnelles et de contact pour 29,8 millions de comptes, après une extorsion de ShinyHunters. Décembre portait une revendication. Janvier est la confirmation, avec le nombre de comptes.

Le même acteur mène une série d'appels frauduleux. ShinyHunters revendique plus de 10 millions d'enregistrements sur les services Match Group Match.com, Hinge et OkCupid. Crunchbase confirme une intrusion. Edmunds est touché pour 146 000 utilisateurs. Le vishing est la technique nommée : un appel téléphonique, pas un CVE.

Le 24 janvier, Nike enquête sur une revendication d'extorsion WorldLeaks de 1,4 To, environ 190 000 fichiers d'entreprise et de fabrication. Les sources du mois décrivent une revendication en cours d'examen, pas un vol confirmé de ce volume. On la présente comme une revendication.

Les revendications de rançongiciel du mois se situent entre 677 et 711, en hausse de 33 % sur un an, sur 58 groupes actifs. Qilin est cité à 107–108 victimes, Akira à 71–72, Cl0p à 68–90, et Sinobi, nom plus récent, à 56. Covenant Health confirme 478 188 patients touchés dans un incident Qilin. Le 2 janvier, des chercheurs suivent encore des millions en cryptomonnaie sortis de coffres LastPass cassés depuis la fuite de 2022. Les sources disent « des millions », pas un total en dollars précis.

## Priorités pour les défenseurs

SmarterMail est la priorité rançongiciel. Corriger CVE-2025-52691 et CVE-2026-23760 ensemble, et ne pas laisser la surface d'administration ou de téléversement sur Internet pendant qu'un des deux correctifs est « planifié ». Pour une équipe en France ou dans l'UE, une passerelle de messagerie au catalogue KEV avec drapeau rançongiciel est le cas que CERT-FR et l'ANSSI placent devant la fenêtre de changement habituelle.

Cisco Unified Communications CVE-2026-20045 et HPE OneView CVE-2025-37164 sont des failles de plan d'administration. Trouver chaque instance UCM et OneView, y compris les labs, et les corriger. Un serveur de voix qui « ne parle qu'aux » téléphones peut quand même être l'entrée du réseau de campus.

Traiter eslint-config-prettier CVE-2025-54313 comme un incident de chaîne d'approvisionnement : où le paquet a été installé, quelles versions, et ce que ces builds ont livré. Gogs CVE-2025-8110, Vite CVE-2025-31125 et InetUtils CVE-2026-24061 passent dans la même revue de plateforme de développement. Fortinet CVE-2026-24858 et Ivanti EPMM CVE-2026-1281 ferment le mois sur des produits d'accès distant et ne doivent pas glisser dans l'arriéré de février.

Les 29,8 millions de comptes SoundCloud et les cas Match Group, Crunchbase et Edmunds sont un schéma de vishing et d'extorsion, pas un correctif. Les supports ont besoin d'une règle de rappel pour les réinitialisations de mot de passe et de MFA. Le chiffre de 1,4 To chez Nike reste étiqueté comme la revendication WorldLeaks tant qu'une confirmation n'existe pas. Les 478 188 patients de Covenant Health sont le décompte de santé confirmé du mois.

## Sources

- [Catalogue CISA des vulnérabilités exploitées](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [Notes de version SmarterMail, CVE-2025-52691 et CVE-2026-23760](https://www.smartertools.com/smartermail/release-notes/current)
- [Cisco cisco-sa-voice-rce, CVE-2026-20045](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-voice-rce-mORhqY4b)
- [Bulletin HPE OneView, CVE-2025-37164](https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbgn04985en_us&docLocale=en_US)
- [Microsoft CVE-2026-20805](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-20805)
- [Microsoft CVE-2026-21509](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-21509)
- [npm, versions d'eslint-config-prettier](https://www.npmjs.com/package/eslint-config-prettier?activeTab=versions)
- [Commit Gogs pour CVE-2025-8110](https://github.com/gogs/gogs/commit/553707f3fd5f68f47f531cfcff56aa3ec294c6f6)
- [Fortinet FG-IR-26-060, CVE-2026-24858](https://fortiguard.fortinet.com/psirt/FG-IR-26-060)
- [NVD, Ivanti EPMM CVE-2026-1281](https://nvd.nist.gov/vuln/detail/CVE-2026-1281)
- [CM Alliance, attaques et fuites de janvier 2026](https://www.cm-alliance.com/cybersecurity-blog/major-cyber-attacks-data-breaches-ransomware-attacks-in-january-2026)
- [Comparitech, bilan rançongiciel de janvier 2026](https://www.comparitech.com/news/ransomware-roundup-january-2026/)
- [Breachsense, rapport rançongiciel de janvier 2026](https://www.breachsense.com/ransomware-reports/january-2026/)
- [Cybernews, principales fuites de janvier 2026](https://cybernews.com/security/january-2026-biggest-data-breaches/)
