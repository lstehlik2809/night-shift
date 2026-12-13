# Night Shift

[Play Night Shift](https://lstehlik2809.github.io/night-shift/) · [Invite your colleagues](INVITATION.md) · [Research and production notes](MAKING-OF.md)

Eight names have disappeared from a railway roster. The station director wants to approve a night bonus. The gate to the platform has just locked and the last train leaves at midnight. You have one shift as Northline’s People Analytics partner to work out what to tell her.

![A yellow train waits at a rainy platform at night](assets/platform.webp)

A free point-and-click escape room. Allow 10–15 minutes for a first playthrough. No account, technical background or installation required. All organizations, workers, records and outcomes in the story are fictional.

## Play in your language

[English](https://lstehlik2809.github.io/night-shift/) · [Français](https://lstehlik2809.github.io/night-shift/?lang=fr) · [Deutsch](https://lstehlik2809.github.io/night-shift/?lang=de) · [Español](https://lstehlik2809.github.io/night-shift/?lang=es) · [Čeština](https://lstehlik2809.github.io/night-shift/?lang=cs)

The main link opens in English. Use the globe in the top right to switch languages on the title screen, in the office or after the game. Close an open panel first. Switching keeps your progress. The URL remembers your choice on reload. **Share game** copies a link in the current language and offers a translated invitation and facilitator guide. You can play in one language and switch to another for the printable case debrief.

## Inside the case

Play the same case on a phone or desktop. Tap two records on the **Evidence desk** to see how they fit together. Records can send one extra file before midnight. Choose the file that would help you decide. Jo can cite it if it bears on the call. At the gate, compare four uses of a £24,000 fund and choose the sentence you will sign for Finance.

At the start and again before committing, you can estimate how likely it is that low pay was the main reason most of the eight left nights. The debrief puts your estimates side by side. What would you expect to see if the real problem were shift times? A clue can fit both explanations.

At the terminal both depots show early and late notice side by side. Change one slot in either column. Compare the effect in groups of ten and thirty, then try the separate simulation. Both activities are optional.

Select **30 days later** to see how Monday went. The case debrief retraces Jo’s decision with the evidence you found, the wording you signed and the question you faced on the call. **Another possible future** shows how the same decision could play out differently.

Expand a question in the debrief for a worked example in your language. Each example links to further reading in English in a new tab. Your place in the case stays open. After you make a prediction, the shuffle results also explain how to interpret the p-value.

Luděk Stehlík set the brief and used ChatGPT Astra 6.3 as the main model to create the game. Claude Opus 5.5 and Gemini Neon provided reviews during development.

## Facilitator guide

**Before the meeting**

Send the [game link](https://lstehlik2809.github.io/night-shift/) to the group. For a company-wide event, invite people to play on their own or in small groups. Each browser has an independent game. To play together, nominate one person to share their screen and operate the controls.

**In the room**

Have one person speak for the station director and another for the night crew. Ask everyone to vote privately on the bonus before you open the records. Save one group prediction in the game. Give different players control of each object. When someone spots a number that looks persuasive, ask what it measures and who could be missing. The clock moves with discoveries. You can stop to talk.

**At the gate**

Compare the handover draft with the evidence. Ask each person which number they would sign off on. Can you justify your recommendation with just two notebook entries? Let a volunteer make the case in 30 seconds. Give the crew representative a chance to challenge it.

**After the train leaves**

Select **30 days later**. Compare your first instinct with your final call. Choose **Reopen the case** or **Try another ending** to explore alternatives. Open **Case debrief** to discuss the evidence. Use **Print debrief** for a two-part handout on paper or as a PDF. Allow another five to ten minutes.

- Which assumption did you change your mind about? What changed it?
- When did the director and the crew need different information?
- Pick a metric your team already uses. What decision does it support? Whose perspective could change that decision?
- Agree on one practical check, a person to run it and a date to review the result. Keep personal employee information out of the discussion.

For large groups, collect one proposed check from each group. The game has no scoreboard and sends no individual results to the facilitator.

## Controls

Use a pointer or touch, or move with Tab and activate with Enter. Escape closes a panel. Gold markers identify objects. Phones show an icon for each one. A flashing exclamation mark signals a follow-up. The keypad accepts number keys. Backspace removes one digit and Delete clears the code. Press Enter after typing the code or choose **File report**. The notebook becomes the **Evidence desk** after two investigations. It keeps your findings and can open each object directly. Use **Hint** for progressively more help. Sound starts off. Use the speaker button to hear rain at the station, passing trains and feedback as you play. Sound pauses when you switch tabs. The animation respects reduced-motion preferences.

**Restart game** in the menu clears the current case. A shared link has no state in it. On a shared computer, reset before the next player. If browser storage is disabled the current session still works.

**Optional exercise**

After the dispatch terminal, choose **What if one slot changed?** and change one shift. Select the same button to undo or the other column to switch the experiment. Then choose **Shuffle the vacancies**. Keep the same seven vacancies at Harbor and thirteen at Hill. Imagine each slot in its depot has an equal chance of being vacant. Choose a range to predict how many of 100 shuffles will show an average gap of at least ten percentage points in either direction. Your choice starts the simulation. Compare your guess with the first 100 results. Additional shuffles update the running total. Which features of real shifts would make that assumption hard to defend?

## Running and maintaining the game

The GitHub Pages site serves the root of `main` directly. No build step, dependencies, API keys, paid inference, database or server process. To test a copy, run `python3 -m http.server 3000` from the repository root and visit http://localhost:3000/.

- `index.html` sets up the screen, social preview and local assets.
- `game.js` contains the case, scripts, hint ladders, keyboard controls, local saves, canvas rain and Web Audio.
- `desk.js` handles paired records, the archive, the records request, belief estimates, budgets and wording.
- `terminal.js` defines the depot data shared by the puzzle and the optional experiments.
- `debrief.js` connects each finding to the signed decision, the objections on the call and the follow-up.
- `locales/` contains the English text and four AI-assisted translations. These scripts load with the page. There is no translation service at runtime. Keep message keys and placeholders consistent across languages.
- `style.css` handles layout, interaction states and the printable debrief.
- `assets/` contains the scenes, a lightweight social image, custom SVG title and icon, Barlow and IBM Plex Mono with their licenses.

When moving to another host, update the share URL and repository link in `game.js` and the social image URL in `index.html`. Check the [test instructions](tests/README.md) after changing a puzzle.
