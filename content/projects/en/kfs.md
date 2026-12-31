---
title: "KFS — Kernel From Scratch"
order: 3
summary: "A 32-bit x86 kernel in Rust with an interactive shell, isolated processes and a writable ext2 filesystem. Tests in QEMU check that files survive a reboot."
role: "Kernel development and integration testing"
period: "École 42 · KFS 1–6"
tags: ["X86", "RUST", "ASSEMBLY", "MEMORY MANAGEMENT", "EXT2", "QEMU"]
externalUrl: "https://github.com/rstride/kfs"
externalLabel: "View source on GitHub"
coverImage: "/projects/kfs-kernel.webp"
coverFit: "contain"
coverAlt: "KFS boot sequence, Rust kernel, isolated user processes and ext2 storage"
ogImage: "/projects/kfs-og.png"
seoTitle: "KFS — A Rust Kernel for 32-bit x86 | Romain Stride"
seoDescription: "KFS is a 32-bit x86 kernel written in Rust and assembly. It supports process isolation, preemptive scheduling and persistent storage on ext2."
updated: "2026-12-31"
published: true
---

## From boot to shell

KFS is a Unix-like teaching kernel from the **Kernel From Scratch** curriculum at École 42. Its six milestones can be built independently. The kernel runs without a host operating system or a standard library.

GRUB loads the kernel through Multiboot. Assembly handles the initial startup and CPU transitions. Once the **Rust** kernel takes over, it can display text on a VGA screen, respond to keyboard interrupts and run an interactive shell.

## Memory and processes

KFS manages memory in 4 KiB pages. Each process has its own address space and kernel stack. User programs run with restricted privileges, and the kernel checks the full range of each buffer before accessing it.

A timer lets the scheduler switch between processes. Programs can create child processes with `fork`, wait for them to exit, exchange signals and communicate through local socket pairs.

## Files that survive a reboot

A PCI IDE driver connects the kernel to a writable **ext2** filesystem. The shell can work with files, directories, hard links, symbolic links and permissions. Each process has its own working directory.

The filesystem checks block pointers and directory entries before use. It writes changes synchronously and flushes the disk cache. Because ext2 has no journal, a power loss during a write to several blocks can leave the metadata inconsistent.

## Testing in QEMU

The storage test boots KFS in **QEMU**, writes files to a disk image and reboots the kernel to read them back. The host also checks the image with `e2fsck` and `debugfs`.

Other integration tests cover memory exhaustion, hardware faults, scheduling, privilege checks and signals. The [milestone documentation](https://github.com/rstride/kfs/blob/main/kfs_6/README.md) lists the build commands and tests.
