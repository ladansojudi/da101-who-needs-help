export function DataAudit() {
  return (
<div className="wrap">
<h1>
{"Data audit"}
</h1>
<p className="sub">
{"Method 3. The brief says the data is messy on purpose. We looked at it before we designed."}
</p>
<div className="card">
<h2>
<span className="num">
{"1"}
</span>
{"Why we chose this method"}
</h2>
<p>
{"Priority 2 of the judging is how we handle the messy data. "}
<span className="tag t-b">
{"from brief"}
</span>
{" Wrong data rules would blame students for things that are not their fault. "}
<span className="tag t-a">
{"our assumption"}
</span>
</p>
</div>
<div className="card">
<h2>
<span className="num">
{"2"}
</span>
{"How we did it"}
</h2>
<div className="steps">
<div className="step">
<b className="n">
{"Step 1"}
</b>
{"Read the README and the grading policy. "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
<div className="step">
<b className="n">
{"Step 2"}
</b>
{"Check CSV against JSON with a script. They match."}
</div>
<div className="step">
<b className="n">
{"Step 3"}
</b>
{"Look for odd cases: names, dates, scores, missing lines, partial week."}
</div>
<div className="step">
<b className="n">
{"Step 4"}
</b>
{"For each odd case write one decision and one reason in the log."}
</div>
</div>
<div className="fig">
<svg viewBox="0 0 760 110" width="760" role="img" xmlns="http://www.w3.org/2000/svg" fontFamily="-apple-system,Helvetica,Arial,sans-serif">
<rect x="10" y="10" width="170" height="86" rx="14" fill="#fff" stroke="#e5e5ea" />
<text x="95" y="52" fontSize="30" fill="#0071e3" textAnchor="middle" fontWeight="700">
{"32"}
</text>
<text x="95" y="78" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"students, 2 groups"}
</text>
<rect x="195" y="10" width="170" height="86" rx="14" fill="#fff" stroke="#e5e5ea" />
<text x="280" y="52" fontSize="30" fill="#0071e3" textAnchor="middle" fontWeight="700">
{"14"}
</text>
<text x="280" y="78" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"items (10 already due)"}
</text>
<rect x="380" y="10" width="170" height="86" rx="14" fill="#fff" stroke="#e5e5ea" />
<text x="465" y="52" fontSize="30" fill="#0071e3" textAnchor="middle" fontWeight="700">
{"332"}
</text>
<text x="465" y="78" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"submission lines"}
</text>
<rect x="565" y="10" width="170" height="86" rx="14" fill="#fff" stroke="#e5e5ea" />
<text x="650" y="52" fontSize="30" fill="#0071e3" textAnchor="middle" fontWeight="700">
{"253"}
</text>
<text x="650" y="78" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"activity lines, weeks 1 to 8"}
</text>
</svg>
<div className="cap">
{"What is in the data. Numbers "}
<span className="tag t-d">
{"from data"}
</span>
{". CSV files and course.json hold the same data (we checked with a script: 0 differences)."}
</div>
</div>
</div>
<div className="card">
<h2>
<span className="num">
{"3"}
</span>
{"Result"}
</h2>
<table className="s">
<tbody>
<tr>
<th>
{"Odd case"}
</th>
<th>
{"Our decision"}
</th>
<th>
{"Reason"}
</th>
</tr>
<tr>
<td>
{"Two students named Ana Jovanović (S001, S017)"}
</td>
<td>
{"Two people. Always show ID and group."}
</td>
<td>
{"Different ID, email and group."}
</td>
</tr>
<tr>
<td>
{"S023 left on 5 Oct"}
</td>
<td>
{"Never flagged. Listed in the filter \"Left\". Missing work is not a problem."}
</td>
<td>
{"He left."}
</td>
</tr>
<tr>
<td>
{"S028 joined 30 Sep"}
</td>
<td>
{"Label \"not joined\". No \"missing\" before she joined."}
</td>
<td>
{"The deadlines were before she joined."}
</td>
</tr>
<tr>
<td>
{"S008 midterm excused"}
</td>
<td>
{"Not missing. Make-up exam 4 Nov."}
</td>
<td>
{"The README leaves excused work out. "}
<span className="tag t-b">
{"from brief"}
</span>
</td>
</tr>
<tr>
<td>
{"S014 late work"}
</td>
<td>
{"Score is already after the penalty. Do not subtract again."}
</td>
<td>
{"The README says the score is after penalty. "}
<span className="tag t-b">
{"from brief"}
</span>
</td>
</tr>
<tr>
<td>
{"S017 Quiz 5, second try lower"}
</td>
<td>
{"Best attempt counts (50%, not 40%)."}
</td>
<td>
{"The README says so. "}
<span className="tag t-b">
{"from brief"}
</span>
</td>
</tr>
<tr>
<td>
{"S006 scored 104/100"}
</td>
<td>
{"Show 104, label \"bonus\"."}
</td>
<td>
{"It is real data, not an error. "}
<span className="tag t-a">
{"our assumption"}
</span>
</td>
</tr>
<tr>
<td>
{"6 Assignment 2 items ungraded 9 days"}
</td>
<td>
{"\"Waiting for the teacher\", not a student problem."}
</td>
<td>
{"The teacher has not graded them. "}
<span className="tag t-a">
{"our assumption"}
</span>
</td>
</tr>
<tr>
<td>
{"Quiz 4 is low for the whole class"}
</td>
<td>
{"Say \"the whole class found this hard\". Leave it out of low results."}
</td>
<td>
{"Class average 3.6 out of 10. The cause is unknown. "}
<span className="tag t-a">
{"our assumption"}
</span>
</td>
</tr>
<tr>
<td>
{"Week 8 is partial. Weeks 9 to 14 are not yet"}
</td>
<td>
{"Never compare week 8 with a full week. Future weeks are \"not yet\", not zero."}
</td>
<td>
{"Data stops Wed 28 Oct, 10:00. "}
<span className="tag t-b">
{"from brief"}
</span>
</td>
</tr>
</tbody>
</table>
<br />
<div className="res">
<div className="rc">
<div className="lbl">
{"Patterns we saw (signals, not a final rule)"}
</div>
{"Silent: Nour El-Sayed (0 minutes in weeks 6 and 7, 4 missing). Not handing in: Ivan Sokolov (4 missing, always low online). Getting less: Daniel Okafor, Milica Radovanović. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div className="rc">
<div className="lbl">
{"The rule we follow"}
</div>
{"Show facts (\"0 minutes in weeks 6 to 8\"). Never guess why. "}
<span className="tag t-a">
{"our assumption"}
</span>
</div>
</div>
<div className="limits">
<h3>
{"What we could not do"}
</h3>
<ul>
<li>
{"No real teacher checked our decisions. Every \"our assumption\" is untested."}
</li>
<li>
{"The data shows what happened, not why."}
</li>
<li>
{"We did not calculate final grades. We use the README rules only. "}
<span className="tag t-b">
{"from brief"}
</span>
</li>
<li>
{"Counts come from a short script. The person checked some files by eye, not every line."}
</li>
</ul>
</div>
</div>
</div>
  );
}
