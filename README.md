# DA101 | Who needs help this week?

A small web app for a take-home task. The teacher, Mila, has 15 minutes. She wants to know who is falling behind, why, and what to do this week.

All data is made up (course DA101, week 8 of 14, snapshot Wed 28 Oct 2026, 10:00). No real students.

## How to run

1. Double-click **DA101-v2.html**. It opens in your browser. It works offline. No server, no login.
2. Or run from source: `python3 -m http.server 8000`, then open http://localhost:8000.
3. After you change a source file, run `node build.js`. It makes a new DA101-v2.html.
4. Tests: `node --test` (needs Node 18 or newer). 16 tests pass.

## What you see

- **Act now**: 4 students (Nour, Ivan, Daniel, Lea). Each has the same box: "Contact [name] today", a button "Email student" and a button "Email TA". The "why" line shows facts only.
- **To watch**: 1 student (Milica).
- **All students**: 32 in a table. Filters: "No flag" (26) and "Left" (1).
- **Mark as wrong / Mark as right** for each signal, and **Undo**. The priority is calculated again.
- **Quiz 4** is shown as a class problem (21 of 28 graded students under 50%). Not as a student problem.
- **Bell**: 6 Assignment 2 submissions still to grade. These are Mila's task, not missed work.
- Send is a **simulation**. No real message is sent. Choices are saved only in your browser. "Reset demo" clears them.

## Two extra menus (our addition, not part of Mila's screen)

Bottom right there are two buttons.

- **Review guide**: 17 problems in 5 groups. Each one shows the solution, the reason, and what is from the brief or our assumption.
- **Research**: the 7 research pages (brief, role-play, data audit, desk research, test of "falling behind", AI critics). Each problem has a mark: Solved, Partly solved or Not solved. This is our own check in code and data. Not a test with a teacher.

## From the brief, and our assumption

From the brief:
- The question, the 15 minutes, the 3 problems, the actions Mila can take.
- Limits: one flow, no chatbot, no landing page, no login, no real messages.
- The grading rules in data/README.md (best quiz attempt, late penalty already in the score, excused work is not missing, and so on).

Our assumption (no teacher checked these):
- What "falling behind" means. We use 4 signals: gone quiet, not handing in, low results, always low online.
- The levels. Urgent: missed exam or project, or missed work plus 2 weeks at 0 minutes. High: 2 kinds of signal. To watch: 1 kind.
- The limit of 50% (it is the pass mark in the data, but using it as a limit is our choice).
- Quiz 4 rule: more than half under 50%, with at least 10 graded students.
- The same box for every student in "Act now". Only the "why" line changes.
- Show facts only. The app does not guess why a student is behind.
- The top tabs Home, Assignments, Grades and People are plans only ("not built").

## What we could not do (please read)

- **No real teacher or student** was asked. We do not know a real teacher, so this step was removed.
- **AI critics are not user testing.** Three AI critics (Mila, an interviewer, a design mentor) read our work. They are not real users.
- **The 15-minute goal is not proved.** We never timed a person. A timer test is planned.
- **We cannot show that the 2 students from last term would have been found.** We have no last-term data.
- **TA notes are demo text.** The notes for Nour and Ivan in the side panel are not in course.json.
- **The reason note is not built.** You can mark a flag as wrong or right, but you cannot write why.
- **No screen for weeks 9 to 14.** The data stops in week 8.
- **We did not run the browser test (check.cjs) in the last change.** It needs Playwright. We did not look at the new Research menu on a real screen in a test run.

## Messy data: what we decided

The data is messy on purpose. We did not clean it. Each odd case has a decision and a reason in the log.

- Two students named Ana Jovanović: we always show ID and group.
- Nemanja left on 5 Oct: never flagged. He is in "Left".
- Amara joined on 30 Sep: Quiz 1, Quiz 2 and Assignment 1 say "not joined", not "missing".
- Aleksandra's midterm is excused. It is not missing.
- Priya has 104/100: we show "bonus".
- Late penalty is already in the score. We do not subtract it again.
- Quiz 5, second try lower: the best attempt counts.
- 6 Assignment 2 submissions are not graded after 9 days: Mila's task.
- Week 8 is not finished: rules and chart use weeks 1 to 7.
- Practice set: no grade, never a problem.

## Files

- DA101-v2.html: the whole app in one file.
- index.html, styles.css, app.js, logic.js (the rules), review.js (Review guide), research.js (Research), portraits.js: the source.
- course.json: the data the app reads. data/README.md: the grading policy from the brief.
- test/logic.test.js: the 16 tests.
- PROCESS.md: how we worked with AI. CHANGES-20-dec.md: what changed today.
