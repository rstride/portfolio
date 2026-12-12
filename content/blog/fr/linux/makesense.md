---
id: "HTB-2026-MAKESENSE"
title: "HTB MakeSense : writeup XSS WordPress (Moyen Linux)"
seoTitle: "HTB MakeSense : writeup XSS WordPress"
seoDescription: "Writeup HTB MakeSense (makesense.htb), Linux moyen : XSS stocké dans un thème WordPress, web shell par plugin, puis service OCR root écrivant des .php."
excerpt: "Writeup HTB MakeSense (makesense.htb), Linux moyen : XSS stocké dans un thème WordPress, web shell par plugin, puis service OCR root écrivant des .php."
date: "2026-07-04"
updated: "2026-12-08"
retired: "2026-10-31"
tags: ["WRITEUP", "HACKTHEBOX", "LINUX", "MEDIUM", "WORDPRESS", "STORED-XSS", "OCR"]
category: "WRITEUP"
platform: "HACKTHEBOX"
target_os: "LINUX"
difficulty: "MEDIUM"
icon: "Terminal"
author: "0x7CC"
published: true
---

## Parcours sur la machine

La chaîne retenue dans les notes de lab est **clé de chiffrement côté client dans le JS du thème → XSS stocké sur `contact_submission` → administrateur WordPress via le bot admin → web shell plugin en `www-data` → mot de passe `wp-config` réutilisé pour SSH en `walter` → appli OCR root sur localhost qui enregistre un `.php` sous sa racine document → root**. Mots de passe et flags sont des espaces réservés.

`makesense.htb` est le nom d’hôte. `<LAB_IP>`, `<WP_ADMIN_PASSWORD>` et `<WALTER_PASSWORD>` désignent des secrets de lab.

## Confirmer la surface d’attaque

```text
22/tcp   open      ssh     OpenSSH 9.6p1 Ubuntu
80/tcp   filtered  http
443/tcp  open      https   Apache httpd 2.4.58
8001/tcp filtered  vcom-tunnel
```

Le certificat et le contenu pointent vers `makesense.htb`. Le site est WordPress avec un thème custom `webagency`. Deux scripts comptent : `whisper-wrapper.js` embarque une `ENCRYPTION_KEY` symétrique, et le JS de page expose `webagency_ajax` avec `ajax_url`, un nonce et les URL thème/site. Quiconque lit le JS public peut chiffrer des payloads que le serveur acceptera pour le flux vocal.

## Pourquoi le flux vocal est un XSS stocké

L’endpoint de contact est non authentifié (`action=submit_contact_form`) et renvoie un `post_id`. Le frontend envoie ensuite des données de transcription chiffrées avec `action=save_voice_results`. La clé AES étant publique, un attaquant peut chiffrer du JavaScript et le stocker contre cette soumission.

Une vue côté admin ouvre `/wp-admin/edit.php?post_type=contact_submission`. Quand cette vue rend le payload stocké, le navigateur exécute le script attaquant dans l’origine administrateur. Le premier canary des notes montrait l’URL admin et un cookie de réglages non HttpOnly ; les cookies d’auth étaient HttpOnly, donc le geste utile n’était pas le vol mais des **requêtes admin authentifiées depuis le XSS** (fetch `user-new.php`, extraire `_wpnonce_create-user`, créer un administrateur).

Après traitement par le bot, la connexion avec le nouvel administrateur a réussi. Un plugin minimal avec `system($_REQUEST['cmd'])` s’exécutait ensuite en `uid=33(www-data)`.

## Réutilisation de mot de passe vers `walter`

WordPress utilisait ici SQLite sous `wp-content/database/`. `wp-config.php` définissait encore :

```php
define( 'DB_USER', 'walter' );
define( 'DB_PASSWORD', '<WALTER_PASSWORD>' );
```

Le même mot de passe authentifiait SSH pour l’utilisateur Linux `walter`. C’est une odeur de configuration : credentials BDD applicatives réutilisées comme credentials OS. `id` après SSH doit montrer le compte `walter` ; le flag utilisateur est accessible à cette identité.

## Pourquoi le service OCR est un RCE root

L’énumération locale en `walter` trouve un serveur PHP intégré root :

```text
127.0.0.1:8001
php -S 127.0.0.1:8001 -t /root/ocr4/
```

La Basic Auth accepte `walter:<WALTER_PASSWORD>`. L’appli OCR du texte canvas et laisse enregistrer le résultat sous un `filename` choisi. Les sauvegardes se normalisent dans `saved/` sous la racine document. Les notes constatent que les **noms `.php` sont autorisés**. Dessiner une image dont la sortie OCR est un court `system(...)` PHP, l’enregistrer comme `saved/rootread.php`, puis demander ce chemin via le même service Basic Auth exécute le fichier sous l’utilisateur du processus PHP — root.

```bash
curl -u 'walter:<WALTER_PASSWORD>' \
  http://127.0.0.1:8001/saved/rootread.php
```

Le succès est un corps de réponse qui est le flag root (omis ici), pas l’UI OCR. Le nettoyage des notes a retiré l’admin WordPress temporaire, le plugin, les soumissions XSS, et écrasé le PHP planté.

## Remédiation et vérifications

Ne mettez pas de clés de chiffrement ni de nonces longue durée dans le JavaScript public pour des flux privilégiés. Échappez ou sanitizez les champs de contact stockés dans les vues admin ; traitez les files rendues par bot comme surfaces XSS. Séparez les mots de passe BDD applicatifs des comptes OS et faites-les tourner après exposition. Exécutez les helpers OCR en utilisateur non privilégié ; refusez les extensions exécutables dans les chemins de sauvegarde ; servez `saved/` en fichiers statiques sans moteur PHP.

Un retest doit rejeter les payloads XSS chiffrés dans la liste admin, refuser l’ancien admin WordPress et le plugin, nier SSH avec l’ancien mot de passe, et refuser l’exécution de `.php` sous l’arbre OCR `saved/`.

## Références

- Notes de lab : `rstride/htb` `box/linux/medium/makesense/`
- [0xdf — HTB: MakeSense](https://0xdf.gitlab.io/2026/10/31/htb-makesense.html) (retraite le 31 oct. 2026)
