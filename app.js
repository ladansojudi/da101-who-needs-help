const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
fetch('course.json').then(r=>r.json()).then(start).catch(e=>{$('#body').innerHTML='<main class="main" id="main"><h1 class="h1">Could not load the course data</h1><p class="muted">The file course.json did not load ('+esc(e.message)+'). Check that it is in the same folder as this page, then reload the page.</p></main>'});
function start(D){
const R=analyse(D),S=Object.fromEntries(R.rows.map(r=>[r.st.id,r])),G=Object.fromEntries(D.course.groups.map(g=>[g.id,g]));
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const fmt=s=>{const d=new Date(s);return d.getDate()+' '+MON[d.getMonth()]};
const first=n=>n.split(' ')[0];
const join=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const half=Math.round(R.classMedian*LIMIT);
const LAB={handin:'Not handing in',quiet:'Gone quiet',low:'Low results',lowact:'Always low online'};
const st={view:'help',sel:null,tab:'sum',wrong:{},contact:{},wrote:{},asked:{},quizSent:false,mail:null,toast:null,allBy:'flag'};
// ---------- helpers on the data ----------
const live=r=>r.facts.filter(f=>!st.wrong[r.st.id+f.type]);
const level=r=>levelOf(r,live(r).length); // rules are in logic.js
const cmp=(a,b)=>compareUrgency(urgencyOf(a,live(a)),urgencyOf(b,live(b)));
const flagged=R.rows.filter(r=>r.facts.length).sort(cmp);
const inLevel=l=>flagged.filter(r=>level(r)===l);
const nowByGroup=g=>inLevel('now').filter(r=>r.st.group_id===g);
const watchByGroup=g=>inLevel('watch').filter(r=>r.st.group_id===g);
const groupMail=g=>{const n=nowByGroup(g),w=watchByGroup(g),e=draftTA(g,n,w);e.gid=g;e.base={now:n.map(r=>r.st.id),watch:w.map(r=>r.st.id)};e.out=[];return e};
// Canvas "Message Students Who" pattern: the rules pick the students, Mila sees them and can take one out before she sends
function retaMail(out){const e=st.mail.e,keep=i=>!out.includes(i),n=e.base.now.filter(keep).map(i=>S[i]),w=e.base.watch.filter(keep).map(i=>S[i]);
  const x=draftTA(e.gid,n,w);Object.assign(x,{gid:e.gid,base:e.base,out});st.mail.e=x}
const titleOf=i=>short(i.title), lc=t=>/^midterm/i.test(t)?'the midterm exam':t;
const itemList=its=>join(its.map(i=>lc(titleOf(i))));
const taFirst=r=>first(G[r.st.group_id].ta);
const pct=p=>Math.round(p*100)+'%';
const strongest=r=>live(r)[0];
function sug(r){ // suggested action (our assumption, see D44, D61)
  const L=live(r),f=L[0],nm=first(r.st.name),ta=taFirst(r),g=G[r.st.group_id];
  if(!f)return null;
  const other=[];
  if(f.type==='handin'){
    const q=L.find(x=>x.type==='quiet'&&x.zero),lo=L.find(x=>x.type==='low'),la=L.find(x=>x.type==='lowact');
    const n=f.items.length;
    return {short:'write to '+nm,title:`Write to ${nm} this week.`,
      why:`${n} item${n>1?'s are':' is'} not handed in. Missing work is the most urgent flag. In the email, ask how ${nm} is and offer more time if there is a good reason.`,
      main:{k:'student',label:'Email '+nm},alt:{k:'ta',label:`Email ${ta} (TA)`},
      other:q?`Ask ${ta} to see ${nm} in the lab (${g.lab}).`:lo?`Invite ${nm} to your office hours (for low results).`:la?`Invite ${nm} to your office hours (for low online time).`:''};
  }
  if(f.type==='quiet'){
    const lo=L.find(x=>x.type==='low');
    return {short:`ask ${ta} to check in`,title:`Ask ${ta} (TA) to check in with ${nm} in the lab.`,
      why:(L.length===1?'Online time dropped, and this is the only flag, so a light check is enough. ':'Online time dropped. This is the most urgent flag. ')+`${ta} runs ${nm}'s lab every week (${g.lab}).`,
      main:{k:'ta',label:`Email ${ta} (TA)`},alt:{k:'student',label:'Email '+nm},
      other:lo?`Invite ${nm} to office hours (for the low ${lo.mid?'midterm':'quiz results'}).`:''};
  }
  return {short:'invite to office hours',title:`Invite ${nm} to your office hours.`,why:`"${LAB[f.type]}" is the most urgent flag.`,
    main:{k:'student',label:'Email '+nm},alt:{k:'ta',label:`Email ${ta} (TA)`},other:''};
}
const contacted=r=>!!st.contact[r.st.id];
const isDone=r=>contacted(r)||(!!st.asked[r.st.id]&&(sug(r)||{main:{}}).main.k==='ta'); // D134: TA email closes the task only when the suggested action is the TA
const notContacted=()=>inLevel('now').filter(r=>!isDone(r));
// ---------- charts ----------
function chart(r){ // bar chart: this student's minutes per week, with the class median and the "half" limit
  const a=r.act,W=D.current_week,vals=Object.values(a),med=R.classMedian,lim=med*LIMIT,mx=Math.max(...vals,med*1.2,10),h=120,top=18,VW=720,step=(VW-20)/W,bw=Math.min(52,step*.62);
  const y=v=>top+h-(v/mx)*h;
  let s=`<div class="chart"><div class="chd"><div class="cht">Minutes online per week</div><div class="clg"><span><i class="lgb"></i>${esc(first(r.st.name))}</span><span><i class="lgm"></i>Class median ${med}</span><span><i class="lgl"></i>Half of median ${half}</span><span><i class="lgw"></i>Week ${W} not over</span></div></div>`;
  s+=`<svg viewBox="0 0 ${VW} ${top+h+24}" width="100%" style="display:block;font:11px -apple-system,BlinkMacSystemFont,'SF Pro Text','Helvetica Neue',system-ui,sans-serif" role="img" aria-label="${esc(chartText(r))}">`;
  s+=`<line x1="0" x2="${VW}" y1="${top+h}" y2="${top+h}" stroke="#e5e5ea"/>`;
  for(let w=1;w<=W;w++){const v=a[w],x=10+(w-1)*step+(step-bw)/2;
    if(v!==undefined){s+=`<rect x="${x}" y="${y(v)}" width="${bw}" height="${Math.max(top+h-y(v),v?2:0)}" rx="4" fill="${w===W?'#8e8e93':'#0066cc'}"/><text x="${x+bw/2}" y="${y(v)-5}" text-anchor="middle" fill="#424245" font-weight="600">${v}</text>`}
    else s+=`<text x="${x+bw/2}" y="${top+h-5}" text-anchor="middle" fill="#636366">–</text>`;
    s+=`<text x="${x+bw/2}" y="${top+h+16}" text-anchor="middle" fill="#636366">Week ${w}</text>`}
  s+=`<line x1="0" x2="${VW}" y1="${y(med)}" y2="${y(med)}" stroke="#8e8e93" stroke-width="1.5"/><line x1="0" x2="${VW}" y1="${y(lim)}" y2="${y(lim)}" stroke="#d70015" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  return s+`</svg><div class="sm muted" style="margin-top:6px">Week ${W} is not over, so it is not used in the flags.</div></div>`}
function chartText(r){const W=D.current_week,a=r.act,p=[];for(let w=1;w<=W;w++)p.push(`week ${w}${w===W?' (not over)':''}: ${a[w]===undefined?'no data':a[w]+' minutes'}`);return 'Minutes online per week. '+p.join(', ')+`. Class median ${R.classMedian} minutes. Half of the class median is ${half} minutes.`}
// ---------- cell text for tables ----------
function cell(r,it){const s=r.st,rows=r.byItem[it.id]||[],g=rows.filter(x=>x.status==='graded'&&x.score!=null);
  if(g.length){const b=g.reduce((m,x)=>x.score>m.score?x:m),p=b.score/it.max_points;
    const notes=[b.late_days>0?`late ${b.late_days} d (penalty already in the score)`:'',b.score>it.max_points?'bonus points':'',b.extension_until?'extension to '+fmt(b.extension_until):''].filter(Boolean);
    const nn=[b.late_days>0?'late':'',b.score>it.max_points?'bonus':'',b.extension_until?'ext.':''].filter(Boolean).join(', ');
    return {t:Math.round(p*100)+'%',note:nn,red:p<LIMIT,tip:`${it.title}: best attempt ${b.score}/${it.max_points}${notes.length?' · '+notes.join(', '):''}`}}
  const o=rows[0];
  if(o&&o.status==='excused')return {t:'excused',grey:1,tip:'Excused. Not counted as missing.'};
  if(o&&o.status==='submitted')return it.due_at<D.as_of?{t:'to grade',amber:1,tip:'Handed in. Waiting for you to grade it.'}:{t:'early',grey:1,tip:'Handed in early. Not due yet.'};
  if(o&&o.status==='missing'){if(s.status!=='active'&&it.due_at>s.status_changed_on)return {t:'left',grey:1,tip:'Left the course on '+fmt(s.status_changed_on)+'. Not counted.'};
    return {t:'missing',red:1,tip:'Nothing handed in. Due '+fmt(it.due_at)+'.'}}
  if(it.due_at>D.as_of)return {t:'not due',grey:1,tip:'Not due yet. Never called missing.'};
  if(s.enrolled_on>it.due_at.slice(0,10))return {t:'not joined',grey:1,tip:'Joined '+fmt(s.enrolled_on)+', after the deadline. Not counted.'};
  return {t:'–',grey:1,tip:'No row in the data for this item.'}}
// ---------- e-mail drafts (text is our assumption; nothing is sent) ----------
function factLine(r){const p=[];const L=r.facts;
  const q=L.find(f=>f.type==='quiet'),h=L.find(f=>f.type==='handin'),lo=L.find(f=>f.type==='low'&&f.mid);
  if(q&&q.zero)p.push('0 minutes online in weeks '+(R.full-1)+' and '+R.full+'.');
  if(h)p.push(`${join(h.items.map(i=>lc(titleOf(i))).map((x,i)=>i===0?x[0].toUpperCase()+x.slice(1):x))} ${h.items.length>1?'are':'is'} not handed in.`);
  if(q&&!q.zero)p.push(`online time went down, from about ${r.avgEarly} to ${r.avgLate} minutes a week.`);
  if(lo)p.push(`Midterm exam ${pct(lo.mid.p)}.`);
  return p.join(' ').replace(/^./,c=>c.toUpperCase())}
function draftStudent(r){const nm=first(r.st.name),g=G[r.st.group_id],h=live(r).find(f=>f.type==='handin'),q=live(r).find(f=>f.type==='quiet'),lo=live(r).find(f=>f.type==='low'&&f.mid);
  const a=[];
  if(h)a.push(`${join(h.items.map(i=>lc(titleOf(i))))} ${h.items.length>1?'are':'is'} not handed in`);
  if(q&&q.zero)a.push(`you have not been online for two weeks`);
  if(q&&!q.zero)a.push(`you have been online less in the last weeks (about ${r.avgLate} minutes a week, before about ${r.avgEarly})`);
  if(lo)a.push(`your midterm exam result was ${pct(lo.mid.p)}`);
  const body=`Hi ${nm},\n\nI see that ${join(a)}. I hope you are OK.\n\nIf there is a reason, I can give you an extension. Can you reply this week? You can also talk to ${taFirst(r)}, your TA, in the lab on ${g.lab.replace(' ',' at ')}.\n\nBest,\nMila`.replace('Tuesdays at','Tuesday at').replace('Thursdays at','Thursday at');
  return {title:'Email to '+nm,to:`${r.st.name} (${r.st.id})`,subject:'DA101: checking in',body,ids:[r.st.id],kind:'student',sentLabel:'Email to '+nm}}
function draftTA(gid,rows,watch){watch=watch||[];const g=G[gid],ta=first(g.ta),n=rows.length,day=g.lab.replace(/s (\d)/,' ($1').replace(/(\d\d:\d\d)$/,'$1)');
  const self=[...rows,...watch].filter(r=>st.wrote[r.st.id]).map(r=>first(r.st.name));
  const who=n===1?first(rows[0].st.name):n>1?'these '+n+' students':'';
  const ask=n===1?`Please ask ${first(rows[0].st.name)} how things are going`:n>1?'Please ask them how things are going':'';
  const wl=watch.length?`To watch (one flag, less urgent):\n${watch.map(r=>`- ${r.st.name}: ${factLine(r)}`).join('\n')}\n\n`:'';
  const body=n?`Hi ${ta},\n\nCan you check in with ${who} from ${g.name} in the lab on ${day}?\n\n${rows.map(r=>`- ${r.st.name}: ${factLine(r)}`).join('\n')}\n\n${wl}${self.length?`I have already written to ${join(self)}. `:''}We do not know the reasons. ${ask}, and tell me what you hear.\n\nThanks,\nMila`
    :`Hi ${ta},\n\nCan you keep an eye on ${watch.length>1?'these students':first(watch[0].st.name)} from ${g.name} in the lab on ${day}?\n\n${watch.map(r=>`- ${r.st.name}: ${factLine(r)}`).join('\n')}\n\n${self.length?`I have already written to ${join(self)}. `:''}We do not know the reasons. Tell me what you hear.\n\nThanks,\nMila`;
  const names=rows.map(r=>first(r.st.name)),about=n>1?n+' students':n?names[0]:watch.map(r=>first(r.st.name)).join(' and ');
  return {title:`Email to ${ta} (TA) about ${about}${n&&watch.length?` (+${watch.length} to watch)`:''}`,to:`${g.ta} (TA, ${g.name})`,subject:`DA101: please check in with ${n>1?n+' students':n?names[0]:about} in ${g.name}`,body,ids:[...rows,...watch].map(r=>r.st.id),kind:'ta',ta,sentLabel:`Email to ${ta} (TA)`}}
function draftQuiz(){const c=R.classLow.Q4,q=c.item;
  return {title:`Email to both TAs about ${short(q.title)}`,to:D.course.groups.map(g=>g.ta).join(' and ')+' (TAs)',subject:`DA101: ${short(q.title)} results`,
  body:`Hi ${D.course.groups.map(g=>first(g.ta)).join(' and ')},\n\n${c.low} of ${c.took} students who took ${short(q.title)} (${q.title.split(' - ')[1]}) scored below 50% (best attempt). This looks like a problem with the quiz or the topic, not with the students.\n\nCan we look at ${short(q.title)} together this week? For example: were the questions clear, and was the topic covered in the labs before the quiz?\n\nThanks,\nMila`,
  ids:[],kind:'quiz',sentLabel:`Email to both TAs about ${short(q.title)}`}}
// ---------- views ----------
function phrasesAll(r){return phrases(r,r.facts)}
function phrases(r,list){const P=[];for(const f of (list||live(r))){
  if(f.type==='handin'){const ex=f.items.find(x=>x.category==='exam');P.push({short:ex?`Missed the midterm${f.items.length>1?' + '+(f.items.length-1)+' more':''}`:`${f.items.length} item${f.items.length>1?'s':''} not handed in`,
    long:ex?`Missed the midterm exam.${f.items.length>1?' '+(f.items.length-1)+' more item'+(f.items.length>2?'s are':' is')+' not handed in.':''}`:`${f.items.length} item${f.items.length>1?'s are':' is'} not handed in.`})}
  if(f.type==='quiet')P.push(f.zero?{short:'0 min online, 2 weeks',long:`0 minutes online in weeks ${R.full-1} and ${R.full}.`}:{short:`Online ${r.avgEarly} → ${r.avgLate} min a week`,long:`Online time fell from about ${r.avgEarly} to ${r.avgLate} minutes a week.`});
  if(f.type==='low')P.push(f.mid?{short:'Midterm '+pct(f.mid.p),long:`Midterm exam ${pct(f.mid.p)} (pass mark 50%).`}:{short:f.quizzes.length+' quizzes under 50%',long:f.quizzes.length+' quizzes under 50%.'});
  if(f.type==='lowact')P.push({short:'Low online since week 1',long:`Low online time every week since the start (about ${r.avgAll} minutes a week).`});}
  return P}
const ini=n=>n.split(' ').map(x=>x[0]).slice(0,2).join('');
function listCard(r){const nm=r.st.name,lv=level(r),P=phrases(r),sel=st.sel===r.st.id&&st.view==='help'&&st.page!=='tasks';
  const dot=lv==='now'?'#d70015':lv==='watch'?'#c93400':'#8e8e93';
  const right=contacted(r)?'<span class="ok">✓ Contacted</span>':st.asked[r.st.id]?(isDone(r)?`<span class="ok">✓ ${esc(st.asked[r.st.id])} asked</span>`:`<span class="sm muted" style="white-space:nowrap">${esc(st.asked[r.st.id])} asked</span>`):'';
  const L=live(r),PA=phrasesAll(r),badges=r.facts.map((f,i)=>{const w=st.wrong[r.st.id+f.type];return `<span class="chip sm2 ${w?'x':f===L[0]&&lv==='now'?'red':'amb'}">${esc(PA[i].short)}</span>`}).join('');
  const tip=r.facts.map((f,i)=>`${LAB[f.type]}: ${PA[i].long}${st.wrong[r.st.id+f.type]?' (marked wrong)':''}`).join(' ');
  const line=P.length?P.slice(0,2).map(p=>p.short).join(' · '):'All flags marked wrong';
  return `<a href="#${r.st.id.toLowerCase()}" class="item ${sel?'sel':''} ${contacted(r)?'done':''}" data-open="${r.st.id}"${sel?' aria-current="page"':''}><div class="av" aria-hidden="true">${ini(nm)}</div><div style="flex:1;min-width:0"><div class="it1"><b>${esc(nm)}</b>${right}</div><div class="sm muted one" style="margin-top:2px" aria-hidden="true">${esc(line)}</div><span class="sr">${esc(tip)}</span>${r.toGrade.length?`<div class="tag">${titleOf(r.toGrade[0])} waits for your grading</div>`:''}</div><div class="tipbox" aria-hidden="true">${r.facts.map((f,i)=>`<div><b>${LAB[f.type]}:</b> ${esc(PA[i].long)}${st.wrong[r.st.id+f.type]?' (marked wrong)':''}</div>`).join('')}</div></a>`}
function notOnList(){
  const wd=R.rows.filter(r=>r.withdrawn).map(r=>r.st),lj=D.students.filter(s=>s.enrolled_on>D.course.term_start&&s.status==='active');
  const ex=D.submissions.filter(s=>s.status==='excused'),wait=D.submissions.filter(s=>s.status==='submitted'&&R.items[s.item_id].due_at<D.as_of),early=D.submissions.filter(s=>s.status==='submitted'&&R.items[s.item_id].due_at>=D.as_of);
  const li=[...wd.map(s=>`<b>${esc(s.name)}</b> (${s.id}) left the course on ${fmt(s.status_changed_on)}. Work due after that is not counted.`),
   ...lj.map(s=>`<b>${esc(s.name)}</b> (${s.id}) joined on ${fmt(s.enrolled_on)}. Work due before that is not counted.`),
   ...ex.map(s=>`<b>${esc(D.students.find(x=>x.id===s.student_id).name)}</b> (${s.student_id}): ${lc(titleOf(R.items[s.item_id]))} is excused. It is not counted as missing.`),
   `${wait.length} submissions are past the deadline and wait for you to grade them. That is not the students' problem.`,
   `${early.length} submissions came early, for work that is not due yet.`,
   `One missing quiz alone is not flagged, because the lowest quiz is dropped (grading policy).`,
   ...inLevel('none').map(r=>`<b>${esc(r.st.name)}</b> (${r.st.id}): you marked every flag as wrong.`)];
  return {n:li.length,html:li.map(x=>`<li>${x}</li>`).join('')}}
function taskData(){const c=R.classLow.Q4;
  const gr={};D.submissions.filter(s=>s.status==='submitted'&&R.items[s.item_id].due_at<D.as_of).forEach(s=>{(gr[s.item_id]=gr[s.item_id]||[]).push(s.student_id)});
  return {c,gr,n:Object.keys(gr).length+(c?1:0)}}
function listHtml(){
  const now=inLevel('now'),wa=inLevel('watch'),no=inLevel('none'),T=taskData(),done=now.length-notContacted().length;let h='';
  
  h+=`<div class="sec"><h2 class="sech">Needs help now <button type="button" class="info" data-tip="Order: no time online for 2 weeks first, then more flags." aria-label="How the list is ordered: no time online for 2 weeks first, then more flags.">i</button></h2><span class="cnt">${done} of ${now.length} done</span></div>`;
  for(const g of D.course.groups){const rs=nowByGroup(g.id);if(!rs.length)continue;
    h+=`<div class="cap"><span>${g.name} · TA ${g.ta}</span>${(()=>{const w=watchByGroup(g.id),names=[...rs,...w].map(x=>first(x.st.name)),txt=`Email ${first(g.ta)} about ${names.length>1?names.slice(0,-1).join(', ')+' and '+names.slice(-1):names[0]}`;return `<button type="button" class="tabtn" data-do="gmail" data-g="${g.id}" aria-label="${esc(txt)}" title="${esc(txt)}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>Email ${esc(first(g.ta))}<span class="tabn">${names.length}</span></button>`})()}</div>${rs.map(listCard).join('')}`}
  if(!now.length)h+=`<div class="sm muted" style="padding:6px 20px">No student needs help now.</div>`;
  h+=`<div class="sec"><h2 class="sech">To watch</h2><span class="n">${wa.length}</span></div>${wa.map(listCard).join('')||'<div class="sm muted" style="padding:2px 20px 6px">No student to watch.</div>'}`;
  if(no.length)h+=`<div class="sec"><h2 class="sech">All flags marked wrong</h2><span class="n">${no.length}</span></div>${no.map(listCard).join('')}`;
  h+=`<div class="rail-f"><a href="#all" data-go="all" class="allb">See all ${R.rows.length} students <span aria-hidden="true">›</span></a><a href="#tasks" data-go="tasks">Who is not on the list, and why (${notOnList().n})</a></div>`;
  return h}
function mainTasks(){const T=taskData(),c=T.c,nl=notOnList();let h=`<h1 class="h1">To do</h1><div class="muted" style="margin-bottom:16px">Things for you and the TAs, not for one student.</div>`;
  for(const [id,ids] of Object.entries(T.gr)){const it=R.items[id],days=Math.round((new Date(D.as_of.slice(0,10))-new Date(it.due_at.slice(0,10)))/864e5);
    h+=`<div class="card pad"><div class="kicker" style="color:#b35300">Your grading</div><h2 class="h2">Grade ${titleOf(it)} (${ids.length} need grading)</h2><div class="muted">Due ${fmt(it.due_at)}, ${days} days ago. The students did their part. Do this in your gradebook. This app does not grade.</div><div class="chips" style="margin-top:10px">${ids.map(i=>`<span class="chip">${esc(S[i].st.name)}</span>`).join('')}</div></div>`}
  if(c){const q=short(c.item.title);h+=`<div class="card pad act"><div class="kicker">Suggested action</div><div class="hd" style="align-items:flex-end;flex-wrap:wrap"><div><h2 class="h2">Check ${q} with the TAs</h2><div class="muted">${c.low} of ${c.took} students who took ${q} scored below 50% (best attempt). This looks like a problem with the quiz or the topic, so low ${q} scores do not count in student flags. A missing ${q} does.</div></div>${st.quizSent?'<span class="ok">✓ Email sent</span>':'<button type="button" class="btn pri" data-do="quizmail">Email both TAs</button>'}</div><div class="sm muted" style="margin-top:10px">${c.none.length} of ${c.active} students have no graded ${q}: ${c.none.map(s=>s.name).join(', ')}.</div></div>`}
  h+=`<div class="card pad"><div class="kicker" style="color:#636366">For your information</div><h2 class="h2">Who is not on the list, and why</h2><ul class="muted" style="margin:6px 0 0;padding-left:18px">${nl.html}</ul></div>`;
  if(!Object.keys(T.gr).length&&!c)h+=`<div class="card pad"><div class="muted">Nothing to do for the course this week.</div></div>`;
  return h}
function keyFacts(r){ // three numbers from course.json, same for every student, so pages can be compared
  const online=r.avgLate!==undefined?{v:r.avgLate+' min',s:`a week, weeks ${R.full-2} to ${R.full} · was ${r.avgEarly} in weeks 1 to 4`}:{v:(r.avgAll??'–')+' min',s:`a week on average, weeks 1 to ${R.full}`};
  const missedMid=r.missing.some(i=>i.category==='exam');
  const mid=r.mid?{v:pct(r.mid.p),s:'pass mark 50%'}:missedMid?{v:'Missed',s:'no exam handed in'}:{v:'–',s:'no grade'};
  const n=r.missing.length;
  const tile=(l,x)=>`<div><div class="l">${l}</div><div class="v">${x.v}</div><div class="s">${x.s}</div></div>`;
  return `<div class="kf">${tile('Online time',online)}${tile('Not handed in',{v:n,s:n?r.missing.slice(0,2).map(i=>titleOf(i)).join(', ')+(n>2?' + '+(n-2)+' more':''):'nothing missing'})}${tile('Midterm',mid)}</div>`}
function mainFacts(r){const s=r.st,g=G[s.group_id],L=live(r),f=L[0],A=sug(r),nm=first(s.name);
  const P=phrases(r),lv=level(r);
  const summary=`<div class="sect" style="border-top:0;padding-top:0">${P.length?P.map(p=>esc(p.long)).join(' '):'You marked every flag as wrong.'}</div>`;
  const stats=keyFacts(r);
  let act='';
  if(!A)act=`<div class="card" style="margin-top:16px;padding:18px 20px"><div class="kicker">Suggested action</div><h2 class="h2">No action needed.</h2><div class="muted sm">You marked every flag for ${nm} as wrong, so ${nm} is off the list.</div></div>`;
  else act=`<div class="card pad act"><div class="kicker">Suggested action</div><div><div><h2 class="h2">${esc(A.title)}</h2><div class="muted sm" style="max-width:520px;margin-top:2px">${esc(A.why)}</div></div><div class="actbtns"><button type="button" class="btn pri" data-do="draft" data-k="${A.main.k}">${esc(A.main.label)}</button><button type="button" class="btn" data-do="draft" data-k="${A.alt.k}">${esc(A.alt.label)}</button></div></div>${A.other?`<div class="sm muted" style="margin-top:10px"><b style="font-weight:500;color:#424245">Or:</b> ${esc(A.other)}</div>`:''}${contacted(r)?`<div class="sm" style="margin-top:10px;color:#1e7a34;font-weight:500">✓ Contacted: you wrote to ${esc(nm)}.</div>`:''}${st.asked[s.id]?`<div class="sm muted" style="margin-top:6px">You asked ${esc(st.asked[s.id])} (TA) to check in. ${isDone(r)?'This was the suggested action, so this task is done.':`This does not count as contacting ${esc(nm)}.`}</div>`:''}</div>`;
  const sects=r.facts.map(fl=>{const w=st.wrong[s.id+fl.type];let b='';
    if(fl.type==='handin')b=`<div class="dl">${fl.items.map(i=>`<div><span>${titleOf(i)}</span><span class="muted">due ${fmt(i.due_at)}</span></div>`).join('')}</div>`;
    if(fl.type==='quiet')b=`<div class="dl"><div><span>Weeks 1 to 4</span><span>about ${r.avgEarly} min a week</span></div><div><span>Weeks ${R.full-2} to ${R.full}</span><span>about ${r.avgLate} min a week</span></div>${fl.zero?`<div><span>Weeks ${R.full-1} and ${R.full}</span><span class="rd">0 min</span></div>`:''}</div>${chart(r)}`;
    if(fl.type==='low')b=`<div class="dl">${fl.mid?`<div><span>Midterm exam</span><span><span class="rd">${pct(fl.mid.p)}</span> <span class="muted">· pass mark 50%</span></span></div>`:''}${fl.quizzes.map(q=>`<div><span>${short(q.item.title)}</span><span class="rd">${pct(q.p)}</span></div>`).join('')}</div>${fl.quizzes.length?'<div class="sm muted" style="margin-top:6px">Quiz scores are the best attempt.</div>':''}`;
    if(fl.type==='lowact')b=`<div class="dl"><div><span>Weeks 1 to ${R.full}</span><span>about ${r.avgAll} min a week</span></div><div><span>Half the class median</span><span>${half} min a week</span></div></div><div class="sm muted" style="margin-top:6px">Low in every full week, so this is not a new drop.</div>${r.facts.some(x=>x.type==='quiet')?'':chart(r)}`;
    const dot=fl===L[0]&&level(r)==='now'?'#d70015':'#c93400';
    return `<div class="sect"><h3 class="h4"><span><span class="dot" style="background:${w?'#8e8e93':dot}"></span>${LAB[fl.type]}${w?' · marked wrong':''}</span><button type="button" class="lnk" data-do="wrong" data-t="${fl.type}" aria-label="${w?'Mark':'Mark'} &quot;${LAB[fl.type]}&quot; as ${w?'right':'wrong'}">${w?'Mark as right':'Mark as wrong'}</button></h3><div class="${w?'wrongb':''}">${b}</div></div>`}).join('');
  const also=[...r.toGrade.map(i=>`${titleOf(i)} was handed in and waits for your grading.`),...(r.onlyQuiz?[`${titleOf(r.onlyQuiz)} is missing, but one missing quiz alone gives no flag.`]:[])];
  const one=r.facts.length===1?'<div class="sm muted" style="margin-top:8px">No other flag for this student.</div>':'';
  return head(r,'sum')+`<div class="sgrid"><div class="scol">${act}
  <div class="card evid"><h2 class="h2" style="padding:18px 20px 4px;margin:0">What the data shows</h2><div class="evk">${stats}</div>${sects}${one?`<div class="sect" style="padding-top:0;border:0">${one}</div>`:''}${also.length?`<div class="sect sm muted"><b style="color:#1d1d1f">Also in the data:</b> ${also.join(' ')}</div>`:''}<div class="sect sm muted"><b style="color:#1d1d1f">We do not know why.</b> The data shows what happened, not the reason.</div></div></div></div>`}
function head(r,tab){const s=r.st,g=G[s.group_id],lv=level(r),id=s.id.toLowerCase();
  const pill=lv==='now'?'<span class="pill red">Needs help now</span>':lv==='watch'?'<span class="pill amb">To watch</span>':lv==='none'?'<span class="pill">All flags marked wrong</span>':'';
  const t=(k,href,label)=>`<a href="#${href}" data-go="${href}" class="${tab===k?'on':''}"${tab===k?' aria-current="page"':''}>${label}</a>`;
  const f=(l,v,c)=>`<div${c?` class="${c}"`:''}><dt>${l}</dt><dd>${v}</dd></div>`;
  const meta=[s.id,g.name,'TA '+esc(g.ta),'Lab '+g.lab,'Last active '+(s.last_active_at?fmt(s.last_active_at):'–')].map(x=>`<span>${x}</span>`).join('');
  return `<header class="phead"><div class="av pav" aria-hidden="true">${s.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</div><div class="pmain"><div class="pname"><h1 class="h1">${esc(s.name)}</h1>${pill}</div><div class="pmeta">${meta}</div><div class="pmail"><a href="mailto:${esc(s.email)}" onclick="return false" title="Demo: opens nothing">${esc(s.email)}</a> · enrolled ${fmt(s.enrolled_on)}</div></div></header><nav class="utabs ubar" aria-label="Student views">${t('sum',id,'Summary')}${t('record',id+'-record','Full record')}</nav>`}
function mainRecord(r){
  const rows=D.items.map(it=>{const c=cell(r,it);return `<tr><td style="padding:7px 20px;border-top:1px solid #e5e5ea">${esc(it.title)}${it.counts_toward_grade?'':' <span class="muted">(practice)</span>'}</td><td class="muted" style="border-top:1px solid #e5e5ea">${fmt(it.due_at)}</td><td style="border-top:1px solid #e5e5ea" class="${c.red?'rd':c.grey?'gy':''}">${c.t}${c.note?` <span class="cn">${c.note}</span>`:''}<div class="sm muted">${esc(c.tip)}</div></td></tr>`}).join('');
  return head(r,'record')+`<div class="card" style="margin-top:20px"><h2 class="h2" style="padding:14px 20px;margin:0">All items <span class="muted sm" style="font-weight:400">· scores are the best attempt</span></h2><table style="width:100%;border-collapse:collapse;font-size:13px"><caption class="sr">All items for ${esc(r.st.name)}, with due date and result</caption><thead><tr class="muted sm"><th scope="col" style="text-align:left;padding:6px 20px;font-weight:500">Item</th><th scope="col" style="text-align:left;font-weight:500">Due</th><th scope="col" style="text-align:left;font-weight:500">Result</th></tr></thead><tbody>${rows}</tbody></table><div style="padding:6px 20px 16px;border-top:1px solid #e5e5ea">${chart(r)}</div></div>`}
function drawerHtml(){const e=st.mail.e;
  return `<div class="scrim" data-do="close"></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="mailtitle">
  <div class="hd" style="padding:20px 24px;border-bottom:1px solid #e5e5ea"><div><h2 class="h2" id="mailtitle" style="margin:0">${esc(e.title)}</h2><div class="muted sm">Read and edit the text before you send it.</div></div><button type="button" class="x" data-do="close" aria-label="Close">✕</button></div>
  <div style="padding:0 24px"><div class="mrow"><span class="muted mlab" id="tolab">To</span><span aria-labelledby="tolab">${esc(e.to)}</span><span class="sm muted" style="margin-left:auto">From the suggested action</span></div>${e.kind==='ta'&&e.base&&e.base.now.length+e.base.watch.length>1?(()=>{const all=[...e.base.now,...e.base.watch],left=all.filter(i=>!e.out.includes(i)).length;return `<div class="mrow" style="align-items:flex-start"><span class="muted mlab" id="ablab">About</span><div><div class="schips" role="group" aria-labelledby="ablab">${all.map(i=>{const nm=first(S[i].st.name),o=e.out.includes(i),wt=e.base.watch.includes(i);return o?`<button type="button" class="schip off" data-do="stuin" data-i="${i}" aria-label="Add ${esc(nm)} back">+ ${esc(nm)}</button>`:`<span class="schip">${esc(nm)}${wt?' <span class="muted">· to watch</span>':''}<button type="button" class="schx" data-do="stuout" data-i="${i}" aria-label="Take ${esc(nm)} out of this email"${left<2?' disabled':''}>×</button></span>`}).join('')}</div><div class="sm muted" style="margin-top:4px">${left}${left===1?' student':' students'} in this email. Taking one out writes the text again.</div></div></div>`})():''}<div class="mrow"><label class="muted mlab" for="mailsub">Subject</label><input id="mailsub" class="minp" value="${esc(e.subject)}"></div><label for="mailbody" class="muted sm" style="display:block;padding:12px 0 0">Message</label></div>
  <textarea id="mailbody" aria-describedby="mailerr" style="flex:1;width:100%;border:0;padding:8px 24px 16px;font:inherit;line-height:1.6;resize:none">${esc(e.body)}</textarea>
  <div style="padding:16px 24px;border-top:1px solid #e5e5ea"><div style="display:flex;gap:8px;align-items:center"><button type="button" class="btn pri" data-do="sent">Send</button><button type="button" class="btn" data-do="close">Cancel</button></div><div class="sm" id="mailerr" role="alert" style="color:#d70015;margin-top:8px"></div><div class="sm muted" style="margin-top:4px">Demo only: no email is sent. Reloading the page clears your changes.</div></div></aside>`}
function toastHtml(){const t=st.toast;if(!t)return '';
  const undo=t.undo?`<button type="button" class="btn dk" data-do="undo">Undo</button>`:'';
  let main='',next='';
  if(t.kind==='sent'){const nx=notContacted()[0];main=`<b>${esc(t.label)} sent.</b>${t.stays?` <span class="tl">${esc(t.stays)}</span>`:''}`;
    next=nx?`<button type="button" class="btn pri" data-go="${nx.st.id.toLowerCase()}">Next: ${esc(first(nx.st.name))} →</button>`:`<span class="tl">Everyone on "Needs help now" is done.</span><button type="button" class="btn pri" data-go="bell">Next: To do (${taskData().n}) →</button>`}
  else main=`<b>${esc(t.msg)}</b>${t.sub?` <span class="tl">${esc(t.sub)}</span>`:''}`;
  return `<div class="toast" role="status"><span style="color:#30d158" aria-hidden="true">✓</span><div>${main}</div>${undo}${next}<button type="button" class="x" data-do="toastx" aria-label="Close message" style="color:#fff">✕</button></div>`}
function allTable(){
  const its=D.items,ord={now:0,watch:1,none:2,'':3},wk=[...Array(D.current_week)].map((_,i)=>i+1);
  const srt=(a,b)=>(a.withdrawn?1:0)-(b.withdrawn?1:0)||(ord[level(a)]-ord[level(b)])||cmp(a,b)||a.st.id.localeCompare(b.st.id);
  const th='padding:8px 6px;font-weight:500;color:#424245;font-size:12px;position:sticky;top:0;background:#f5f5f7;border-bottom:1px solid #e5e5ea;z-index:2;line-height:1.2';
  const ncol=2+its.length+wk.length;
  let h=`<table class="all"><caption class="sr">All ${R.rows.length} students. Each row has the flag, the result for every item, and minutes online for every week.${st.allBy==='group'?' Grouped by course group.':' Flagged students first.'}</caption><thead><tr><th scope="col" class="stk" style="${th};text-align:left;padding-left:12px;z-index:3">Student</th><th scope="col" style="${th}">Flag</th>${its.map(i=>`<th scope="col" style="${th}">${esc(short(i.title))}<div style="font-weight:400;font-size:11px">${i.counts_toward_grade?'due '+fmt(i.due_at):'practice'}</div></th>`).join('')}${wk.map(w=>`<th scope="col" style="${th}">Week ${w}<div style="font-weight:400;font-size:11px">${w===D.current_week?'not over':'minutes'}</div></th>`).join('')}</tr></thead><tbody>`;
  const row=r=>{const s=r.st,l=level(r),fl=r.withdrawn?'<span class="muted">left</span>':l==='now'?'<span class="pill red sm3">Needs help</span>':l==='watch'?'<span class="pill amb sm3">To watch</span>':l==='none'?'<span class="muted">marked wrong</span>':'<span class="muted">–</span>';
    const jl=s.enrolled_on>D.course.term_start&&s.status==='active'?' <span class="muted">· joined '+fmt(s.enrolled_on)+'</span>':'';
    let x=`<tr data-open="${s.id}"><th scope="row" class="stk" style="padding:6px 12px;white-space:nowrap;text-align:left;font-weight:400"><a href="#${s.id.toLowerCase()}" data-go="${s.id.toLowerCase()}"><b>${esc(s.name)}</b></a> <span class="muted">${s.id} · ${s.group_id}</span>${jl}</th><td style="text-align:center;white-space:nowrap;padding:0 6px">${fl}</td>`;
    x+=its.map(i=>{const c=cell(r,i);return `<td title="${esc(c.tip)}" style="padding:6px 5px;text-align:center;white-space:nowrap;${c.red?'color:#d70015;font-weight:500':c.grey?'color:#636366':c.amber?'color:#b35300':''}">${c.t}${c.note?`<div class="cn">${c.note}</div>`:''}</td>`}).join('');
    x+=wk.map(w=>{const v=r.act[w];const ws=new Date(new Date(D.course.term_start).getTime()+(w-1)*6048e5).toISOString().slice(0,10);if(r.withdrawn&&ws>=s.status_changed_on)return `<td style="text-align:center;color:#636366">left</td>`;return v===undefined?`<td title="No row in the data (not enrolled yet)" style="text-align:center;color:#636366">–</td>`:`<td style="padding:6px 5px;text-align:center;${w===D.current_week?'color:#636366;font-style:italic':''}">${v}</td>`}).join('');
    return x+'</tr>'};
  if(st.allBy==='group'){for(const g of D.course.groups){const rs=R.rows.filter(r=>r.st.group_id===g.id).sort(srt),nn=rs.filter(r=>level(r)==='now').length,nw=rs.filter(r=>level(r)==='watch').length;
      h+=`<tr class="grp"><th scope="rowgroup" colspan="${ncol}" style="text-align:left"><span class="stk2">${g.name} · TA ${esc(g.ta)} · lab ${g.lab} · ${rs.length} students · ${nn} need help now, ${nw} to watch</span></th></tr>`+rs.map(row).join('')}}
  else h+=[...R.rows].sort(srt).map(row).join('');
  return h+'</tbody></table>'}
const TABS=[['help','Who needs help'],['home','Home'],['assignments','Assignments'],['grades','Grades'],['people','People']];
function railHtml(){const on=st.view==='tab'?st.tabName:'help';
  const it=([k,n])=>k==='help'?`<a href="#${(st.sel||'').toLowerCase()}" data-go="${(st.sel||'').toLowerCase()}" class="tb${on==='help'?' on':''}"${on==='help'?' aria-current="page"':''}>${n}</a>`
    :`<a href="#tab-${k}" data-go="tab-${k}" class="tb soon${on===k?' on':''}"${on===k?' aria-current="page"':''} aria-label="${n}, in progress">${n}</a>`;
  return TABS.map(it).join('')+`<span class="tbn">Grey tabs: not built in this case study</span>`}
const PLAN={ // plan only: not built, the brief asks for one flow. Every line is our assumption.
 home:{what:'The course start page for Mila and the TAs.',items:['Coming up: what is due in the next 7 days (Assignment 3 and Quiz 7 on 1 Nov).','To do: what needs grading, with a count (Assignment 2: 6 hand-ins), and how many students need help now, with a link.','Announcements to the whole class.'],link:'It sends Mila to "Who needs help" each week, so she does not have to remember to check.'},
 assignments:{what:'Every graded item of the course: 8 quizzes, 3 assignments, the midterm and the final project, plus the practice set.',items:['Items grouped by type (quizzes, assignments, exams, project). For each: due date, handed in, missing, waiting for grading.','Late and extension rules from the grading policy, next to each item.','Results that are low for the whole class (like Quiz 4), so Mila can fix the item, not blame the students.'],link:'"Not handing in" and the Quiz 4 rule use the same data. The list would link to each item here.'},
 grades:{what:'The gradebook: where Mila and the TAs grade and give extensions.',items:['A table of all students and all items, where Mila enters and returns grades.','A grading queue: Assignment 2 has 6 hand-ins waiting.','On each item: give an extension, excuse a student (like Aleksandra\'s midterm), or write to the students who have not handed in.'],link:'Today "To do" says "Do this in your gradebook". This tab would be that gradebook.'},
 people:{what:'Everyone in the course: 32 students and 2 TAs, in 2 groups.',items:['Teachers and TAs first, then students by group, with lab time.','Status: active, joined late (Amara), left the course (Nemanja).','Email a person or a whole group from here, and a link to each student page in "Who needs help".'],link:'"Who is not on the list, and why" uses this status data.'}};
function tabPage(){const n=(TABS.find(x=>x[0]===st.tabName)||[,''])[1],p=PLAN[st.tabName],back=(st.sel||'').toLowerCase();
  return `<main class="main" id="main"><h1 class="h1">${n}</h1><div class="card pad plan"><div class="planh"><span class="pill">Plan only · not built</span><span class="sm muted">The brief asks for one flow done well, so only "Who needs help" is built.</span></div>
  ${p?`<h2 class="h2" style="margin-top:14px">What we plan to put here</h2><p class="muted" style="margin:4px 0 0">${esc(p.what)}</p><ul class="planl">${p.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3 class="h4" style="margin:14px 0 2px">How it links to "Who needs help"</h3><p class="muted" style="margin:0">${esc(p.link)}</p><p class="sm muted" style="margin:14px 0 0">Our assumption: this plan is not checked with a real teacher.</p>`:''}
  <p style="margin:14px 0 0"><a href="#${back}" data-go="${back}">Go to Who needs help</a></p></div></main>`}
function render(){
  $('#tabs').innerHTML=railHtml();if(st.mail)st.toast=null;const fk=focusKey(document.activeElement);
  const back=st.page==='tasks'?'tasks':(st.sel||'').toLowerCase();
  const title=st.view==='all'?`<div><a href="#${back}" data-go="${back}" class="sm">‹ Who needs help</a></div>`:`<div class="ptitle">Who needs help <span class="muted sm" style="font-weight:400;margin-left:6px">Week ${D.current_week} of ${D.course.weeks_in_term}</span></div>`;
  const wrap=inner=>`<div class="col"><div class="subbar">${title}</div><div class="row">${inner}</div></div>`;
  if(st.view==='tab'){$('#body').innerHTML=tabPage()}
  else if(st.view==='all'){$('#body').innerHTML=wrap(`<main class="main" id="main" style="padding:20px 24px;width:100%;max-width:none"><div class="hd"><h1 class="h1">All students <span class="muted" style="font-weight:400">${R.rows.length}</span></h1><div style="display:flex;align-items:center;gap:8px"><span class="sm muted">Order</span><div class="seg" role="group" aria-label="Order of the table"><button type="button" data-go="all" class="${st.allBy==='flag'?'on':''}" aria-pressed="${st.allBy==='flag'}">Flagged first</button><button type="button" data-go="all-group" class="${st.allBy==='group'?'on':''}" aria-pressed="${st.allBy==='group'}">By group</button></div></div></div><div class="legend"><span><b>${inLevel('now').length}</b> need help now</span><span><b>${inLevel('watch').length}</b> to watch</span><span><b>${R.rows.length-inLevel('now').length-inLevel('watch').length}</b> no flag or left</span><span class="sep"></span><span><i class="sw swr"></i>missing or under 50%</span><span><i class="sw swg"></i>not due, not joined, left or excused</span><span class="muted">Best attempt counts. ${short(R.classLow.Q4?R.classLow.Q4.item.title:'')} is low for most of the class, so it does not count in flags.</span></div><div class="card allwrap" tabindex="0" aria-label="All students table, scrolls">${allTable()}</div><p class="sm muted" style="margin-top:10px">– means there is no row in the data. Small words under a score: late (the penalty is already in the score), bonus (more than full points), ext. (extension). The practice set does not count toward the grade. Week ${D.current_week} is not over (grey, in italics). Students with the same name have different IDs and groups.</p></main>`)}
  else{const r=S[st.sel];$('#body').innerHTML=wrap(`<nav class="list" aria-label="Students">${listHtml()}</nav><main class="main" id="main">${st.page==='tasks'?mainTasks():r?(st.tab==='record'?mainRecord(r):mainFacts(r)):''}</main>`)}
  const d=$('#drawer');let opened=false,closed=false;if(st.mail){if(d.dataset.key!==st.mail.key){d.innerHTML=drawerHtml();d.dataset.key=st.mail.key;opened=true}}else{closed=!!d.dataset.key;d.innerHTML='';d.dataset.key=''}
  $('#app').inert=!!st.mail;
  $('#toast').innerHTML=toastHtml();
  const T=taskData(),items=[...Object.entries(T.gr).map(([id,a])=>`${a.length} ${titleOf(R.items[id])} submissions need grading`),...(T.c?[`${short(T.c.item.title)}: ${T.c.low} of ${T.c.took} students scored below 50%`]:[])];
  $('#bellbox').innerHTML=`<button type="button" class="bellb" data-do="bell" aria-label="Notifications, ${items.length}" aria-expanded="${!!st.bell}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${items.length?`<span class="badge">${items.length}</span>`:''}</button>${st.bell?`<div class="bmenu" role="menu"><div class="bmh">Notifications</div>${items.map(t=>`<a href="#tasks" role="menuitem" data-go="tasks" class="bmi"><span class="bdot"></span>${esc(t)}</a>`).join('')||'<div class="bmi muted">No notifications.</div>'}<div class="bmf">Demo: these come from the data. Nothing is sent.</div></div>`:''}`;
  if(opened)setTimeout(()=>{const x=$('#mailbody');x&&x.focus()},0);
  else if(closed&&st.ret){const k=st.ret;st.ret=null;restoreFocus(k)}
  else if(fk&&!st.mail)restoreFocus(fk)}
function focusKey(el){if(!el||el===document.body)return null;const a=['data-open','data-go','data-do','data-t','data-k','data-g'].map(n=>el.getAttribute&&el.getAttribute(n)||'').join('|');return a.replace(/\|/g,'')?el.tagName+'|'+a:null}
function restoreFocus(k){for(const el of document.querySelectorAll('[data-open],[data-go],[data-do]'))if(focusKey(el)===k&&el.offsetParent!==null){el.focus({preventScroll:true});return}}
// ---------- navigation: every view has its own #name, so the browser Back button works ----------
function base(){return st.view==='tab'?'tab-'+st.tabName:st.view==='all'?(st.allBy==='group'?'all-group':'all'):st.page==='tasks'?'tasks':(st.sel||'').toLowerCase()+(st.tab==='record'?'-record':'')}
function go(h){if(location.hash.slice(1)===h)route();else location.hash=h}
let mailFromClick=false;
function openMail(key){mailFromClick=true;st.toast=null;st.ret=focusKey(document.activeElement);go(key)}
function closeMail(){if(mailFromClick){mailFromClick=false;history.back()}else go(base())}
function route(){const h=location.hash.slice(1).toLowerCase();let m;
  st.bell=h==='bell';
  if(h==='bell'){render();return}
  if((m=h.match(/^tab-(\w+)$/))&&TABS.some(x=>x[0]===m[1]&&x[0]!=='help')){st.view='tab';st.tabName=m[1];st.mail=null}
  else if(h==='all'||h==='all-group'){st.view='all';st.allBy=h==='all-group'?'group':'flag';st.mail=null}
  else if(h==='tasks'){st.view='help';st.page='tasks';st.mail=null}
  else if((m=h.match(/^(s\d{3})(?:-(record|mail-student|mail-ta))?$/))&&S[m[1].toUpperCase()]){const id=m[1].toUpperCase();
    if(id!==st.sel||!m[2]||m[2]==='record'){st.sel=id;st.tab=m[2]==='record'?'record':(id===st.sel&&m[2]?st.tab:'sum')}
    st.view='help';st.page='student';const r=S[id];
    if(m[2]==='mail-student'&&live(r).length)st.mail={key:h,e:draftStudent(r)};
    else if(m[2]==='mail-ta'&&live(r).length)st.mail={key:h,e:groupMail(r.st.group_id)};
    else st.mail=null}
  else if((m=h.match(/^(g\d)-mail$/))&&G[m[1].toUpperCase()]&&(nowByGroup(m[1].toUpperCase()).length||watchByGroup(m[1].toUpperCase()).length)){st.view='help';st.mail={key:h,e:groupMail(m[1].toUpperCase())}}
  else if(h==='quiz-mail'&&R.classLow.Q4){st.view='help';st.page='tasks';st.mail={key:h,e:draftQuiz()}}
  else{st.view='help';st.page='student';st.tab='sum';st.mail=null;if(!S[st.sel])st.sel=(inLevel('now')[0]||flagged[0]||{st:{}}).st.id}
  render();
  // phone layout: the list is above the student page, so after a tap on a student, scroll to that page (not to the top)
  const mainEl=$('#main');if(!st.mail&&!st.keepScroll){if(routed&&narrow()&&st.view==='help'&&st.page==='student'&&mainEl)mainEl.scrollIntoView();else window.scrollTo(0,0)}
  st.keepScroll=false;routed=true}
let routed=false;const narrow=()=>window.matchMedia('(max-width: 899px)').matches;
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&st.mail){closeMail();return}
  if(e.key==='Escape'&&st.bell){st.bell=false;render();const b=$('.bellb');b&&b.focus();return}
  if(e.key==='Tab'&&st.mail){const f=[...document.querySelectorAll('.drawer button,.drawer input,.drawer textarea')];if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
document.addEventListener('input',e=>{if(!st.mail)return;if(e.target.id==='mailbody'){st.mail.e.body=e.target.value;$('#mailerr').textContent=''}if(e.target.id==='mailsub')st.mail.e.subject=e.target.value});
document.addEventListener('click',ev=>{
  if(st.bell&&!ev.target.closest('#bellbox')){st.bell=false;render()}
  const gEl=ev.target.closest('[data-go]');if(gEl){ev.preventDefault();if(gEl.closest('.toast'))st.toast=null;st.bell=false;go(gEl.dataset.go);return}
  const o=ev.target.closest('[data-open]');if(o){ev.preventDefault();go(o.dataset.open.toLowerCase());return}
  const d=ev.target.closest('[data-do]');if(!d)return;ev.preventDefault();const k=d.dataset.do,r=S[st.sel];
  if(k==='wrong'){const key=st.sel+d.dataset.t,was=level(r);st.wrong[key]=!st.wrong[key];const lv=level(r),nm=first(r.st.name),where=lv==='now'?'Needs help now':lv==='watch'?'To watch':'All flags marked wrong';
    st.toast=st.wrong[key]?{kind:'wrong',msg:`"${LAB[d.dataset.t]}" marked wrong for ${nm}.`,sub:lv===was?`${nm} stays in "${where}".`:`${nm} moved to "${where}".`,undo:{t:'wrong',key}}:{kind:'info',msg:`"${LAB[d.dataset.t]}" is a flag again for ${nm}.`,sub:`${nm} is in "${where}".`};
    st.keepScroll=true;render()}
  else if(k==='undo'){const u=st.toast&&st.toast.undo;if(!u)return;
    if(u.t==='wrong'){st.wrong[u.key]=false;st.toast={kind:'info',msg:'Undone. The flag is back.'}}
    else{u.ids.forEach(i=>{st.contact[i]=u.prevC[i];st.wrote[i]=u.prevW[i];st.asked[i]=u.prevA[i]});if(u.quiz)st.quizSent=false;st.toast={kind:'info',msg:'Undone. The email is marked as not sent.'}}
    render();const c=$('.toast .x');c&&c.focus()}
  else if(k==='quizmail')openMail('quiz-mail');
  else if(k==='gmail')openMail(d.dataset.g.toLowerCase()+'-mail');
  else if(k==='draft')openMail(st.sel.toLowerCase()+'-mail-'+(d.dataset.k==='student'?'student':'ta'));
  else if(k==='bell'){st.bell=!st.bell;render()}
  else if(k==='close')closeMail();
  else if(k==='stuout'||k==='stuin'){const i=d.dataset.i,o=st.mail.e.out.filter(x=>x!==i);if(k==='stuout')o.push(i);retaMail(o);$('#drawer').innerHTML=drawerHtml();const b=document.querySelector(`.drawer [data-i="${i}"]`)||document.querySelector('.drawer .schx:not([disabled])');b&&b.focus()}
  else if(k==='toastx'){st.toast=null;render()}
  else if(k==='sent'){const e=st.mail.e;if(!$('#mailbody').value.trim()){$('#mailerr').textContent='The message is empty. Write a message first.';$('#mailbody').focus();return}
    const prevC={},prevW={},prevA={};e.ids.forEach(i=>{prevC[i]=st.contact[i];prevW[i]=st.wrote[i];prevA[i]=st.asked[i];if(e.kind==='student'){st.contact[i]=true;st.wrote[i]=true}if(e.kind==='ta')st.asked[i]=e.ta});if(e.kind==='quiz')st.quizSent=true;
    const stays=e.kind==='student'?`${first(S[e.ids[0]].st.name)} stays on the list, because the facts did not change.`:e.kind==='ta'?(()=>{const d=e.ids.map(i=>S[i]).filter(r=>level(r)==='now'&&isDone(r)&&!contacted(r)).map(r=>first(r.st.name)),o=e.ids.map(i=>S[i]).filter(r=>level(r)==='now'&&!isDone(r)).map(r=>first(r.st.name));return (d.length?`For ${join(d)}, this was the suggested action, so it is done. `:'')+(o.length?`${join(o)} still ${o.length>1?'need':'needs'} an email from you.`:'')})():'';
    st.toast={kind:'sent',label:e.sentLabel,stays,undo:{t:'sent',ids:e.ids,prevC,prevW,prevA,quiz:e.kind==='quiz'}};closeMail()}
});
// ---------- start ----------
$('#sub').textContent=`· Data from ${new Date(D.as_of).toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}`;
$('#ttl').textContent=D.course.code+' '+D.course.title;
// signed-in teacher, from course.json (like the profile at the top right in Moodle and Google Classroom). No account menu: not built.
{const t=D.course.teacher;$('#me').innerHTML=`<span class="av meav" aria-hidden="true">${ini(t.name)}</span><span class="mename"><b>${esc(t.name)}</b><span>${esc(t.role.split(',')[0])}</span></span>`;$('#me').setAttribute('aria-label','Signed in as '+t.name)}
$('#partial').textContent='Week '+D.current_week+' in progress';
st.sel=(inLevel('now')[0]||flagged[0]||{st:{}}).st.id;st.tab='sum';
route();
}
