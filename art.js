// Hand-drawn sprites on a 24-unit grid.
const art = {
  Board:
    "2 5 20 16 #9c5935;3 4 18 16 #e7a869;4 5 16 14 #9e5841;5 6 6 6 #fff5bf;13 10 6 8 #ffe2f8;8 5 2 2 #ff4867;15 9 2 2 #69f7df;7 15 4 2 #ffb571;11 13 3 1 #ffb571",
  Ticket:
    "1 5 22 14 #e57349;2 4 20 14 #ffba63;2 5 20 2 #ffe6a0;2 15 20 2 #ffdc84;15 4 1 3 #8f493d;15 8 1 3 #8f493d;15 12 1 3 #8f493d;15 16 1 3 #8f493d;4 8 9 2 #9c4640;4 12 6 1 #9c4640;18 9 2 5 #9c4640",
  Lantern:
    "9 1 6 4 #abb1db;10 2 4 2 #15142c;5 6 14 3 #90a9d9;7 4 10 2 #bfc9ea;6 9 12 10 #55547e;8 9 8 9 #ff922b;9 10 6 7 #ffd43f;11 10 2 7 #ffffba;5 18 14 3 #97b1e2;7 21 10 1 #55547e",
  Bloom:
    "11 12 2 10 #4fb486;6 16 5 2 #76eaac;8 18 4 2 #4fb486;13 15 5 2 #76eaac;13 17 3 2 #4fb486;9 2 6 13 #a94383;5 6 14 6 #ff74ae;9 1 6 13 #ff7cb6;10 1 4 2 #ffd3ea;5 6 2 4 #ffd3ea;9 6 6 5 #ffdf72;10 6 3 2 #fff5ab",

  Terminal:
    "1 3 22 18 #9896c1;2 4 20 16 #494969;2 4 20 1 #e9e3ff;3 6 18 13 #101029;5 8 2 2 #63ffbe;7 10 2 2 #63ffbe;9 12 2 1 #63ffbe;7 13 2 2 #63ffbe;5 15 2 2 #63ffbe;12 15 6 2 #63ffbe",
  Files:
    "1 4 9 16 #5187de;2 3 7 1 #a1e5ff;2 5 20 15 #5187de;3 7 18 4 #ebeaff;1 9 22 11 #549aff;2 8 20 10 #7dceff;2 8 20 1 #c1f6ff;2 18 20 1 #61b5ff;2 20 20 1 #3151bd",
  Missions:
    "3 4 18 17 #a06628;4 3 16 19 #e6a24f;5 5 14 15 #ffe7a9;6 6 12 13 #fff2d7;8 3 8 3 #656288;10 1 4 4 #b6acce;9 10 2 2 #ae6030;11 8 2 7 #ff624c;11 16 2 2 #ff624c",
  Mail: "1 6 22 13 #e9649e;2 5 20 15 #fa86b3;2 6 20 12 #ffa7cf;2 6 20 2 #fff1fa;4 8 16 2 #ce528d;6 10 12 2 #ce528d;8 12 8 2 #ce528d;10 14 4 1 #ce528d;4 7 16 1 #ffe2f9;6 8 12 2 #ffd5ec;8 10 8 2 #ffcee9;10 12 4 1 #ffcee9;2 17 2 1 #fff;4 16 2 1 #fff;6 15 2 1 #fff;16 15 2 1 #fff;18 16 2 1 #fff;20 17 2 1 #fff",
  Arcade:
    "11 2 2 5 #9f99c9;12 2 5 1 #ccc1f6;4 6 16 11 #8259d6;2 8 20 10 #8259d6;1 11 6 9 #7952c4;17 11 6 9 #7952c4;2 19 4 2 #7952c4;18 19 4 2 #7952c4;4 6 16 9 #c69bff;3 7 18 9 #c69bff;2 10 5 8 #b686ff;17 10 5 8 #b686ff;5 6 14 1 #f5dfff;6 9 2 6 #272443;4 11 6 2 #272443;15 12 2 2 #ff437d;18 9 2 2 #40fabb;11 14 2 1 #655598",
  Code: "4 2 13 20 #6498c8;5 1 11 20 #c2f6ff;16 3 2 18 #c2f6ff;18 5 2 16 #c2f6ff;15 2 1 5 #589ace;16 6 4 1 #589ace;8 10 2 2 #2868a6;6 12 2 2 #2868a6;8 14 2 2 #2868a6;14 10 2 2 #2868a6;16 12 2 2 #2868a6;14 14 2 2 #2868a6;12 9 1 4 #2c81af;11 13 1 4 #2c81af",
  Store:
    "7 3 10 5 #fff4b4;9 5 6 3 #171329;3 7 18 14 #eb7734;4 7 16 12 #ffb449;4 7 16 2 #ffde80;7 9 2 2 #995033;15 9 2 2 #995033;11 11 2 7 white;9 13 6 3 white",
  Settings:
    "9 1 6 22 #9796bd;1 9 22 6 #aaaaca;4 4 16 16 #c7c6e7;6 3 12 18 #aeafd3;3 6 18 12 #aeafd3;7 5 10 1 #edebff;5 7 1 8 #edebff;8 9 8 6 #55557a;9 8 6 8 #55557a;9 10 6 4 #222439;10 9 4 6 #222439;7 17 10 2 #8582ac",
  Profile:
    "2 4 20 8 #ffb834;4 6 16 4 #362445;4 12 16 2 #f18f2a;6 3 12 12 #ffc344;8 14 8 2 #ffbd31;10 16 4 4 #ffaa35;6 20 12 2 #ffd46c;7 4 2 7 #ffef94;10 4 7 1 #ffe595",
  Notes:
    "3 3 18 18 #efa548;3 3 18 15 #ffea92;3 18 13 3 #ffe889;16 16 3 3 #ffbf58;6 7 12 1 #c19754;6 10 12 1 #c19754;6 13 8 1 #c19754",
  Ghost:
    "7 2 10 1 currentColor;5 3 14 2 currentColor;3 5 18 3 currentColor;2 8 20 12 currentColor;2 20 4 2 currentColor;6 20 2 1 currentColor;10 20 4 2 currentColor;16 20 2 1 currentColor;18 20 4 2 currentColor;7 9 3 5 #11152c;15 9 3 5 #11152c;5 14 3 2 #ff88ba;17 14 3 2 #ff88ba;11 15 3 1 #11152c",
};
function icon(id) {
  return (
    '<svg aria-hidden="true" class="sprite ' +
    id +
    '" viewBox="0 0 24 24" shape-rendering="crispEdges">' +
    art[id]
      .split(";")
      .map((s) => {
        let [x, y, w, h, c] = s.split(" ");
        return (
          '<rect x="' +
          x +
          '" y="' +
          y +
          '" width="' +
          w +
          '" height="' +
          h +
          '" fill="' +
          c +
          '"/>'
        );
      })
      .join("") +
    "</svg>"
  );
}
function wordmark() {
  const letters = [
    [99, 99, 99, 127, 99, 99, 99],
    [0, 0, 62, 3, 63, 99, 63],
    [0, 0, 63, 96, 96, 96, 63],
    [96, 96, 102, 108, 120, 108, 102],
    [0, 0, 62, 99, 127, 96, 62],
    [0, 0, 111, 112, 96, 96, 96],
    [126, 99, 99, 99, 99, 99, 126],
    [0, 0, 62, 99, 127, 96, 62],
    [0, 0, 63, 96, 62, 3, 126],
    [96, 96, 102, 108, 120, 108, 102],
  ];
  let d = "";
  letters.forEach((l, i) =>
    l.forEach((n, y) => {
      for (let x = 0; x < 7; x++)
        if (n & (64 >> x)) d += "M" + (i * 8 + x) + " " + y + "h1v1h-1z";
    }),
  );
  return (
    '<svg class="word" role="img" aria-label="HackerDesk" viewBox="0 0 79 7" shape-rendering="crispEdges"><path fill="currentColor" d="' +
    d +
    '"/></svg>'
  );
}
function line(d) {
  return (
    '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="' +
    d +
    '"/></svg>'
  );
}
