# DA101 | Weekly review

A small web app for a take-home task. The teacher, Mila, has 15 minutes. She wants to know who is falling behind, why, and what to do this week.

All data is made up (course DA101, week 8 of 14, snapshot Wed 28 Oct 2026, 10:00). No real students.

**My role:** I led the work: **plan, rules, main design choices and checking the AI**, with AI agents as reviewers (not user testing). The AI wrote drafts and code. Details: PROCESS.md, "My role".

**Student and TA portraits are AI-generated with Codex. They are not real people.**

## How to run

You need Node 20.19 or newer.

```bash
npm install
npm run dev        # work on the app: http://localhost:5173
npm run build      # type check, then one file: dist/index.html (opens offline with a double click)
npm test           # 16 rule tests (Vitest)
npm run test:e2e   # build, then click through the app in Google Chrome
```

The app is built with Vite, React and TypeScript. It was first built in plain JavaScript (git tag `v2-plain-js`) and then rebuilt in React with the same screens and rules.

## What you see

- **Who needs help**: 4 students (Nour, Ivan, Daniel, Lea). Each has the same box: "Contact [name] today", a button "Email student" and a button "Email TA". The "why" line shows facts only.
- **Keep an eye on**: 1 student (Milica).
- **All students**: 32 in a table. Filters: status ("Contact today", "Keep an eye on", "No flag" 26, "Left" 1), "Missing work", "Low results", "Gone quiet", "Waiting for my grade", and group.
- **Mark as wrong / Mark as right** for each signal, and **Undo**. The priority is calculated again.
- **Quiz 4** is shown as a class problem (21 of 28 graded students under 50%). Not as a student problem.
- **Bell**: 6 Assignment 2 submissions still to grade. These are Mila's task, not missed work.
- Send is a **simulation**. No real message is sent. Choices are saved only in your browser. "Reset demo" clears them.

## Extra buttons (our addition, not part of Mila's screen)

Bottom right there are three buttons.

- **Review guide**: 17 problems in 5 groups. Each one shows the solution, the reason, and what is from the brief or our assumption. Each problem has a mark: Solved, Partly solved or Not solved. This is our own check in code and data. Not a test with a teacher.
- **Research**: the 7 research pages (brief, role-play, data audit, desk research, test of "falling behind", AI critics).
- **Reset demo**: clears the simulated actions.

## From the brief, and our assumption

From the brief:
- The question, the 15 minutes, the 3 problems, the actions Mila can take.
- Limits: one flow, no chatbot, no landing page, no login, no real messages.
- The grading rules in src/data/grading-policy.md (best quiz attempt, late penalty already in the score, excused work is not missing, and so on).

Our assumption (no teacher checked these):
- What "falling behind" means. We use 4 signals: gone quiet, not handing in, low results, always low online.
- The levels. Urgent: missed exam or project, or missed work plus 2 weeks at 0 minutes. High: 2 kinds of signal. Keep an eye on: 1 kind.
- The limit of 50% (it is the pass mark in the data, but using it as a limit is our choice).
- Quiz 4 rule: more than half under 50%, with at least 10 graded students.
- The same box for every student in "Who needs help". Only the "why" line changes.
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
- **Not checked by eye:** other browsers than Chrome, a real phone, and a screen reader.

## Messy data: what we decided

The data is messy on purpose. We did not clean it. Each odd case below has a decision and a reason.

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

```
src/
  app/          screen state and actions (store.ts)
  components/   shared parts: header, buttons, avatars, footer, notice
  features/     students (table), panel (drawer), dialogs, plan, review (guide), research
  lib/          logic.ts (the flag rules), model.ts (what screens show), types, format
  data/         course.json (unchanged), grading-policy.md, demo TA notes, portraits list
  styles/       app.css
tests/          unit/ (rules), e2e/ (browser check)
scripts/        colour contrast check
```

PROCESS.md: how we worked with AI.
