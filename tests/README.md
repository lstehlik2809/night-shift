# Browser smoke test

This is an optional development test. Players do not need Python or Playwright. To run it, install Python Playwright and its Chromium build with `python3 -m pip install playwright` and `python3 -m playwright install chromium`. From the repository root, start the static site as described in the README. In another terminal run `python3 tests/play.py http://localhost:3000/`. To use an installed Chromium, set the CHROMIUM environment variable to its path.

The test opens a fresh browser context, switches screen sizes, checks a clean share link, solves the four investigations, reloads midway, exercises unsuccessful attempts, enters the code, visits every ending and resets. It contains spoilers.
