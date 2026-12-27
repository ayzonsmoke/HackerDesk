// The interpreter only returns known desktop actions. Keep filenames and echo text intact.
function words(text) {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
function requestText(s) {
  return words(s)
    .replace(
      /^(?:(?:hey|hi|hello|ok|okay|yo|hackerdesk|please|pls|plz|just|kindly|can (?:you|u|i)|could (?:you|u|i)|would you|will you|let me|i want to|i wanna|id like to|i need to|i want|id like|i need|how (?:do|can|should) i|how to) )+/,
      "",
    )
    .replace(/ (?:please|pls|plz|thanks|thank you|for me|now|right now)$/, "")
    .replace(/ for me$/, "");
}
// Require one unambiguous answer, never a substring or a fuzzy match.
function candidate(text) {
  let s = words(text)
    .replace(/^(?:send|submit|guess|answer|reply)(?: to nix)? /, "")
    .replace(
      /^(?:(?:well|called|named|maybe|probably|actually|yes|i think|i believe|i guess|im sure|im guessing|it might be|it could be|it must be|it has to be|it should be|it was|it is|its|is it|could it be|i found|id say|ill go with|the|a|my|her|his|final|mystery|missing|public|train|station|stop|name|word|answer|guess|car|carriage|id|code|number|digits|frequency|dispatcher|witness|towers|signal|is|was|are) )+/,
      "",
    )
    .replace(
      / (?:i think|i guess|right|please|for sure|station|stop|is missing|is the missing stop|is the missing station|is the answer|is the word|is the car|is her name)$/,
      "",
    )
    .replace(/ station$/, "");
  return s
    .replace(/\bseven\b/g, "7")
    .replace(/\bfour\b/g, "4")
    .replace(/\bone\b/g, "1")
    .replace(/\s/g, "");
}
function storyAnswer(text) {
  let s = words(text)
    .replace(
      /^(?:i choose|choose|pick|im going with|i pick the|lets go with|tune(?: to)?|give the key to|i pick|go with|play the|select) /,
      "",
    )
    .replace(/ mhz$/, "");
  if (data.stage === 8 && data.ally === "mara" && /^a ?b$/.test(s)) return "ab";
  if (data.stage === 11 && s === "11 49 pm") return "2349";
  if (data.stage === 13)
    s = s
      .replace(/recorder/g, "r")
      .replace(/clock/g, "c")
      .replace(/platform/g, "p");
  return candidate(s);
}
function correctAnswer(text) {
  return (
    !!chapters[data.stage] &&
    chapters[data.stage][6].split("|").includes(storyAnswer(text))
  );
}
function needHint(q) {
  return (
    /^(?:(?:give|show|tell|send|offer|get|have) (?:me )?|help me with )?(?:(?:a|an|the|another|small|little|next|current|mission|some) )*(?:hint|hints|clue|clues|help|nudge|tip)(?: me)?(?: with (?:this|the puzzle|the mission))?$/.test(
      q,
    ) ||
    /^(?:im stuck|i am stuck|stuck|im lost|i dont know|i dont get it|i give up|what am i missing|help im stuck|im stuck on (?:this|the) (?:mission|puzzle)|solve (?:this|it|the puzzle|the mission)|whats the answer|what is the answer|any hints|any tips)$/.test(
      q,
    )
  );
}
function missionFeedback(text, c) {
  let q = requestText(text);
  if (needHint(q) || near(q, "hint") || q === "help me") return c[5];
  if (/^(?:show me |show |read |open )?(?:the )?(?:evidence|file|it)$/.test(q))
    return c[4];
  if (/\b(?:or|not|isnt|isnt it|dont|either)\b/.test(q))
    return "Send one guess you want to try.";
  return (
    "No match. " +
    ([
      "Try a station name.",
      "Try one word in time order.",
      "Include the letter and both digits.",
      "Try her first name.",
      "Try three digits from west to east.",
    ][data.stage] || c[5])
  );
}
// One insertion, omission, replacement or adjacent swap.
function near(a, b) {
  if (
    a === b ||
    Math.min(a.length, b.length) < 3 ||
    Math.abs(a.length - b.length) > 1
  )
    return false;
  if (a.length > b.length) return near(b, a);
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] &&
      a[i + 1] === b[i] &&
      a.slice(i + 2) === b.slice(i + 2))
  );
}
const appWords = {
  Terminal: ["terminal", "shell", "console", "command line"],
  Mail: [
    "mail",
    "email",
    "emails",
    "inbox",
    "messages",
    "message",
    "new message",
    "latest message",
    "unread message",
    "new mail",
    "mailbox",
    "ghost signal",
  ],
  Files: ["files", "file manager", "file explorer", "folders", "documents"],
  Code: ["code", "code editor", "editor", "coding", "ide"],
  Store: ["store", "app store", "shop", "apps store"],
  Arcade: ["games", "game", "arcade", "a game", "video games"],
  Settings: [
    "settings",
    "preferences",
    "options",
    "wallpaper",
    "background",
    "theme",
    "themes",
    "customization",
    "sound settings",
  ],
  Missions: [
    "missions",
    "mission log",
    "quests",
    "mission board",
    "tasks",
    "objectives",
  ],
  Profile: ["achievements", "profile", "badges", "stats"],
  Notes: ["notes", "notepad"],
  Ghost: ["ghost", "pet", "companion"],
};
function findApp(q) {
  let ids = Object.keys(appWords);
  let exact = ids.find((id) => appWords[id].includes(q));
  if (exact) return exact;
  let similar = ids.filter((id) =>
    appWords[id].some((alias) => near(q, alias)),
  );
  return similar.length === 1 ? similar[0] : null;
}
function readVirtualFile(arg) {
  let list = files(),
    name = arg
      .trim()
      .replace(/^["']|["']$/g, "")
      .toLowerCase();
  let exact = list.find((f) => f.name.toLowerCase() === name);
  if (exact) return exact.text;
  let q = words(name)
    .replace(/^the /, "")
    .replace(/ (?:file|please|pls|for me)$/, "");
  let matches = list.filter((f) =>
    [f.name, f.name.split("/").pop()].some((n) =>
      [words(n), words(n.replace(/\.[^.]+$/, ""))].includes(q),
    ),
  );
  if (matches.length === 1) return matches[0].text;
  if (matches.length > 1)
    return "Which file? " + matches.map((f) => f.name).join(" · ");
  let close = list.filter(
    (f) =>
      near(q, words(f.name)) || near(q, words(f.name.replace(/\.[^.]+$/, ""))),
  );
  return close.length === 1
    ? "Did you mean “cat " + close[0].name + "”?"
    : "File not found. Try “list my files”.";
}
function interpret(raw, chapter) {
  let q = requestText(raw),
    reply = (t) => ["say", t];
  if (
    chapter &&
    /^(?:ask|talk to|speak to|interview)(?: nix| mara| etta| the sender| unknown)?$/.test(
      q,
    )
  ) {
    const [question, answer] = interviews[data.stage];
    const person = sender(data.stage);
    if (
      / (?:nix|mara|etta|unknown)$/.test(q) &&
      !q.endsWith(person.toLowerCase())
    )
      return reply(person + " is on the line. Try ‘ask’.");
    return reply("You › " + question + "\n" + person + " › " + answer);
  }
  if (/^(?:recap|case notes|story so far)$/.test(q))
    return reply(
      chapters
        .slice(0, data.stage)
        .map(
          (t, i) =>
            t[0] +
            " · " +
            (i === 7 ? data.ally : i === 14 ? data.finale : t[6]),
        )
        .join("\n") || "Open Mail to start the case.",
    );
  if (
    /^(?:(?:open|show|show me|go to|check|view) )?(?:the |my )?(?:caseboard|case board|story map|map|mission map)$/.test(
      q,
    )
  )
    return ["board", "route"];
  if (
    /^(?:(?:open|show|show me|play|go to|check|view) )?(?:the )?(?:lost and found|lost found|side cases?|side quests?|bonus|bonus cases?|extra missions?|side missions?)$/.test(
      q,
    )
  )
    return ["board", "lost"];
  let explicit = raw.match(
    /^(cat|echo|send|submit|guess|answer|reply)(?:\s+([\s\S]*))?$/i,
  );
  if (explicit) {
    let verb = explicit[1].toLowerCase();
    return [
      verb === "echo" || verb === "cat" ? verb : "send",
      explicit[2] || "",
    ];
  }
  if (correctAnswer(raw)) return ["send", raw];
  if (
    /^(?:hello|hi|hey|yo|sup|hi there|hey there|hello there|good (morning|afternoon|evening)|whats up|how are you|how are you doing|hi hackerdesk)$/.test(
      words(raw),
    )
  )
    return reply(
      chapter
        ? "Hey, operator. We’re on “" +
            chapter[0] +
            "”. Ask “what do I do next?” or “show me the evidence”."
        : "Hey, operator. The case is closed. Want to play Snake?",
    );
  if (/^(?:thank you|thanks|ty|thx|cheers|thanks a lot)$/.test(words(raw)))
    return reply("Anytime, operator.");
  if (
    /^(?:help|help me|commands|commands list|list commands|what can (you|i) do|what commands (are there|can i use)|what is this|how to play|play|how does this work|what can you do for me|show me (?:the )?commands)$/.test(
      q,
    ) ||
    near(q, "help")
  )
    return ["help"];
  if (needHint(q) || near(q, "hint")) return ["hint"];
  if (
    /^(?:who am i|whoami|my (?:xp|level|progress|score)|how (?:much xp|many points) do i have|how am i doing|status|progress|what(?:s| is) my (?:level|xp|progress|score))$/.test(
      q,
    )
  )
    return ["whoami"];
  if (/^(?:who are you|what is hackerdesk|whats hackerdesk)$/.test(q))
    return reply(
      "I’m HackerDesk, your local desktop for the Iris case. I can read your virtual files, open apps and help with clues. Try “help”.",
    );
  if (/^(?:who is nix|whos nix|tell me about nix)$/.test(q))
    return reply(
      "Nix was on the train the city says never ran. Check Mail for their messages.",
    );
  if (
    /^(?:what (?:do i do|should i do|do we do|now|am i supposed to do)(?: next)?|what to do|tell me what to do|where (?:do i start|to start|am i)|what should i do first|what am i looking for|what file (?:should|do) i (?:read|open)|what is my next step|whats my next step|start(?: game| mission| the mission)?|get started|next|whats next|what is next|continue|resume|(?:show me |tell me |what is |whats |view |read |start |continue |give me )?(?:my |the |our )?(?:current |next |first |active )?(?:mission|objective|quest|task|goal|case|assignment))$/.test(
      q,
    )
  )
    return ["mission"];
  if (
    /^(?:ls|dir|list|(?:show|list|display|see|view|what are|what|which)(?: me)?(?: all)?(?: my| the| available)? files(?: are there| do i have| are available)?|whats in (?:my |the )?files)$/.test(
      q,
    )
  )
    return ["ls"];
  if (
    /^(?:(?:show|show me|read|open|inspect|check|view|look at|cat|whats in|what is in) )?(?:(?:the|my|current|mission|first|next) )*(?:evidence|evidence file|clue file|it|that file|the file|file|timetable|schedule)$/.test(
      q,
    )
  )
    return reply(chapter ? chapter[3] + "\n" + chapter[4] : ending);
  if (
    /^(?:time|date|what time is it|whats the time|what is the time|todays date|what day is it)$/.test(
      q,
    )
  )
    return ["date"];
  if (/^(?:clear|cls|clear (?:the )?(?:screen|terminal|console))$/.test(q))
    return ["clear"];
  if (/^(?:boo|ghost|midnight|rain)$/.test(q)) return [q];
  if (
    /^(?:make it rain|start rain|turn (?:on rain|rain on)|stop (?:the )?rain|turn (?:off rain|rain off))$/.test(
      q,
    )
  ) {
    let on = !/\b(stop|off)\b/.test(q);
    return !!$("#rain") === on
      ? reply(on ? "It’s already raining." : "The rain has stopped.")
      : ["rain"];
  }
  let target = q
    .replace(
      /^(?:(?:open|opne|opn|launch|run|start|show|view|read|check|access|go to|take me to|bring up|switch to|play|change|customize|see|find|where is|wheres|look at|whats in|what is in|pull up|let s play|lets play|load|visit)(?: me)? )?/,
      "",
    )
    .replace(/^(?:my |the |a |an )/, "");
  if (
    target === "snake" ||
    target === "minesweeper" ||
    target === "mine sweeper"
  )
    return ["play", target === "snake" ? "snake" : "mines"];
  if (target === "mission" && q !== target) return ["open", "Missions"];
  if (/^(?:apps|applications|list apps|available apps)$/.test(target))
    return reply(available().map(title).join(" · "));
  // Prefer a named file over fuzzy app matching, e.g. "read notes.txt".
  const namedFile = raw.match(
    /^(?:read|open|view|show|inspect)(?: me)?\s+(.+)$/i,
  );
  if (
    namedFile &&
    files().some((f) => f.name.toLowerCase() === namedFile[1].toLowerCase())
  )
    return ["cat", namedFile[1]];
  let app = findApp(target);
  if (app)
    return available().includes(app)
      ? ["open", app]
      : reply(title(app) + " isn’t installed. Try “open the app store”.");
  if (
    /^(?:open|read|show|view|inspect|check|cat|display|whats in|what is in) /.test(
      q,
    ) ||
    files().some((f) => words(f.name) === q)
  )
    return ["cat", target.replace(/^display /, "").replace(/^file /, "")];
  if (
    /^(?:i think|i guess|the answer|my answer|it is|its|is it|submit|send|guess|answer) /.test(
      q,
    )
  )
    return ["send", q];
  return reply(
    "I’m not sure what you mean. Try “open my inbox”, “show my files”" +
      (chapter ? " or “give me a hint”." : " or “play Snake”."),
  );
}
