---
id: "NEWS-2026-12"
title: "Veille cybersécurité — Décembre 2026 : 73 KEV CISA, PaperCut et Woolworths"
seoTitle: "Veille cyber déc 2026 : 73 KEV et PaperCut"
excerpt: "Veille cyber décembre 2026 : 73 ajouts KEV CISA, attaques contre PaperCut et Trellix HX, incidents cloud chez Citrix et Ivanti, perturbations chez Woolworths et opération contre Akira."
seoDescription: "Veille cyber décembre 2026 : 73 ajouts KEV CISA, attaques contre PaperCut et Trellix HX, incidents cloud chez Citrix et Ivanti, Woolworths et Akira."
date: "2026-12-31"
tags: ["NEWS", "CYBERSECURITY", "RECAP", "2026", "PAPERCUT", "TRELLIX", "RANSOMWARE"]
category: "NEWS"
icon: "ShieldAlert"
author: "Romain Stride"
published: true
---

Au 31 décembre, selon l'instantané de la CISA, **73 vulnérabilités avaient été ajoutées à son catalogue KEV** pendant le mois, contre 44 en novembre. Ce nombre suit la *date d'ajout au catalogue* : il ne désigne ni 73 nouvelles failles découvertes en décembre, ni 73 attaques distinctes. Deux vagues concentrent 32 ajouts : 22 le 16 décembre et 10 le 18. Dans le même temps, les incidents touchant des fournisseurs de logiciels et un grand distributeur ont montré le coût d'une compromission des outils de gestion et d'un arrêt des opérations.

## Correctifs : commencer par les systèmes de gestion exposés

Le décompte vient de [l'instantané CISA du 31 décembre](https://github.com/cisagov/kev-data/blob/8480c62a1851ed79b5f76a8ea4180f740f279553/known_exploited_vulnerabilities.json), publié à 16 h UTC. Des identifiants CVE d'années antérieures côtoient ceux de 2026 : le KEV date l'ajout d'une preuve d'exploitation, pas la découverte de la faille. **Un seul** ajout de décembre porte la mention d'un usage *connu* dans une campagne de rançongiciel : **Microsoft .NET Framework CVE-2026-142748**, une injection de code ASP.NET ajoutée le 9 décembre. La valeur « Unknown » dans cette colonne ne signifie pas qu'une faille n'est pas exploitée ; toute entrée KEV repose déjà sur des preuves d'exploitation.

Les entrées les plus lourdes de conséquences concernent des équipements qui administrent d'autres systèmes :

- **Cisco ASA/FTD CVE-2026-131524** et **Fortinet FortiWeb CVE-2026-142383** ont rejoint le KEV le 16 décembre. Il s'agit de passerelles de sécurité : confronter les versions déployées à [l'avis Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) et à [l'avis Fortinet](https://www.fortiguard.com/psirt/FG-IR-26-280).
- **Veeam Service Provider Console CVE-2026-58072 et CVE-2026-58073**, ajoutés le même jour, portent respectivement sur l'écriture de fichiers et l'usurpation d'un agent géré. [Veeam corrige les deux à partir de la version 9.3.0.35057](https://www.veeam.com/kb4893). La revue doit couvrir les accès à la console et les identifiants des agents.
- **VMware vCenter CVE-2026-123903** a été ajouté le 15 décembre, puis **SonicWall SMA1000 CVE-2026-152654** le 28. [Broadcom](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626) décrit un défaut d'authentification du service d'annuaire vCenter ; [SonicWall](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024) détaille celui de l'API d'administration SMA1000. L'ajout vCenter du 30 décembre, **CVE-2026-149566**, est une *autre* faille : une injection de commandes nécessitant un compte administrateur. Évaluer séparément les deux failles vCenter.
- **Exchange Server CVE-2026-145693** a rejoint le KEV le 7 décembre. Microsoft signale l'exploitation de la faille Outlook sur le web et [propose une mesure d'atténuation d'urgence pour Exchange Server Subscription Edition](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588). Vérifier qu'elle est effectivement appliquée : la mise à jour de sécurité de décembre n'apporte pas de correctif définitif pour cette CVE.
- Le dernier ajout de cet instantané du 31 décembre est **HaloPSA CVE-2026-160777**. [NHS England rapporte une exploitation confirmée d'instances auto-hébergées non corrigées](https://digital.nhs.uk/cyber-alerts/2026/cc-4931) et indique les versions corrigées 2.250.115 (stable) et 2.264.9 (bêta). Les exploitants auto-hébergés doivent suivre [les contrôles de compromission de Halo](https://www.usehalo.com/checking-for-a-halo2shell-exploit), y compris après la mise à jour.

## PaperCut et Trellix : rechercher une intrusion, même après la mise à jour

Dans son [bulletin du 29 décembre](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/), PaperCut signale des attaques ciblées contre des serveurs NG/MF exposés à Internet et confirme qu'un enchaînement de failles peut mener à l'exécution de code à distance. Les versions **26.0.8** et **25.0.15** corrigent les problèmes de ce bulletin ; les installations en version 24 ou antérieure doivent passer à 26.0.8. L'éditeur recommande aussi 26.0.8 sous macOS et Linux, car la branche 25.x ne contient pas les correctifs antérieurs de Print Provider. La CISA a ajouté quatre failles PaperCut le 30 décembre. L'éditeur demande de maintenir le blocage de l'accès public pendant la mise à jour et de rechercher des comptes, paramètres ou modules de serveur inconnus. La version installée aujourd'hui ne dit pas si le serveur a été visité avant le correctif.

[Trellix rapporte des exploitations chez un petit nombre de clients HX](https://www.trellix.com/trust/security-update-for-trellix-hx-appliances/). Son avis décrit une faille zero-day touchant les contrôleurs HX exposés sur Internet et nomme **CVE-2026-13403, CVE-2026-107105 et CVE-2026-107101**. La CISA a ajouté les trois le 30 décembre. Trellix indique avoir déployé des correctifs automatiques ainsi que des mesures de détection et de suppression d'artefacts malveillants. Les exploitants doivent confirmer l'application de ces mesures et examiner l'équipement ; l'avis limite ces trois CVE à HX.

## Services cloud et continuité d'activité

Le 24 décembre, un attaquant est entré dans le [service cloud Citrix Endpoint Management](https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/) via un composant tiers vulnérable, puis a accédé à des données clients et à des identifiants de service. Citrix indique avoir reconstruit l'environnement, renouvelé ses propres secrets et prévenu les clients concernés. L'éditeur considère comme exposés les identifiants et clés stockés pour ces clients, y compris les valeurs chiffrées. Son avis ne constate pas d'accès à d'autres services Citrix.

Dans un incident distinct, [Ivanti a suspendu ses environnements cloud IT Service Management](https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US) après une activité suspecte relevée pour la première fois le 17 décembre. Ivanti recommande à ses clients cloud commerciaux de renouveler les identifiants partagés et rapporte que des identifiants récupérés ont servi contre un nombre limité d'environnements clients. Sa mise à jour du 29 décembre **n'identifie pas de faille zero-day** comme cause. Chaque incident appelle donc une revue des secrets et des journaux propres au fournisseur, sans supposer un exploit commun.

Chez [Woolworths Group](https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/ASX-annoucement-31-dec-update-on-Woolworths-Group-cyber-incidents.html), les effets sur l'activité sont particulièrement visibles. Après les incidents annoncés les 4 et 8 décembre, le distributeur a isolé des systèmes, perturbant magasins, approvisionnement et achats en ligne. Dans son communiqué du 31 décembre, il estime à **environ 1 milliard de dollars australiens les ventes affectées** entre le 8 et le 30 décembre ; le retour des achats en ligne en Australie est prévu d'ici fin janvier. Ce chiffre mesure des ventes affectées, ni une perte finale confirmée ni une rançon.

En France, [l'Assemblée nationale indique que son site principal et un site consacré aux anciennes élections législatives ont été attaqués dans la nuit du 29 au 30 décembre](https://lcp.fr/actualites/piratage-du-site-de-l-assemblee-nationale-l-institution-porte-plainte-une-enquete). Elle précise que les systèmes utilisés pour le travail parlementaire n'ont pas été touchés. Au 31 décembre, une possible exposition de données de visiteurs restait à évaluer ; les revendications de vol massif circulant en ligne n'étaient pas confirmées.

Selon [Eurojust](https://www.eurojust.europa.eu/news/targeted-action-against-akira-global-ransomware-threat), l'opération menée le 9 décembre contre Akira a conduit à une arrestation et à la saisie ou à la neutralisation de plus de 300 serveurs et domaines. Une partie du réseau criminel a été perturbée ; les organisations doivent maintenir leurs propres défenses.

## Priorités de janvier

- Croiser la liste KEV avec les **passerelles exposées à Internet, consoles de virtualisation et de sauvegarde, serveurs d'impression et équipements de sécurité**. Commencer par les produits réellement présents, vérifier les versions corrigées chez l'éditeur et examiner l'activité antérieure au correctif.
- Pour **PaperCut NG/MF et Trellix HX**, appliquer les vérifications de compromission demandées par les éditeurs après la mise à jour. Pour **Citrix CEM et Ivanti ITSM cloud**, renouveler les secrets d'intégration exposés et contrôler les systèmes auxquels ils donnaient accès.
- Tester la continuité de la **distribution, des ventes en ligne et des services hébergés par des fournisseurs**. Le cas Woolworths montre pourquoi l'arrêt sûr et la reprise progressive doivent figurer dans le même plan de crise que l'endiguement.

## Sources

- [Catalogue KEV CISA, instantané du 31 décembre 2026](https://github.com/cisagov/kev-data/blob/8480c62a1851ed79b5f76a8ea4180f740f279553/known_exploited_vulnerabilities.json)
- [Bulletin PaperCut NG/MF du 29 décembre](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/)
- [Avis Trellix HX](https://www.trellix.com/trust/security-update-for-trellix-hx-appliances/)
- [Veeam Service Provider Console, KB4893](https://www.veeam.com/kb4893)
- [Avis d'incident Citrix Endpoint Management cloud](https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/)
- [Avis d'incident Ivanti IT Service Management cloud](https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US)
- [Woolworths Group, communiqué ASX du 31 décembre](https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/ASX-annoucement-31-dec-update-on-Woolworths-Group-cyber-incidents.html)
- [LCP, incident sur les sites de l'Assemblée nationale](https://lcp.fr/actualites/piratage-du-site-de-l-assemblee-nationale-l-institution-porte-plainte-une-enquete)
- [Eurojust, opération contre Akira](https://www.eurojust.europa.eu/news/targeted-action-against-akira-global-ransomware-threat)
