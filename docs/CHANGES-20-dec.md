# Change 20 Dec: rounded tables and shorter problem list
Files changed: styles.css (end of file), review.js (list B), DA101-v2.html (rebuilt). Backup: ../DA101-v2-backup-rounded-2026-12-20/. No data, rule or test changed.

## Tables
Both tables now have 14 px rounded corners and a soft ring like the cards. The wrapper cannot clip (header tooltips need overflow visible), so the corner cells are rounded.

## Review guide: 22 problems -> 17 items in 5 groups
No problem was deleted. Merged items (all decision numbers kept):
- "Gone quiet" + "Always low online" -> "Low activity".
- "Amara joined late" + "Aleksandra's midterm excused" + "Early hand-ins, not due yet" -> "Not missing, even if it looks so".
- "Odd scores" + "Practice set has no row" -> "Odd scores".
- "Teacher cannot say flag is wrong" + "...and why" -> one item (the reason note is still marked "not built").
Groups: 1 brief (3), 2 kinds of falling behind (4), 3 research (3), 4 messy data: people and dates (4), 5 messy data: scores and grading (3).
Each "why" is now one or two short lines. Some detail was cut from the screen text (it stays in the log). Marks (from brief / our assumption) kept.

# Change 20 Dec (later): same action for all students who need help now
Our assumption (the person asked for it): every student with Urgent or High priority gets the same action box: title "Contact <name> today", main button "Email <name>", second button "Email TA". The lab date no longer changes the button. Only the "why" line is student-specific (from the data). Ungraded work is one extra fact in the "why" line.
Files changed: logic.js (plan()), review.js (one line), README.md (one line), test/logic.test.js (S013 and S032 now "student"; new test: all urgent students share one kind; 16 tests pass), DA101-v2.html (rebuilt). Backup: ../DA101-v2-backup-urgent-2026-12-20/. Watch case (Milica) and the non-urgent rules are unchanged. app.js not changed. No data changed. Browser check not run (Playwright not checked).

# Change 20 Dec (check fixes): review guide texts and notes
Files changed: review.js, README.md, DA101-v2.html (rebuilt). Backup: ../DA101-v2-backup-guide-2026-12-20/. No data, rule, logic or app.js change. 16 tests pass. Browser test not run (Playwright is not installed here).
- "10 days" -> "9 days" (A2 due 18 Oct 23:59, data 28 Oct 10:00).
- Urgency text: "exam" -> "exam or project"; Urgent and High both in Act now.
- Item "Numbers, but no action": now says all Act now students get the same box (our assumption), lab date does not change the button. Highlight looks for "Next step" (was "Suggested action", which never matched).
- Item "not missing": the guide now names "not joined", "early", "excused", "—".
- Item "low activity": mentions the screen name "Consistently low activity".
- 15-minute goal: "we did not measure the time". Guide footer and README: not proved = 15-minute goal and last-term claim; TA notes for Nour and Ivan are demo text.
Not fixed (small): the record window shows "—" for Nemanja's rows after he left; the table says "left".

# Change 20 Dec (guide v2): guide follows the research overview list
Files changed: review.js (list B), DA101-v2.html (rebuilt). Backup: ../DA101-v2-backup-guide2-2026-12-20/. No data, logic or app.js change. 16 tests pass. Browser test not run.
Groups now 3 + 4 + 3 + 3 + 4 = 17 (before: 3 + 4 + 3 + 4 + 3). Same names and order as the overview.
- Group 2: "Gone quiet" and "Always low online" are two items again (before: one merged item "Low activity"). The item "How urgent is it?" is removed; its rule is now in item 1 (checking takes an hour).
- Group 3 order: no reason in words; no action; cannot correct a flag (now also "works with no setup").
- Group 4: "left" and "joined late" are one item; the "not missing" item moved to group 5. Group 5 first two items: odd scores; excused / not due / practice.

# Change 20 Dec (guide v3): groups are closed sections
Files changed: review.js, styles.css (end), DA101-v2.html (rebuilt). Backup: ../DA101-v2-backup-guide3-2026-12-20/. The guide list shows 5 closed group buttons with a count, e.g. "Messy data: scores and grading (4)". Click opens or closes. Opening an item opens its group. Names, order and texts unchanged. 16 tests pass; browser test not run (not seen on screen).

# Change 20 Dec (research in the app, README, PROCESS): Research menu
Files changed: research.js (new), review.js, index.html, build.js, styles.css (end), README.md, PROCESS.md, DA101-v2.html (rebuilt). Backup: ../DA101-v2-backup-research-2026-12-20/. No data, rule, logic or app.js change. 16 tests pass. Browser test not run; the new menu was not looked at on a real screen.
- New button "Research" next to "Review guide" (and "Open Research" inside the guide). It opens the 7 research tabs in a full-screen window. Close with the button or Esc. Works offline (text is inside research.js).
- Research text updated to the real app: same box for Nour, Ivan, Daniel and Lea (Contact [name] today, Email student, Email TA); no extension; facts only; no reason per unflagged student (only "No flag" filter); no screen for weeks 9 to 14; "Mark as wrong / Mark as right" and Undo; reason note not built; "10 days" -> 9 days; "{b}" and "{x}" leftovers removed.
- Each of the 17 problems has a mark from CHECK-PROBLEMS-20-dec.md: 13 Solved, 3 Partly solved (checking takes an hour, correct a flag, week 8 and later), 1 Not solved (last term).
- README.md and PROCESS.md rewritten in short, easy English.
