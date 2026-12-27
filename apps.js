const chapters = [
  [
    "Ghost Signal",
    "A message from an unknown sender.",
    "Everyone says the last train never ran. I was on it. Find the station missing from the public timetable in trains.txt. Send me its name. — Nix",
    "trains.txt",
    "PUBLIC     Harbor → Market → Terminal\nNIGHT 09   Harbor → Market → Iris → Terminal\n\nTicket issued at 00:14. Passenger count 81.",
    "Compare the two routes, stop by stop.",
    "iris",
  ],
  [
    "Dead Air",
    "One station has gone silent.",
    "Iris Station used to broadcast every arrival. The transit office recorded silence over the announcement. My pocket radio kept three fragments. Put them in time order and send the word.",
    "radio.log",
    "00:16:42   OW\n00:15:13   SH\n00:16:02   AD\n\nCarrier ID   /   municipal transit",
    "Start with SH and read from earliest to latest.",
    "shadow",
  ],
  [
    "Double Entry",
    "Someone changed the manifest.",
    "SHADOW is a city program that edits yesterday’s records. It filed two different passenger counts under one car number. Which car? Send the full ID.",
    "cars.csv",
    "CAR    GATE   ARCHIVE\nA07     22       22\nB14     18       18\nC31     26        0\nD09     15       15\n\nNote: archive signed by dispatch, 00:18.",
    "Which row has different numbers?",
    "c31",
  ],
  [
    "The Witness",
    "Twenty-six people disappeared on paper.",
    "We got off at Iris. The city erased our stop to hide a meeting on the platform. One of the dispatchers kept a copy. Read the first letter of each line in her note to learn her name.",
    "note.txt",
    "Meet me under the clock.\nAll the clocks stopped at midnight.\nRemember the cameras?\nA lens remembers too.",
    "Four lines. Four initials.",
    "mara",
  ],
  [
    "Last Broadcast",
    "The city is still listening.",
    "Mara caught the mayor selling Iris Station while we were still standing in it. We can air the recording. I removed every passenger’s name. Use the three lit towers from west to east to tune the transmitter. Send the three digits.",
    "towers.map",
    "WEST                  EAST\n  7    2    4    9    1\n  ●    ○    ●    ○    ●\n\n● lit      ○ offline",
    "Ignore the hollow circles. Start with 7.",
    "741",
  ],
];
const ending =
  "At 00:21, every departure board in the city shows the missing stop. All 26 passengers are back on the manifest. In the morning, a handwritten sign hangs at Iris Station. “Still here.” — Nix";
function message() {
  let c = chapters[data.stage];
  $("#message").innerHTML =
    `<button id="dismiss" aria-label="Dismiss notification">×</button><button class="transmission" data-open="${data.read ? "Missions" : "Mail"}">${icon("Mail")}<div><small>${!c ? "CASE CLOSED" : data.read ? "ACTIVE MISSION" : "NEW MESSAGE"}</small><h3>${c?.[0] || "Still here"}</h3><div>${c?.[1] || "The city remembers Iris."}</div><b>${data.read ? "View missions" : "Open message"} →</b></div></button>`;
  $("#dismiss").onclick = () => ($("#message").hidden = true);
}
function mail(b, reading = true) {
  if (reading) {
    data.read = true;
    save();
    message();
    $("#message").hidden = true;
    statusBar();
  }
  b.innerHTML =
    `<div class="row">${icon("Mail")}<h2>Inbox</h2></div>` +
    chapters
      .slice(0, data.stage + 1)
      .map(
        (c, i) =>
          `<details ${i === data.stage ? "open" : ""}><summary>${i ? "Nix" : "Unknown"} &nbsp; / &nbsp; ${c[0]}</summary><p>${c[2]}</p><button data-open="Missions" class="primary">View missions →</button></details>`,
      )
      .reverse()
      .join("");
  if (data.stage === 5)
    b.insertAdjacentHTML("afterbegin", "<p>" + ending + "</p>");
}
function missions(b) {
  let c = chapters[data.stage];
  b.scrollTop = 0;
  b.innerHTML =
    `<div class="route">${chapters.map((t, i) => `<span class="${i < data.stage ? "passed" : i === data.stage ? "current" : ""}">${i < data.stage ? "✓" : i + 1}</span>`).join("")}</div><small>THE IRIS FILES &nbsp; / &nbsp; ${data.stage} OF 5 COMPLETE</small><h2>${c?.[0] || "Still here"}</h2>${c ? `<p>${c[2]}</p><details><summary>Open evidence · ${c[3]}</summary><pre>${c[4]}</pre></details><form class="row"><input aria-label="Mission answer" required placeholder="Answer or ask for a hint" autocomplete="off"><button class="primary">Send ↵</button></form><p class="notice" role="status"></p><details><summary>Need a hint?</summary><p>${c[5]}</p></details>` : "<p>" + ending + '</p><button data-open="Profile">View achievements</button>'}` +
    chapters
      .slice(0, data.stage)
      .map((t) => '<p class="green">✓ ' + t[0] + " &nbsp; +100 XP</p>")
      .join("");
  if (c)
    b.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      if (!solve(b.querySelector("input").value))
        b.querySelector(".notice").textContent = missionFeedback(
          b.querySelector("input").value,
          c,
        );
    };
}
function solve(answer) {
  if (!correctAnswer(answer)) return false;
  data.stage++;
  data.read = data.stage === 5;
  save();
  statusBar();
  message();
  $("#message").hidden = false;
  if ($("#wMissions")) missions($("#wMissions .body"));
  if ($("#wFiles") && !$("#wFiles textarea")) explorer($("#wFiles .body"));
  if ($("#wMail")) mail($("#wMail .body"), false);
  beep(740, 0.32);
  toast("Mission complete  +100 XP");
  return true;
}
const evidence = () =>
  chapters
    .slice(0, data.stage + 1)
    .map((c) => ({ name: c[3], text: c[4], locked: true }));
const files = () => [...evidence(), ...data.files];
function explorer(b) {
  const list = files().sort((a, b) => a.name.localeCompare(b.name));
  const folder = (f) =>
    f.locked
      ? "Evidence"
      : f.name.includes("/")
        ? "Personal / " + f.name.slice(0, f.name.lastIndexOf("/"))
        : "Personal";
  const groups = [...new Set(list.map(folder))].sort();
  b.innerHTML =
    '<div class="row"><h2>~/Files</h2><button class="primary">+ New file</button></div>' +
    groups
      .map(
        (g) =>
          "<details open><summary>" +
          esc(g) +
          "</summary>" +
          list
            .filter((f) => folder(f) === g)
            .map(
              (f) =>
                '<button class="file" data-index="' +
                list.indexOf(f) +
                '">' +
                icon("Notes") +
                esc(f.name.split("/").pop()) +
                "</button>",
            )
            .join("") +
          "</details>",
      )
      .join("");
  b.querySelector("button").onclick = () => edit();
  b.querySelectorAll(".file").forEach(
    (el) => (el.onclick = () => edit(list[el.dataset.index])),
  );
  function edit(f) {
    b.innerHTML = `<div class="row"><button>← Files</button><input aria-label="File name" placeholder="name.txt" maxlength="48" value="${esc(f?.name || "")}" ${f?.locked ? "readonly" : ""}></div><textarea aria-label="File contents" ${f?.locked ? "readonly" : ""}>${esc(f?.text || "")}</textarea><div class="row">${f?.locked ? '<button data-open="Missions">Open missions →</button>' : '<button class="primary">Save file</button>' + (f ? '<button class="del">Delete</button>' : "")}</div>`;
    b.querySelector("button").onclick = () => explorer(b);
    if (f?.locked) return;
    b.querySelector("textarea").insertAdjacentHTML(
      "beforebegin",
      "<div>Use a path like work/ideas.txt to group files.</div>",
    );
    b.querySelector(".primary").onclick = () => {
      let name = b.querySelector("input").value.trim(),
        text = b.querySelector("textarea").value;
      if (
        !name ||
        name.split("/").some((part) => !part.trim()) ||
        [
          ...chapters.map((t) => t[3]),
          ...data.files.filter((t) => t !== f).map((t) => t.name),
        ].some((n) => n.toLowerCase() === name.toLowerCase())
      )
        return toast("Choose a unique file name");
      if (f) Object.assign(f, { name, text });
      else data.files.push({ name, text });
      save();
      explorer(b);
      badge("Archivist");
    };
    if (f)
      b.querySelector(".del").onclick = (e) => {
        if (e.target.textContent === "Delete") {
          e.target.textContent = "Confirm delete";
          return;
        }
        data.files.splice(data.files.indexOf(f), 1);
        save();
        explorer(b);
      };
  }
}
function terminal(b) {
  b.innerHTML = `<div id="screen"><div id="log"><div class="logo"><button title="Boo!" id="boo">${icon("Ghost")}</button>${wordmark()}</div><div class="version">HackerDesk OS v1.1.0</div><p>Welcome back, <b>operator</b>.<br>Ask “what’s next?” or type <button class="link" data-cmd="help">help</button>.</p><p class="ping">${icon("Mail")}<button data-open="Mail">${data.read ? "Open inbox" : "You have 1 new message."}</button></p></div><form><b>operator@hackerdesk</b><em>:~</em>$ <label><input autocomplete="off" aria-label="Terminal command" id="cmd" spellcheck="false" autocapitalize="off" placeholder=" "><i></i></label></form></div><div class="status"><span>●</span> Online <div class="space"></div>${["help", "ls", "missions", "clear"].map((s) => `<button data-cmd="${s}">${s}</button>`).join("")}</div>`;
  let input = b.querySelector("input"),
    log = b.querySelector("#log"),
    screen = b.firstChild,
    history = [],
    pos = 0;
  function print(t) {
    let el = document.createElement("div");
    el.textContent = t;
    log.append(el);
  }
  b.onclick = (e) => {
    let btn = e.target.closest("button");
    if (!btn) {
      if (!getSelection().toString()) input.focus();
      return;
    } else if (btn.id === "boo") run("boo");
    else if (btn.dataset.cmd) run(btn.dataset.cmd);
  };
  b.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    run(input.value);
  };
  input.onkeydown = (e) => {
    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      pos = Math.min(
        history.length,
        Math.max(0, pos + (e.key === "ArrowUp" ? -1 : 1)),
      );
      input.value = history[pos] || "";
    }
  };
  function run(s) {
    s = s.trim();
    input.value = "";
    input.focus();
    if (!s) return;
    history.push(s);
    pos = history.length;
    const c = chapters[data.stage],
      [cmd, arg] = interpret(s, c);
    print("❯ " + s);
    switch (cmd) {
      case "say":
        print(arg);
        break;
      case "open":
        launch(arg);
        break;
      case "play": {
        const body = $("#wArcade .body");
        if (body && body.querySelector("canvas,.board")) {
          launch("Arcade");
          if (!body.querySelector(arg === "snake" ? "canvas" : ".board"))
            toast("Return to Arcade to switch games.");
        } else {
          launch("Arcade");
          $("#wArcade .body").playGame(arg);
        }
        break;
      }
      case "clear":
        log.innerHTML = "";
        break;
      case "help":
        print(
          "Try “open my inbox”, “show the evidence”, “play Snake” or “I think it’s …”.\n\n" +
            "ls              list files\ncat <file>      read a file\nmission         show current clue\nhint            get a nudge\nsend <answer>   solve a mission\nwhoami · date · echo · clear\nOpen any app by name:\n" +
            available().join(" · "),
        );
        break;
      case "ls":
        print(
          files()
            .map((f) => f.name)
            .join("   "),
        );
        break;
      case "cat":
        print(readVirtualFile(arg));
        break;
      case "mission":
        print(c ? c[2] + "\nTry: cat " + c[3] : ending);
        break;
      case "hint":
        print(c?.[5] || ending);
        break;
      case "send":
        print(
          !c
            ? ending
            : solve(arg)
              ? data.stage === chapters.length
                ? "Signal received! +100 XP.\n" + ending
                : "Signal received! +100 XP. Ask “what’s next?”"
              : missionFeedback(arg, c),
        );
        break;
      case "whoami":
        print(
          "operator • Level " +
            (1 + Math.floor(xp() / 100)) +
            " • " +
            xp() +
            " XP • " +
            data.stage +
            "/5 missions",
        );
        break;
      case "echo":
        print(arg);
        break;
      case "date":
        print(new Date().toLocaleString());
        break;
      case "boo":
      case "ghost":
        badge("Ghost whisperer");
        print("Boo! Try midnight when the city sleeps.");
        break;
      case "rain":
        rain();
        print("Skyline weather toggled.");
        break;
      case "midnight":
        data.wall = 3;
        appearance();
        save();
        print("Moonlight mode enabled. Try rain.");
        break;
      default:
        print("Unknown command. Try help.");
    }
    screen.scrollTop = screen.scrollHeight;
  }
}
function codeEditor(b) {
  b.innerHTML = `<div class="row"><b>index.html</b><span class="space"></span><button class="primary">▶ Run</button></div><textarea aria-label="HTML CSS and JavaScript" spellcheck="false"></textarea><iframe title="Code preview" sandbox="allow-scripts"></iframe>`;
  let t = b.querySelector("textarea"),
    frame = b.querySelector("iframe");
  t.value =
    data.code ??
    `<style>body{background:#161330;color:#60ffd0;font:20px monospace;padding:20px}</style>
<h2>Hello, operator!</h2>
<button>Click me</button>
<script>
document.querySelector('button').onclick=()=>{
  document.querySelector('h2').textContent='Signal received!'
}
</script>`;
  t.oninput = () => {
    data.code = t.value;
    save();
  };
  b.querySelector("button").onclick = () => {
    frame.srcdoc =
      `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:">` +
      t.value;
    badge("Builder");
  };
}
function storeApp(b) {
  b.innerHTML =
    "<h2>App Store</h2>" +
    [
      ["Notes", 0, "A scratchpad that saves as you type."],
      ["Ghost", 100, "Adopt a tiny desktop companion."],
    ]
      .map(
        ([id, cost, desc]) =>
          `<div class="row tile">${icon(id)}<div><b>${id}</b><br>${desc}</div><button ${xp() < cost ? "disabled" : ""}>${data.installed.includes(id) ? "Open" : xp() < cost ? cost + " XP" : "Install"}</button></div>`,
      )
      .join("") +
    "<p>Earn 100 XP per mission. Unlocks keep your XP.</p>";
  b.querySelectorAll("button").forEach(
    (el, i) =>
      (el.onclick = () => {
        let id = ["Notes", "Ghost"][i];
        if (!data.installed.includes(id)) {
          data.installed.push(id);
          save();
          dock();
          storeApp(b);
        }
        launch(id);
      }),
  );
}
function profile(b) {
  b.innerHTML =
    `<div class="row">${icon("Profile")}<h2>Operator · ${xp()} XP</h2></div><p>${data.stage}/5 missions complete</p>` +
    Object.entries({
      "Ghost whisperer": "Find the ghost in Terminal",
      Archivist: "Save a personal file",
      Builder: "Run a code preview",
      "High score": "Eat three pixels in Snake",
      "Clear skies": "Clear the minefield",
      "Best friends": "Pet Ghost five times",
    })
      .map(
        ([k, v]) =>
          `<p class="${data.badges.includes(k) ? "green" : ""}">${data.badges.includes(k) ? "★" : "☆"} ${k} · ${v}</p>`,
      )
      .join("");
}
function rain() {
  let sky = $("#rain");
  if (sky) return sky.remove();
  sky = document.createElement("div");
  sky.id = "rain";
  document.body.prepend(sky);
  for (let i = 0; i < 90; i++) {
    let drop = document.createElement("i");
    drop.style.cssText =
      "left:" +
      Math.random() * 108 +
      "%;animation-delay:-" +
      Math.random() * 2 +
      "s;animation-duration:" +
      (0.6 + Math.random() * 0.65) +
      "s";
    sky.append(drop);
  }
  $("#wall").after(sky);
}
function settings(b) {
  b.innerHTML = `<h2>Wallpaper</h2><div class="row wrap">${["Neon City", "Lagoon", "Sunset", "Moonlight", "Grid"].map((n, i) => `<button data-wall="${i}" class="${data.wall === i ? "selected" : ""}"><div class="thumb wall${i}"></div>${n}</button>`).join("")}</div><h3>Accent</h3><div class="row">${["#60ffd0", "#ff97cc", "#b9a3ff", "#ffd783"].map((c) => `<button aria-label="Accent ${c}" style="background:${c}" data-accent="${c}">${data.accent === c ? "✓" : " "}</button>`).join("")}</div><h3>Startup sound</h3><div class="row">${["Pulse", "Chirp", "Silent"].map((t) => `<button class="${t === data.tone ? "selected" : ""}" data-tone="${t}">${t}</button>`).join("")}</div><p>Plays on first interaction when sound is enabled.</p><button data-rain="true">Toggle rain</button> <button data-motion="true">Animations · ${data.motion ? "On" : "Off"}</button>`;
  b.onclick = (e) => {
    let d = e.target.closest("button")?.dataset;
    if (!d) return;
    if (d.rain) rain();
    if (d.wall) data.wall = +d.wall;
    if (d.accent) data.accent = d.accent;
    if (d.motion) data.motion = !data.motion;
    if (d.tone) {
      data.tone = d.tone;
      if (d.tone !== "Silent") beep(d.tone === "Pulse" ? 370 : 740, 0.45);
    }
    save();
    appearance();
    settings(b);
  };
}
const renderers = {
  Terminal: terminal,
  Files: explorer,
  Mail: mail,
  Missions: missions,
  Code: codeEditor,
  Settings: settings,
  Profile: profile,
  Store: storeApp,
  Arcade: arcade,
  Notes(b) {
    b.innerHTML =
      '<textarea aria-label="Notes" placeholder="Write something…"></textarea>';
    let t = b.firstChild;
    t.value = data.notes;
    t.oninput = () => {
      data.notes = t.value;
      save();
    };
  },
  Ghost(b) {
    let count = 0;
    b.innerHTML =
      '<button class="pet">' +
      icon("Ghost") +
      "</button><p>Tap to pet Ghost</p>";
    b.firstChild.onclick = () => {
      count++;
      b.lastChild.textContent = "♥ ".repeat(count % 10 || 10);
      beep(400 + count * 20);
      if (count === 5) badge("Best friends");
    };
  },
};
