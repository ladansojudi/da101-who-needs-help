// Review guide: a small floating menu for the reviewer, NOT part of Mila's product.
// Beyond the brief (our addition): it links each problem to the screen part that answers it.
// Wording, marks and decision numbers from the canvas boards "Problems and solutions" PS-1 to PS-4 (19 Dec), from the previous version.
// 20 Dec: 22 problems shortened and merged into 17 in 5 groups (see CHANGES-20-dec.md).
// Adapted to this version (20 Dec): it opens the right tab, drawer or dialog and adds a highlight. It does not change any rule or data.
(function(){
const B=[
 {t:'1. The 3 problems from the brief',items:[
  {p:'Checking takes most of an hour',s:'A short list, open at once',r:'"Act now" (4 students) is first, "To watch" (1) is one click away. Urgent = missed exam or project, or missed work plus 2 weeks at 0 minutes. 2 kinds of signal = High. 1 kind = To watch. Goal: about 15 minutes (from brief). We did not measure the time. The group is in each row; the "All" tab has a group filter.',m:['from brief','our assumption','not checked by a real teacher'],d:'D52, D57, D50, D51, D45, D54',go:'tab:now',el:'.wrap8'},
  {p:'She is never sure she caught everyone',s:'Same rules for all; "No flag" and "Left" lists',r:'Every active student gets the same checks. "All" shows all 32. The filter "No flag" shows the 26 who are not flagged. The app does not write a reason for each of them (the side panel only says "No active signals this week").',m:['from brief','our assumption'],d:'D39, D60, D62',go:'tab:everyone',el:'.seg7'},
  {p:'2 students failed last term. She noticed in week 13',s:'Flags in week 8, from the data so far',r:'We compare a student with their own past weeks. We have no last-term data, so we cannot prove the 2 would have been found.',m:['from brief','our assumption','not checked by a real teacher'],d:'D34, D35',go:'open:S010',el:'.bc8'}]},
 {t:'2. The 4 kinds of "falling behind"',items:[
  {p:'Gone quiet (example: Nour)',s:'Chart: red weeks under half the class median',r:'0 minutes in weeks 6-7, or weeks 5-7 under half of weeks 1-4. Nour: 0 and 0 in weeks 6-7.',m:['our assumption','not checked by a real teacher'],d:'D39, D41, D61, D66',go:'open:S010',el:'.dw-two>div',has:'Activity drop'},
  {p:'Not handing in (example: Ivan)',s:'"Missed deadlines" timeline and an email draft',r:'1 missing assignment, exam or project, or 2 missing quizzes. One missing quiz is no flag (lowest quiz is dropped). Ivan: Quiz 1, Quiz 4, Assignment 2, Quiz 5.',m:['our assumption','from data'],d:'D40, D61',go:'open:S015',el:'.dw-two>div',has:'Missed deadlines'},
  {p:'Low results (example: Daniel, midterm 48%)',s:'A fact (the score and the pass mark)',r:'Midterm under 50%, or 2 quizzes under 50% (best attempt). Quiz 4 does not count (whole class found it hard). The action is the same box as for all (no extension is offered).',m:['our assumption','not checked by a real teacher'],d:'D41, D43, D61, D65',go:'open:S013',el:'.dw-two>div',has:'Low results'},
  {p:'Always low online (example: Ivan)',s:'Chart and the line "Under half of the class median every week"',r:'Every full week under half the class median (78 min), at least 3 weeks. Ivan: 37 to 57 min a week. The screen calls it "Consistently low activity". Counted once with "Gone quiet".',m:['our assumption','not checked by a real teacher'],d:'D39, D66, D67',go:'open:S015',el:'.dw-two>div',has:'Consistently low activity'}]},
 {t:'3. The problems from research',items:[
  {p:'Lists give numbers, but no reason in words',s:'Facts in plain words, never a guessed reason',r:'Example: "0 min online, 2 weeks". The app shows facts only. A wrong guess can hurt a student. It does not print the words "We do not know why".',m:['from research','our assumption'],d:'D23, D35',go:'open:S010',el:'.sig7'},
  {p:'Screens show, but do not say what to do',s:'One suggested action and a ready email',r:'Everyone in Act now gets the same box: "Contact <name> today", main button "Email <name>", second button "Email TA". The lab date does not change the buttons (it is only in the why line). Same box for all is our assumption. The email text comes from the facts. Nothing is really sent (demo).',m:['from research','our assumption','not checked by a real teacher'],d:'D44, D61, D80, D91',go:'open:S010',el:'.dw-body>section',has:'Next step'},
  {p:'The teacher must set rules first, and cannot correct a flag',s:'Works with no setup. "Mark as wrong" on each signal',r:'The rules are fixed (our assumption), so no setup. A wrong signal is struck out; "Undo" or "Mark as right" brings it back. The reason note is not built.',m:['from research','our assumption','not built','not checked by a real teacher'],d:'D53, D59, D95',go:'open:S027',el:'.dw-lk'}]},
 {t:'4. Messy data: people and dates',items:[
  {p:'Two students called Ana Jovanović',s:'ID and group next to every name',r:'S001 in Group 1 and S017 in Group 2.',m:['from data','our assumption'],d:'D13, D94',go:'tab:everyone',el:'tr',has:'Ana Jovanović',all:true},
  {p:'A student who left, one who joined late',s:'Left: only in "Left", never flagged. Late join: "not joined", never "Missing"',r:'Nemanja left on 5 Oct; his work after that is not counted. Amara joined 30 Sep; Q1, Q2 and A1 show "not joined" (see her record: All, click her row). Missing rows after leaving show "left" in the table but "—" in the record window.',m:['from data','our assumption'],d:'D14, D15, D20, D21',go:'tab:left',el:'tr',has:'Nemanja'},
  {p:'Week 8 is not over (data ends Wed 10:00). Weeks 9 to 14 are not there yet',s:'Week 8 is left out of the chart and rules',r:'A part week looks like a drop. The footer says "Week 8 is still in progress". Weeks 9 to 14 have no screen.',m:['from data','our assumption'],d:'D12, D33',go:'open:S010',el:'.bc8'}]},
 {t:'5. Messy data: scores and grading',items:[
  {p:'Odd scores (2 attempts, late penalty, bonus 104/100)',s:'Best attempt counts; a note explains odd values',r:'The record shows "best of 2", "late penalty included", "extension", "bonus" (Priya: 104/100).',m:['from data','our assumption'],d:'D17, D25, D27, D43',go:'record:S006',el:'dialog'},
  {p:'Excused, not due yet and practice look like missing',s:'Show "excused", "early" or "not due", "(ungraded)", never "Missing"',r:'Aleksandra\'s midterm is excused. Work not due yet is not missing (5 early hand-ins for Assignment 3). Practice set: "(ungraded)"; 14 students have no row; never a problem.',m:['from data','our assumption'],d:'D18, D22, D30, D72',go:'record:S008',el:'dialog'},
  {p:'Quiz 4: 21 of 28 students under 50%',s:'A course task: check Quiz 4 with the TAs',r:'Found by code (over half under 50%, at least 10 graded). Limits are our assumption; "change something in the course" is from brief.',m:['from data','our assumption','from brief'],d:'D24, D65',go:'quiz',el:'dialog'},
  {p:'6 Assignment 2 hand-ins not graded after 9 days',s:'A grading task for Mila, not a student problem',r:'The bell lists them. They never count as missed work.',m:['from data','our assumption'],d:'D29, D93',go:'grades',el:'dialog'}]}];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const all=B.flatMap(b=>b.items);
const box=document.createElement('div');box.className='rvw';document.body.appendChild(box);
let open=false,cur=-1,hidden=false;const openG=new Set();
function marks(m){return m.map(x=>`<span class="rvm${/not /.test(x)?' rvw-warn':''}">${esc(x)}</span>`).join('')}
function draw(){
  if(hidden){box.innerHTML='';return}
  if(!open){box.innerHTML=`<button type="button" class="rvb" data-rv="open" aria-expanded="false">Review guide</button> <button type="button" class="rvb" data-rv="research">Research</button>`;return}
  let h=`<section class="rvp" role="dialog" aria-label="Review guide"><div class="rvh"><div><div class="rvk">For reviewers · not part of Mila's screen</div><div class="rvt">Problems → solutions</div></div><button type="button" class="rvx" data-rv="close" aria-label="Close the review guide">×</button></div>`;
  if(cur<0){h+=`<div class="rvs">`+B.map((b,gi)=>{const on=openG.has(gi);return `<button type="button" class="rvg" data-rv="g${gi}" aria-expanded="${on}"><span>${esc(b.t.replace(/^\d+\. /,''))} (${b.items.length})</span><span class="rvc" aria-hidden="true">${on?'−':'+'}</span></button>`+(on?b.items.map(it=>{const i=all.indexOf(it);return `<button type="button" class="rvi" data-rv="${i}">${esc(it.p)}${it.go?'':' <span class="rvm">not built</span>'}</button>`}).join(''):'')}).join('')+`</div><div class="rvf">Beyond the brief: this menu is our addition for review. <button type="button" class="rvl" data-rv="hide">Hide the guide</button> · <button type="button" class="rvl" data-rv="research">Open Research</button><br>Not proved: the 15-minute goal and the last-term claim. The TA notes for Nour and Ivan are demo text, not data.</div>`}
  else{const it=all[cur];
    h+=`<div class="rvs"><button type="button" class="rvl" data-rv="back">‹ All problems</button>
    <div class="rvlab">Problem</div><div class="rvp1">${esc(it.p)}</div>
    <div class="rvlab">Solution</div><div class="rvp1">${esc(it.s)}</div>
    <div class="rvlab">Why</div><div class="rvtx">${esc(it.r)}</div>
    <div class="rvms">${marks(it.m)}</div><div class="rvd">In the log: ${esc(it.d)}</div>
    ${it.go?'<div class="rvd">The highlighted part of the page shows it.</div>':''}
    <div class="rvnav"><button type="button" class="rvl" data-rv="${cur-1}" ${cur?'':'disabled'}>‹ Previous</button><button type="button" class="rvl" data-rv="${cur+1}" ${cur<all.length-1?'':'disabled'}>Next ›</button></div></div>`}
  box.innerHTML=h+`</section>`}
function mark(scroll=true){const it=all[cur];if(!it||!it.go)return;
  document.querySelectorAll('.rv-hl').forEach(e=>e.classList.remove('rv-hl'));
  const els=[...(it.el==='dialog'?[modal]:document.querySelectorAll(it.el))].filter(e=>!it.has||e.textContent.includes(it.has)).filter(e=>!e.closest('.rvw'));
  const pick=it.all?els:els.slice(0,1);if(!pick.length)return false;
  pick.forEach(e=>e.classList.add('rv-hl'));if(scroll)pick[0].scrollIntoView({block:matchMedia('(max-width: 767px)').matches?'start':'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return true}
function show(i){cur=i;openG.add(B.findIndex(b=>b.items.includes(all[i])));document.querySelectorAll('.rv-hl').forEach(e=>e.classList.remove('rv-hl'));draw();const it=all[i];if(!it.go)return;
  const [a,k]=it.go.split(':');if(modal.open)modal.close();
  if(a==='tab'||a==='open'){if(view!=='students'||pan)handle('list');if(a==='tab')flt='';handle(a,k)}else handle(a,k);
  let n=0;const t=setInterval(()=>{if(mark()||++n>20)clearInterval(t)},60)}
box.addEventListener('click',e=>{const b=e.target.closest('[data-rv]');if(!b)return;const v=b.dataset.rv;
  if(v==='open'){open=true;draw();const f=box.querySelector('.rvi');f&&f.focus()}
  else if(v==='close'){open=false;cur=-1;document.querySelectorAll('.rv-hl').forEach(e=>e.classList.remove('rv-hl'));draw();box.querySelector('.rvb').focus()}
  else if(v==='research'){window.openResearch&&window.openResearch(0)}
  else if(v==='hide'){hidden=true;document.querySelectorAll('.rv-hl').forEach(e=>e.classList.remove('rv-hl'));draw()}
  else if(v==='back'){cur=-1;draw()}
  else if(v[0]==='g'){const g=+v.slice(1);openG.has(g)?openG.delete(g):openG.add(g);draw();box.querySelector('[data-rv="'+v+'"]').focus()}
  else show(+v)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open&&!modal.open&&!document.querySelector('#pan7')){open=false;cur=-1;draw()}});
// the app redraws the page after clicks; put the highlight back when it does
new MutationObserver(()=>{if(open&&cur>=0&&all[cur].go&&!document.querySelector('.rv-hl'))mark(false)}).observe(document.getElementById('app'),{childList:true,subtree:true});
draw()})();
