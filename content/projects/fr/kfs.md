---
title: "KFS — Kernel From Scratch"
order: 3
summary: "KFS X est un noyau x86 32 bits en Rust et en assembleur. Son shell Unix permet d’enchaîner des commandes et de manipuler des fichiers sur un disque ext2."
role: "Développement du noyau et tests d’intégration"
period: "École 42 · KFS 1–X"
tags: ["X86", "RUST", "ASSEMBLY", "MEMORY MANAGEMENT", "EXT2", "QEMU"]
externalUrl: "https://github.com/rstride/kfs"
externalLabel: "Voir le code sur GitHub"
coverImage: "/demos/kfs/preview.png"
coverAlt: "Terminal de KFS X et exemples de commandes dans le navigateur"
ogImage: "/projects/kfs-og-fr.png"
seoTitle: "KFS — Un noyau x86 32 bits en Rust | Romain Stride"
seoDescription: "Lancez KFS X dans votre navigateur. Ce noyau x86 en Rust et en assembleur propose un shell Unix, des processus isolés et un système de fichiers ext2."
updated: "2026-12-31"
published: true
---

## Du démarrage au shell

KFS est un noyau pédagogique de type Unix issu du cursus **Kernel From Scratch** de l’École 42. Chacune des dix étapes du projet peut être compilée séparément. Le noyau fonctionne sans système d’exploitation hôte ni bibliothèque standard.

GRUB charge le noyau via Multiboot. L’assembleur prend en charge le démarrage et les changements de mode du processeur. Le noyau en **Rust** assure ensuite l’affichage du texte à l’écran, la gestion des interruptions du clavier et l’exécution du shell interactif.

## La démo de KFS X

La démo démarre la dernière version du noyau sur un PC virtuel doté de **32 Mio de mémoire vive**. L’émulateur v86 fonctionne en local dans le navigateur grâce à WebAssembly. Le shell, les commandes et le système de fichiers s’exécutent dans KFS.

Le premier terminal lance **dash**, un shell Unix lié à la bibliothèque musl. Les deux autres donnent accès aux consoles du noyau. Les fichiers restent disponibles quand on change de terminal, car tous les trois partagent la même machine virtuelle. Une réinitialisation remet le disque dans son état initial.

## Mémoire et processus

KFS gère la mémoire par pages de 4 Kio. Chaque processus dispose de son propre espace d’adressage et de sa propre pile noyau. Les programmes s’exécutent en mode utilisateur. Le noyau vérifie toute la plage d’adresses d’un tampon avant d’y accéder.

Une interruption périodique permet à l’ordonnanceur de passer d’un processus à l’autre. Les programmes peuvent créer des processus fils avec `fork`, attendre leur fin, échanger des signaux et communiquer par des paires de sockets locales.

## Stockage persistant

Un pilote PCI IDE donne accès à un système de fichiers **ext2** en lecture et en écriture. Le shell permet de manipuler des fichiers et des répertoires, de créer des liens physiques ou symboliques et de gérer les permissions. Chaque processus dispose de son propre répertoire de travail.

Le système vérifie les pointeurs de blocs et les entrées de répertoire avant de les utiliser. Les écritures sont synchrones et suivies d’un vidage du cache disque. Comme ext2 ne dispose pas de journal, une coupure pendant l’écriture de plusieurs blocs peut laisser les métadonnées dans un état incohérent.

## Tests sous QEMU

Le test de persistance démarre KFS sous **QEMU**, écrit des fichiers sur une image disque, puis redémarre le noyau pour les relire. Le système hôte vérifie aussi l’image avec `e2fsck` et `debugfs`.

D’autres tests d’intégration couvrent l’épuisement de la mémoire, les fautes matérielles, l’ordonnancement, les privilèges et les signaux. La [documentation de KFS X](https://github.com/rstride/kfs/blob/main/kfs_x/README.md#verification) détaille les commandes de compilation et les tests.
