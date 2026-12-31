---
title: "KFS — Kernel From Scratch"
order: 3
summary: "A 32-bit x86 kernel in Rust and assembly. KFS X runs a Unix shell, supports pipes and stores files on a writable ext2 disk."
role: "Kernel development and integration testing"
period: "École 42 · KFS 1–X"
tags: ["X86", "RUST", "ASSEMBLY", "MEMORY MANAGEMENT", "EXT2", "QEMU"]
externalUrl: "https://github.com/rstride/kfs"
externalLabel: "View source on GitHub"
coverImage: "/demos/kfs/preview.png"
coverAlt: "The KFS X terminal and example commands running in a browser"
ogImage: "/projects/kfs-og.png"
seoTitle: "KFS — A Rust Kernel for 32-bit x86 | Romain Stride"
seoDescription: "Boot KFS X in your browser. This x86 kernel in Rust and assembly runs a Unix shell with pipes, isolated processes and an ext2 filesystem."
updated: "2026-12-31"
published: true
---

## From boot to shell

KFS is a Unix-like teaching kernel from the **Kernel From Scratch** curriculum at École 42. Each of its ten milestones can be built independently. The kernel runs without a host operating system or a standard library.

GRUB loads the kernel through Multiboot. Assembly handles the initial startup and CPU transitions. Once the **Rust** kernel takes over, it can display text on a VGA screen, respond to keyboard interrupts and run an interactive shell.

## The KFS X demo

The browser demo boots the final kernel on a virtual PC with **32 MiB of RAM**. The emulator, v86, runs locally using WebAssembly. The shell, commands and filesystem all run inside KFS.

The first terminal runs **dash**, a Unix shell linked with musl. The other two open kernel consoles. All three share the same virtual machine, so files stay available when switching terminals. A reset starts a new session with a clean copy of the disk.

## Memory and processes

KFS manages memory in 4 KiB pages. Each process has its own address space and kernel stack. User programs run with restricted privileges, and the kernel checks the full range of each buffer before accessing it.

A timer lets the scheduler switch between processes. Programs can create child processes with `fork`, wait for them to exit, exchange signals and communicate through local socket pairs.

## Files that survive a reboot

A PCI IDE driver connects the kernel to a writable **ext2** filesystem. The shell can work with files, directories, hard links, symbolic links and permissions. Each process has its own working directory.

The filesystem checks block pointers and directory entries before use. It writes changes synchronously and flushes the disk cache. Because ext2 has no journal, a power loss during a write to several blocks can leave the metadata inconsistent.

## Testing in QEMU

The storage test boots KFS in **QEMU**, writes files to a disk image and reboots the kernel to read them back. The host also checks the image with `e2fsck` and `debugfs`.

Other integration tests cover memory exhaustion, hardware faults, scheduling, privilege checks and signals. The [KFS X documentation](https://github.com/rstride/kfs/blob/main/kfs_x/README.md#verification) lists the build commands and tests.
