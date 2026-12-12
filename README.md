# Night Shift

[Play Night Shift](https://lstehlik2809.github.io/night-shift/) · [Invite your colleagues](INVITATION.md) · [Research and production notes](MAKING-OF.md)

Eight names have disappeared from a railway roster. The station director wants to approve a night bonus. The office door has just locked and the last train leaves at midnight. You have one shift as Northline’s People Analytics partner to work out what to tell her.

![A yellow train waits at a rainy platform at night](assets/platform.webp)

A free English-language point-and-click escape room. Allow 10–15 minutes for a first playthrough. No account, technical background or installation required. All organizations, workers, records and outcomes in the story are fictional.

## Facilitator guide

**Before the meeting**  
Send the [game link](https://lstehlik2809.github.io/night-shift/) to the group. For a company-wide event, invite people to play on their own or in small groups. Each browser has an independent game. To play together, nominate one person to share their screen and operate the controls.

**In the room**  
Have one person speak for the station director and another for the night crew. Ask each for a prediction after the opening message. Give different players control of each object. When someone spots a number that looks persuasive, ask what it measures and who could be missing. The clock moves with discoveries. You can stop to talk.

**At the door**  
Have everyone pick an action privately, then compare votes. Ask a volunteer to deliver a 30-second recommendation to Jo in plain language. Ask the crew representative what they would need to trust it. Choose an ending together and use **Try another ending** to compare consequences.

**After the train leaves**  
Open **Team debrief** to discuss the evidence. Use **Print debrief** for paper or a PDF. Allow another five to ten minutes.

- Which assumption did you change your mind about? What changed it?
- When did the director and the crew need different information?
- Pick a metric your team already uses. What decision does it support? Whose perspective could change that decision?
- Agree on one practical check, a person to run it and a date to review the result. Keep personal employee information out of the discussion.

For large groups, collect one proposed check from each group. The game has no scoreboard and sends no individual results to the facilitator.

## Controls

Use a pointer or touch, or move with Tab and activate with Enter. Escape closes a panel. Look for the four object markers and the lock. The notebook keeps your findings and can open each object directly. Use **Hint** for progressively more help. Sound is optional. The animation respects reduced-motion preferences.

The menu lets you restart and clear your saved game. A shared link has no state in it. On a shared computer, reset before the next player. If browser storage is disabled the current session still works.

## Running and maintaining the game

The GitHub Pages site serves the root of `main` directly. No build step, dependencies, API keys, paid inference, database or server process. To test a copy, run `python3 -m http.server 3000` from the repository root and visit http://localhost:3000/.

- `index.html` sets up the screen, social preview and local assets.
- `game.js` contains the case, scripts, hint ladders, keyboard controls, local saves, canvas rain and Web Audio.
- `style.css` handles layout, interaction states and the printable debrief.
- `assets/` contains the scenes, custom SVG title and icon, Barlow and IBM Plex Mono with their licenses.

When moving to another host, update the share URL and repository link in `game.js` and the social image URL in `index.html`. Check the [test instructions](tests/README.md) after changing a puzzle.
