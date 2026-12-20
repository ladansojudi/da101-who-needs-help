export function Overview() {
  return (
<div className="wrap">
<h1>
{"What we did and what we found"}
</h1>
<p className="sub">
{"One page for reviewers. Seven methods, 17 problems in 5 groups, and the solution for each. Read the other tabs for the detail."}
</p>
<div className="banner">
{"Honest limits: no real teacher or student was interviewed. The critics were AI. The 15-minute goal is not verified. The data is messy on purpose, and every odd case has a decision and a reason."}
</div>
<div className="card">
<h2>
{"Our methods"}
</h2>
<div className="chips">
<span className="chip">
{"2 Brief"}
</span>
<span className="chip">
{"3 Role-play"}
</span>
<span className="chip">
{"4 Data audit"}
</span>
<span className="chip">
{"5 Desk + patterns"}
</span>
<span className="chip">
{"6 Test on data"}
</span>
<span className="chip">
{"7 AI critics"}
</span>
<span className="chip p">
{"Timer test: planned, not done"}
</span>
</div>
<p className="sub" style={{margin: "6px 0 0"}}>
{"Tab 1 is this page. Tags: "}
<span className="tag t-b">
{"from brief"}
</span>
{" the brief says it. "}
<span className="tag t-r">
{"from research"}
</span>
{" a source says it. "}
<span className="tag t-d">
{"from data"}
</span>
{" we checked it in the data. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" our idea, not tested with a teacher."}
</p>
</div>
<div className="card">
<h2>
{"What \"Solved\" means"}
</h2>
<p>
<span className="st st-s">
{"Solved"}
</span>
{" "}
<span className="st st-p">
{"Partly solved"}
</span>
{" "}
<span className="st st-n">
{"Not solved"}
</span>
{" These marks are our own check on 20 Dec. We read the code and ran it on the data. We did not test the screen with a teacher. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" Result: 13 solved, 3 partly solved, 1 not solved (17 problems)."}
</p>
</div>
<div className="card grp">
<h2>
{"1. The 3 problems from the brief"}
</h2>
<p className="sub" style={{marginBottom: "6px"}}>
{"All three are "}
<span className="tag t-b">
{"from brief"}
</span>
{". "}
<span className="chip g">
{"tab 2"}
</span>
</p>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Checking takes most of an hour. "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"A short list: \"Who needs help\" (4 students) and \"Keep an eye on\" (1). The group is in each row. We did not time it. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-p">
{"Partly solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"She is never sure she caught everyone. "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"The same rules run for all 31 active students. The filter \"No flag\" shows the 26 who are not flagged, and \"Left\" shows 1. The app gives no reason for each unflagged student. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"2 students failed last term. She saw it in week 13. "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Early signals in week 8, from the data. We have no last-term data, so we cannot show that these 2 would have been found. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-n">
{"Not solved"}
</span>
</div>
</div>
</div>
<div className="card grp">
<h2>
{"2. The 4 kinds of \"falling behind\""}
</h2>
<p className="sub" style={{marginBottom: "6px"}}>
{"The brief gives no definition. These are ours, tested on the data. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="chip g">
{"tab 6"}
</span>
</p>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Gone quiet. Example: Nour, 0 minutes in weeks 6 and 7. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Same box for every student in \"Who needs help\": \"Contact [name] today\", buttons \"Email student\" and \"Email TA\". "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Not handing in. Example: Ivan, 4 missing items. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"The same box for Ivan. The app offers no extension. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Low results. Example: Daniel, midterm 48%. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"The same box for Daniel. His ungraded Assignment 2 is one extra fact in the \"why\" line. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Always low online. Example: Ivan and Lea, about half of the class middle or less. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Shown as \"Consistently low activity\". The same box for both. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
</div>
<div className="card grp">
<h2>
{"3. Problems from research"}
</h2>
<p className="sub" style={{marginBottom: "6px"}}>
{"What other tools miss. "}
<span className="tag t-r">
{"from research"}
</span>
{" The solutions are ours. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="chip g">
{"tab 5"}
</span>
</p>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Lists give numbers, no reason in words. "}
<span className="tag t-r">
{"from research"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"The app shows facts only, for example \"0 min online, 2 weeks\". It does not say why. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Screens show, but do not say what to do. "}
<span className="tag t-r">
{"from research"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Each flagged student has a \"Next step\" and an email draft. Send, Cancel and Undo are simulated. Nothing is really sent. "}
<span className="tag t-b">
{"from brief"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Teacher must set rules first, and cannot correct a flag. "}
<span className="tag t-r">
{"from research"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Works with no setup. \"Mark as wrong\", \"Mark as right\" and Undo for each signal. The reason note is not built. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-p">
{"Partly solved"}
</span>
</div>
</div>
</div>
<div className="card grp">
<h2>
{"4. Messy data: people and dates"}
</h2>
<p className="sub" style={{marginBottom: "6px"}}>
<span className="tag t-d">
{"from data"}
</span>
{" Each case has a decision and a reason in the log. "}
<span className="chip g">
{"tab 4"}
</span>
</p>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Two students with the same name (Ana Jovanović). "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Every row shows ID and group. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"A student who left, a student who joined late. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"The student who left is never flagged and is in the filter \"Left\". Cells after he left say \"left\". The student who joined late has \"not joined\", never \"missing\". Small gap: in his record window the missing rows show \"—\", not \"left\". "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Week 8 is partial. Weeks 9 to 14 have not happened. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"The rules and the chart use weeks 1 to 7 only. The footer says \"Week 8 is still in progress\". There is no screen for weeks 9 to 14. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-p">
{"Partly solved"}
</span>
</div>
</div>
</div>
<div className="card grp">
<h2>
{"5. Messy data: scores and grading"}
</h2>
<p className="sub" style={{marginBottom: "6px"}}>
<span className="tag t-d">
{"from data"}
</span>
{" Rules from the README where it says so. "}
<span className="tag t-b">
{"from brief"}
</span>
{" "}
<span className="chip g">
{"tab 4"}
</span>
</p>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Two quiz attempts, late penalty already in the score, bonus 104/100. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Best attempt counts. The penalty is not subtracted again. The record shows \"best of 2\", \"late penalty included\", \"bonus\". "}
<span className="tag t-b">
{"from brief"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Excused, not due yet and practice work look like missing. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Shown as \"excused\", \"early\", \"not joined\" or \"(ungraded)\". Never called missing. "}
<span className="tag t-b">
{"from brief"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"Quiz 4 is low for the whole class (21 of 28 under 50%). "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Found by a rule in the code, not typed by name. It is not counted as \"low results\" for single students. A dialog suggests to email both TAs. The limits of the rule are our choice. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
<div className="prob">
<div>
<div className="l">
{"Problem"}
</div>
{"6 assignments are waiting for Mila to grade. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div>
<div className="l">
{"Solution in the app"}
</div>
{"Shown as her own task in the bell (\"6 submissions to grade\"). Never counted as missed work. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" "}
<span className="st st-s">
{"Solved"}
</span>
</div>
</div>
</div>
<div className="card">
<h2>
{"Not done yet"}
</h2>
<ul>
<li>
{"Timer test: can we name who, why and what to do in 15 minutes? "}
<b>
{"Planned."}
</b>
</li>
<li>
{"Check each problem above in the app: done on 20 Dec, in code and data only. Not yet seen in a browser test."}
</li>
<li>
{"README and PROCESS.md: written on 20 Dec. GitHub: not uploaded yet."}
</li>
</ul>
</div>
<p className="foot">
{"The problem list is built from the project files. The Review guide in the app has 17 items in the same 5 groups."}
</p>
</div>
  );
}
