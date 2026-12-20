export function AiCritics() {
  return (
<div className="wrap">
<h1>
{"AI critics"}
</h1>
<p className="sub">
{"Method 7. We asked three AI critics to review our work. This is not user testing."}
</p>
<div className="banner">
{"AI critics, not user testing. No real teacher or student gave feedback."}
</div>
<div className="card">
<h2>
<span className="num">
{"1"}
</span>
{"Why we chose this method"}
</h2>
<p>
{"We have no real teacher. AI critics can find weak points early and fast. They are a weaker replacement, not the same as real users. "}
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
{"Show the work so far to a critic (pages, canvas, prototype, log)."}
</div>
<div className="step">
<b className="n">
{"Step 2"}
</b>
{"Copy the answer by hand. The AI that wrote this page cannot read Duet. "}
<span className="tag t-x">
{"to check"}
</span>
</div>
<div className="step">
<b className="n">
{"Step 3"}
</b>
{"Write each point with a decision and a reason."}
</div>
<div className="step">
<b className="n">
{"Step 4"}
</b>
{"Keep what the log says. Do not invent texts we do not have."}
</div>
</div>
<div className="fig">
<svg viewBox="0 0 740 125" width="740" role="img" xmlns="http://www.w3.org/2000/svg" fontFamily="-apple-system,Helvetica,Arial,sans-serif">
<rect x="20" y="10" width="225" height="100" rx="16" fill="#fff" stroke="#e5e5ea" />
<circle cx="60" cy="60" r="24" fill="#e5e5ea" />
<text x="60" y="66" fontSize="16" fill="#6e6e73" textAnchor="middle" fontWeight="700">
{"AI"}
</text>
<text x="98" y="52" fontSize="15" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"Mila"}
</text>
<text x="98" y="74" fontSize="12" fill="#6e6e73" textAnchor="start" fontWeight="400">
{"AI teacher persona"}
</text>
<text x="98" y="92" fontSize="12" fill="#c0392b" textAnchor="start" fontWeight="400">
{"not a real person"}
</text>
<rect x="265" y="10" width="225" height="100" rx="16" fill="#fff" stroke="#e5e5ea" />
<circle cx="305" cy="60" r="24" fill="#e5e5ea" />
<text x="305" y="66" fontSize="16" fill="#6e6e73" textAnchor="middle" fontWeight="700">
{"AI"}
</text>
<text x="343" y="52" fontSize="15" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"Interviewer"}
</text>
<text x="343" y="74" fontSize="12" fill="#6e6e73" textAnchor="start" fontWeight="400">
{"AI critic"}
</text>
<text x="343" y="92" fontSize="12" fill="#c0392b" textAnchor="start" fontWeight="400">
{"not a real person"}
</text>
<rect x="510" y="10" width="225" height="100" rx="16" fill="#fff" stroke="#e5e5ea" />
<circle cx="550" cy="60" r="24" fill="#e5e5ea" />
<text x="550" y="66" fontSize="16" fill="#6e6e73" textAnchor="middle" fontWeight="700">
{"AI"}
</text>
<text x="588" y="52" fontSize="15" fill="#1d1d1f" textAnchor="start" fontWeight="600">
{"Design mentor"}
</text>
<text x="588" y="74" fontSize="12" fill="#6e6e73" textAnchor="start" fontWeight="400">
{"AI critic"}
</text>
<text x="588" y="92" fontSize="12" fill="#c0392b" textAnchor="start" fontWeight="400">
{"not a real person"}
</text>
</svg>
<div className="cap">
{"Three AI critics. The person made them in Claude Duet. They are not real users. "}
<span className="tag t-c">
{"AI critic, not a real user"}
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
{"Mila "}
<span className="tag t-c">
{"AI critic, not a real user"}
</span>
</div>
{"17 Dec. She read the code and the pages, not the real screen. She gave 7 points: order of the list, too many actions, no place to change the course, grading hidden, nothing saved, no link to the full record, a bug in a title. Some were taken: Nour first in the list, grading shown in a bell, marks not saved is written as \"not built\". Other decisions: see page 08c and the log."}
</div>
<div className="rc">
<div className="lbl">
{"Interviewer "}
<span className="tag t-c">
{"AI critic, not a real user"}
</span>
</div>
{"17 Dec text is missing. 19 Dec text is word for word in the files. It said: \"thin is fine\", the brief asks for one flow. The person still added a quiet course menu (only \"Who needs help\" works, beyond the brief). Grading stays in the bell, with the trade-off written down."}
</div>
<div className="rc">
<div className="lbl">
{"Design mentor "}
<span className="tag t-c">
{"AI critic, not a real user"}
</span>
</div>
{"No full text. Only notes in our log: show the best quiz attempt (accepted), merge the two research steps (accepted), one action per signal (partly accepted: a suggestion, not the definition)."}
</div>
</div>
<div className="limits">
<h3>
{"What we could not do"}
</h3>
<ul>
<li>
{"No real teacher or student was interviewed. The teacher check was removed because the person does not know a real teacher. "}
<span className="tag t-a">
{"our assumption"}
</span>
</li>
<li>
{"Nobody clicked the real screen in the Mila round. Two of her points are her own guesses."}
</li>
<li>
{"The mentor round and the 17 Dec interviewer round have no full text. We did not invent it."}
</li>
<li>
{"A review by another AI (ChatGPT) was also used on 20 Dec. Its text is not in the files we read. "}
<span className="tag t-x">
{"to check"}
</span>
</li>
<li>
{"The 15-minute goal is not verified. The timer test is planned and not done yet."}
</li>
</ul>
</div>
</div>
</div>
  );
}
