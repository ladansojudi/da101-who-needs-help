# Notes for PROCESS.md (repo build)

Raw notes only. PROCESS.md is written in step 12.

## Tools used
- Claude Code (AI) made this repo from the prototype v4 files, the course data and the decision log.
- git, Node.js built-in test runner, Python local server, a built-in browser.

## What was changed compared with prototype v4
- One built HTML file was split into index.html, styles.css, logic.js, app.js.
- "How urgent" and "list order" rules moved from app.js to logic.js, so they can be tested.
- Removed a search description tag that only the published preview page used.
- Added comments that say "from brief" or "our assumption".
- The missing build.py was not needed, because there is no build step now.

## What was checked
- 10 tests in test/logic.test.js. All passed on the first run.
- Old page and new page side by side in a browser: 44 steps (pages, emails, Send, Undo,
  "mark as wrong"). The page content was the same in every step. No console errors.

## Not checked
- Keyboard use and screen reader were not tested again here.
- The files came from the project library. They were not compared with the published preview page.
- A teacher did not test this.

## Where the AI was wrong
- No wrong result found in this step. The tests were written by the same AI that read the code,
  so they can share its misunderstandings.

## Limits
- Double-clicking index.html does not work: browsers block reading course.json from a file.
  A one-line local server is needed. We kept course.json as the only source of data.
- Commits were made at the end of this session, after the files were ready and checked.

## Data
- course.json is not edited. The page decides how to read odd cases; see the decision log.
- The brief PDF is not in the repo on purpose.

## UI restyle (19 Dec)
- Person asked: "professional, not slop, mostly Apple colour palette and style".
- Only looks changed: colours, font, corners, shadows, buttons. No change to rules, text or clicks.
- Apple system font (falls back to Helvetica/system). Removed the Google Fonts link (one less outside call).
- Apple greys (#1d1d1f, #6e6e73, #f5f5f7), Apple web blue #0071e3, darker red/orange/green for text so it stays readable.
- Checked in browser: main page, email panel, All students, To do. No console errors. Tests still 10 of 10.
- Not checked: colour contrast with a tool, keyboard focus on every element.
