# Browser smoke test

This is an optional development test. Players do not need Python or Playwright. To run it, install Python Playwright and its Chromium build with `python3 -m pip install playwright` and `python3 -m playwright install chromium`. From the repository root, start the static site as described in the README. In another terminal run `python3 tests/play.py http://localhost:3000/`. To use an installed Chromium, set the CHROMIUM environment variable to its path.

The test opens a fresh browser context, switches screen sizes, checks a clean share link, solves the four investigations, reloads midway, exercises unsuccessful attempts, enters the code, visits every ending and resets. It contains spoilers.

Version 2.0 also covers both orders of the personnel files and board, all three replies to Jo, the shortcut ending and recovery, the optional simulation, all 24 combinations of four plans and two pinned records, the six objections and the 30-day follow-up.

Optional checks use environment variables. Set `AXE_PATH` to an installed axe-core browser bundle to print accessibility findings. Set `CHECK_PDF` to an output PDF path to verify printable content and page count with Poppler’s `pdftotext`. The latter keeps the most recent report at that path. These tools run during testing only.

Run `python3 tests/languages.py http://localhost:3000/` to check the five languages on a small screen. This plays a full case per language, including the simulator, and checks switching during play, saving, sharing, the facilitator guide and fallback to English. Set `CHECK_PDF=1` to check each printed debrief on A4 with Poppler.
