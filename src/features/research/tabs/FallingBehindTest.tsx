export function FallingBehindTest() {
  return (
<div className="wrap">
<h1>
{"Test \"falling behind\" on the data"}
</h1>
<p className="sub">
{"Method 6. The brief does not define \"falling behind\". We made four signals and tested them on the real data."}
</p>
<div className="card">
<h2>
<span className="num">
{"1"}
</span>
{"Why we chose this method"}
</h2>
<p>
{"The brief does not define it, and it is the first thing judged. "}
<span className="tag t-b">
{"from brief"}
</span>
{" We cannot ask a teacher, so we test if our signals find students we already saw in the data audit."}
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
{"Write 4 signals. Each uses only facts in the data. "}
<span className="tag t-a">
{"our assumption"}
</span>
</div>
<div className="step">
<b className="n">
{"Step 2"}
</b>
{"Run them on the 31 active students with a script. Week 8 is not used (partial). "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div className="step">
<b className="n">
{"Step 3"}
</b>
{"Try 3 limits (40%, 50%, 60%) and see how many students are flagged."}
</div>
<div className="step">
<b className="n">
{"Step 4"}
</b>
{"Check: is Nour found? Is the list short enough for 15 minutes?"}
</div>
</div>
<div className="fig">
<svg viewBox="0 0 740 170" width="740" role="img" xmlns="http://www.w3.org/2000/svg" fontFamily="-apple-system,Helvetica,Arial,sans-serif">
<rect x="10" y="10" width="358" height="68" rx="12" fill="#fff" stroke="#e5e5ea" />
<text x="22" y="34" fontSize="14" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"Gone quiet"}
</text>
<text x="22" y="53" fontSize="11" fill="#6e6e73" textAnchor="start" fontWeight="400">
{"0 minutes in the last 2 full weeks, or much less than own past"}
</text>
<text x="22" y="69" fontSize="11" fill="#0b5cc4" textAnchor="start" fontWeight="400">
{"Example: Nour El-Sayed"}
</text>
<rect x="380" y="10" width="358" height="68" rx="12" fill="#fff" stroke="#e5e5ea" />
<text x="392" y="34" fontSize="14" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"Not handing in"}
</text>
<text x="392" y="53" fontSize="11" fill="#6e6e73" textAnchor="start" fontWeight="400">
{"a missing assignment, exam or project, or 2+ missing quizzes"}
</text>
<text x="392" y="69" fontSize="11" fill="#0b5cc4" textAnchor="start" fontWeight="400">
{"Example: Ivan Sokolov"}
</text>
<rect x="10" y="88" width="358" height="68" rx="12" fill="#fff" stroke="#e5e5ea" />
<text x="22" y="112" fontSize="14" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"Low results"}
</text>
<text x="22" y="131" fontSize="11" fill="#6e6e73" textAnchor="start" fontWeight="400">
{"midterm under 50%, or 2+ quizzes under 50% (Quiz 4 left out)"}
</text>
<text x="22" y="147" fontSize="11" fill="#0b5cc4" textAnchor="start" fontWeight="400">
{"Example: Daniel Okafor"}
</text>
<rect x="380" y="88" width="358" height="68" rx="12" fill="#fff" stroke="#e5e5ea" />
<text x="392" y="112" fontSize="14" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"Always low online"}
</text>
<text x="392" y="131" fontSize="11" fill="#6e6e73" textAnchor="start" fontWeight="400">
{"under half of the class middle (about 79 of 157 minutes a week)"}
</text>
<text x="392" y="147" fontSize="11" fill="#0b5cc4" textAnchor="start" fontWeight="400">
{"Example: Lea Horvat"}
</text>
</svg>
<div className="cap">
{"Our four signals. "}
<span className="tag t-a">
{"our assumption"}
</span>
{" Each one is a fact in the data. None says why."}
</div>
</div>
<div className="fig">
<svg viewBox="0 0 640 160" width="640" role="img" xmlns="http://www.w3.org/2000/svg" fontFamily="-apple-system,Helvetica,Arial,sans-serif">
<text x="10" y="36" fontSize="13" fill="#1d1d1f" textAnchor="start" fontWeight="400">
{"Strict 40%"}
</text>
<rect x="130" y="14" width="120" height="32" rx="8" fill="#c7d9f5" />
<text x="260" y="36" fontSize="13" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"3 students"}
</text>
<text x="10" y="82" fontSize="13" fill="#1d1d1f" textAnchor="start" fontWeight="400">
{"Our choice 50%"}
</text>
<rect x="130" y="60" width="200" height="32" rx="8" fill="#0071e3" />
<text x="340" y="82" fontSize="13" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"5 students"}
</text>
<text x="10" y="128" fontSize="13" fill="#1d1d1f" textAnchor="start" fontWeight="400">
{"Loose 60%"}
</text>
<rect x="130" y="106" width="400" height="32" rx="8" fill="#c7d9f5" />
<text x="540" y="128" fontSize="13" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"10 students"}
</text>
</svg>
<div className="cap">
{"How many of 31 active students are flagged at three limits. Test on the real data. "}
<span className="tag t-d">
{"from data"}
</span>
{" The 50% limit is our choice. "}
<span className="tag t-a">
{"our assumption"}
</span>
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
<div className="res">
<div className="rc">
<div className="lbl">
{"Does it find Nour (S010)?"}
</div>
{"Yes. Two signals: gone quiet and not handing in. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
<div className="rc">
<div className="lbl">
{"How many are flagged?"}
</div>
{"5 of 31: 4 \"need help now\" (2 or more signals, or a very serious one) and 1 \"watch\". The levels are our idea. "}
<span className="tag t-a">
{"our assumption"}
</span>
</div>
<div className="rc">
<div className="lbl">
{"Why 50%"}
</div>
{"It is the pass mark. "}
<span className="tag t-b">
{"from brief"}
</span>
{" Using it as the limit is our choice. 5 students is a list she can read in 15 minutes. "}
<span className="tag t-a">
{"our assumption"}
</span>
</div>
<div className="rc">
<div className="lbl">
{"At 60%"}
</div>
{"10 students, and the new ones have only one signal. The list gets long. "}
<span className="tag t-d">
{"from data"}
</span>
</div>
</div>
<div className="limits">
<h3>
{"What we could not do"}
</h3>
<ul>
<li>
{"No teacher checked the signals. All limits are our assumption."}
</li>
<li>
{"The test shows that the signals find students we had already seen. It does not prove they are right. Nobody knows who really fails."}
</li>
<li>
{"The first test said the class middle was 152. A later check gave 157. The flags did not change. This was our counting mistake, fixed in the log."}
</li>
<li>
{"Week 8 is not used. A student who went quiet only this week is not seen yet."}
</li>
<li>
{"The data shows what happened, not why. Actions are suggestions, not diagnoses."}
</li>
</ul>
</div>
</div>
</div>
  );
}
