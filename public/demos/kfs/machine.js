/* A BIOS-free, 32-bit PC. KFS owns the keyboard queue and all terminal state. */
"use strict";

const machine = (() => {
  const layouts = { us: new Map(), fr: new Map() };
  const key = (code, shift = false) => shift
    ? [0x2a, code, code | 0x80, 0xaa]
    : [code, code | 0x80];
  function row(layout, start, normal, shifted = normal.toUpperCase()) {
    [...normal].forEach((ch, i) => {
      if (ch !== " ") layout.set(ch, key(start + i));
      if (shifted[i] !== " ") layout.set(shifted[i], key(start + i, true));
    });
  }
  row(layouts.us, 0x02, "1234567890-=", "!@#$%^&*()_+");
  row(layouts.us, 0x10, "qwertyuiop[]", "QWERTYUIOP{}");
  row(layouts.us, 0x1e, "asdfghjkl;'", "ASDFGHJKL:\"");
  row(layouts.us, 0x2c, "zxcvbnm,./", "ZXCVBNM<>?");
  row(layouts.us, 0x29, "\x60", "~");
  row(layouts.us, 0x2b, "\\", "|");
  row(layouts.fr, 0x02, "&?\"'(- !  )-", "1234567890 _");
  row(layouts.fr, 0x10, "azertyuiop^$", "AZERTYUIOP *");
  row(layouts.fr, 0x1e, "qsdfghjklm ", "QSDFGHJKLM%");
  row(layouts.fr, 0x2c, "wxcvbn,;:=", "WXCVBN ./+");
  row(layouts.fr, 0x29, "@", "#");
  row(layouts.fr, 0x56, "<", ">");
  row(layouts.fr, 0x2b, "\x60", "|");
  for (const [ch, code] of Object.entries({"~":3, "{":5, "[":6, "\\":9, "]":12, "}":13})) {
    layouts.fr.set(ch, [0xe0,0x38,code,code|0x80,0xe0,0xb8]);
  }
  for (const layout of Object.values(layouts)) {
    layout.set(" ", key(0x39));
    layout.set("\n", key(0x1c));
    layout.set("\b", key(0x0e));
    layout.set("\t", key(0x0f));
  }

  let pc, info, us = true, started = false, queue = Promise.resolve();
  async function load(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error("Cannot load " + path);
    let bytes = await response.arrayBuffer();
    if (new Uint8Array(bytes)[0] === 0x1f) {
      const gzip = new DecompressionStream("gzip");
      bytes = await new Response(new Blob([bytes]).stream().pipeThrough(gzip)).arrayBuffer();
    }
    return bytes;
  }
  async function image(name) {
    const spec = info[name];
    const bytes = await load("machine/" + name + ".gz?v=" + spec.sha256.slice(0, 12));
    if (bytes.byteLength !== spec.size) throw new Error("Wrong image size");
    if (window.crypto?.subtle) {
      const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
      const hex = Array.from(digest, n => n.toString(16).padStart(2, "0")).join("");
      if (hex !== spec.sha256) throw new Error("Image mismatch");
    }
    return { buffer: bytes };
  }
  async function emulator() {
    try {
      return await WebAssembly.compile(await load("vendor/v86.wasm.gz"));
    } catch (error) {
      if (!(error instanceof WebAssembly.CompileError)) throw error;
      return WebAssembly.compile(await load("vendor/v86-fallback.wasm.gz"));
    }
  }

  async function boot() {
    info = await (await fetch("machine/boot.json", {cache: "no-cache"})).json();
    const [multiboot, hda, module] = await Promise.all([image("kernel"), image("disk"), emulator()]);
    await new Promise((resolve, reject) => {
      pc = new V86({
        wasm_fn: async imports => {
          try { return (await WebAssembly.instantiate(module, imports)).exports; }
          catch (error) { reject(error); throw error; }
        },
        multiboot, hda, cmdline: "demo",
        memory_size: 32 * 1024 * 1024,
        vga_memory_size: 2 * 1024 * 1024,
        disable_keyboard: true, disable_mouse: true, disable_speaker: true,
        autostart: true
      });
      pc.add_listener("emulator-started", () => { started = true; resolve(); });
    });
  }
  function view(address, size) {
    const bytes = pc.read_memory(address, size);
    return new DataView(bytes.buffer, bytes.byteOffset, size);
  }
  function read(previous) {
    if (!started) return null;
    const header = view(info.display, 16);
    const sequence = header.getUint32(0, true);
    if (!sequence || sequence % 2 || sequence === previous) return null;
    const flags = header.getUint32(12, true);
    us = Boolean(flags & 1);
    return {
      sequence, us, halted: Boolean(flags & 2), tty: header.getUint32(4, true), cursor: header.getUint32(8, true),
      cells: pc.read_memory(info.display + 16, 4000)
    };
  }
  function send(codes) {
    queue = queue.then(() => pc.keyboard_send_scancodes(codes, 6));
    return queue;
  }
  function text(value) {
    const map = us ? layouts.us : layouts.fr;
    return send([...value].flatMap(ch => map.get(ch) ?? []));
  }
  function ctrl(letter) {
    const code = (us ? layouts.us : layouts.fr).get(letter)?.[0];
    if (code) return send([0x1d, code, code | 0x80, 0x9d]);
  }
  // Serialize pause and resume so a quick tab switch cannot leave v86 stopped.
  let transition = Promise.resolve();
  function setRunning(on) {
    transition = transition.then(async () => {
      if (!started || pc.is_running() === on) return;
      if (on) pc.run();
      else await pc.stop();
    });
    return transition;
  }
  return {
    boot, read, text, ctrl,
    press: code => send(key(code)),
    uptime: () => started ? Math.floor(view(info.ticks, 4).getUint32(0, true) / 100) : 0,
    setRunning,
  };
})();
