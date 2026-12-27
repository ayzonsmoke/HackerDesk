const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const data = {
  stage: 0,
  read: false,
  files: [],
  badges: [],
  installed: [],
  sound: true,
  tone: "Pulse",
  accent: "#60ffd0",
  wall: 0,
  motion: true,
  best: 0,
  notes: "",
};
try {
  Object.assign(data, JSON.parse(localStorage.getItem("hackerdesk-v1")));
} catch {}
let timer,
  z = 1,
  active,
  ctx;
function save() {
  try {
    localStorage.setItem("hackerdesk-v1", JSON.stringify(data));
  } catch {
    toast("Storage unavailable. Changes may not persist.");
  }
}
function toast(msg) {
  $("#toast").textContent = msg;
  $("#toast").hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => ($("#toast").hidden = true), 3300);
}
function beep(f = 620, d = 0.09) {
  if (!data.sound || !window.AudioContext) return;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") ctx.resume();
  let osc = ctx.createOscillator(),
    v = ctx.createGain(),
    t = ctx.currentTime;
  osc.type = "sine";
  osc.frequency.value = f;
  osc.frequency.exponentialRampToValueAtTime(f * 1.65, t + d);
  v.gain.setValueAtTime(0.05, t);
  v.gain.exponentialRampToValueAtTime(0.0001, t + d);
  osc.connect(v).connect(ctx.destination);
  osc.start();
  osc.stop(t + d);
}
const xp = () =>
  Math.max(data.stage, data.highest || 0) * 100 + data.badges.length * 25;
function badge(name) {
  if (!data.badges.includes(name)) {
    data.badges.push(name);
    save();
    statusBar();
    toast("★ " + name + "  +25 XP");
    beep(850);
  }
}
const names = {
  Board: "Caseboard",
  Code: "Code Editor",
  Store: "App Store",
  Profile: "Achievements",
};
const title = (id) => names[id] || id;
const apps = [
  "Terminal",
  "Files",
  "Mail",
  "Missions",
  "Code",
  "Arcade",
  "Store",
  "Settings",
  "Profile",
  "Board",
];
const available = () => apps.concat(data.installed);
function shortcut(id) {
  return `<button data-open="${id}" aria-label="${title(id)}">${icon(id)}<span>${title(id)}</span></button>`;
}
function statusBar() {
  boardStatus();
  $("#level").innerHTML =
    `<b>LVL ${String(1 + Math.floor(xp() / 100)).padStart(2, "0")}</b> <span>${xp()} XP</span>`;
  $("#audio").innerHTML = line(
    "M3 9h4l5-5v16l-5-5H3z " +
      (data.sound ? "M16 8q4 4 0 8m3-11q7 7 0 14" : "M16 9l6 6m0-6-6 6"),
  );
  $("#audio").setAttribute(
    "aria-label",
    data.sound ? "Mute sound" : "Enable sound",
  );
  document.body.classList.toggle("unread", !data.read);
  if ($(".ping button"))
    $(".ping button").textContent = data.read
      ? "Open inbox"
      : "You have 1 new message.";
  if ($("#wProfile")) profile($("#wProfile .body"));
  if ($("#wStore")) storeApp($("#wStore .body"));
}
function appearance() {
  document.documentElement.style.setProperty("--mint", data.accent);
  $("#wall").className = "wall" + data.wall;
  document.body.classList.toggle("still", !data.motion);
  statusBar();
}
function dock() {
  $("#dock").innerHTML = [
    "Terminal",
    "Files",
    "Code",
    "Mail",
    "Missions",
    "Arcade",
    "Store",
    ...data.installed,
    "Settings",
  ]
    .map(shortcut)
    .join("");
  all(".win").forEach((w) => mark(w.dataset.id, true));
}
function mark(id, value) {
  $('#dock [data-open="' + id + '"]')?.classList.toggle("running", value);
}
function focusWin(w) {
  if (active !== w && active?.contains(document.activeElement))
    document.activeElement.blur();
  active = w;
  w.hidden = false;
  w.style.zIndex = ++z;
  all(".win").forEach((el) => el.classList.toggle("front", el === w));
  if (w.id === "wTerminal" && innerWidth > 720)
    $("#cmd").focus({ preventScroll: true });
}
function hideWin(w, close = false) {
  w.hidden = true;
  if (close) {
    w.remove();
    mark(w.dataset.id, false);
  }
  if (active === w) {
    active = null;
    let next = all(".win:not([hidden])").sort(
      (a, b) => b.style.zIndex - a.style.zIndex,
    )[0];
    if (next) focusWin(next);
  }
}
function clamp(w) {
  let parent = $("main");
  if (
    !parent.clientHeight ||
    w.hidden ||
    w.classList.contains("max") ||
    innerWidth <= 720
  )
    return;
  if (w.offsetLeft + w.offsetWidth > parent.clientWidth || w.offsetLeft < 0)
    w.style.left =
      Math.max(0, Math.min(w.offsetLeft, parent.clientWidth - w.offsetWidth)) +
      "px";
  if (w.offsetTop + w.offsetHeight > parent.clientHeight || w.offsetTop < 0)
    w.style.top =
      Math.max(0, Math.min(w.offsetTop, parent.clientHeight - w.offsetHeight)) +
      "px";
}
function launch(id, toggle = false) {
  if (!available().includes(id)) return;
  let w = $("#w" + id);
  if (w) {
    if (id === "Board" && w.lastChild.dataset.stage !== String(data.stage))
      caseboard(w.lastChild, w.lastChild.dataset.tab);
    if (id === "Mail" && !data.read) mail(w.lastChild);
    if (toggle && w === active) return hideWin(w);
    focusWin(w);
    clamp(w);
    return;
  }
  w = document.createElement("section");
  w.dataset.id = id;
  w.id = "w" + id;
  w.className = "win";
  w.setAttribute("aria-label", title(id));
  w.innerHTML = `<div class="bar"><div class="lights"><button title="Close" aria-label="Close">×</button><button title="Minimize" aria-label="Minimize">−</button><button title="Maximize" aria-label="Maximize">+</button></div><strong>${id === "Terminal" ? line("M4 6l6 6-6 6m9 0h7") + "Terminal" : title(id)}</strong></div><div class="body"></div>`;
  $("#windows").append(w);
  const bar = w.firstChild,
    [close, min, max] = bar.querySelectorAll("button");
  close.onclick = () => hideWin(w, true);
  min.onclick = () => hideWin(w);
  max.onclick = () => {
    w.classList.toggle("max");
    clamp(w);
  };
  bar.ondblclick = (e) => {
    if (!e.target.closest("button")) max.click();
  };
  w.onpointerdown = () => {
    if (active !== w) focusWin(w);
  };
  bar.onpointerdown = (e) => {
    if (
      e.target.closest("button") ||
      w.classList.contains("max") ||
      innerWidth <= 720
    )
      return;
    bar.setPointerCapture(e.pointerId);
    let x = e.clientX - w.offsetLeft,
      y = e.clientY - w.offsetTop;
    bar.onpointermove = (e) => {
      w.style.left = e.clientX - x + "px";
      w.style.top = e.clientY - y + "px";
      clamp(w);
    };
    bar.onlostpointercapture = () => (bar.onpointermove = null);
  };
  renderers[id](w.lastChild);
  mark(id, true);
  focusWin(w);
  clamp(w);
}
function menu(id, anchor) {
  let p = $("#popup");
  if (!p.hidden && p.dataset.id === id) {
    p.hidden = true;
    return;
  }
  p.dataset.id = id;
  p.hidden = false;
  p.innerHTML =
    id === "apps"
      ? available().map(shortcut).join("")
      : id === "date"
        ? new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          })
        : `<p class="green">● Local session</p>HackerDesk v2.1<br>Saved in this browser<hr>${shortcut("Settings")}${shortcut("Profile")}<button id="hideAll">Show desktop</button>`;
  p.style.left =
    Math.max(
      6,
      Math.min(
        innerWidth - p.offsetWidth - 6,
        anchor.getBoundingClientRect().left,
      ),
    ) + "px";
  if ($("#hideAll"))
    $("#hideAll").onclick = () => {
      all(".win").forEach((w) => (w.hidden = true));
      active = null;
      p.hidden = true;
    };
}
function boot() {
  $("#brand").insertAdjacentHTML("afterbegin", icon("Ghost"));
  $("#signal").innerHTML = line(
    "M2 8q10-9 20 0M5 12q7-7 14 0M8.5 15.5q3.5-3 7 0M12 19h.01",
  );
  all(".menu").forEach((b) => (b.innerHTML += line("M7 10l5 5 5-5")));
  const tick = () =>
    ($("#clock").textContent = new Date().toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }));
  tick();
  setInterval(tick, 1000);
  $("#shortcuts").innerHTML = [
    "Files",
    "Terminal",
    "Mail",
    "Missions",
    "Code",
    "Arcade",
    "Store",
  ]
    .map(shortcut)
    .join("");
  $("#audio").onclick = () => {
    data.sound = !data.sound;
    save();
    appearance();
    beep();
  };
  for (let i = 0; i < 34; i++)
    $("#stars").innerHTML +=
      `<i style="left:${Math.random() * 100}%;top:${Math.random() * 44}%;animation-delay:-${Math.random() * 5}s"></i>`;
  let started = false;
  document.addEventListener(
    "pointerdown",
    () => {
      if (!started) {
        started = true;
        if (data.tone !== "Silent")
          beep(data.tone === "Pulse" ? 370 : 740, 0.45);
      }
    },
    { once: true },
  );
  document.addEventListener("click", (e) => {
    let m = e.target.closest("[data-menu]"),
      b = e.target.closest("[data-open]");
    if (m) return menu(m.dataset.menu, m);
    if (!e.target.closest("#popup") || b) $("#popup").hidden = true;
    if (b) launch(b.dataset.open, !!b.closest("#dock"));
  });
  window.addEventListener("resize", () => all(".win").forEach(clamp));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("#popup").hidden) $("#popup").hidden = true;
      else if (active) hideWin(active);
    }
    if (active?.id === "wArcade") gameKey(e);
  });
  dock();
  appearance();
  message();
  launch("Terminal");
}
