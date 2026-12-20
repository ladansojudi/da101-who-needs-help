// Review guide content: 17 problems in 5 groups. Beyond the brief (our addition for reviewers).
export interface ReviewItem {
  p: string; // problem
  s: string; // solution
  r: string; // why
  m: string[]; // marks
  d: string; // decision numbers in the log
  go?: string; // action that opens the right screen
  el: string; // element to highlight
  has?: string; // only elements that contain this text
  all?: boolean; // highlight every match
}
export interface ReviewGroup { t: string; items: ReviewItem[] }

export const reviewGroups: ReviewGroup[] = [
 {t:'1. The 3 problems from the brief',items:[
  {p:'Checking takes most of an hour',s:'A short list, open at once',r:'"Who needs help" (4 students) is first, "Keep an eye on" (1) is one click away. Urgent = missed exam or project, or missed work plus 2 weeks at 0 minutes. 2 kinds of signal = High. 1 kind = Keep an eye on. Goal: about 15 minutes (from brief). We did not measure the time. The group is in each row; the "All students" tab has a group filter.',m:['from brief','our assumption','not checked by a real teacher'],d:'D52, D57, D50, D51, D45, D54',go:'tab:now',el:'.wrap8'},
  {p:'She is never sure she caught everyone',s:'Same rules for all; "No flag" and "Left" lists',r:'Every active student gets the same checks. "All students" shows all 32. The filter "No flag" shows the 26 who are not flagged. The app does not write a reason for each of them (the side panel only says "No active signals this week").',m:['from brief','our assumption'],d:'D39, D60, D62',go:'tab:everyone',el:'.seg7'},
  {p:'2 students failed last term. She noticed in week 13',s:'Flags in week 8, from the data so far',r:'We compare a student with their own past weeks. We have no last-term data, so we cannot prove the 2 would have been found.',m:['from brief','our assumption','not checked by a real teacher'],d:'D34, D35',go:'open:S010',el:'.bc8'}]},
 {t:'2. The 4 kinds of "falling behind"',items:[
  {p:'Gone quiet (example: Nour)',s:'Chart: red weeks under half the class median',r:'0 minutes in weeks 6-7, or weeks 5-7 under half of weeks 1-4. Nour: 0 and 0 in weeks 6-7.',m:['our assumption','not checked by a real teacher'],d:'D39, D41, D61, D66',go:'open:S010',el:'.dw-two>div',has:'Activity drop'},
  {p:'Not handing in (example: Ivan)',s:'"Missed deadlines" timeline and an email draft',r:'1 missing assignment, exam or project, or 2 missing quizzes. One missing quiz is no flag (lowest quiz is dropped). Ivan: Quiz 1, Quiz 4, Assignment 2, Quiz 5.',m:['our assumption','from data'],d:'D40, D61',go:'open:S015',el:'.dw-two>div',has:'Missed deadlines'},
  {p:'Low results (example: Daniel, midterm 48%)',s:'A fact (the score and the pass mark)',r:'Midterm under 50%, or 2 quizzes under 50% (best attempt). Quiz 4 does not count (whole class found it hard). The action is the same box as for all (no extension is offered).',m:['our assumption','not checked by a real teacher'],d:'D41, D43, D61, D65',go:'open:S013',el:'.dw-two>div',has:'Low results'},
  {p:'Always low online (example: Ivan)',s:'Chart and the line "Under half of the class median every week"',r:'Every full week under half the class median (78 min), at least 3 weeks. Ivan: 37 to 57 min a week. The screen calls it "Consistently low activity". Counted once with "Gone quiet".',m:['our assumption','not checked by a real teacher'],d:'D39, D66, D67',go:'open:S015',el:'.dw-two>div',has:'Consistently low activity'}]},
 {t:'3. The problems from research',items:[
  {p:'Lists give numbers, but no reason in words',s:'Facts in plain words, never a guessed reason',r:'Example: "0 min online, 2 weeks". The app shows facts only. A wrong guess can hurt a student. It does not print the words "We do not know why".',m:['from research','our assumption'],d:'D23, D35',go:'open:S010',el:'.sig7'},
  {p:'Screens show, but do not say what to do',s:'One suggested action and a ready email',r:'Everyone in "Who needs help" gets the same box: "Contact <name> today", main button "Email <name>", second button "Email TA". The lab date does not change the buttons (it is only in the why line). Same box for all is our assumption. The email text comes from the facts. Nothing is really sent (demo).',m:['from research','our assumption','not checked by a real teacher'],d:'D44, D61, D80, D91',go:'open:S010',el:'.dw-body>section',has:'Next step'},
  {p:'The teacher must set rules first, and cannot correct a flag',s:'Works with no setup. "Mark as wrong" on each signal',r:'The rules are fixed (our assumption), so no setup. A wrong signal is struck out; "Undo" or "Mark as right" brings it back. The reason note is not built.',m:['from research','our assumption','not built','not checked by a real teacher'],d:'D53, D59, D95',go:'open:S027',el:'.dw-lk'}]},
 {t:'4. Messy data: people and dates',items:[
  {p:'Two students called Ana Jovanović',s:'ID and group next to every name',r:'S001 in Group 1 and S017 in Group 2.',m:['from data','our assumption'],d:'D13, D94',go:'tab:everyone',el:'tr',has:'Ana Jovanović',all:true},
  {p:'A student who left, one who joined late',s:'Left: only in "Left", never flagged. Late join: "not joined", never "Missing"',r:'Nemanja left on 5 Oct; his work after that is not counted. Amara joined 30 Sep; Q1, Q2 and A1 show "not joined" (see her record: All students, click her row). Missing rows after leaving show "left" in the table but "—" in the record window.',m:['from data','our assumption'],d:'D14, D15, D20, D21',go:'tab:left',el:'tr',has:'Nemanja'},
  {p:'Week 8 is not over (data ends Wed 10:00). Weeks 9 to 14 are not there yet',s:'Week 8 is left out of the chart and rules',r:'A part week looks like a drop. The footer says "Week 8 is still in progress". Weeks 9 to 14 have no screen.',m:['from data','our assumption'],d:'D12, D33',go:'open:S010',el:'.bc8'}]},
 {t:'5. Messy data: scores and grading',items:[
  {p:'Odd scores (2 attempts, late penalty, bonus 104/100)',s:'Best attempt counts; a note explains odd values',r:'The record shows "best of 2", "late penalty included", "extension", "bonus" (Priya: 104/100).',m:['from data','our assumption'],d:'D17, D25, D27, D43',go:'record:S006',el:'dialog'},
  {p:'Excused, not due yet and practice look like missing',s:'Show "excused", "early" or "not due", "(ungraded)", never "Missing"',r:'Aleksandra\'s midterm is excused. Work not due yet is not missing (5 early hand-ins for Assignment 3). Practice set: "(ungraded)"; 14 students have no row; never a problem.',m:['from data','our assumption'],d:'D18, D22, D30, D72',go:'record:S008',el:'dialog'},
  {p:'Quiz 4: 21 of 28 students under 50%',s:'A course task: check Quiz 4 with the TAs',r:'Found by code (over half under 50%, at least 10 graded). Limits are our assumption; "change something in the course" is from brief.',m:['from data','our assumption','from brief'],d:'D24, D65',go:'quiz',el:'dialog'},
  {p:'6 Assignment 2 hand-ins not graded after 9 days',s:'A grading task for Mila, not a student problem',r:'The bell lists them. They never count as missed work.',m:['from data','our assumption'],d:'D29, D93',go:'grades',el:'dialog'}]}];
