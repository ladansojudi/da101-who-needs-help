// Review guide: a small floating menu for the reviewer, NOT part of Mila's product.
// Beyond the brief (our addition): it links each problem to the screen part that answers it.
// Wording, marks and decision numbers are copied from the canvas boards "Problems and solutions" PS-1 to PS-4 (19 Dec).
// It only changes the address (#...) and adds a highlight. It does not change any rule or data.
(function(){
const B=[
 {t:'1. The 3 problems from the brief',items:[
  {p:'Checking takes most of an hour',s:'Open straight on a short list',r:'The page opens on "Needs help now" (4 students) and "To watch" (1). No menu, no start page. Plan: about 15 minutes in 4 steps (open, see who, see the facts, act).',m:['from brief','our assumption','not checked by a real teacher'],d:'D52, D57, D50, D51',go:'s010',el:'.list'},
  {p:'She is never sure she caught everyone',s:'Same rules for every student, and nothing hidden',r:'Every active student is checked by the same rules. "All students" shows all 32. "Who is not on the list, and why" names every odd case.',m:['from brief','our assumption'],d:'D39, D60, D62',go:'all',el:'table.all'},
  {p:'2 students failed last term. She noticed in week 13',s:'Flags in week 8, from the data so far',r:'"Gone quiet" compares a student with their own past weeks, so Nour (0 minutes in weeks 6 and 7) is found now. We have no data from last term, so we cannot prove the 2 students would have been found.',m:['from brief','our assumption','not checked by a real teacher'],d:'D34, D35',go:'s010',el:'.chart'}]},
 {t:'2. The 4 kinds of "falling behind"',items:[
  {p:'Gone quiet',s:'Chart of minutes per week, and "ask the TA to check in"',r:'Weeks 5 to 7 under half of weeks 1 to 4, or 0 minutes in weeks 6 and 7. Students with 0 minutes for 2 weeks come first.',m:['our assumption','not checked by a real teacher'],d:'D39, D41, D61, D67',go:'s013',el:'.chart'},
  {p:'Not handing in',s:'"Write to the student" with an email draft',r:'Flag = 1 missing assignment, exam or project, or 2 missing quizzes. One missing quiz alone is no flag, because the lowest quiz is dropped.',m:['our assumption','from data'],d:'D40, D61',go:'s015',el:'.sect',has:'Not handing in'},
  {p:'Low results',s:'Shown as a fact; "office hours" as the other option',r:'Midterm under 50%, or 2 quizzes under 50% (best attempt). Low scores on a quiz the whole class found hard (Quiz 4) do not count.',m:['our assumption','not checked by a real teacher'],d:'D41, D43, D61, D65',go:'s013',el:'.sect',has:'Low results'},
  {p:'Always low online',s:'Shown with the class line "half of class median (79)"',r:'Every full week under half of the class median. This is not a new drop, so it is shown after the other flags.',m:['our assumption','not checked by a real teacher'],d:'D39, D66',go:'s032',el:'.chart'},
  {p:'How urgent is it?',s:'Two lists: "Needs help now" and "To watch"',r:'2 or more flags = needs help now. 1 flag = to watch.',m:['our assumption','not checked by a real teacher'],d:'D45, D54',go:'s027',el:'.list'}]},
 {t:'3. The 3 problems from research',items:[
  {p:'Numbers, but no action',s:'One suggested action per student, and a ready email',r:'Each student has one blue main action and one other button. The email text is made from the facts. One email to each TA for the whole group.',m:['from research','our assumption','not checked by a real teacher'],d:'D44, D61, D80, D91',go:'s010',el:'.act'},
  {p:'No reason in words',s:'Facts in plain words, and "We do not know why"',r:'Each flag is a sentence, for example "0 minutes online in weeks 6 and 7". We never guess the reason, because a wrong guess can hurt a student.',m:['from research','our assumption'],d:'D23, D35',go:'s010',el:'.card',has:'What the data shows'},
  {p:'The teacher cannot say "this flag is wrong"',s:'"Mark as wrong" on each flag',r:'The flag is struck out. If all flags are wrong, the student moves to "All flags marked wrong". "Undo" brings it back.',m:['from research','our assumption','not checked by a real teacher'],d:'D53, D59',go:'s027',el:'button',has:'Mark as wrong'},
  {p:'...and why the flag is wrong',s:'Not built',r:'A note box to write the reason.',m:['from research','not built'],d:'D95'}]},
 {t:'4. Messy data cases',items:[
  {p:'Two students called Ana Jovanović',s:'Show the ID and group next to every name',r:'S001 in Group 1 and S017 in Group 2.',m:['from data','our assumption'],d:'D13, D94',go:'all',el:'tr',has:'Ana Jovanović',all:true},
  {p:'Nemanja left the course on 5 Oct',s:'Not on the list; shown as "left"',r:'His work after 5 Oct is not counted.',m:['from data','our assumption'],d:'D14, D20',go:'tasks',el:'.card',has:'Who is not on the list'},
  {p:'Amara joined late (30 Sep)',s:'"not joined", never "missing"',r:'No rows for 3 early items.',m:['from data','our assumption'],d:'D15, D21',go:'all',el:'tr',has:'Amara'},
  {p:"Aleksandra's midterm is excused",s:'"excused", not missing',r:'Make-up exam on 4 Nov.',m:['from data','our assumption'],d:'D22',go:'all',el:'tr',has:'Aleksandra'},
  {p:'6 Assignment 2 hand-ins not graded after 10 days',s:'A grading task for Mila, not a student problem',r:'The To do page lists the 6 names. Daniel\'s card says it waits for her grading.',m:['from data','our assumption'],d:'D29, D93',go:'tasks',el:'.card',has:'Your grading'},
  {p:'Quiz 4: 21 of 28 students under 50%',s:'A course task: check Quiz 4 with the TAs',r:'The code finds such a quiz by itself (more than half under 50%, at least 10 graded). The limits are our assumption. "Change something in the course" is one of Mila\'s actions (from brief).',m:['from data','our assumption','from brief'],d:'D24, D65',go:'tasks',el:'.act'},
  {p:'Week 8 is not over (data ends Wed 10:00)',s:'Week 8 bar is grey and not used',r:'A part week looks like a drop.',m:['from data','our assumption'],d:'D12, D33',go:'s010',el:'.chart'},
  {p:'Odd scores: 104%, late penalty, extension, 2 attempts',s:'Best attempt counts; a note explains odd values',r:'Best of 2 attempts counts. Small text under a score shows bonus, late or extension.',m:['from data','our assumption'],d:'D25, D27, D43, D72',go:'all',el:'tr',has:'Priya'},
  {p:'Early hand-ins and work not due yet',s:'"early" and "not due", never "missing"',r:'5 early Assignment 3 hand-ins.',m:['from data','our assumption'],d:'D18, D30',go:'all',el:'tr',has:'Sofia Rossi'},
  {p:'Practice set has no row for 14 students',s:'Shown as "practice", never a problem',r:'It does not count toward the grade.',m:['from data','our assumption'],d:'D17',go:'s015-record',el:'.card',has:'All items'}]}];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const all=B.flatMap(b=>b.items);
const box=document.createElement('div');box.className='rvw';document.body.appendChild(box);
let open=false,cur=-1,hidden=false;
function marks(m){return m.map(x=>`<span class="rvm${/not /.test(x)?' rvw-warn':''}">${esc(x)}</span>`).join('')}
function draw(){
  if(hidden){box.innerHTML='';return}
  if(!open){box.innerHTML=`<button type="button" class="rvb" data-rv="open" aria-expanded="false">Review guide</button>`;return}
  let h=`<section class="rvp" role="dialog" aria-label="Review guide"><div class="rvh"><div><div class="rvk">For reviewers · not part of Mila's screen</div><div class="rvt">Problems → solutions</div></div><button type="button" class="rvx" data-rv="close" aria-label="Close the review guide">×</button></div>`;
  if(cur<0){h+=`<div class="rvs">`+B.map(b=>`<div class="rvg">${esc(b.t)}</div>`+b.items.map(it=>{const i=all.indexOf(it);return `<button type="button" class="rvi" data-rv="${i}">${esc(it.p)}${it.go?'':' <span class="rvm">not built</span>'}</button>`}).join('')).join('')+`</div><div class="rvf">Beyond the brief: this menu is our addition for review. <button type="button" class="rvl" data-rv="hide">Hide the guide</button></div>`}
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
  const els=[...document.querySelectorAll(it.el)].filter(e=>!it.has||e.textContent.includes(it.has)).filter(e=>!e.closest('.rvw'));
  const pick=it.all?els:els.slice(0,1);if(!pick.length)return false;
  pick.forEach(e=>e.classList.add('rv-hl'));if(scroll)pick[0].scrollIntoView({block:matchMedia('(max-width: 767px)').matches?'start':'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return true}
function show(i){cur=i;document.querySelectorAll('.rv-hl').forEach(e=>e.classList.remove('rv-hl'));draw();const it=all[i];if(!it.go)return;
  if(location.hash.slice(1)!==it.go)location.hash=it.go;
  let n=0;const t=setInterval(()=>{if(mark()||++n>20)clearInterval(t)},60)}
box.addEventListener('click',e=>{const b=e.target.closest('[data-rv]');if(!b)return;const v=b.dataset.rv;
  if(v==='open'){open=true;draw();const f=box.querySelector('.rvi');f&&f.focus()}
  else if(v==='close'){open=false;cur=-1;document.querySelectorAll('.rv-hl').forEach(e=>e.classList.remove('rv-hl'));draw();box.querySelector('.rvb').focus()}
  else if(v==='hide'){hidden=true;document.querySelectorAll('.rv-hl').forEach(e=>e.classList.remove('rv-hl'));draw()}
  else if(v==='back'){cur=-1;draw()}
  else show(+v)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open&&!document.querySelector('.drawer.on, .drawer[open]')){open=false;cur=-1;draw()}});
// the app redraws the page after clicks; put the highlight back when it does
new MutationObserver(()=>{if(open&&cur>=0&&all[cur].go&&location.hash.slice(1)===all[cur].go&&!document.querySelector('.rv-hl'))mark(false)}).observe(document.getElementById('body')||document.body,{childList:true,subtree:true});
draw()})();
