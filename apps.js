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
function message() {
  let c = chapters[data.stage];
  $("#message").innerHTML =
    `<button id="dismiss" aria-label="Dismiss notification">×</button><button class="transmission" data-open="${data.read ? "Missions" : "Mail"}">${icon("Mail")}<div><small>${!c ? "CASE CLOSED" : data.read ? "ACTIVE MISSION" : "NEW MESSAGE"}</small><h3>${c?.[0] || caseTitle()}</h3><div>${c?.[1] || "The city remembers Iris."}</div><b>${data.read ? "View missions" : "Open message"} →</b></div></button>`;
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
          `<details ${i === data.stage ? "open" : ""}><summary>${sender(i)} &nbsp; / &nbsp; ${c[0]}</summary><p>${c[2]}</p><button data-open="Missions" class="primary">View missions →</button></details>`,
      )
      .reverse()
      .join("");
  if (data.stage === chapters.length)
    b.insertAdjacentHTML("afterbegin", "<p>" + ending + "</p>");
}
const interviews = [
  [
    "Why contact me?",
    "Your terminal was the only one that kept yesterday’s timetable. Everybody else got a blank page at midnight.",
  ],
  [
    "How did you get the recording?",
    "My radio saves the last minute before the battery dies. I’ve never been so grateful for cheap batteries.",
  ],
  [
    "Who counted the passengers?",
    "The metal gate has a little wheel inside. It ticks for every ticket. Nobody thought to change the wheel.",
  ],
  [
    "Why hide her name?",
    "The city reads staff mail. She used to make these puzzles for her mum on the backs of ticket rolls.",
  ],
  [
    "What about the passengers?",
    "I trimmed the crowd shots. You’ll hear the mayor and the train brakes. That’s all.",
  ],
  [
    "Who prints a ticket after midnight?",
    "A staff pass works all night. Only the porter can issue one. I thought they closed that booth years ago.",
  ],
  [
    "When did you last see her?",
    "At dinner. She left a plate in the sink and said she had one last shift. I thought she was joking.",
  ],
  [
    "Can you both go?",
    "The key stays in the lock until its holder comes back. The other one of us will keep watch upstairs.",
  ],
  [
    "What’s behind the gate?",
    "A desk, a chipped mug, and a woman with a pair of scissors. She’s cutting a tape into strips.",
  ],
  [
    "Why keep the tapes?",
    "The first day they gave me a microphone, someone asked if I could sound a little less local. I kept every take after that.",
  ],
  [
    "Why store them by the river?",
    "The ferry crew lent us a room when the station ran out of shelves. It was two flights above the water then.",
  ],
  [
    "How do you know the clock is fast?",
    "The ferry horn goes off at midnight. Listen to the tape and you can hear me reading the clock over it. Eighteen past.",
  ],
  [
    "Did anyone hear the real vote?",
    "My dad was in the front row. He came home with a paper flower the kids made to celebrate keeping the station.",
  ],
  [
    "Why does the clock need power?",
    "Its time signal dates whatever we play. I won’t give them another chance to tell us it happened yesterday.",
  ],
  [
    "What would Etta choose?",
    "She turned the microphone toward the crowd, then put the tapes in my hands. “Both are true,” she said.",
  ],
];
function caseTitle() {
  return data.finale === "live" ? "The People’s Line" : "The Listening Room";
}
function missions(b) {
  const i = data.stage,
    c = chapters[i],
    act = Math.min(2, Math.floor(i / 5)),
    start = act * 5;
  b.scrollTop = 0;
  b.innerHTML = `<div class="casehead"><small>ACT ${["I", "II", "III"][act]} · ${acts[act]}</small><b>${i} / ${chapters.length}</b><button class="mapLink">Story map ↗</button></div>
 <div class="route" aria-label="Act progress">${chapters
   .slice(start, start + 5)
   .map(
     (t, k) =>
       `<span class="${start + k < i ? "passed" : start + k === i ? "current" : ""}">${start + k < i ? "✓" : start + k + 1}</span>`,
   )
   .join("")}</div>
 <h2>${c?.[0] || caseTitle()}</h2>
 ${
   c
     ? `<div class="brief"><b>${sender(i)} ›</b> ${c[2]}</div>
 <details class="evidence"><summary>Open evidence · ${c[3]}</summary><pre>${c[4]}</pre></details>
 <section class="instrument" aria-label="Mission controls"></section>
 <div class="tools"><button class="undo">↶ Undo</button><button class="restart">Reset puzzle</button></div><form class="row"><input maxlength="180" aria-label="Mission answer" required placeholder="Type or select above" autocomplete="off"><button class="primary">${choiceAt(i) ? "Choose" : "Send"} ↵</button></form>
 <div class="notice" role="status"></div>
 <details><summary>Need a hint?</summary><p>${c[5]}</p></details>
 <details class="interview"><summary>Ask ${i ? sender(i) : "the sender"} · ${interviews[i][0]}</summary><p>${interviews[i][1]}</p></details>`
     : `<button class="departures" aria-label="Replay train arrival" title="Replay arrival"><strong>06:10 &nbsp; IRIS · NOW ARRIVING</strong><span class="train" aria-hidden="true"><i></i><i></i><i></i></span></button><p>${ending}</p><p class="green">Endings found · ${data.endings?.length || 1} / 2</p>
 <button class="bonus">Lost &amp; Found · ${recovered()} / 3 →</button> <button data-open="Profile">Achievements</button>
 <details><summary>Play another route</summary><p>Return to a choice and play forward again. Your XP, personal files and ending collection stay saved.</p>
 <div class="pick"><button data-replay="7">Choose an ally</button><button data-replay="14">Choose an ending</button></div></details>`
 }
 ${
   i
     ? `<details class="casebook"><summary>Case notes · ${i} solved</summary>${chapters
         .slice(0, i)
         .map(
           (t, k) =>
             `<p>✓ ${t[0]} <b>${k === 7 ? data.ally : k === 14 ? data.finale : t[6]}</b></p>`,
         )
         .join("")}</details>`
     : ""
 }`;
  b.querySelector(".mapLink").onclick = () => openBoard();
  if (!c) {
    b.querySelector(".bonus").onclick = () => openBoard("lost");
    b.querySelector(".departures").onclick = () => {
      const train = b.querySelector(".train");
      train.replaceWith(train.cloneNode(true));
      beep(225, 0.45);
    };
    b.querySelectorAll("[data-replay]").forEach(
      (el) =>
        (el.onclick = () => {
          data.stage = +el.dataset.replay;
          if (data.stage === 7) delete data.ally;
          delete data.finale;
          refreshStory();
        }),
    );
    return;
  }
  const input = b.querySelector("form input"),
    notice = b.querySelector(".notice");
  input.oninput = () => (notice.textContent = "");
  mountPuzzle(b, i, input);
  b.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    if (!solve(input.value)) {
      notice.textContent = missionFeedback(input.value, c);
      notice.scrollIntoView({ block: "nearest" });
    }
  };
}
function refreshStory() {
  delete data.draft;
  buildStory();
  data.read = data.stage === chapters.length || active?.id === "wMissions";
  save();
  statusBar();
  message();
  $("#message").hidden = false;
  const board = $("#wBoard .body");
  if (board && !board.classList.contains("playing"))
    caseboard(board, board.dataset.tab);
  if ($("#wMissions")) missions($("#wMissions .body"));
  if ($("#wFiles") && !$("#wFiles textarea:not([readonly])"))
    explorer($("#wFiles .body"));
  if ($("#wMail")) {
    mail($("#wMail .body"), false);
    $("#wMail .body").scrollTop = 0;
  }
}
function solve(answer) {
  if (!correctAnswer(answer)) return false;
  if (data.stage === 7) data.ally = storyAnswer(answer);
  if (data.stage === 14) {
    data.finale = storyAnswer(answer);
    data.endings = [...new Set([...(data.endings || []), data.finale])];
  }
  const fresh = data.stage >= (data.highest || 0);
  data.stage++;
  data.highest = Math.max(data.highest || 0, data.stage);
  refreshStory();
  beep(740, 0.32);
  toast(
    fresh
      ? lostCases.some((c) => c.unlock === data.stage)
        ? "Lost & Found unlocked · +100 XP"
        : "Mission complete  +100 XP"
      : "Mission replayed",
  );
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
  b.innerHTML = `<div id="screen"><div id="log"><div class="logo"><button title="Boo!" id="boo">${icon("Ghost")}</button>${wordmark()}</div><div class="version">HackerDesk OS v2.1.0</div><p>Welcome back, <b>operator</b>.<br>Ask “what’s next?” or type <button class="link" data-cmd="help">help</button>.</p><p class="ping">${icon("Mail")}<button data-open="Mail">${data.read ? "Open inbox" : "You have 1 new message."}</button></p></div><form><b>operator@hackerdesk</b><em>:~</em>$ <label><input autocomplete="off" aria-label="Terminal command" id="cmd" spellcheck="false" autocapitalize="off" placeholder=" "><i></i></label></form></div><div class="status"><span>●</span> Online <div class="space"></div>${["help", "ls", "missions", "clear"].map((s) => `<button data-cmd="${s}">${s}</button>`).join("")}</div>`;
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
      case "board":
        openBoard(arg);
        break;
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
            "ls              list files\ncat <file>      read a file\nmission         show current clue\nhint            get a nudge\nsend <answer>   solve a mission\nmap · lost and found · ask · recap · whoami · date · echo · clear\nOpen any app by name:\n" +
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
        print(
          c
            ? c[0] +
                " · " +
                sender(data.stage) +
                "\n" +
                c[2] +
                "\nTry: cat " +
                c[3] +
                " or open missions"
            : ending,
        );
        break;
      case "hint":
        print(c?.[5] || ending);
        break;
      case "send": {
        const reward =
          data.stage >= (data.highest || 0) ? "+100 XP." : "Replay complete.";

        print(
          !c
            ? ending
            : solve(arg)
              ? data.stage === chapters.length
                ? "Signal received! " + reward + "\n" + ending
                : "Signal received! " +
                  reward +
                  "\n" +
                  (data.stage === 5 ? "Still here. " : "") +
                  chapters[data.stage][0] +
                  " · Ask “what’s next?”"
              : missionFeedback(arg, c),
        );
        break;
      }
      case "whoami":
        print(
          "operator • Level " +
            (1 + Math.floor(xp() / 100)) +
            " • " +
            xp() +
            " XP • " +
            data.stage +
            "/" +
            chapters.length +
            " missions",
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
    `<div class="row">${icon("Profile")}<h2>Operator · ${xp()} XP</h2></div><p>${data.stage}/${chapters.length} missions complete</p>` +
    Object.entries({
      "Ghost whisperer": "Find the ghost in Terminal",
      Archivist: "Save a personal file",
      Builder: "Run a code preview",
      "High score": "Eat three pixels in Snake",
      "Clear skies": "Clear the minefield",
      "Best friends": "Pet Ghost five times",
      "Ticket inspector": "Reassemble the transfer",
      Lamplighter: "Restore the signal box",
      "Station gardener": "Plant the rooftop garden",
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
  Board: (b) => caseboard(b),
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
