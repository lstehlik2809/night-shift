# Browser smoke test

This is an optional development test. Players do not need Python or Playwright. To run it, install Python Playwright and its Chromium build with `python3 -m pip install playwright` and `python3 -m playwright install chromium`. From the repository root, start the static site as described in the README. In another terminal run `python3 tests/play.py http://localhost:3000/`. To use an installed Chromium, set the CHROMIUM environment variable to its path.

The test opens a fresh browser context, switches screen sizes, checks a clean share link, solves the four investigations, reloads midway, exercises unsuccessful attempts, enters the code, visits every ending and resets. It contains spoilers.

The suite also covers both orders of the personnel files and board, all three replies to Jo, the shortcut ending and recovery, the optional simulation, all 24 combinations of four plans and two pinned records, stakeholder objections and the 30-day follow-up.

Optional checks use environment variables. Set `AXE_PATH` to an installed axe-core browser bundle to print accessibility findings. Set `CHECK_PDF` to an output PDF path to verify printable content and page count with Poppler’s `pdftotext`. The latter keeps the most recent report at that path. These tools run during testing only.

Run `python3 tests/languages.py http://localhost:3000/` to check the five languages on a small screen. This plays a full case per language, including the simulator, and checks switching during play, saving, sharing, the facilitator guide and fallback to English. Set `CHECK_PDF=1` to check both A4 sheets of each printed debrief with Poppler.

Run `python3 tests/decisions.py http://localhost:3000/` to exercise all 240 baseline combinations of language, plan, evidence pair and final reply with the privacy follow-up. It checks which evidence each objection requires, the original and knowingly incorrect shortcuts, restoration of all four solved records, keyboard submission, regional language links and the one-slot experiment. Set `CHECK_PDF=1` to check that printing the ending produces text.

The language paths check that depot rates use percentages and their differences use the locale’s percentage-point unit. They include choosing and clearing both probability estimates, all four simulation guesses and the first 100 results after additional draws, the optional ledger, all five records requests across languages, all three draft lines, the optional pilot and a check that subsequent edits leave the signed debrief intact. The decision suite tests the two group sizes, switching and undoing changes in both depots.

The decision suite also exercises 300 follow-up paths with optional files, pilot choices, corrections and unanswered objections. It checks that the midnight conversation, the 30-day outcome and the debrief reflect whether the player agreed to track roster changes. It verifies all 88 possible pairs of small-group vacancy counts and checks 25,000 seeded shuffles against the exact probability.

The language suite expands every reading note at 320 pixels and checks the links, target and privacy attributes. The browser test opens one link with a stubbed destination to verify tab isolation and preserved game state without contacting an article provider. It also checks that sound starts off, pauses on a simulated tab switch, resumes on return and respects manual muting.
