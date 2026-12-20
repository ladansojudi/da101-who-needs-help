export function UnderstandBrief() {
  return (
<div className="wrap">
<h1>
{"Understand the brief"}
</h1>
<p className="sub">
{"Method 1. We read the task paper and wrote down what is fixed and what is open."}
</p>
<div className="card">
<h2>
<span className="num">
{"1"}
</span>
{"Why we chose this method"}
</h2>
<p>
{"We have no real teacher to ask. The brief is the only source we can fully trust, so we read it first and keep what it says apart from what we guess. "}
<span className="tag t-b">
{"from brief"}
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
{"Read the whole brief (4 pages). "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
<div className="step">
<b className="n">
{"Step 2"}
</b>
{"Write down the fixed limits: one flow, no chatbot, no landing page, no login, no real messages. "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
<div className="step">
<b className="n">
{"Step 3"}
</b>
{"Write down what is given: her question, her 15 minutes, her actions (talk, write, ask a TA, give an extension, change the course). "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
<div className="step">
<b className="n">
{"Step 4"}
</b>
{"Write down how it is judged, in this order (below). "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
</div>
<div className="fig">
<svg viewBox="0 0 760 150" width="760" role="img" xmlns="http://www.w3.org/2000/svg" fontFamily="-apple-system,Helvetica,Arial,sans-serif">
<rect x="10" y="20" width="170" height="110" rx="14" fill="#fff" stroke="#e5e5ea" />
<text x="95" y="48" fontSize="14" fill="#1d1d1f" textAnchor="middle" fontWeight="600">
{"The situation"}
</text>
<text x="95" y="72" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"Mila, 32 students"}
</text>
<text x="95" y="90" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"week 8 of 14"}
</text>
<text x="95" y="108" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"about 1 hour a week"}
</text>
<path d="M185 75h40" stroke="#0071e3" strokeWidth="2" markerEnd="url(#a)" />
<defs>
<marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
<path d="M0 0L8 4L0 8z" fill="#0071e3" />
</marker>
</defs>
<rect x="230" y="20" width="200" height="110" rx="14" fill="#e8f1fd" />
<text x="330" y="48" fontSize="14" fill="#0b5cc4" textAnchor="middle" fontWeight="600">
{"Her question"}
</text>
<text x="330" y="72" fontSize="12" fill="#1d1d1f" textAnchor="middle" fontWeight="400">
{"Who is falling behind,"}
</text>
<text x="330" y="90" fontSize="12" fill="#1d1d1f" textAnchor="middle" fontWeight="400">
{"why, and what should"}
</text>
<text x="330" y="108" fontSize="12" fill="#1d1d1f" textAnchor="middle" fontWeight="400">
{"I do this week?"}
</text>
<path d="M435 75h40" stroke="#0071e3" strokeWidth="2" markerEnd="url(#a)" />
<rect x="480" y="20" width="270" height="110" rx="14" fill="#fff" stroke="#e5e5ea" />
<text x="615" y="48" fontSize="14" fill="#1d1d1f" textAnchor="middle" fontWeight="600">
{"What we must build"}
</text>
<text x="615" y="72" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"One web flow that works"}
</text>
<text x="615" y="90" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"for her laptop, in 15 minutes"}
</text>
<text x="615" y="108" fontSize="12" fill="#6e6e73" textAnchor="middle" fontWeight="400">
{"no chatbot, no login"}
</text>
</svg>
<div className="cap">
{"The brief in one picture. All of it is "}
<span className="tag t-b">
{"from brief"}
</span>
{"."}
</div>
</div>
<p>
<b>
{"How it is judged, most weight first:"}
</b>
</p>
<div className="chips">
<span className="chip">
{"1. How we framed the problem"}
</span>
<span className="chip">
{"2. How we handled the data"}
</span>
<span className="chip">
{"3. Can Mila act in 15 min"}
</span>
<span className="chip">
{"4. How clear the screen is"}
</span>
<span className="chip">
{"5. How we work with AI"}
</span>
<span className="chip">
{"6. How we explain decisions"}
</span>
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
{"Problem 1 "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
{"Checking the gradebook takes most of an hour."}
</div>
<div className="rc">
<div className="lbl">
{"Problem 2 "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
{"She is never sure she caught everyone."}
</div>
<div className="rc">
<div className="lbl">
{"Problem 3 "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
{"Last term 2 students failed. She noticed in week 13."}
</div>
<div className="rc">
<div className="lbl">
{"Goal "}
<span className="tag t-b">
{"from brief"}
</span>
</div>
{"A working web app (prototype) for her laptop that answers her question with the given data."}
</div>
<div className="rc">
<div className="lbl">
{"What the brief leaves open"}
</div>
{"It does not say what \"falling behind\" means. It does not say what kind of \"why\" it wants. We decide both. "}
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
{"We could not ask the people who wrote the brief what \"why\" means. We chose facts, not guesses about causes. "}
<span className="tag t-a">
{"our assumption"}
</span>
</li>
<li>
{"The 3 problems are the brief's own words. The 15 minutes is from the brief. We did not check if 15 minutes is enough. "}
<span className="tag t-a">
{"our assumption"}
</span>
</li>
</ul>
</div>
</div>
</div>
  );
}
