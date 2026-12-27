# HackerDesk

**[Play HackerDesk in your browser →](https://ayzonsmoke.github.io/HackerDesk/)**

A train that never ran. A station missing from every map. One unread message from someone who was there.

![HackerDesk with the terminal open over a moonlit pixel city](preview.webp)

## Pick up the signal

Open **Ghost Signal** in Mail, then choose **View missions**. Read the evidence and send your answer. Each of the 15 missions adds an evidence file. Use the puzzle controls or type your answer. Returning players who finished the original story can continue from mission six in the same browser.

Prefer a keyboard? Type `mission`, then `ls` and `cat trains.txt`. Use `send <answer>` to reply or `hint` for a nudge. Up and down recall commands. Try clicking the ghost.

## Follow the night shift

- **Act I · The Iris Files** — Find the missing station, reconstruct the radio call and put a train back on the map.
- **Act II · The Night Shift** — Tune a receiver, trace the passage under the clock and decide who gets the only spare key. Your ally changes the next puzzle.
- **Act III · The Memory Line** — Rescue an archive, test a timeline and decide who gets the microphone.

Use **Ask** in Missions or type `ask` in Terminal to hear from the person on the line. Type `recap` for solved clues. After the finale, open **Play another route** in Missions to revisit either decision. Both endings count toward your collection. Replays keep your XP and personal files without awarding duplicate XP.

## Visit the Caseboard

Open **Caseboard** in the top bar or type **map**. Review solved clues, read earlier messages and resume the active mission. Your latest puzzle selections and typed answer survive a reload in the same browser. Undo steps back through changes, and Reset puzzle clears just the current attempt.

**Lost & Found** opens three optional cases after missions 1, 5 and 15. Repair a torn transfer, light the signal box and plant the rooftop garden. Each pays 25 XP once. Finish all three to read a bonus scene that reflects your ending. Type **side quests** to jump there.

## Talk to the terminal

Try **“What's next?”**, **“Can you open my inbox?”**, **“Show me the evidence”**, **“I'm stuck”** or **“Let's play Snake”**. You can also type a guess directly or use a sentence like “I think the missing station is …” in either the terminal or the mission form.

HackerDesk uses local rules for English requests. It recognizes common aliases and small app name typos. It checks puzzle answers more strictly, so a near miss won't finish a chapter. No chat service or API key is needed.

## Explore after midnight

- Drag a title bar to move a window. Double-click to maximize, or press Escape to minimize. Click its dock icon to bring it back.
- Save personal text files. Give a file a name like `ideas/notes.txt` to put it in a folder.
- Try HTML, CSS and JavaScript in Code Editor. Press Run to preview your own code in a sandboxed frame.
- Play Snake with the arrow keys or touch controls. In Minesweeper, use Flag mode or right-click to mark mines.
- Collect nine achievements, install Notes, and earn 100 XP to adopt Ghost. Try rain with a different wallpaper in Settings.

## Run locally

Download the repository and open `index.html`. No build step or backend is required. For consistent storage across visits, serve this directory with `python -m http.server 8000` and open [localhost](http://localhost:8000).

The terminal only understands fictional desktop commands. Virtual files, progress, settings and code drafts stay in this browser's local storage. Clearing site data resets them. The code preview runs local JavaScript with external resources restricted. Only run code you trust.

## Credits

Original pixel sprites and wordmark drawn in code. City wallpaper generated with OpenAI image generation. IBM Plex Mono is distributed under the [SIL Open Font License](FONT-LICENSE.txt).

