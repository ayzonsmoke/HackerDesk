let gameKey = () => {};
function arcade(b) {
  b.playGame = (game) => (game === "snake" ? snake() : mines());
  function home() {
    gameKey = () => {};
    b.innerHTML = `<div class="row">${icon("Arcade")}<h2>Arcade</h2></div><button class="tile">Snake · Best ${data.best}</button><button class="tile">Minesweeper · 8 × 8</button>`;
    b.children[1].onclick = snake;
    b.children[2].onclick = mines;
  }
  function setup(html) {
    b.innerHTML = "<button>← Arcade</button>" + html;
    b.firstChild.onclick = home;
  }
  function snake() {
    setup(
      `<p>Snake · Score <b>0</b></p><canvas width="320" height="320"></canvas><p class="tip">Arrow keys or tap to steer</p><div class="controls"><button>←</button><button>↑</button><button>↓</button><button>→</button></div>`,
    );
    const canvas = b.querySelector("canvas"),
      ctx = canvas.getContext("2d"),
      tip = b.querySelector(".tip");
    let cells = [136, 135, 134],
      dir = 1,
      next = 1,
      food = 140,
      playing = false,
      done = false;
    function draw() {
      ctx.fillStyle = "#09091c";
      ctx.fillRect(0, 0, 320, 320);
      for (let i = 0; i < 256; i++) {
        ctx.fillStyle =
          i === food
            ? "#ff7594"
            : i === cells[0]
              ? "white"
              : cells.includes(i)
                ? data.accent
                : "#15152a";
        ctx.fillRect((i % 16) * 20, Math.floor(i / 16) * 20, 18, 18);
      }
    }
    function stop(msg) {
      done = true;
      tip.innerHTML = msg + " <button>Retry</button>";
      tip.firstElementChild.onclick = snake;
    }
    function tick() {
      if (!canvas.isConnected) return;
      if (active !== b.parentNode || document.hidden) {
        playing = false;
        tip.textContent = "Paused · steer to resume";
        return;
      }
      dir = next;
      let h = cells[0] + dir;
      if (
        h < 0 ||
        h > 255 ||
        Math.abs((h % 16) - (cells[0] % 16)) > 1 ||
        cells.slice(0, -1).includes(h)
      )
        return stop("Game over");
      if (h === food) {
        let score = cells.length - 2;
        b.querySelector("b").textContent = score;
        beep();
        data.best = Math.max(data.best, score);
        save();
        if (score >= 3) badge("High score");
        if (cells.length === 255) return stop("Perfect!");
        do {
          food = Math.floor(Math.random() * 256);
        } while (cells.includes(food) || food === h);
      } else cells.pop();
      cells.unshift(h);
      draw();
      setTimeout(tick, 165);
    }
    function turn(n) {
      if (done) return;
      if (dir !== -n) next = n;
      if (!playing) {
        playing = true;
        tip.textContent = "Avoid walls and your tail";
        setTimeout(tick, 165);
      }
    }
    let dirs = [-1, -16, 16, 1];
    b.querySelectorAll(".controls button").forEach(
      (el, i) => (el.onclick = () => turn(dirs[i])),
    );
    gameKey = (e) => {
      let i = ["ArrowLeft", "ArrowUp", "ArrowDown", "ArrowRight"].indexOf(
        e.key,
      );
      if (i >= 0) {
        e.preventDefault();
        turn(dirs[i]);
      }
    };
    draw();
  }
  function mines() {
    setup(
      '<p>Minesweeper · 10 mines</p><div class="board"></div><p class="tip">Clear every safe tile.</p><button id="flag">Flag mode · Off</button> <button id="reset">Restart</button>',
    );
    let board = b.querySelector(".board"),
      bombs = new Set(),
      revealed = new Set(),
      flags = new Set(),
      over = false,
      mode = false;
    let around = (i) =>
      Array.from({ length: 64 }, (_, j) => j).filter(
        (j) =>
          j !== i &&
          Math.abs((i % 8) - (j % 8)) <= 1 &&
          Math.abs((i >> 3) - (j >> 3)) <= 1,
      );
    b.querySelector("#flag").onclick = (e) => {
      mode = !mode;
      e.target.textContent = "Flag mode · " + (mode ? "On" : "Off");
    };
    b.querySelector("#reset").onclick = mines;
    function show(i, flag = false) {
      if (over || revealed.has(i)) return;
      let el = board.children[i];
      if (flag) {
        if (flags.has(i)) {
          flags.delete(i);
          el.textContent = "";
        } else {
          flags.add(i);
          el.textContent = "⚑";
        }
        return;
      }
      if (flags.has(i)) return;
      while (bombs.size < 10) {
        let j = Math.floor(Math.random() * 64);
        if (j !== i && !around(i).includes(j)) bombs.add(j);
      }
      if (bombs.has(i)) {
        over = true;
        b.querySelector(".tip").textContent = "Mine hit. Try again!";
        bombs.forEach((j) => (board.children[j].textContent = "✹"));
        return;
      }
      revealed.add(i);
      el.disabled = true;
      let near = around(i),
        n = near.filter((j) => bombs.has(j)).length;
      if (n) el.textContent = n;
      else near.forEach((j) => show(j));
      if (revealed.size === 54) {
        over = true;
        b.querySelector(".tip").textContent = "All clear!";
        badge("Clear skies");
      }
    }
    for (let i = 0; i < 64; i++) {
      let el = document.createElement("button");
      el.setAttribute("aria-label", "Tile " + (i + 1));
      el.onclick = () => show(i, mode);
      el.oncontextmenu = (e) => {
        e.preventDefault();
        show(i, true);
      };
      board.append(el);
    }
  }
  home();
}
