---
title: "KFS — Kernel From Scratch"
order: 3
summary: "A 32-bit x86 kernel in Rust and assembly. KFS X runs a Unix shell, supports pipes and stores files on a writable ext2 disk."
category: "Operating systems"
intro: "KFS X is a 32-bit x86 kernel written in Rust and assembly. Type a command in the demo and KFS handles each keystroke, starts the program and displays its output on a virtual screen."
periodLabel: "Curriculum"
role: "Kernel development and integration testing"
period: "École 42 · KFS 1–X"
tags: ["X86", "RUST", "ASSEMBLY", "MEMORY MANAGEMENT", "EXT2", "QEMU"]
externalUrl: "https://github.com/rstride/kfs"
externalLabel: "View source on GitHub"
coverImage: "/demos/kfs/preview.png"
coverAlt: "The KFS X terminal and example commands running in a browser"
ogImage: "/projects/kfs-og.png"
seoTitle: "KFS — A Rust Kernel for 32-bit x86 | Romain Stride"
seoDescription: "Run KFS X in your browser and follow a shell pipeline through a 32-bit Rust kernel. See how the ext2 filesystem is tested across reboots in QEMU."
updated: "2026-12-31"
published: true
---

## Two shell examples

[Start the demo](#demo) and wait for the `kfs$` prompt. Each example sends a command to the shell running inside the virtual machine.

1. Choose **Count installed programs**. The command `ls /bin | wc -l` lists the contents of the program directory and counts the lines. The bundled disk has **28 entries**.
2. Choose **Write and read a file** twice. The first run creates a file called `note` and prints `hello`. The second appends another line, so the shell prints `hello` twice.

The first terminal runs the Unix shell **dash**. The other two open kernel consoles. All three share the same disk, so switching terminals keeps your file. Closing or resetting the demo restores the original disk.

## How a pipeline runs

The vertical bar in `ls /bin | wc -l` connects two programs. The shell asks the kernel to create a pipe, then connects the output of `ls` to one end and the input of `wc` to the other.

Each program runs in its own address space. The kernel schedules both processes on a single virtual CPU and passes data through a **4 KiB pipe buffer**. Once `ls` closes its end of the pipe, `wc` reads any remaining data and prints the count. The shell waits for both programs before displaying the next prompt.

## From boot to user space

The **Kernel From Scratch** curriculum at École 42 spans ten milestones that can be built separately. At boot, assembly code prepares the processor for the Rust kernel. The kernel manages memory in 4 KiB pages, responds to keyboard interrupts and displays text on a VGA screen.

To start `ls`, dash creates a child process. The [program loader](https://github.com/rstride/kfs/blob/c0d29e7cddc3b59e1a0447d8ae07e8649911845e/kfs_x/src/process/image.rs) prepares a new address space and stack before replacing the child’s copy of dash with `ls`. If loading fails, the child can still report the error.

KFS X runs static ELF32 executables up to 4 MiB. The shell and utilities link against **musl** and use a subset of the Linux i386 system calls. In the browser, the v86 emulator uses **WebAssembly** to run KFS locally with 32 MiB of RAM and a 16 MiB ext2 disk.

## Testing disk persistence

Will a file still be there after the kernel restarts? The browser restores a clean image on reset, so that question needs a separate test.

The [QEMU storage test](https://github.com/rstride/kfs/blob/c0d29e7cddc3b59e1a0447d8ae07e8649911845e/kfs_x/tests/fs_test.py) writes files, reboots the kernel with the same disk image and reads them again. The host checks the filesystem independently with `e2fsck` and `debugfs`.

The ext2 driver writes changes synchronously and flushes the disk cache. Without a journal, an interruption halfway through a multi-block update can still leave the filesystem inconsistent.

The [KFS X test guide](https://github.com/rstride/kfs/blob/main/kfs_x/README.md#verification) also covers process isolation, terminal switching and the browser controls.
