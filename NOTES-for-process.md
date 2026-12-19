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
- Decision (for the decision log): new Apple-like look. Reason: the person asked for a professional,
  not generic look. Our assumption: Apple style is clear and calm for teachers. Not tested with a teacher.

## Contrast check (19 Dec)
- Script: tools/contrast.py with tools/contrast-pairs.txt (WCAG AA: 4.5 for text, 3 for UI parts).
- AI mistake: my first Apple palette had 11 failures (found by the script, after the screenshots looked fine).
  Worst: input border 1.5, grey "week not over" bar 1.5, focus ring 2.1, orange dot 2.2,
  light grey text 3.6, white on red badge 3.6, blue links on grey 4.1 to 4.4, green 4.4.
- Fixes: links and blue buttons #0071e3 -> #0066cc (also an Apple colour), grey text -> #636366,
  orange dot -> #c93400, badge -> #d70015, grey parts and input border -> #8e8e93, green -> #1e7a34,
  solid blue focus ring, light avatars with dark letters.
- After fixes: 33 of 33 pairs pass. Lowest: 3.26 (grey bar, grey dot, input border; need 3) and 4.6 (chips; need 4.5).
- Limits: pairs were listed by hand from the CSS, so a colour pair could be missed. No screen reader test.
- Not checked: keyboard focus on every element.

## Older look elsewhere
- The canvas screens and the published prototype v4 artifact still show the older look (before 19 Dec restyle).

## UX and writing review (19 Dec)
- Person: "still UX issues ... not professional". Used the installed skill visual-critique:critique-ux
  (hierarchy, affordance, information density). No new skills downloaded.
- Done (layout and words only, same meaning, same clicks):
  1. Student page: the summary sentence moved from above the action into "What the data shows".
     Now: name and flags, then Suggested action, then facts. Reason: the action is the main task;
     the sentence was said twice (top and in the facts). Source: NN/g inverted pyramid, avoid repeated content.
  2. "This flag is wrong" -> "Mark as wrong" / "Mark as right", with a screen reader label that names the flag.
     Reason: buttons start with a verb (Apple HIG); WCAG 2.4.6 labels describe the purpose.
  3. Same "Why" pattern for every action: "<flag> is the strongest flag." (was: "gone quiet comes before low results").
  4. Week said once in the top bar: "Data from Wed 28 Oct, 10:00" + grey "Week 8 in progress" (was a yellow
     warning-like "Week 8 not over" and "Week 8 of 14" twice). Reason: a normal state should not look like a warning.
  5. Email panel: "Read and edit the text before you send it." / "From the suggested action" /
     "Demo only: no email is sent. Reloading the page clears your changes."
  6. "Every item from course.json" -> "All items" (file name is not teacher language). "None." -> "No action needed."
  7. Student name smaller (24px) than before, so the page title stays the top heading.
- Asked the person (decision D138 is theirs): where the "Needs help | All students" switch goes.
- Checked: tests 10 of 10, contrast 33 of 33, no console errors, Mark as wrong + Undo still work.

## View switch place (19 Dec)
- Person chose option 3: "Needs help | All students" in the middle of the page header (like Apple Calendar Day/Week/Month). Replaces D138 (right side). Same clicks.
- Switch words: "Needs help | All students" -> "Flagged (5) | All students (32)". Reason: "Needs help" repeated the title; counts show what each view holds. Person approved (19 Dec). Count = needs help now + to watch.
- Course tabs cut from 10 to 5: Who needs help, Home, Assignments, Grades, People. Removed Announcements, Modules,
  Quizzes, Calendar, Inbox. Reason: 9 dead ends, brief asks for one flow done well, fewer choices (Hick's law);
  Calendar and Inbox are not course pages in Canvas. Person approved (replaces D120/D136 list).
- Side list made calmer: no red/orange rings on avatars, no coloured chips; one grey line with the same short facts.
  Colours now only on the student page. The section titles ("Needs help now", "To watch") already give the level.
- Inner tabs: "Summary | Full record" is now a light underline tab, not a second segmented switch, so the main
  view switch and the inner tabs look like different levels. The table switch has a label "Order".
- View switch moved again: centre was wrong (person). Now on the left, right next to the page title.
  Reason: it sits next to the content it changes and is read in order: title, then view (Gestalt proximity).
- Student page review (Nour El-Sayed):
  - Action title is one clear task: "Write to Nour this week." The "extension" part moved into the reason line
    ("offer more time if there is a good reason"), which matches the email draft.
  - "Why" no longer says "strongest flag" (system words). It gives the fact and the reason in plain words.
    For a TA action it says why the TA: the TA sees the student in the lab every week.
  - "Other option:" -> "Or:".
  - The summary sentence in "What the data shows" was removed: it repeated the flag sections below it.
  - Missing items: one per line with "due <date>", easier to scan than one long sentence.
  - Online weeks written in time order: weeks 1 to 4 first, then weeks 5 to 7.
  Same actions, same buttons, same emails.
- Fact check of every "Why" line against course.json (asked by the coordinator). AI mistake: the TA line said
  "Petar sees Daniel in the lab every week". The data has the lab time and the TA, not who comes to the lab.
  Now: "Petar runs Daniel's lab every week (Tuesdays 14:00)." Other lines match the data
  (Nour and Ivan: 4 items each, Lea: 2; Daniel 189 -> 79, Milica 174 -> 79 minutes a week).
  "Missing work is the most urgent flag" is our rule (flag order, our assumption), not a fact from the data.
  Open point: "offer more time" - the grading policy says quizzes close at the deadline and late assignments
  are accepted only up to 3 days. The data has an extension_until field, so the teacher can give extensions,
  but a missed quiz may not be reopened. This wording comes from v4 ("Offer an extension") and was kept.

## Responsive (19 Dec)
- Person asked: "make it responsive". Before, the page had a fixed minimum width of 1180 px.
- Laptop (wider than 1100 px): same as before.
- Small laptop (900 to 1100 px): narrower list, headers wrap.
- Tablet and phone (under 900 px): list on top, student page below. After a tap on a student,
  the page scrolls to that student (a small JS change, only on narrow screens).
- Phone (under 768 px): course tabs scroll sideways, email panel is full screen, buttons are full width,
  "Data from ..." is hidden in the top bar.
- AI mistake: first try had a JavaScript error (a variable name used twice), so the page stayed on "Loading".
  Found in the browser console, fixed before commit.
- Checked at 375, 768, 1024 and 1440 px wide in the browser. Not checked on a real phone.

## Research: view switch and student page (19 Dec)
- Mobbin search was not possible (needs a paid plan; we do not pay for tools). Used web search instead.
- Sources: GitHub Primer segmented control guidelines (a segmented control filters ONE list and needs a segment
  for the full list; tabs are for moving between different areas); Linear changelog (My Issues uses tabs and views);
  Canvas "Students in Need of Attention" (a count, then a click opens the full table); Airtable record detail
  docs (tabs under the record header group the sections); NN/g progressive disclosure (show the main thing,
  move the rest one step away).
- Finding 1: "Flagged | All students" is not a filter on one list. It switches between a short list and a big
  table, which is a different page. So a switch is the wrong control.
  Change: no switch in the header. The side list ends with "See all 32 students ›". The All students page has
  a back link "‹ Who needs help". Same pages and clicks as before, only the way to reach them changed.
- Finding 2: record pages in other products have: identity + status in the header, tabs under the header,
  a strip of key numbers, then the main action, then details.
  Change on the student page: status pill next to the name ("To watch" / "Needs help now"); Summary / Full
  record tabs under the header (not on the right); three key numbers from course.json for every student
  (online time, not handed in, midterm), then Suggested action, then "What the data shows".
  The key numbers are facts from the data. They are the same three for every student, so pages can be compared
  (our choice).
- Checked: tests 10 of 10, laptop and phone view in the browser, no console errors.

## Second comparison with other products (19 Dec)
- Sources (web search; Mobbin needs a paid plan): Starfish student folder (photo, contact info, grades, flags),
  HubSpot record page (About card with properties beside the main column), Linear inbox (list left, item right),
  data table guides (sticky first column and header, legend, comfortable density, same row height).
- Student header: name + one status pill; flag badges removed from the header (flags are named once, in
  "What the data shows"). Reason: one signal per meaning; badges were said twice.
- New "About" card on the right (from course.json: email, ID, group, TA, lab, enrolled, last active),
  like the profile/About card in Starfish and HubSpot. Under 1200 px it goes below the main column.
- Suggested action: buttons moved under the text (left), so the eye goes text -> button.
- What the data shows: label / value rows instead of bullet sentences (easier to scan and compare).
- Side list: not changed. It already follows the inbox pattern (avatar, name, one line, one status signal by section).
- All students: table on a white card; long paragraph replaced by a short legend with counts and colour keys;
  flag column uses the same pills as the student page.
- AI mistake: a legend class named "r" clashed with the app's root class "r" and broke the page layout.
  Seen in the screenshot, renamed.
- Checked: tests 10/10, laptop and phone in the browser, no console errors.
- Person liked the About idea but not the side card. Changed to a profile header card (like a profile page
  header / CRM highlights panel): name, status, email on top; a row of facts below (ID, group, TA, lab,
  enrolled, last active). Main content now uses the full width again.
- Chart: title and legend on top, full width, taller bars, value on each bar, "Week n" labels, and a new grey
  line for the class median (157) next to the red dashed "half of median" line (79). Both numbers are from the
  data (median of active students, full weeks). Limit: on a phone the chart text is small.

## Review guide (19 Dec) — beyond the brief
- Person's idea: a very small floating menu that shows each problem and jumps to its solution.
- Built in its own file (review.js), so the product code (logic.js, app.js) is not changed.
- A quiet "Review guide" button (bottom right) opens a list of 22 problems in 4 groups. Click one: the page
  goes to the right screen, the part is outlined in blue, and the panel shows Problem, Solution, Why,
  the source marks ("from brief", "our assumption", ...) and the decision numbers. Previous/Next, Close, "Hide the guide".
- Text is copied from the canvas boards PS-1 to PS-4. Small changes so it matches the repo screens:
  "This flag is wrong?" -> "Mark as wrong"; "Marked not a problem" -> "All flags marked wrong";
  "Course tasks" -> "To do"; "a star explains odd values" -> "small text under a score" (the repo shows late/bonus/ext. under the score).
  "Offer an extension." was left out of the "Not handing in" solution because the open question on
  "offer more time" is not answered yet.
- Label says "For reviewers · not part of Mila's screen" and "Beyond the brief: this menu is our addition for review."
- Checked: all 21 linked items find and highlight their part (1 item is "not built", no jump); laptop and phone; contrast pairs added.

## Student summary layout v4 (19 Dec)
- Person still did not like the layout. New order follows the "inverted pyramid" (NN/g: the most important
  thing first) and the record page pattern of tools like GitHub/Linear profiles (name and facts on one meta line, no card):
  1. Who: avatar, name, status; one meta line (ID · group · TA · lab · last active); email + enrolled date.
  2. What to do: the suggested action, first under the tabs.
  3. Why: "What the data shows" with the 3 key numbers at the top of the card, then each flag in detail.
- The profile header card and the separate key-number tiles above the action are gone. Same data, same actions.
- Our assumption: action-first order is better for Mila's 15 minutes. Not tested with a real teacher.

## Side list compared with inbox lists (19 Dec)
- Compared with Linear inbox, Gmail and Front (from memory of these products; not re-checked live): list left, open item right; each row = avatar,
  bold name, one-line preview, status on the right; done rows grey with a check; group headers quiet.
- Our list already had most of this. Changes: (1) the preview is always one line, so every row has the same
  height (Nour's row was 2 lines); full text stays in the hover box and for screen readers. (2) a slim green
  progress bar under "0 of 4 done", like task progress in Linear/Asana.
- Tried and removed: sticky section headers. The list is short and the header hid under the top bar.
- Kept on purpose: the "waits for your grading" line on Daniel (D124) and "Email Petar about all 3" (D91).
- Progress bar removed again: the person did not want it.

## TA email button and plan pages for the other tabs (19 Dec)
- TA email: the long link "Email Petar about all 3 + 1 to watch" became a small button with a mail icon,
  the TA's first name and a count ("Email Petar 3"). The full text ("Email Petar about Nour, Ivan and Daniel")
  is the button's accessible name and its hover text. Same action as before (D91).
- Home, Assignments, Grades, People: each tab now shows "Plan only · not built", what we plan to put there
  (3 lines from the real course data) and how it links to "Who needs help". Reason: interviewers will ask.
  All plans are our assumption; none is checked with a teacher.
- Plan pages checked against Canvas (course home: "To Do" = what needs grading, "Coming Up" = next 7 days)
  and Google Classroom (Classwork, Grades = gradebook, People = teachers then students, email from there).
  Changes: Home uses "Coming up" and "To do"; Assignments grouped by type; Grades gets per-item actions
  (extension, excuse, write to students who have not handed in, like Canvas "Message Students Who");
  People lists teachers and TAs first and lets Mila email a person or group.

## TA email: see and remove students (19 Dec) — person said "ok do it"
- Pattern from Canvas "Message Students Who": the rules pick the students, the teacher sees the list and can remove people before sending.
- The TA email now has an "About" row with one chip per student (× to take out, "+ Name" to add back).
  Taking one out writes the email text again (subject, title, body). The last student cannot be removed.
- Send marks only the students still in the email as "TA asked". Checked: removed Ivan, sent; toast named only Nour and Daniel.
- The review guide button hides while an email is open (it covered the Send area).
- AI mistake: first version did not redraw the email panel (the app only redraws it when the address changes). Seen in a test, fixed.
- Limit: if Mila edited the text, taking a student out replaces her edits. The note under the chips says so.
- Top bar: added the signed-in teacher (avatar "MN", "Mila Novak", "Lecturer") at the top right, after the bell,
  like the profile at the top right in Moodle and Google Classroom (Canvas puts "Account" in its left menu instead).
  From course.json (course.teacher). No account menu: not built. On a phone only the avatar shows, and the
  "Week 8 in progress" pill hides (the page title already says "Week 8 of 14").

## Less text (19 Dec) — person: remove unneeded text, more minimal, faster to read
- Top bar: "Week 8 in progress" pill and "Grey tabs: not built" removed (page title and plan pages say it). "Data from Wed 28 Oct, 10:00" -> "Data 28 Oct, 10:00".
- Student header: "enrolled" date removed.
- Suggested action reasons cut to one or two short sentences. "offer more time" is gone from the screen
  (this also closes the open question about the grading policy).
- Key number sub-lines shortened ("a week now · was 201"). Chart footnote removed (legend says "Week 8 not over").
  "No other flag for this student" removed.
- To do: intro line, "The students did their part... This app does not grade" and the "For your information" label removed; Quiz 4 text cut to 2 sentences.
- All students legend: "Quiz 4 does not count in flags."
- Kept on purpose: "We do not know why. The data shows what happened, not the reason." (core honesty rule) and every "not on the list" reason.
