// Act I is defined in apps.js. Build the remaining evidence from the player's choices.
const acts = ["The Iris Files", "The Night Shift", "The Memory Line"];
const signOff =
  "At 00:21, every departure board shows Iris again. All 26 passengers are back on the manifest. Someone tapes a sign to the clock. “Still here.”";
const voices = [
  "Unknown",
  "Nix",
  "Nix",
  "Nix",
  "Nix",
  "Nix",
  "Mara",
  "Nix",
  "",
  "Etta",
  "Etta",
  "Mara",
  "Nix",
  "Etta",
  "Mara",
];
const sender = (i) =>
  i === 8 ? (data.ally === "mara" ? "Mara" : "Nix") : voices[i];
const choiceAt = (i) => i === 7 || i === 14;
let ending = "";
function buildStory() {
  const mara = data.ally === "mara";
  chapters.splice(
    5,
    Infinity,
    [
      "The 82nd Ticket",
      "A voice cuts through the applause.",
      signOff +
        " Then the empty ticket booth prints ticket 82. The train only carried 81 people. There’s a frequency scribbled on the back. Tune in before the voice fades.",
      "82-ticket.txt",
      "NIGHT 09   •   STAFF COPY\nReceiver starts at 88.0 MHz.\nMove up seven half-MHz clicks.\nReply with the frequency in MHz.",
      "Each click adds 0.5. Add 3.5 to the starting frequency.",
      "915",
    ],
    [
      "Under the Clock",
      "A forgotten platform below Iris.",
      "“This is Etta, night porter. I’m under the clock.” I know that voice. Mum recorded the announcements here before the city cut her shift. Trace her path from the stairs to the lantern. Read the letters in order.",
      "82-passage.map",
      "↓ = stairs   ■ = wall   ✦ = lantern\n\n↓   L   ■   ■\n■   U   M   ■\n■   ■   E   ■\n■   ✦   N   ■\n\nMove horizontally or vertically.",
      "Follow the open tiles. Go right, down, right, then down twice.",
      "lumen",
    ],
    [
      "One Spare Key",
      "Who goes down to Platform Zero?",
      "LUMEN was the listening room. One brass key, two volunteers. Mara can work the old switchboard. I can follow the sounds on the platform. Who gets the key? Send Mara or Nix.",
      "82-key.txt",
      "MARA  /  Dispatch route\nBring the booth lights back online.\n\nNIX   /  Platform route\nRebuild a call from loose bells.\n\nYour choice changes the next mission.",
      "Pick the person whose route you want to play.",
      "mara|nix",
    ],
    mara
      ? [
          "The Switchboard",
          "Mara takes the dispatch stairs.",
          "I’m in Mum’s booth. There are five lamps and three switches. Each switch flips two or more lamps. Light only the two outside lamps, then send the switch letters in alphabetical order.",
          "82-switches.txt",
          "START   ○ ○ ○ ○ ○\nTARGET  ● ○ ○ ○ ●\nA flips 1, 2 and 3\nB flips 2, 3 and 5\nC flips 2 and 4\nA second flip cancels the first.",
          "Only A reaches lamp 1. Only B reaches lamp 5. Leave lamp 4 alone.",
          "ab",
        ]
      : [
          "The Bell Walk",
          "Nix takes the platform stairs.",
          "Someone’s tied four handbells to the gate. Each has a letter and a different number of dents. Etta left a note. “Start with the most battered. Finish with the one that still shines.” Send the letters in that order.",
          "82-bells.txt",
          "A   ••\nC   ••••\nL   •\nO   •••\n\nOne dot per dent.",
          "Read the four labels from four dents down to one.",
          "coal",
        ],
    [
      "A Voice of Her Own",
      "The porter answers.",
      (mara
        ? "Mara, you remembered my lights."
        : "Nix, I heard the coal bells.") +
        " Yes, I’m here in person. The city keeps playing my old voice to announce the closure. I cut the original tape into four pieces. Put them in recording order. Where did we store the originals?",
      "82-reel.log",
      "REEL 4   /   elapsed time\n01:09   ER\n00:17   RI\n01:22   S\n00:49   V\n\nJoin the labels, earliest first.",
      "Start with RI, then V. The last label is a single letter.",
      "rivers",
    ],
    [
      "The Flood Line",
      "The river archive is taking water.",
      "RIVERS is the old ferry archive. Four shelves are already wet. We need the only dry shelf with recordings from both the night shift and the day shift. Send its shelf ID.",
      "82-shelves.csv",
      "TIDE  2.4 m   •   dry above tide only\n\nA1  2.3 m   DAY + NIGHT\nB2  3.1 m   NIGHT\nC3  2.4 m   DAY + NIGHT\nD4  2.8 m   DAY + NIGHT\nE5  1.8 m   DAY\nF6  0.9 m   NIGHT",
      "Rule out everything at or below 2.4 m. Which remaining shelf holds both shifts?",
      "d4",
    ],
    [
      "Borrowed Minutes",
      "Two clocks disagree.",
      "I found the original closure order. It claims the public voted before the sale. The ferry clock was fast. Set the corrected time of the vote so we can test that claim.",
      "82-clock.txt",
      "FERRY CLOCK   00:07\nCorrection    18 minutes fast\nSALE SIGNED   23:42 station time\n\nEnter the actual vote time as HH:MM.",
      "Go back seven minutes to midnight. Then go back eleven more.",
      "2349",
    ],
    [
      "Cut and Splice",
      "The vote came seven minutes too late.",
      "The mayor signed first. Then someone cut Etta’s words into a fake announcement. Compare the tape against the broadcast. Select the two inserted words in broadcast order.",
      "82-splice.txt",
      "ORIGINAL\nWe voted to keep Iris open.\n\nBROADCAST\nWe never voted to keep Iris open permanently.",
      "Remove the words you can find on both recordings. Look after “We” and after “open”.",
      "neverpermanently",
    ],
    [
      "Nine Minutes of Power",
      "One battery for the entire station.",
      "The tide just reached the booth. We have nine units of power and one chance to speak. Connect the recorder, one output and the clock. Spend exactly nine units. Send their initials in panel order.",
      "82-power.txt",
      "R  Recorder     3\nL  Lobby        2  output\nC  Clock        1\nP  Platform     5  output\nS  Siren        6  output\n\nUse exactly one output. Limit 9.",
      "Recorder and clock cost four. Which output uses the remaining five?",
      "rcp",
    ],
    [
      "The Last Departure",
      "Whose voice gets the last word?",
      "The platform speakers are live. Mum wants the city to hear the truth. We can play the signed originals now, or give the microphone to the workers and file the tapes at dawn. Send Archive or Live. I’ll follow your lead.",
      "82-finale.txt",
      "ARCHIVE   Play the dated tapes.\nThe sale can be challenged tonight.\n\nLIVE      Let the workers speak.\nThe crowd decides what Iris becomes.\n\nBoth routes keep the passenger list private.",
      "Pick Archive for the recordings or Live for testimony.",
      "archive|live",
    ],
  );
  ending =
    (data.finale === "live"
      ? "Etta steps up to the microphone. “Ticket 82 was mine. They counted every passenger and forgot the people who made the train run.” One by one, the night crew tell their stories. At sunrise the passengers vote to run Iris as a cooperative. The first ticket it issues is a staff pass."
      : "The platform hears two timestamps, seven minutes apart. By sunrise the court has frozen the sale. The city returns the originals to a public listening room under the clock. Its first exhibit is ticket 82, Etta’s staff pass. This time her name is on the label.") +
    " " +
    (mara
      ? "Mara rewires the five lamps to spell out the next departure. Her mother gets to read it live."
      : "Nix hangs the four bells beside the stairs. Every morning, the first porter rings them in order.") +
    " At 06:10 the train stops at Iris.";
}
if (!data.storyVersion) {
  if (data.stage === 5) data.read = false;
  data.storyVersion = 2;
  save();
}
buildStory();

// A guess is only committed on Send. Interactive tools share the same answer field.
function puzzle(box, i, input, restored, capture) {
  const find = (s) => box.querySelector(s),
    buttons = () => [...box.querySelectorAll("button")];
  const set = (v) => {
    input.value = v;
    input.dispatchEvent(new Event("input"));
  };
  const btn = (label, extra = "") =>
    `<button type="button" ${extra}>${label}</button>`;
  function panel(label, body) {
    box.innerHTML = `<small>${label}</small>${body}`;
  }
  const pressed = () =>
    buttons().flatMap((el, j) =>
      el.getAttribute("aria-pressed") === "true" ? [j] : [],
    );
  function restoreButtons() {
    buttons().forEach((el, j) =>
      el.setAttribute("aria-pressed", restored.includes(j)),
    );
  }
  function pick(label, options, values = options) {
    panel(
      label,
      '<div class="pick">' +
        options
          .map((n, j) => btn(n, `data-key="${j}" aria-pressed="false"`))
          .join("") +
        "</div>",
    );
    buttons().forEach(
      (el, j) =>
        (el.onclick = () => {
          buttons().forEach((b) => b.setAttribute("aria-pressed", b === el));
          set(values[j]);
          capture([j]);
        }),
    );
    restoreButtons();
  }
  function order(label, tiles, values = tiles) {
    let list = [...restored];
    panel(
      label,
      '<div class="pick">' +
        tiles
          .map((t, j) => btn(t, `data-key="${j}" aria-pressed="false"`))
          .join("") +
        '</div><div class="sequence" aria-live="polite"></div>',
    );
    buttons().forEach(
      (el, j) =>
        (el.onclick = () => {
          list = list.includes(j)
            ? list.filter((k) => k !== j)
            : list.concat(j);
          el.setAttribute("aria-pressed", list.includes(j));
          if (i === 8 && list.includes(j)) beep([490, 320, 620, 395][j], 0.28);
          let parts = list.map((k) => values[k]);
          find(".sequence").textContent = parts.join(" → ");
          set(parts.join(" "));
          capture([...list]);
        }),
    );
    restoreButtons();
    find(".sequence").textContent = list.map((k) => values[k]).join(" → ");
  }
  switch (i) {
    case 0:
      pick("Compare the stops", ["Harbor", "Market", "Iris", "Terminal"]);
      break;
    case 1:
      order(
        "Tap in time order",
        ["00:16:42 · OW", "00:15:13 · SH", "00:16:02 · AD"],
        ["OW", "SH", "AD"],
      );
      break;
    case 2:
      pick(
        "Car  /  Gate → Archive",
        ["A07 · 22 → 22", "B14 · 18 → 18", "C31 · 26 → 0", "D09 · 15 → 15"],
        ["A07", "B14", "C31", "D09"],
      );
      break;
    case 3:
      order("Rebuild the name", ["A", "R", "M", "A"]);
      break;
    case 4:
      order(
        "West → East",
        ["7 ●", "2 ○", "4 ●", "9 ○", "1 ●"],
        ["7", "2", "4", "9", "1"],
      );
      break;
    case 5: {
      panel(
        "Receiver · Seven half-MHz clicks up",
        '<div class="tuner"><output></output><input aria-label="Frequency" type="range" min="880" max="980" step="5" value="880"></div>',
      );
      let dial = find("input");
      if (restored.length) dial.value = restored[0];
      const tune = () => {
        let frequency = (dial.value / 10).toFixed(1);
        find("output").textContent = frequency + " MHz";
        set(frequency);
      };
      dial.oninput = () => {
        tune();
        capture([dial.value]);
        beep(190 + (dial.value - 880) * 3, 0.12);
      };
      tune();
      break;
    }
    case 6: {
      let tiles = [
          "↓",
          "L",
          "",
          "",
          "",
          "U",
          "M",
          "",
          "",
          "",
          "E",
          "",
          "",
          "✦",
          "N",
          "",
        ],
        path = restored.length ? [...restored] : [0];
      panel(
        "Stairs → Lantern · Tap adjacent letters",
        '<div class="passage">' +
          tiles
            .map((t, j) => btn(t || "■", t ? `data-key="${j}"` : "disabled"))
            .join("") +
          '</div><div class="sequence" aria-live="polite"></div>',
      );
      const draw = () => {
        buttons().forEach((el, j) =>
          el.setAttribute("aria-pressed", path.includes(j)),
        );
        let s = path
          .filter((j) => j !== 0 && j !== 13)
          .map((j) => tiles[j])
          .join("");
        set(s);
        find(".sequence").textContent =
          path.at(-1) === 13 ? "Lantern reached · " + s : s || "Start at ↓";
      };
      buttons().forEach(
        (el, j) =>
          (el.onclick = () => {
            let last = path.at(-1);
            if (path.includes(j)) path = path.slice(0, path.indexOf(j) + 1);
            else if (
              Math.abs((last % 4) - (j % 4)) +
                Math.abs((last >> 2) - (j >> 2)) ===
              1
            )
              path.push(j);
            else {
              find(".sequence").textContent = "Choose a neighboring tile.";
              return;
            }
            draw();
            capture([...path]);
          }),
      );
      draw();
      break;
    }
    case 7:
      pick(
        "Hand over the key",
        ["Mara · Switchboard", "Nix · Bells"],
        ["Mara", "Nix"],
      );
      break;
    case 8:
      if (data.ally !== "mara") {
        order(
          "Most dents → Fewest dents",
          ["A ••", "C ••••", "L •", "O •••"],
          ["A", "C", "L", "O"],
        );
        break;
      }
      panel(
        "Target  ● ○ ○ ○ ●",
        '<output class="lamps"></output><div class="pick">' +
          ["A", "B", "C"].map((t) => btn(t, 'aria-pressed="false"')).join("") +
          "</div>",
      );
      function lights() {
        let lit = [0, 0, 0, 0, 0],
          code = "";
        buttons().forEach((b, j) => {
          if (b.getAttribute("aria-pressed") === "true") {
            code += b.textContent;
            for (let n of [
              [0, 1, 2],
              [1, 2, 4],
              [1, 3],
            ][j])
              lit[n] ^= 1;
          }
        });
        find("output").textContent = lit.map((n) => (n ? "●" : "○")).join(" ");
        set(code);
      }
      buttons().forEach(
        (el) =>
          (el.onclick = () => {
            el.setAttribute(
              "aria-pressed",
              el.getAttribute("aria-pressed") !== "true",
            );
            lights();
            capture(pressed());
          }),
      );
      restoreButtons();
      lights();
      break;
    case 9:
      order(
        "Assemble the reel",
        ["01:09 · ER", "00:17 · RI", "01:22 · S", "00:49 · V"],
        ["ER", "RI", "S", "V"],
      );
      break;
    case 10:
      pick(
        "Tide at 2.4 m",
        [
          "A1 · 2.3 ☀ ☾",
          "B2 · 3.1 ☾",
          "C3 · 2.4 ☀ ☾",
          "D4 · 2.8 ☀ ☾",
          "E5 · 1.8 ☀",
          "F6 · 0.9 ☾",
        ],
        ["A1", "B2", "C3", "D4", "E5", "F6"],
      );
      break;
    case 11: {
      let minutes = restored[0] ?? 7;
      panel(
        "Ferry clock · 18 minutes fast",
        '<div class="clockwork">' +
          btn("−10") +
          btn("−1") +
          "<output></output>" +
          btn("+1") +
          btn("+10") +
          "</div>",
      );
      const turn = (n) => {
        minutes = (minutes + n + 1440) % 1440;
        let stamp = [Math.floor(minutes / 60), minutes % 60]
          .map((t) => String(t).padStart(2, "0"))
          .join(":");
        find("output").textContent = stamp;
        set(stamp);
      };
      buttons().forEach(
        (el, j) =>
          (el.onclick = () => {
            turn([-10, -1, 1, 10][j]);
            capture([minutes]);
          }),
      );
      turn(0);
      break;
    }
    case 12:
      order(
        "Select both inserted words",
        "We never voted to keep Iris open permanently".split(" "),
      );
      break;
    case 13: {
      panel(
        "Power bus · select three circuits",
        '<meter min="0" max="9" value="0"></meter><output></output><div class="pick">' +
          ["R · 3", "L · 2", "C · 1", "P · 5", "S · 6"]
            .map((n) => btn(n, 'aria-pressed="false"'))
            .join("") +
          "</div>",
      );
      const update = () => {
        let total = 0,
          s = "";
        buttons().forEach((el, j) => {
          if (el.getAttribute("aria-pressed") === "true") {
            total += [3, 2, 1, 5, 6][j];
            s += el.textContent[0];
          }
        });
        find("meter").value = total;
        find("output").textContent =
          total + " / 9" + (total > 9 ? " · Overload" : "");
        set(s);
      };
      buttons().forEach(
        (el) =>
          (el.onclick = () => {
            el.setAttribute(
              "aria-pressed",
              el.getAttribute("aria-pressed") !== "true",
            );
            update();
            capture(pressed());
          }),
      );
      restoreButtons();
      update();
      break;
    }
    case 14:
      pick(
        "Choose your ending",
        ["Archive · Play tapes", "Live · Pass the mic"],
        ["Archive", "Live"],
      );
      break;
  }
}
// Save a compact snapshot of the current puzzle. Restore by rendering state,
// not by replaying actions, so loading a game never plays sounds or submits.
function mountPuzzle(b, i, input) {
  const box = b.querySelector(".instrument"),
    undo = b.querySelector(".undo"),
    reset = b.querySelector(".restart");
  const draft =
    data.draft?.stage === i ? data.draft : { stage: i, past: [], state: null };
  let editing = false;
  function record(next) {
    if (draft.state && !editing) draft.past.push(draft.state);
    draft.past = draft.past.slice(-40);
    draft.state = next;
    data.draft = draft;
    save();
    undo.disabled = !draft.past.length;
    reset.disabled = false;
  }
  function draw() {
    editing = false;
    const current = draft.state;
    input.value = "";
    puzzle(box, i, input, current?.controls || [], (controls) => {
      editing = false;
      record({ controls, value: input.value });
    });
    if (current) input.value = current.value;
    else draft.state = { controls: [], value: input.value };
    undo.disabled = !draft.past.length;
    reset.disabled = !draft.past.length && !data.draft;
    b.querySelector(".notice").textContent = "";
  }
  input.addEventListener("input", (e) => {
    if (!e.isTrusted) return;
    record({ controls: draft.state.controls, value: input.value });
    editing = true;
  });
  input.addEventListener("blur", () => (editing = false));
  undo.onclick = () => {
    if (!draft.past.length) return;
    draft.state = draft.past.pop();
    draw();
    save();
  };
  reset.onclick = () => {
    draft.past = [];
    draft.state = null;
    delete data.draft;
    draw();
    save();
  };
  draw();
}
