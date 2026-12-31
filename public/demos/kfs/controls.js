"use strict";

const $ = selector => document.querySelector(selector);
const input = $("#input");
const screen = $("#terminal");
const player = $(".machine");
const statusText = $("#state");
const startup = $("#startup");
const tabs = [...document.querySelectorAll("[data-tty]")];
// Translate the embedded controls only. The guest keeps its own console text.
const params = new URLSearchParams(location.search);
const embedded = params.has("embed");
const french = embedded && params.get("lang") === "fr";
const t = (en, fr) => french ? fr : en;
document.documentElement.classList.toggle("embed", embedded);
if (french) {
  document.documentElement.lang = "fr";
  document.title = "Terminal interactif de KFS X";
  player.setAttribute("aria-label", "Machine virtuelle KFS X");
  $(".terminals").setAttribute("aria-label", "Terminaux virtuels");
  tabs[1].lastChild.textContent = " Noyau";
  for (const [id, label] of [["restart", "Réinitialiser la machine"], ["fullscreen", "Agrandir le terminal"]]) {
    const button = $("#" + id);
    button.title = label;
    button.setAttribute("aria-label", label);
  }
  input.setAttribute("aria-label", "Saisir une commande dans KFS");
  screen.setAttribute("aria-label", "Sortie du terminal");
  $("#startup span").textContent = "Démarrage de KFS X";
  statusText.textContent = "Démarrage";
  $("#interrupt").title = "Interrompre la commande en cours";
  $("#eof").title = "Envoyer une fin de fichier";
  $("#layout").title = "Changer la disposition du clavier (F4)";
  $("aside h2").textContent = "Tester une commande";
  $("aside p").textContent = "Choisissez un exemple ou tapez une commande dans le terminal.";
  $("#reset-heading").textContent = "Réinitialiser la machine ?";
  $("#confirm p").textContent = "Les programmes en cours seront arrêtés et les fichiers de la session seront effacés.";
  $("#confirm [value=cancel]").textContent = "Annuler";
  $("#confirm [value=reset]").textContent = "Réinitialiser KFS";
}

const examples = [
  [t("Inspect a live process", "Voir un processus en cours"), "cat /proc/self/status", 0],
  [t("Count installed programs", "Compter les programmes installés"), "ls /bin | wc -l", 0],
  [t("Write and read a file", "Écrire et lire un fichier"), "echo hello >> note && cat note", 0],
  [t("Check disk space", "Voir l’espace disque"), "df", 0],
  [t("Inspect kernel memory", "Examiner la mémoire du noyau"), "mem", 1],
  [t("List kernel modules", "Lister les modules du noyau"), "lsmod", 1],
];
const palette = [
  "#16191b", "#50659c", "#639d7d", "#55a8a6", "#cd543a", "#b685c9", "#ce995e", "#b4babd",
  "#889295", "#9aaef9", "#92e8b3", "#9cdfed", "#ff8365", "#e7adde", "#f7de8d", "#eff0e9"
];

let frame, commandLine = "", booted = false, runningExample = false;
let timer, messageTimer, bootDeadline;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function notify(text) {
  clearTimeout(messageTimer);
  $("#feedback").textContent = text;
  messageTimer = setTimeout(() => { $("#feedback").textContent = ""; }, 4300);
}

function draw(next) {
  const {cells, cursor, tty, us} = next;
  const rows = document.createDocumentFragment();
  commandLine = "";
  for (let row = 0; row < 25; ++row) {
    // Drop right-hand VGA padding so a narrow screen can wrap the real text.
    const line = document.createElement("div");
    const start = row * 80;
    let end = start + 80;
    while (end > start && end - 1 !== cursor && cells[(end - 1) * 2] <= 32) --end;
    for (let at = start; at < end;) {
      const attr = cells[at * 2 + 1], isCursor = at === cursor;
      const run = document.createElement("span");
      if (isCursor) {
        commandLine = line.textContent;
        run.id = "cursor";
      } else {
        run.style.color = palette[attr & 15];
      }
      let text = "";
      do {
        const ch = cells[at++ * 2];
        text += ch >= 32 && ch < 127 ? String.fromCharCode(ch) : " ";
      } while (!isCursor && at < end && at !== cursor && cells[at * 2 + 1] === attr);
      run.textContent = text;
      line.append(run);
    }
    rows.append(line);
  }
  screen.replaceChildren(rows);
  tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === tty)));
  $("#layout span").textContent = us ? "US" : "AZERTY";
  frame = next;
  if (next.halted) {
    clearTimeout(bootDeadline);
    clearInterval(timer);
    startup.hidden = true;
    player.classList.remove("running");
    document.querySelectorAll("[data-tty],.status button,.example").forEach(el => { el.disabled = true; });
    input.disabled = true;
    statusText.textContent = t("Halted", "Arrêté");
    notify(t("The CPU has halted. Reset the machine to boot again.", "Le processeur est arrêté. Réinitialisez la machine pour redémarrer."));
    machine.setRunning(false);
    return;
  }
  if (!booted && tty === 0 && commandLine === "kfs$ ") {
    booted = true;
    // Leave the guest in memory but suspend emulation while reading the article.
    if (embedded && "IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        if (inView === entry.isIntersecting) return;
        inView = entry.isIntersecting;
        onVisibility();
      }).observe(document.documentElement);
    }
    clearTimeout(bootDeadline);
    startup.hidden = true;
    player.classList.add("running");
    statusText.textContent = t("Running", "En marche");
    document.querySelectorAll("button:disabled").forEach(el => { el.disabled = false; });
    input.disabled = false;
    if (!embedded && matchMedia("(pointer:fine)").matches && document.activeElement === document.body) focusInput();
  }
  followCursor();
}

function followCursor() {
  const cursor = $("#cursor");
  if (!cursor || screen.scrollHeight <= screen.clientHeight) return;
  const bottom = cursor.offsetTop + cursor.offsetHeight;
  if (bottom > screen.scrollTop + screen.clientHeight || cursor.offsetTop < screen.scrollTop) {
    screen.scrollTop = Math.max(0, bottom - screen.clientHeight + 3);
  }
}
new ResizeObserver(followCursor).observe(screen);

function refresh() {
  const next = machine.read(frame?.sequence);
  if (next) draw(next);
  const seconds = machine.uptime();
  const clock = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(x => String(x).padStart(2, "0")).join(":");
  if ($("#uptime").textContent !== clock) $("#uptime").textContent = clock;
}

function focusInput() { input.focus({preventScroll: true}); }
function focusDesktop() { if (matchMedia("(pointer:fine)").matches) focusInput(); }
function changeTerminal(tty) {
  return machine.press(0x3b + tty);
}
async function waitFor(test, timeout = 3000) {
  const deadline = performance.now() + timeout;
  while (!test()) {
    if (performance.now() > deadline) return false;
    await sleep(45);
  }
  return true;
}

function setExampleBusy(value) {
  runningExample = value;
  $("#examples").setAttribute("aria-busy", String(value));
  for (const control of document.querySelectorAll("[data-tty], #layout, .example")) {
    control.disabled = value || Boolean(frame?.halted);
  }
}

async function example(button, text, tty) {
  if (runningExample || !booted || frame?.halted) return;
  setExampleBusy(true);
  button.classList.add("active");
  try {
    if (frame.tty !== tty) {
      await changeTerminal(tty);
      if (!await waitFor(() => frame.tty === tty)) return notify(t("Switch terminals after the current command finishes.", "Attendez la fin de la commande avant de changer de terminal."));
    }
    if (tty === 0 && commandLine === "> ") {
      await machine.text("sh\n");
      await waitFor(() => commandLine === "kfs$ ");
    }
    if (tty === 0 ? !["kfs$ ", "# ", "$ "].includes(commandLine) : commandLine !== "> ") {
      return notify(t("Finish your current command or press Ctrl C first.", "Terminez la commande en cours ou appuyez sur Ctrl C."));
    }
    focusDesktop();
    if (matchMedia("(max-width:930px)").matches) {
      player.scrollIntoView({block: "nearest"});
    }
    const previous = frame.sequence;
    const prompt = commandLine;
    await machine.text(text + "\n");
    if (!await waitFor(() => frame.sequence !== previous && commandLine === prompt, 7000)) {
      notify(t("Check the terminal for the current command.", "Consultez le terminal pour suivre la commande en cours."));
    }
  } finally {
    button.classList.remove("active");
    setExampleBusy(false);
  }
}

for (const [title, text, tty] of examples) {
  const button = document.createElement("button");
  button.className = "example";
  button.disabled = true;
  button.title = tty ? t("Run on the kernel console", "Exécuter dans la console du noyau") : t("Run on the guest shell", "Exécuter dans le shell");
  button.innerHTML = '<span class="title"></span><code></code><span class="run"><svg aria-hidden="true"><use href="#play"/></svg></span>';
  button.querySelector(".title").textContent = title;
  button.querySelector("code").textContent = text;
  button.addEventListener("click", () => example(button, text, tty));
  $("#examples").append(button);
}

tabs.forEach((tab, tty) => tab.addEventListener("click", () => {
  if (!runningExample) changeTerminal(tty);
  focusDesktop();
}));
$("#layout").onclick = () => { if (!runningExample) machine.press(0x3e); focusDesktop(); };
$("#eof").onclick = () => { machine.ctrl("d"); focusDesktop(); };
$("#interrupt").onclick = () => { machine.ctrl("c"); focusDesktop(); };
$(".display").addEventListener("click", () => {
  if (!window.getSelection().toString()) focusInput();
});

function type(text) {
  if (runningExample || !booted || frame?.halted) return;
  machine.text(text);
}
input.addEventListener("keydown", event => {
  if (event.isComposing || event.key === "Unidentified") return;
  const {key} = event;
  const actions = {Enter:"\n", Backspace:"\b"};
  if (event.metaKey || event.altKey || key === "Tab") return;
  if (event.ctrlKey && /^[a-z]$/i.test(key)) {
    if (key === "v" || key === "c" && window.getSelection().toString()) return;
    machine.ctrl(key.toLowerCase());
  } else if (key in actions) type(actions[key]);
  else if (key.length === 1) type(key);
  else if (key === "ArrowUp" || key === "ArrowDown") machine.press(key === "ArrowUp" ? 0x48 : 0x50);
  else if (/^F[1-4]$/.test(key) && !runningExample) machine.press(0x3a + Number(key[1]));
  else return;
  event.preventDefault();
});
input.addEventListener("beforeinput", event => {
  if (event.inputType === "deleteContentBackward") {
    event.preventDefault();
    type("\b");
  }
});
input.addEventListener("input", () => {
  type(input.value);
  input.value = "";
});
input.addEventListener("paste", event => {
  event.preventDefault();
  const text = event.clipboardData.getData("text/plain").replace(/[\r\n\t]+/g, " ");
  type(text.slice(0, 480));
});

$("#about").onclick = () => $("#details").showModal();
$("#restart").onclick = () => $("#confirm").showModal();
$("#confirm").addEventListener("close", () => {
  if ($("#confirm").returnValue === "reset") location.reload();
  else focusDesktop();
});
function expand(on) {
  document.body.classList.toggle("expanded", on);
  const control = $("#fullscreen");
  control.title = on ? t("Restore terminal", "Réduire le terminal") : t("Expand terminal", "Agrandir le terminal");
  control.setAttribute("aria-label", control.title);
  control.querySelector("use").setAttribute("href", on ? "#shrink" : "#expand");
  for (const other of document.querySelectorAll("header,.intro,aside,footer")) other.inert = on;
  focusDesktop();
}
$("#fullscreen").onclick = () => expand(!document.body.classList.contains("expanded"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && document.body.classList.contains("expanded") && !document.querySelector("dialog[open]")) expand(false);
});

let inView = true;
function onVisibility() {
  clearInterval(timer);
  if (frame?.halted) return;
  const active = !document.hidden && inView;
  machine.setRunning(active).catch(failed);
  if (active) {
    timer = setInterval(refresh, 40);
    refresh();
  }
}
function failed(error) {
  clearTimeout(bootDeadline);
  clearInterval(timer);
  console.error(error);
  startup.hidden = false;
  startup.querySelector("i").hidden = true;
  startup.querySelector("span").textContent = location.protocol === "file:"
    ? "Serve this folder over HTTP. Run make -C kfs_x web."
    : t("Boot failed. Reset the machine or try a current browser with WebAssembly.", "Échec du démarrage. Réinitialisez la machine ou utilisez un navigateur récent compatible avec WebAssembly.");
  statusText.textContent = t("Offline", "Hors ligne");
}
bootDeadline = setTimeout(() => { if (!booted && !document.hidden) failed(new Error("Boot timeout")); }, 30000);
machine.boot().then(() => {
  document.addEventListener("visibilitychange", onVisibility);
  onVisibility();
}).catch(failed);
