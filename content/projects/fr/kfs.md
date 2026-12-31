---
title: "KFS — Kernel From Scratch"
order: 3
summary: "KFS X est un noyau x86 32 bits en Rust et en assembleur. Son shell Unix permet d’enchaîner des commandes et de manipuler des fichiers sur un disque ext2."
category: "Programmation système"
intro: "KFS X est un noyau x86 32 bits écrit en Rust et en assembleur. Quand vous tapez une commande dans la démo, le noyau reçoit les frappes du clavier, lance le programme et affiche le résultat à l’écran."
periodLabel: "Cursus"
role: "Développement du noyau et tests d’intégration"
period: "École 42 · KFS 1–X"
tags: ["X86", "RUST", "ASSEMBLY", "MEMORY MANAGEMENT", "EXT2", "QEMU"]
externalUrl: "https://github.com/rstride/kfs"
externalLabel: "Voir le code sur GitHub"
coverImage: "/demos/kfs/preview.png"
coverAlt: "Terminal de KFS X et exemples de commandes dans le navigateur"
ogImage: "/projects/kfs-og-fr.png"
seoTitle: "KFS — Un noyau x86 32 bits en Rust | Romain Stride"
seoDescription: "Lancez KFS X dans votre navigateur, suivez deux commandes dans le noyau Rust et découvrez comment les tests sous QEMU vérifient la persistance des fichiers."
updated: "2026-12-31"
published: true
---

## Deux essais dans le terminal

[Lancez la démo](#demo) et attendez l’invite `kfs$`. Chaque bouton envoie une commande au shell de la machine virtuelle.

1. Sélectionnez **Compter les programmes installés**. La commande `ls /bin | wc -l` liste le contenu du répertoire des programmes et compte les lignes. Le disque de la démo contient **28 entrées** dans ce répertoire.
2. Sélectionnez deux fois **Écrire et lire un fichier**. La première commande crée un fichier nommé `note` et affiche `hello`. La seconde ajoute une ligne au même fichier. Le shell affiche alors deux fois `hello`.

Le premier terminal exécute le shell Unix **dash**. Les deux autres ouvrent des consoles du noyau. Tous trois partagent le même disque virtuel. Vous pouvez donc changer de terminal sans perdre le fichier. Fermer ou réinitialiser la démo remet le disque dans son état initial.

## Deux programmes reliés par un tube

La barre verticale de `ls /bin | wc -l` relie deux programmes. Le shell demande au noyau de créer un tube (*pipe*). Il relie la sortie de `ls` à une extrémité du tube et l’entrée de `wc` à l’autre.

Chaque programme possède son propre espace d’adressage. Le noyau répartit le temps processeur entre les deux processus et fait transiter les données par un **tampon de 4 Kio**. Quand `ls` ferme son extrémité du tube, `wc` lit les dernières données et affiche le total. Le shell attend la fin des deux programmes avant d’afficher l’invite suivante.

## Du démarrage à l’espace utilisateur

Le cursus **Kernel From Scratch** de l’École 42 comprend dix étapes qui peuvent se compiler séparément. Au démarrage, le code en assembleur prépare le processeur à exécuter le noyau Rust. Celui-ci gère la mémoire par pages de 4 Kio, traite les interruptions du clavier et affiche le texte sur un écran VGA.

Pour lancer `ls`, dash crée un processus fils. Le [chargeur de programmes](https://github.com/rstride/kfs/blob/c0d29e7cddc3b59e1a0447d8ae07e8649911845e/kfs_x/src/process/image.rs) prépare un nouvel espace d’adressage et une pile avant de remplacer la copie de dash par `ls` dans ce processus. Si le chargement échoue, le processus fils peut encore signaler l’erreur.

KFS X exécute des binaires ELF32 statiques de 4 Mio au maximum. Le shell et les utilitaires sont liés à **musl** et utilisent une partie des appels système de Linux i386. Dans le navigateur, l’émulateur v86 utilise **WebAssembly** pour exécuter KFS en local avec 32 Mio de mémoire vive et un disque ext2 de 16 Mio.

## Les fichiers après un redémarrage

Le fichier sera-t-il encore là après un redémarrage du noyau ? Comme la démo repart d’une copie propre du disque, il faut un test distinct pour le vérifier.

Le [test de stockage sous QEMU](https://github.com/rstride/kfs/blob/c0d29e7cddc3b59e1a0447d8ae07e8649911845e/kfs_x/tests/fs_test.py) écrit des fichiers, redémarre le noyau sur la même image disque et les relit. Le système hôte contrôle aussi l’image avec `e2fsck` et `debugfs`.

Le pilote ext2 effectue des écritures synchrones et vide le cache du disque. En l’absence de journal, une interruption au milieu d’une écriture sur plusieurs blocs peut laisser le système de fichiers dans un état incohérent.

La [documentation des tests de KFS X](https://github.com/rstride/kfs/blob/main/kfs_x/README.md#verification) couvre aussi l’isolation des processus, le passage d’un terminal à l’autre et les commandes de la démo.
