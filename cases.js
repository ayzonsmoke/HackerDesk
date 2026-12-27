// Optional investigations share the existing browser save and remain open on replays.
const lostCases = [
  {
    name: "A torn transfer",
    unlock: 1,
    icon: "Ticket",
    owner: "Nix",
    brief:
      "I found half a dozen ticket scraps in the lining of my coat. The inspector used to punch both sides of a tear with the same shape. Can you join them back up?",
    rule: "Start at IN. Match the right symbol to the next left symbol. Finish at OUT using every piece.",
    hint: "The first two scraps read G and A. Pick a scrap again to take it out.",
    result:
      "GARDEN. I know where that is. My brother took the train up there every Sunday, carrying an empty watering can.",
  },
  {
    name: "The signal box",
    unlock: 5,
    icon: "Lantern",
    owner: "Mara",
    brief:
      "The roof door opens when all nine lamps are lit. It’s an old panel. Push one and it switches its neighbors too.",
    rule: "Light every lamp. A press flips that square and its neighbors above, below, left and right.",
    hint: "From the starting layout, three presses are enough. Try the top left first. No need to press the center.",
    result:
      "The latch clicks. A warm rectangle of light falls across the stairs. Someone scratched a little flower into the doorframe.",
  },
  {
    name: "Seeds in the dark",
    unlock: 15,
    icon: "Bloom",
    owner: "Etta",
    brief:
      "Those marks on my seed packet are a planting plan. The station gardener used to draw them for families who couldn’t read the labels.",
    rule: "Fill the five-by-five bed. Numbers count consecutive filled squares in each row and column. Separate groups with at least one empty square.",
    hint: "The middle row is full. The top and bottom rows each have just one seed. Try the middle column next.",
    result:
      "A flower with four petals. That was our signal to the driver. When the roof bloomed, the winter timetable was over.",
  },
];
const recovered = () => lostCases.filter((_, n) => data.lost?.[n]?.done).length;
const reached = () => Math.max(data.stage, data.highest || 0);
function boardStatus() {
  const n = lostCases.filter(
    (c, i) => reached() >= c.unlock && !data.lost?.[i]?.done,
  ).length;
  const link = $("#boardLink");
  link.innerHTML =
    icon("Board") + "<span>Caseboard</span>" + (n ? `<b>${n}</b>` : "");
  link.setAttribute(
    "aria-label",
    "Caseboard" + (n ? ", " + n + " open side cases" : ""),
  );
}
function openBoard(tab = "route") {
  launch("Board");
  caseboard($("#wBoard .body"), tab);
}
function caseboard(b, tab = "route") {
  const n = data.stage,
    chapter = chapters[n];
  b.classList.remove("playing");
  b.dataset.tab = tab;
  b.dataset.stage = String(data.stage);
  b.innerHTML = `<div class="caseTabs"><button data-tab="route">Story map</button><button data-tab="lost">Lost &amp; Found · ${recovered()}/3</button></div><div class="casePage"></div>`;
  b.querySelectorAll("[data-tab]").forEach((el) => {
    el.setAttribute("aria-pressed", el.dataset.tab === tab);
    el.onclick = () => caseboard(b, el.dataset.tab);
  });
  const page = b.lastElementChild;
  if (tab === "route") {
    page.innerHTML = `<div class="panorama"><small>NIGHT 09 &nbsp; / &nbsp; ${n} OF 15</small><h2>${chapter?.[0] || caseTitle()}</h2><button data-open="Missions" class="primary">${chapter ? (n || data.draft ? "Resume" : "Start") : "View ending"} →</button></div>
 ${acts
   .map(
     (name, a) =>
       `<section class="rail"><small>ACT ${a + 1} · ${name}</small>${chapters
         .slice(a * 5, a * 5 + 5)
         .map((c, k) => {
           const j = a * 5 + k,
             idx = String(j + 1).padStart(2, "0");
           if (j > n)
             return `<div class="later">${idx} &nbsp; ${["", "Radio fragments", "Passenger manifest", "A handwritten note", "Tower array", "Radio receiver", "Station map", "A choice of routes", "Branch puzzle", "Tape fragments", "Ferry archive", "Station clock", "Broadcast transcript", "Power panel", "A final choice"][j]}</div>`;
           if (j === n)
             return `<button class="now" data-open="Missions">${idx} &nbsp; ${c[0]} &nbsp; ↗</button>`;
           return `<details><summary>${idx} &nbsp; ${c[0]} <b>✓</b></summary><p>${c[2]}</p><pre>${c[4]}</pre><b>${j === 7 ? data.ally : j === 14 ? data.finale : c[6]}</b> · Solved</details>`;
         })
         .join("")}</section>`,
   )
   .join("")}`;
  } else {
    page.innerHTML = `<div class="panorama found"><small>IRIS STATION &nbsp; / &nbsp; NIGHT DESK</small><h2>Lost &amp; Found</h2>Return three keepsakes to unlock a rooftop story.</div>`;
    lostCases.forEach((c, i) => {
      const btn = document.createElement("button");
      btn.className = "sideCard";
      btn.disabled = reached() < c.unlock;
      btn.innerHTML =
        icon(c.icon) +
        `<span><strong>${c.name}</strong><br>${btn.disabled ? "After mission " + c.unlock : data.lost?.[i]?.done ? "Returned · Read reply" : c.owner + " · +25 XP"}</span><b>${btn.disabled ? "—" : data.lost?.[i]?.done ? "✓" : "→"}</b>`;
      btn.onclick = () => sidePuzzle(b, i);
      page.append(btn);
    });
    page.insertAdjacentHTML(
      "beforeend",
      recovered() === 3
        ? `<details class="roof" open><summary>06:18 · The rooftop garden</summary><p>The roof smells like mint and hot metal. Etta puts a dented watering can in your hands. “Nix’s brother planted that one.” A sunflower leans so far over the parapet that its face is level with the platform clock.</p><p>${data.finale === "live" ? "The first cooperative meeting is already arguing over whose turn it is to water." : data.finale === "archive" ? "Downstairs, the listening room is open. Up here you can hear the voices through the vents." : "Below, the train doors open. For once, no one is in a hurry."} Mara clips a new sign to the gate. “Anyone can tend this garden.”</p></details>`
        : '<p class="locked">Rooftop story · ' +
            recovered() +
            " of 3 returned</p>",
    );
  }
  b.scrollTop = 0;
}
function sidePuzzle(b, i) {
  b.classList.add("playing");
  data.lost ??= {};
  const state = (data.lost[i] ??= { moves: [] });
  const c = lostCases[i];
  b.scrollTop = 0;
  b.innerHTML = `<button class="back">← Lost &amp; Found</button><div class="itemTitle">${icon(c.icon)}<div><small>${c.owner} / IRIS STATION</small><h2>${c.name}</h2></div></div><div class="brief">${state.done ? c.result : c.brief}</div>`;
  b.querySelector(".back").onclick = () => caseboard(b, "lost");
  if (state.done) {
    b.insertAdjacentHTML(
      "beforeend",
      '<p class="green">✓ Returned · 25 XP earned</p><button class="primary">Back to the collection →</button>',
    );
    b.lastChild.onclick = () => caseboard(b, "lost");
    return;
  }
  b.insertAdjacentHTML(
    "beforeend",
    `<p>${c.rule}</p><div class="mini"></div><p class="verdict" role="status"></p><div class="pick"><button class="resetSide">Reset</button><button class="primary">Check puzzle ↵</button></div><details><summary>Need a hint?</summary><p>${c.hint}</p></details>`,
  );
  const mini = b.querySelector(".mini"),
    status = b.querySelector(".verdict");
  const scraps = ["◆ R ●", "▲ N OUT", "IN G ★", "■ E ▲", "★ A ◆", "● D ■"];
  const rows = ["1", "1 1", "5", "1 1", "1"],
    cols = ["1", "3", "1 1 1", "3", "1"];
  const pattern = "0010001010111110101000100";
  const start = [1, 0, 1, 1, 0, 0, 0, 0, 0];
  const touches = (j, k) =>
    Math.abs((j % 3) - (k % 3)) +
      Math.abs(Math.floor(j / 3) - Math.floor(k / 3)) <=
    1;
  const moves = state.moves;
  function paint() {
    const cells = Array.from({ length: [6, 9, 25][i] }, (_, j) => {
      if (i === 0) return moves.includes(j);
      if (i === 1)
        return !!moves.reduce(
          (lamp, k) => lamp ^ Number(touches(j, k)),
          start[j],
        );
      return moves.includes(j);
    });
    if (!mini.children.length) {
      mini.className += " mini" + i;
      if (i === 2)
        mini.innerHTML =
          "<span></span>" +
          cols
            .map((n) => "<span>" + n.split(" ").join("<br>") + "</span>")
            .join("");
      cells.forEach((_, j) => {
        if (i === 2 && j % 5 === 0)
          mini.insertAdjacentHTML(
            "beforeend",
            "<span>" + rows[j / 5] + "</span>",
          );
        const el = document.createElement("button");
        el.setAttribute(
          "aria-label",
          i === 0 ? scraps[j] : (i === 1 ? "Lamp " : "Plot ") + (j + 1),
        );
        el.onclick = () => {
          const k = moves.indexOf(j);
          if (k < 0) moves.push(j);
          else moves.splice(k, 1);
          status.textContent = "";
          paint();
          save();
          beep(290 + j * 9);
        };
        mini.append(el);
      });
      if (i === 0)
        mini.insertAdjacentHTML(
          "afterend",
          '<output class="ticketLine"></output>',
        );
    }
    mini.querySelectorAll("button").forEach((el, j) => {
      el.setAttribute("aria-pressed", cells[j]);
      el.textContent =
        i === 0
          ? scraps[j]
          : i === 1
            ? cells[j]
              ? "●"
              : "○"
            : cells[j]
              ? "✦"
              : "·";
    });
    if (i === 0)
      b.querySelector(".ticketLine").textContent =
        moves.map((j) => scraps[j].split(" ")[1]).join(" ") || "· · · · · ·";
    if (i === 2) {
      const groups = (arr) =>
        arr
          .map(Number)
          .join("")
          .split("0")
          .filter(Boolean)
          .map((v) => v.length)
          .join(" ");
      mini.querySelectorAll("span").forEach((el, j) => {
        if (j === 0) return;
        const line =
          j <= 5
            ? cells.filter((v, k) => k % 5 === j - 1)
            : cells.slice((j - 6) * 5, (j - 5) * 5);
        const done = groups(line) === (j <= 5 ? cols[j - 1] : rows[j - 6]);
        el.classList.toggle("aligned", done);
      });
    }
    return cells;
  }
  paint();
  b.querySelector(".resetSide").onclick = () => {
    moves.length = 0;
    status.textContent = "";
    paint();
    save();
  };
  b.querySelector(".primary").onclick = () => {
    const cells = paint();
    if (
      !(i === 0
        ? moves.join("") === "240531"
        : i === 1
          ? cells.every(Boolean)
          : cells.map(Number).join("") === pattern)
    ) {
      status.textContent = [
        "Check the shapes where the paper joins.",
        "Some lamps are still dark.",
        "Check each group against the numbers at both edges.",
      ][i];
      return;
    }
    state.done = true;
    badge(["Ticket inspector", "Lamplighter", "Station gardener"][i]);
    boardStatus();
    sidePuzzle(b, i);
  };
}
