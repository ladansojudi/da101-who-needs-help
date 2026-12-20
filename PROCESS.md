# How we worked with AI

Short and honest. Some things were not written down, so some parts are missing. We say where.

## My role

The AI was my assistant. It wrote drafts and code. I led the work.

- **I set the plan and the rules:** the order of the steps, easy English, honesty, and "ask me before the next step".
- **I kept the work tied to the brief:** I asked "did we write it or did the brief give it?" and "is desk research enough?". After that we rewrote the problem and added more research.
- **I approved the rules for the messy data,** each with a decision and a reason.
- **I caught AI mistakes:** reasons that are not in the brief, an example screen with made-up names, and a whole page layout changed when I only asked about the chart.
- **I made the main design choices:** the Apple-style look, the course menu as top tabs, the page names, and the last layout of the extra buttons.
- **I chose what to remove or leave out:** the extra "To do" page in the side list, a progress bar, a note box for wrong flags, and the activity log.
- **I used AI agents as reviewers:** three AI critics in Claude Duet (Mila, an interviewer, a design mentor). I pasted their answers and decided which advice to follow. They are AI critics, **not user testing**.
- **I pushed for a better UX review:** I said the screens were not professional yet, and the AI then checked them with a design skill (visual-critique:critique-ux).

## Start

The first prototype was made with Claude Code. Then we made a second version (V2). It reuses the data and the rules, and it has a new layout. Only a few notes of the first prototype are left. The original chat is not here, so we cannot check long prompts word for word.

## Tools

- **Claude** (chat and project threads): problem statement, research, rules, the app, the research pages, the Review guide, the log.
- **Claude Code**: the first prototype and the local repo.
- **Codex**: the V2 rebuild (HTML, CSS, JavaScript, tests). Also the **student and TA portraits**: they are AI-generated, not real people.
- **Claude Duet**: three AI critics (Mila, an interviewer, a design mentor). The person pasted their answers by hand.
- **ChatGPT**: one more review on 20 Dec. Its text is not in our files.
- **Vitest** for the 16 tests (the plain JavaScript version used `node --test`). **Playwright and Chrome** for browser checks in earlier rounds. **Headless Chrome** for screenshots.
- **Canvas pages** for flows and screens. Web pages for desk research.

## Key prompts

These are the words of the person, as written in our notes. Some are short on purpose.

- "professional, not slop, mostly Apple colour palette and style"
- "make it responsive"
- "first create a repo on local computer then we will move on github"
- "did we write it or did the brief give it?" (this question found the first AI mistake)
- "is desk research enough?"
- "easy english" (said twice)
- Turkish, 20 Dec: "put the research inside the app, and also the README and PROCESS, but very simple, easy and clear"

## Where AI was wrong, and how we saw it

- **Invented reasons.** The first problem statement said students "drop out" for four reasons. The brief does not say this. The person asked "did we write it or did the brief give it?". We rewrote it with the brief only.
- **A guess as a fact.** A sentence said Mila noticed "too late to help". The brief only says she noticed in week 13. The person did not understand the sentence.
- **Too little research.** The first roadmap used mostly desk research. The person asked if it was enough. We added role-play, a data test and critics.
- **Invented example screen.** The AI explained the product with made-up names. The person kept asking. We said it is not a decision.
- **Wrong number.** The class median was 152 in one file and 155 in code. The final value in the app is 157 (weeks 1 to 7, active students). The flags did not change.
- **Quiz 4 numbers.** One draft counted attempts, not students, and one said 4 students had no grade. The right number is 3 of 31. A critic and a script found it.
- **A fact not in the data.** "Petar sees Daniel in the lab every week." The data has lab times, not attendance. A fact check found it.
- **Contrast.** The first Apple colours had 11 contrast failures. The screenshots looked fine. A script found them.
- **Raw placeholders.** One build showed text like "{b}" on a page. We saw it by reading the code. On 20 Dec we found "{b}" and "{x}" again in the research text and removed them.
- **Review guide mistakes.** It said "10 days" (the right number is 9) and "exam" (the rule is exam or project). One highlight looked for the wrong words and found nothing. Found in a check of code and data on 20 Dec.
- **Overwritten work.** An AI update replaced screen files the person had edited by hand on the canvas. We could not bring the edits back.
- **Too much change.** The AI changed a whole page layout when the person only asked about the chart. We undid it.

## What the person did by hand

- Set the rules: easy English, honesty, save tokens, version names, ask the format first.
- Asked the questions that found the first mistakes.
- Made the three AI critics and pasted their answers.
- Chose the design: Apple style, where the switch goes, which tabs stay.
- Decided: no real teacher step (no teacher was available), the same box for all "Who needs help" students, and what goes beyond the brief.
- Set the plan, the order of steps and the rules, and asked to approve each step before the next one started.
- Edited canvas screens by hand.

## What AI did

Wrote the first drafts, the data checks, the rules, the code, the tests and the research pages. The same AI often wrote the code and the tests. That is a weakness.

## Checks we did

- Data: CSV and JSON compared with a script (no differences). Each odd case has a decision and a reason (see README, "Messy data").
- Rules: 16 tests pass.
- 20 Dec: we checked the 17 problems against the code and the data. Result: 13 solved, 3 partly solved, 1 not solved. We did this by reading code and running the rules. We did not test with a person.

## The React rebuild

The app was first built in plain JavaScript and then rebuilt in Vite, React and TypeScript (Claude Code). The plain version is kept under the git tag `v2-plain-js`.

- **Why:** a clean folder structure, typed code and normal `npm` scripts, so the code can be read and changed safely.
- **Kept:** the look, the rules, the data file and the 16 tests.
- **How we checked:** a script opened the old and the new app side by side (87 screens at three widths), compared screenshots and visible text, and we looked at the differences.
- **AI mistake found this way:** in the plain version, "Email student" and "Email TA" from the side panel opened an empty message, so "Simulate send" did not work. The code filled the first text box on the page, which was the note box. The browser test had not caught it. Fixed in the React version.
- **Old browser test was out of date:** it still expected two buttons and texts that the app no longer had. We updated it and it passes.
- **Left out:** an old "Weekly review" layout with a queue, "How it works", "Coordinate with TAs" and "Review signals" was still in the code, but no button led to it.

## Clearer words

The person did not understand "Act now" and "Activity log". We renamed them: the tabs are "Who needs help" and "All students", the labels are "Contact today" and "Keep an eye on". Later the activity log was removed, and "Reset demo" moved next to the "Review guide" and "Research" buttons. We tried one "Case study" menu first; it was not clear that it was a guide, so we went back. We added one filter list for work and activity. No teacher has tested these words.

## What we could not do

- No real teacher or student. AI critics are not user testing.
- The 15-minute goal is not proved. Nobody was timed.
- No last-term data, so we cannot show that the 2 failed students would have been found.
- TA notes are demo text.
- No test of thresholds with a teacher. All limits are our assumption.
