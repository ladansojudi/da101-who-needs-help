const $=s=>document.querySelector(s), modal=$('dialog');
const paths={
 book:'M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2zM12 6v15',
 users:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4a3.5 3.5 0 0 1 0 7M17 14q5 1 5 7',
 arrow:'M9 6l6 6-6 6',right:'M4 12h16m-6-6 6 6-6 6',
 mail:'M3 5h18v14H3zM3 6l9 7 9-7',
 quiz:'M4 20V9m6 11V4m6 16v-7m5 7H2',
 grade:'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.5',
 close:'M6 6l12 12M18 6 6 18', check:'M4 12l5 5L20 6',
 send:'M21 3 9 15m12-12-7 18-5-6-6-5z',
 calendar:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4',
 target:'M14 3a9 9 0 1 0 7 8M12 8a4 4 0 1 0 4 4M12 12l8-8M17 4h3v3',
 edit:'M4 16 16 4l4 4L8 20H4zM14 6l4 4'
};
const icon=k=>'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const btn=(a,t,c='')=>`<button type="button" class="${c}" data-act="${a}">${t}</button>`;
const date=s=>new Date(s.slice(0,10)+'T00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
const pct=p=>Math.round(100*p)+'%';
const initials=n=>n.split(' ').slice(0,2).map(x=>x[0]).join('');
const id=r=>r.st.id, first=r=>r.st.name.split(' ')[0];
const labels={handin:'Missed deadlines',quiet:'Activity drop',low:'Low results',lowact:'Consistently low activity'};
let D,A,selected,storageKey,state,backup;
const live=r=>r.facts.filter(f=>!state.hide[id(r)+f.type]);
const risk=r=>priority(live(r)),group=r=>D.course.groups.find(g=>g.id===r.st.group_id);
const action=r=>plan(r,live(r),group(r),D.as_of);
const get=k=>A.rows.find(r=>id(r)===k);
const av=r=>`<span class="avatar tone${Number(id(r).slice(1))%5}">${initials(r.st.name)}</span>`;
const queue=()=>A.rows.filter(r=>risk(r)!=='Clear').sort((a,b)=>['Urgent','High','Watch'].indexOf(risk(a))-['Urgent','High','Watch'].indexOf(risk(b))||b.missing.length-a.missing.length);
const pending=()=>A.rows.filter(r=>r.toGrade.length);
function reason(r){
 const facts=live(r),h=facts.find(f=>f.type==='handin'),l=facts.find(f=>f.type==='low');
 return [h?.items.some(i=>i.category==='exam')?'Missed midterm':h?h.items.length+' missed deadlines':l?.mid?'Midterm '+pct(l.mid.p):'',facts.some(f=>f.zero)?'2 weeks offline':l?.mid&&h? 'Midterm '+pct(l.mid.p):facts.some(f=>f.type==='quiet')?'Activity down '+pct(1-r.avgLate/r.avgEarly):l&&!l.mid?'Low quiz scores':facts.some(f=>f.type==='lowact')?'Low activity':''].filter(Boolean).join(' · ');
}
// ---- V7 (20 Dec): "All students" is a page with 5 tabs, search and a group filter; a row opens the student in a side panel.
// Layout and words from canvas boards V7 12b to 12g ("Version 7 (new look, canvas only)"). Priority rules are unchanged (logic.js).
let view='students',page7='',lastPan=null,closing=false,tab='now',bell=false,q='',grp='',flt='',pan=null;
// Two tabs (Act now, All). The other groups are a filter on All, so the tabs stay short.
const TABS7=[['now','Act now'],['everyone','All']],FLT7=[['now','Act now'],['watch','To watch'],['noflag','No flag'],['left','Left']];
const inTab=r=>tab==='now'?bucket(r)==='now':(!flt||bucket(r)===flt);
const bucket=r=>r.withdrawn?'left':risk(r)==='Watch'?'watch':risk(r)==='Clear'?'noflag':'now';
const AV7=[['#e8eef7','#2d4a72'],['#f3ece4','#7a5530'],['#e7f1ec','#2f6b4f'],['#f1e9f3','#6b3f78'],['#f6efdf','#7a6224'],['#e6eff2','#2f5e6b']];
const av7=(r,big,sm)=>{const [b,c]=AV7[Number(id(r).slice(1))%AV7.length],P=(window.PORTRAITS||{})[id(r)],sz=big?';width:48px;height:48px;font-size:16px':sm?';width:32px;height:32px;font-size:12px':'';return P?`<img class="av7 ph8" src="${P}" alt="" style="${sz.slice(1)}">`:`<span class="av7" style="background:${b};color:${c}${sz}" aria-hidden="true">${initials(r.st.name)}</span>`};
const fold=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const midItem=()=>D.items.find(i=>i.category==='exam'&&/midterm/i.test(i.title));
const shown7=()=>{const t=fold(q.trim());return A.rows.filter(r=>(!grp||r.st.group_id===grp)&&(!t||fold(r.st.name).includes(t)||fold(id(r)).includes(t)))};
const order7=(a,b)=>(a.withdrawn-b.withdrawn)||(['now','watch','noflag','left'].indexOf(bucket(a))-['now','watch','noflag','left'].indexOf(bucket(b)))||(['Urgent','High','Watch','Clear'].indexOf(risk(a))-['Urgent','High','Watch','Clear'].indexOf(risk(b)))||b.missing.length-a.missing.length||id(a).localeCompare(id(b));
function phrase7(r,f){
 if(f.type==='handin'){const n=f.items.length,ex=f.items.some(i=>i.category==='exam');return ex?'Missed the midterm'+(n>1?' + '+(n-1)+' more':''):n+' item'+(n>1?'s':'')+' not handed in'}
 if(f.type==='quiet')return f.zero?'0 min online, 2 weeks':`Online ${r.avgEarly} → ${r.avgLate} min a week`;
 if(f.type==='low')return f.mid?'Midterm '+pct(f.mid.p):f.quizzes.length+' quizzes under 50%';
 return 'Low online since week 1'}
function why7(r){if(r.withdrawn)return 'Left on '+date(r.st.status_changed_on);const L=live(r);if(!L.length)return r.facts.length?'Signals dismissed':'';return L.slice(0,2).map(f=>phrase7(r,f)).join(' · ')}
function mid7(r){if(r.withdrawn)return ['left','mut'];if(r.mid)return [pct(r.mid.p),''];const m=midItem();
 if(m&&r.missing.includes(m))return ['missing','bad'];if(m&&(r.byItem[m.id]||[]).some(x=>x.status==='excused'))return ['excused',''];return ['–','mut']}
function wk7(r){if(r.withdrawn)return ['left','mut'];const v=r.act[A.full];return v==null?['–','mut']:[v+' min',v===0?'bad':'']}
function pill7(r){const b=bucket(r);return b==='now'?'<span class="p7 ph">Act now</span>':b==='watch'?'<span class="p7 pw">To watch</span>':b==='left'?'<span class="p7 pl">Left course</span>':r.facts.length?'<span class="nf">Dismissed</span>':'<span class="nf">No flag</span>'}
function row7(r){const m=mid7(r),w=wk7(r),g=group(r),sel=pan===id(r);
 return `<tr data-act="row:${id(r)}"${sel?' class="sel7" aria-selected="true"':''}><td><div class="who7">${av7(r)}<div><div class="nm7">${r.st.name}</div><div class="sb7">${id(r)} · ${g.name}</div></div></div></td><td class="rs7">${why7(r)||'<span class="dash">—</span>'}</td><td class="mut">${g.name} · ${g.ta}</td><td class="${m[1]}">${m[0]}</td><td class="${w[1]}">${w[0]}</td><td>${pill7(r)}</td><td class="op7"><button type="button" class="op7b" data-act="row:${id(r)}" aria-label="Open ${r.st.name}">Open <span aria-hidden="true">→</span></button></td></tr>`}
function seg7(){const all=shown7(),n=k=>k==='everyone'?all.length:all.filter(r=>bucket(r)===k).length;
 return TABS7.map(([k,l])=>`<button type="button" role="tab" data-act="tab:${k}" aria-selected="${tab===k}"${tab===k?' class="on"':''}>${l} <span>${n(k)}</span></button>`).join('')}
// "All" tab: every student, every item and every week (board V7 12 "All students, search and filters").
// Cell rules from the previous version: best attempt counts; never "missing" before the deadline, before joining or after leaving.
function cell7(r,it){const s=r.st,rows=r.byItem[it.id]||[],g=rows.filter(x=>x.status==='graded'&&x.score!=null);
 if(g.length){const b=g.reduce((m,x)=>x.score>m.score?x:m),p=b.score/it.max_points;
  const note=[b.late_days>0?'late':'',b.score>it.max_points?'bonus':'',b.extension_until?'ext.':''].filter(Boolean).join(', ');
  const tip=[short(it.title)+': best attempt '+b.score+'/'+it.max_points,g.length>1?'best of '+g.length:'',b.late_days>0?'late '+b.late_days+' d, penalty already in the score':'',b.extension_until?'extension to '+date(b.extension_until):''].filter(Boolean).join(' · ');
  return {t:pct(p),c:p<0.5?'bad':'',note,tip}}
 const o=rows[0];
 if(o&&o.status==='excused')return {t:'excused',c:'mut',tip:'Excused. Not counted as missing.'};
 if(o&&o.status==='submitted')return it.due_at<D.as_of?{t:'to grade',c:'amb',tip:'Handed in. Waiting for your grade.'}:{t:'early',c:'mut',tip:'Handed in early. Not due yet.'};
 if(o&&o.status==='missing'){if(r.withdrawn&&it.due_at.slice(0,10)>s.status_changed_on)return {t:'left',c:'mut',tip:'Left the course on '+date(s.status_changed_on)+'. Not counted.'};return {t:'missing',c:'bad',tip:'Nothing handed in. Due '+date(it.due_at)+'.'}}
 if(it.due_at>D.as_of)return {t:'not due',c:'mut',tip:'Not due yet. Never called missing.'};
 if(s.enrolled_on>it.due_at.slice(0,10))return {t:'not joined',c:'mut',tip:'Joined '+date(s.enrolled_on)+', after the deadline. Not counted.'};
 return {t:'–',c:'mut',tip:'No row in the data for this item.'}}
// Students table: short text cells only, one row per student. Detail is in the side panel (non-modal, the table stays in view).
// Students table: one pattern in every cell (main value on top, a short grey line under it), so more fits in the same width.
// Flag and reasons share one "Status" column. Detail stays in the side panel.
const cap8=t=>`<span class="sub8">${t}</span>`;
const daysAgo=d=>Math.round((Date.parse(D.as_of.slice(0,10))-Date.parse(d.slice(0,10)))/864e5);
// Cells stay short: the value, and a second line only when it is about this student (reasons, a drop, low quizzes).
// What a column means and when it is red is in the header tooltip (ⓘ); item names and dates are in the cell tooltip.
const esc8=t=>String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function online7(r){if(r.withdrawn)return '<span class="mut8">left</span>';const v=r.act[A.full];if(v==null)return '<span class="mut8">–</span>';
 const drop=r.avgEarly!=null&&r.avgEarly>=v*1.5;return `<span class="${v<A.classMedian/2?'bad8':''}">${v} min</span>${drop?cap8('was ~'+r.avgEarly):''}`}
const TIPS8={
 Student:'Name, student ID, group and TA. Students with the same name have different IDs.',
 Status:'Act now: a missed exam or project, or two kinds of signal. To watch: one signal. Point at a status to see why. Signals: missed deadlines, activity drop, low results, consistently low activity.',
 Missing:'Past-due graded work with nothing handed in. One missing quiz alone is not a flag, because the lowest quiz is dropped. Point at a number to see the items.',
 Midterm:'Best attempt. Pass mark 50%. The midterm is 20% of the final grade. Red: missing or under 50%.',
 Quizzes:'Average of best attempts on graded quizzes. The grey line counts quizzes under 50%; red from 2. Quiz 4 was hard for the whole class and is not counted.',
 Online:'Minutes online in the last full week. Red: under half of the class median (half = MEDIAN min). "was" = the weeks 1 to 4 average, shown when time fell by a third or more.',
 'Last active':'Days since the student last did anything in the course. Red: 14 days or more. Point at it for the date.',
 'Next step':'The suggested action from the rules. ✓ means it was done in this demo. Open the student to act.'};
function th8(label,key,cls,right){const t=TIPS8[key||label].replace('MEDIAN',Math.round(A.classMedian/2));
 return `<th scope="col"${cls?` class="${cls}"`:''}><span class="th8">${label}<button type="button" class="i8${right?' r8':''}" aria-label="About ${label}: ${esc8(t)}" data-tip="${esc8(t)}">i</button></span></th>`}
function tbl7(rows){const W=A.full;
 const status=r=>{const b=bucket(r),lab=b==='now'?'Act now':b==='watch'?'To watch':b==='left'?'Left course':'No flag',cl=b==='now'?'ph':b==='watch'?'pw':b==='left'?'pl':'ok8';
  const w=b==='left'?'Left the course on '+date(r.st.status_changed_on)+'.':why7(r)||'';
  // the reason is a tooltip on the status (hover or focus); screen readers get it as text
  return w?`<span class="p7 ${cl} sm8 tp8" tabindex="0" data-tip="${esc8(w)}">${lab}<span class="sr">: ${esc8(w)}</span></span>`:`<span class="p7 ${cl} sm8">${lab}</span>`};
 const miss=r=>{if(r.withdrawn)return '<span class="mut8">–</span>';const n=r.missing.length;if(!n)return '<span class="mut8">0</span>';
  return `<span class="${r.facts.some(f=>f.type==='handin')?'bad8':''}" title="${esc8(r.missing.map(i=>short(i.title)+' · due '+date(i.due_at)).join('\n'))}">${n}</span>`};
 const mid=r=>{const x=mid7(r),cl=x[1]==='bad'?'bad8':x[1]==='mut'?'mut8':'';const m=midItem(),c=m&&!r.withdrawn?cell7(r,m):null;
  return `<span class="${cl}"${c?` title="${esc8(c.tip)}"`:''}>${x[0]}</span>`};
 const quiz=r=>{if(r.withdrawn)return '<span class="mut8">–</span>';const qs=D.items.filter(i=>i.category==='quiz'&&i.counts_toward_grade),ps=qs.map(i=>A.bestPct(r.byItem,i.id)).filter(p=>p!=null);if(!ps.length)return '<span class="mut8">–</span>';
  const avg=ps.reduce((a,b)=>a+b,0)/ps.length,low=qs.filter(i=>!A.classLow[i.id]&&A.bestPct(r.byItem,i.id)!=null&&A.bestPct(r.byItem,i.id)<0.5);
  return `<span class="${avg<0.5?'bad8':''}" title="${ps.length} of ${qs.length} graded">${pct(avg)}</span>${low.length?`<span class="sub8${low.length>=2?' bad8':''}" title="${esc8(low.map(i=>short(i.title)).join(', '))}">${low.length} under 50%</span>`:''}`};
 const next=r=>{if(r.withdrawn)return '<span class="mut8">–</span>';const d=state.done[id(r)];if(d)return `<span class="ok9">✓ ${d}</span>`;if(risk(r)==='Clear')return '<span class="mut8">No action</span>';return `<span class="nx8">${action(r).title}</span>`};
 const last=r=>{const d=r.st.last_active_at;if(!d)return '<span class="mut8">–</span>';const n=daysAgo(d);return `<span class="${n>=14&&!r.withdrawn?'bad8':''}" title="${date(d)}">${n<=0?'today':n===1?'yesterday':n+' days ago'}</span>`};
 const row=r=>{const s=r.st,g=group(r);
  return `<tr data-act="row:${id(r)}"${pan===id(r)?' class="sel7" aria-selected="true"':''}><th scope="row" class="stk7"><div class="who8">${av7(r,0,1)}<div><button type="button" class="nm8" data-act="row:${id(r)}">${s.name}</button><span class="sid8">${id(r)} · ${g.name} · ${g.ta.split(' ')[0]}</span></div></div></th><td class="st8">${status(r)}</td><td>${miss(r)}</td><td>${mid(r)}</td><td>${quiz(r)}</td><td>${online7(r)}</td><td>${last(r)}</td><td class="nxc">${next(r)}</td></tr>`};
 return `<div class="wrap8 sum8" tabindex="0" role="region" aria-label="Students table"><table class="t8 fx8"><colgroup><col class="c-st"><col class="c-sta"><col class="c-mi"><col class="c-md"><col class="c-qz"><col class="c-on"><col class="c-la"><col class="c-nx"></colgroup><caption class="sr">${rows.length} students, flagged students first. Select a name to open the details.</caption><thead><tr>${th8('Student','Student','stk7')}${th8('Status')}${th8('Missing')}${th8('Midterm')}${th8('Quizzes')}${th8('Online, week '+W,'Online')}${th8('Last active','Last active','',1)}${th8('Next step','Next step','nxc',1)}</tr></thead><tbody>${rows.map(row).join('')}</tbody></table></div>
 <p class="ft7">Flagged students first. Point at ⓘ in a column header for what it means.</p>`}
function table7(){const rows=shown7().filter(inTab).sort(order7),lab=tab==='now'?'Act now':flt?FLT7.find(f=>f[0]===flt)[1]:'All students',c=Object.values(A.classLow)[0];
 const empty=q.trim()||grp?'No student matches the search or the group.':'No students in this tab.';
 return `<h1 class="h17">${lab} <span class="cnt8">${rows.length}</span></h1>`+(rows.length?tbl7(rows):`<p class="empty7">${empty}</p>`);
 return `<h1 class="h17">${lab}</h1>${rows.length?`<div class="t7wrap"><table class="t7"><caption class="sr">${lab}: ${rows.length} students, with why they are flagged, midterm and minutes online in week ${A.full}. Flagged students first.</caption><thead><tr><th scope="col">Student</th><th scope="col">Why flagged</th><th scope="col">Group · TA</th><th scope="col">Midterm</th><th scope="col">Online, week ${A.full}</th><th scope="col">Flag</th><th scope="col"><span class="sr">Open</span></th></tr></thead><tbody>${rows.map(row7).join('')}</tbody></table></div>`:`<p class="empty7">${empty}</p>`}
 <p class="ft7">Flagged students first. Week ${A.full} is the last full week.${c?' '+short(c.item.title)+' does not count in flags.':''}</p>`}
function timeline7(f){const by=its=>{const m={};its.forEach(i=>{(m[i.due_at.slice(0,10)]=m[i.due_at.slice(0,10)]||[]).push(short(i.title))});return Object.entries(m).sort((a,b)=>a[0]<b[0]?-1:1)};
 const up=by(D.items.filter(i=>i.counts_toward_grade&&i.due_at>D.as_of)).slice(0,2),li=(c,d,t,s)=>`<li class="${c}"><i aria-hidden="true"></i><span class="d">${date(d)}</span><span class="t">${t.join(', ')}</span><span class="st">${s}</span></li>`;
 return `<ul class="dw-tl">${by(f.items).map(([d,t])=>li('miss',d,t,'Missed')).join('')}${li('now',D.as_of,['Today'],'')}${up.map(([d,t])=>li('up',d,t,'Due')).join('')}</ul>`}
// Activity chart for the drawer: every student gets one. Weeks under half of the class median are red,
// so a problem shows at once; for a student with no activity signal the caption says it is normal.
function chart7(r){const W=A.full,med=A.classMedian,half=med/2,pts=Array.from({length:W},(_,i)=>r.act[i+1]);
 const vals=pts.filter(v=>v!=null),max=Math.max(med*1.3,...vals,60),pc=v=>Math.round(v/max*1000)/10;
 const sig=live(r).find(f=>f.type==='quiet'||f.type==='lowact'),bad=v=>v!=null&&v<half;
 const avgAll=vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):null;
 let cap;
 if(r.withdrawn)cap=`<p class="cap8">Left the course on ${date(r.st.status_changed_on)}. No activity after that is counted.</p>`;
 else if(sig)cap=`<p class="cap8 bad">${sig.type==='lowact'?`Under half of the class median every week (about ${r.avgAll} min a week).`:sig.zero?`0 min in weeks ${W-1} and ${W}. Weeks 1 to 4: about ${r.avgEarly} min a week.`:`Fell from about ${r.avgEarly} to ${r.avgLate} min a week.`}</p>`;
 else if(vals.some(bad))cap=`<p class="cap8">Some weeks are low, but not enough for a signal. About ${avgAll} min a week.</p>`;
 else cap=`<p class="cap8 ok">${icon('check')} Online time looks normal: about ${avgAll} min a week.</p>`;
 return `<div class="bc8" role="img" aria-label="Minutes online per week. ${pts.map((v,i)=>'Week '+(i+1)+': '+(v??'no data')).join(', ')}. Class median ${med}, half ${Math.round(half)}.">
 <div class="bc8p"><i class="ln8" style="bottom:${pc(med)}%"><span>median ${med}</span></i><i class="ln8 h" style="bottom:${pc(half)}%"><span>half ${Math.round(half)}</span></i>
 ${pts.map(v=>`<div class="bcol8">${v==null?'<span class="bv8 mut">–</span>':`<span class="bv8${bad(v)?' r':''}">${v}</span><b class="bar8${bad(v)?' r':''}" style="height:${Math.max(pc(v),v?1.5:0)}%"></b>`}</div>`).join('')}</div>
 <div class="bx8">${pts.map((_,i)=>`<span>W${i+1}</span>`).join('')}</div></div>${cap}`}
function flag7(r,f){const off=!!state.hide[id(r)+f.type],first=live(r)[0]===f;let b='';
 if(f.type==='handin')b=timeline7(f);
 if(f.type==='quiet'||f.type==='lowact'&&!r.facts.some(x=>x.type==='quiet'))b=chart7(r);
 if(f.type==='low')b=`<div class="dw-dl">${f.mid?`<div><span>Midterm exam</span><span class="red">${pct(f.mid.p)} · pass mark 50%</span></div>`:''}${f.quizzes.map(x=>`<div><span>${short(x.item.title)}</span><span class="red">${pct(x.p)}</span></div>`).join('')}</div>${f.quizzes.length?'<small>Best attempt counts.</small>':''}`;
 if(f.type==='lowact')b=`<div class="dw-dl"><div><span>Weeks 1 to ${A.full}</span><span>about ${r.avgAll} min a week</span></div><div><span>Half the class median</span><span>${Math.round(A.classMedian/2)} min a week</span></div></div>`+b;
 return `<div class="sig7${off?' off':''}"><div class="dw-sh"><h3><i class="dt7${off?' g':first&&bucket(r)==='now'?'':' o'}" aria-hidden="true"></i>${labels[f.type]}${off?'<span class="sr"> (dismissed)</span>':''}</h3>${btn('hide:'+id(r)+':'+f.type,off?'Mark as right':'Mark as wrong','dw-lk')}</div><p class="sum7">${phrase7(r,f)}</p><div class="ev7">${b}</div></div>`}
// TA notes. DEMO DATA: not in course.json. The note for Nour is copied from canvas board V7 12g.
// In a real product the TAs would write these after the lab.
const TA_NOTES={
 S010:[{by:'ta',on:'2026-10-23',text:'Nour was not at the last 2 labs. I sent her a message on Friday. No reply yet.'}],
 S015:[{by:'ta',on:'2026-10-22',text:'Ivan came to the lab on Thursday and worked on the Quiz 5 corrections. He asked whether Assignment 2 can still be handed in late, and I told him to ask you. He was unsure about the regression part of the midterm, so we went through two examples together. He wants to try the practice set before the next lab.'}]};
const avTA=(g,sz=32)=>{const P=(window.TA_PORTRAITS||{})[g.ta];return P?`<img class="av7 ph8" src="${P}" alt="" style="width:${sz}px;height:${sz}px">`:`<span class="av7" style="width:${sz}px;height:${sz}px" aria-hidden="true">${initials(g.ta)}</span>`};
const avMe=(sz=32)=>`<span class="av7 me9" style="width:${sz}px;height:${sz}px" aria-hidden="true">${initials(D.course.teacher.name)}</span>`;
function notes7(r){return [...(TA_NOTES[id(r)]||[]),...((state.notes||{})[id(r)]||[])]}
function note7(r){const g=group(r),k=id(r),ns=notes7(r),ta=g.ta.split(' ')[0];
 const one=(n,i)=>{const me=n.by==='me',long=n.text.length>170;return `<li class="nt9">${me?avMe():avTA(g)}<div class="nt9-b"><div class="nt9-h"><b>${me?D.course.teacher.name:g.ta}</b><span class="nt9-r">${me?'Teacher':'TA · '+g.name}</span><time datetime="${n.on}">${date(n.on)}</time></div><p class="nt9-t${long?' cl9':''}" id="nt-${k}-${i}">${esc8(n.text)}</p>${long?`<button type="button" class="nt9-more" data-act="more:${k}:${i}" aria-expanded="false" aria-controls="nt-${k}-${i}">Show more</button>`:''}</div></li>`};
 return `<section class="blk7"><h3 class="lb7">Notes <span>${ns.length||'none yet'} · shared with ${ta} (TA)</span></h3><div class="nts9">${ns.length?`<ul class="nt9-l">${ns.map(one).join('')}</ul>`:`<p class="nt9-e">No notes about ${first(r)} yet. Add what you know so ${ta} sees it before the lab.</p>`}<form class="nt9-f" data-note="${k}">${avMe(28)}<label class="sr" for="nt9-in">Add a note about ${first(r)}</label><textarea id="nt9-in" rows="1" placeholder="Add a note for ${ta}…" maxlength="1000"></textarea><button type="submit" class="b7 pri nt9-s" disabled>Add note</button></form></div></section>`}
function course7(r){const its=D.items;
 return `<section class="blk7"><details class="all8"><summary><span class="lb7" style="margin:0">All coursework <span>${its.length} items · best attempt</span></span></summary><div class="dw-dl">${its.map(i=>{const c=cell7(r,i);return `<div><span>${short(i.title)}${i.counts_toward_grade?'':' <span class="mut8">(practice)</span>'} <span class="mut8">· due ${date(i.due_at)}</span></span><span class="${c.c==='bad'?'red':c.c==='mut'?'mut8':c.c==='amb'?'amb8':''}" title="${c.tip}">${c.t}${c.note?' · '+c.note:''}</span></div>`}).join('')}</div></details></section>`}
function panel7(r){const g=group(r),k=id(r),lv=risk(r),done=state.done[k],graded=state.grades[k],n=r.missing.length,m=midItem();
 let act;
 if(r.withdrawn)act=`<section><div class="dw-lb">Suggested action</div><div class="dw-act">No action needed</div><p class="dw-tx">${first(r)} left the course on ${date(r.st.status_changed_on)}. Work due after that is not counted.</p></section>`;
 else if(done)act=`<section><div class="dw-lb">Suggested action</div><div class="dw-act row">${icon('check')} ${done}</div><div class="dw-btns">${btn('reopen:'+k,'Reopen','b7')}</div></section>`;
 else if(lv==='Clear')act=`<section><div class="dw-lb">Suggested action</div><div class="dw-act">No action needed</div><p class="dw-tx">${r.facts.length?'You dismissed every signal. You can restore them below.':'No active signals this week.'}</p></section>`;
 else{const p=action(r);let main=p.kind,title=p.title,why=p.why;
  if(main==='grade'&&graded){main='student';title='Offer office hours to '+first(r);why='You reviewed the submission. Ask how the midterm went and offer a meeting.'}
  const ct={student:'Email '+first(r),ta:'Email TA',grade:'Review submission',watch:'Schedule check-in'};
  const b=(a,c)=>btn(a+':'+k,icon(a==='watch'?'calendar':a==='grade'?'grade':'mail')+ct[a],c);
  const due=title.startsWith('Contact')?['Today','red']:main==='ta'?['Lab '+p.lab.when,'org']:main==='watch'?['Next week','gry']:main==='grade'?['First','acc']:['This week','acc'];
  const alt=main==='student'?'ta':'student';
  act=`<section class="act7 act9"><div class="a9-e"><span class="dw-lb">Next step</span><span class="a9-due ${due[1]}">${due[0]}</span></div><div class="dw-act">${title}</div><p class="dw-tx">${why}</p><div class="a9-btns">${b(main,'b7 pri')}${btn(alt+':'+k,ct[alt],'a9-alt')}</div></section>`}
 const on=r.facts.some(f=>f.zero)?['Online','0 min','Minutes online in the last 2 full weeks. In weeks 1 to 4 it was about '+r.avgEarly+' min a week.']:r.avgLate!=null?['Online',r.avgLate+' min/wk','Average minutes online a week in weeks '+(A.full-2)+' to '+A.full+'. In weeks 1 to 4 it was about '+r.avgEarly+' min a week.']:['Online',(r.avgAll??'–')+' min/wk','Average minutes online a week, counting full weeks only.'];
 const mid=r.mid?[pct(r.mid.p),'Midterm score. The pass mark is 50%.']:m&&r.missing.includes(m)?['Missed','The midterm was not taken. It counts for 20% of the final grade.']:['–','No midterm grade yet.'];
 const t=(l,v,s)=>`<div class="kf9"><div class="dw-lb">${l} <button type="button" class="i8 kf9-i" data-tip="${esc8(s)}" aria-label="About ${esc8(l)}: ${esc8(s)}">i</button></div><div class="dw-v${/^(0 min|Missed)$/.test(v)?' bad':''}">${v}</div></div>`;
 const stats=r.withdrawn?'':`<section class="blk7"><h3 class="lb7">Key facts</h3><div class="dw-stats">${t(...on)}${t('Missed',n,n?'Missed deadlines: '+r.missing.map(i=>short(i.title)).join(', ')+'.':'No missed deadlines.')}${t('Midterm',...mid)}</div></section>`;
 const hasAct=r.facts.some(f=>f.type==='quiet'||f.type==='lowact');
 const activity=hasAct?'':`<section class="blk7"><h3 class="lb7">Online activity <span>minutes per week, full weeks</span></h3><div class="sig7">${chart7(r)}</div></section>`;
 const flags=r.facts.length?`<section class="blk7"><h3 class="lb7">Why flagged <span>${live(r).length} of ${r.facts.length} signals</span></h3><div class="dw-two">${r.facts.map(f=>flag7(r,f)).join('')}</div></section>`:'';
 const also=r.toGrade.map(i=>short(i.title)+' was submitted and is waiting for your grade.');
 const enter=lastPan==null,swap=!enter&&lastPan!==k;lastPan=k;
 const list=curList7(),at=list.indexOf(k),prev=list[at-1],next=list[at+1];
 return `<aside class="pan7${enter?' in':''}${swap?' sw':''}" id="pan7" role="dialog" aria-labelledby="pan7t"><div class="dw-h"><div class="dw-id">${av7(r,1)}<div><h2 class="dw-nm" id="pan7t" tabindex="-1">${r.st.name} ${pill7(r).replace('class="nf"','class="p7 pl"')}</h2><div class="dw-mt">${k} · ${g.name} · TA ${g.ta} · Last active ${date(r.st.last_active_at)}</div></div></div><div class="dw-ha">${at>-1&&list.length>1?`<span class="pos8">${at+1} of ${list.length}</span><span class="pn8">${prev?btn('row:'+prev+':navp','‹','dw-nav').replace('<button ','<button aria-label="Previous student: '+get(prev).st.name+'" '):'<button type="button" class="dw-nav" disabled aria-label="Previous student">‹</button>'}${next?btn('row:'+next+':navn','›','dw-nav').replace('<button ','<button aria-label="Next student: '+get(next).st.name+'" '):'<button type="button" class="dw-nav" disabled aria-label="Next student">›</button>'}</span>`:''}<button type="button" class="dw-x" data-act="panx" aria-label="Close ${r.st.name}">×</button></div></div>
 <div class="dw-body">${act}${r.withdrawn?'':note7(r)}${stats}${flags}${activity}${course7(r)}${also.length?`<section><p class="dw-s">${also.join(' ')}</p></section>`:''}</div></aside>`}
function curList7(){return shown7().filter(inTab).sort(order7).map(id)}
function refresh7(){const a=$('#lst7'),b=$('#seg7');if(a)a.innerHTML=table7();if(b)b.innerHTML=seg7()}
function place7(){const p=$('#pan7');if(p)p.style.top=Math.max(0,document.querySelector('header').getBoundingClientRect().bottom)+'px'}
addEventListener('scroll',place7,{passive:true});addEventListener('resize',place7);
function students(){
 const r=pan&&get(pan);if(!r)lastPan=null;
 $('#app').innerHTML=`<div class="top7"><nav class="seg7" role="tablist" aria-label="Filter students" id="seg7">${seg7()}</nav><div class="tools7"><input type="search" id="q7" placeholder="Search students" aria-label="Search students" value="${q.replace(/"/g,'&quot;')}">${tab==='everyone'?`<select id="f7" aria-label="Filter by flag"><option value="">All flags</option>${FLT7.map(([k,l])=>`<option value="${k}"${flt===k?' selected':''}>${l} (${shown7().filter(r=>bucket(r)===k).length})</option>`).join('')}</select>`:''}<select id="g7" aria-label="Filter by group"><option value="">All groups</option>${D.course.groups.map(g=>`<option value="${g.id}"${grp===g.id?' selected':''}>${g.name} · ${g.ta}</option>`).join('')}</select></div></div><div id="lst7">${table7()}</div>
 <footer class="row foot7">Data as of Wed ${date(D.as_of)}, 10:00 · Week 8 is still in progress<span class="spacer"></span>${btn('history','Activity log','plain')}${btn('reset','Reset demo','plain')}</footer>${r?panel7(r):''}`;
 place7();
}
// Plan pages for the course menu. Text from the previous version (prototype v4). Not built: the brief asks for one flow.
const PLAN7={
 home:['Home','The course start page for Mila and the TAs.',['Coming up: what is due in the next 7 days (Assignment 3 and Quiz 7 on 1 Nov).','To do: what needs grading, with a count (Assignment 2: 6 hand-ins), and how many students are in "Act now", with a link.','Announcements to the whole class.'],'It sends Mila to "Weekly review" each week, so she does not have to remember to check.'],
 assignments:['Assignments','Every graded item of the course: 8 quizzes, 3 assignments, the midterm and the final project, plus the practice set.',['Items grouped by type (quizzes, assignments, exams, project). For each: due date, handed in, missing, waiting for grading.','Late and extension rules from the grading policy, next to each item.','Results that are low for the whole class (like Quiz 4), so Mila can fix the item, not blame the students.'],'"Not handing in" and the Quiz 4 rule use the same data. The list would link to each item here.'],
 grades:['Grades','The gradebook: where Mila and the TAs grade and give extensions.',['A table of all students and all items, where Mila enters and returns grades.','A grading queue: Assignment 2 has 6 hand-ins waiting.','On each item: give an extension, excuse a student (like Aleksandra\'s midterm), or write to the students who have not handed in.'],'Today the bell says "6 submissions to grade". This tab would be the gradebook where she grades them.'],
 people:['People','Everyone in the course: 32 students and 2 TAs, in 2 groups.',['Teachers and TAs first, then students by group, with lab time.','Status: active, joined late (Amara), left the course (Nemanja).','Email a person or a whole group from here, and a link to each student in "Weekly review".'],'The "Left" tab in "Weekly review" uses this status data.']};
function planPage(){const [n,what,items,link]=PLAN7[page7];
 $('#app').innerHTML=`<h1 class="h17">${n}</h1><section class="plan7"><div class="planh7"><span class="p7 pl">Plan only · not built</span><span class="dw-s">The brief asks for one flow done well, so only "Weekly review" is built.</span></div>
 <h2>What we plan to put here</h2><p>${what}</p><ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul><h3>How it links to "Weekly review"</h3><p>${link}</p><p class="dw-s">Our assumption: this plan is not checked with a real teacher.</p>
 <div class="dw-btns">${btn('list','Go to Weekly review','b7')}</div></section>
 <footer class="row foot7">Data as of Wed ${date(D.as_of)}, 10:00 · Week 8 is still in progress<span class="spacer"></span>${btn('history','Activity log','plain')}${btn('reset','Reset demo','plain')}</footer>`}
function top7(){
 const c=Object.values(A.classLow)[0],p=pending(),items=[c&&['quiz',`${short(c.item.title)}: ${c.low} of ${c.took} scored below 50%`],p.length&&['grades',`${p.length} submissions to grade`]].filter(Boolean);
 $('#bell7').innerHTML=`<button type="button" class="bell7" data-act="bell" aria-label="Notifications, ${items.length}" aria-expanded="${bell}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${items.length?`<span class="badge7">${items.length}</span>`:''}</button>${bell?`<div class="menu7" role="menu"><b>Notifications</b>${items.map(([a,t])=>`<button type="button" role="menuitem" data-act="${a}">${t}</button>`).join('')}</div>`:''}`;
 const on=view==='page'?page7:'help';
 document.title=(on==='help'?'Weekly review':({home:'Home',assignments:'Assignments',grades:'Grades',people:'People'})[on]||'Weekly review')+' · DA101';$('#nav7').innerHTML=[['help','Weekly review'],['home','Home'],['assignments','Assignments'],['grades','Grades'],['people','People']].map(([k,t])=>`<button type="button" class="tb7${on===k?' on':''}${k==='help'?'':' soon'}" data-act="${k==='help'?'list':'page:'+k}"${k==='help'?'':' title="Plan only, not built yet"'}${on===k?' aria-current="page"':''}>${t}</button>`).join('');
}
function start(data){
 D=data;A=analyse(D);storageKey='da101-v2-'+D.as_of;
 state={done:{},hide:{},quiz:false,grades:{}};
 try{Object.assign(state,JSON.parse(localStorage.getItem(storageKey)))}catch{}
 selected=id(queue().find(r=>!state.done[id(r)])||queue()[0]||A.rows[0]);
 $('#top').innerHTML=`<span class="logo">${icon('book')}</span><b>${D.course.code}</b><span class="course">/</span><strong class="course">${D.course.title}</strong><span class="spacer"></span><span id="bell7"></span><span class="person row"><span class="avatar">MN</span>${D.course.teacher.name}</span>`;
 render();
}
function render(){
 document.body.classList.toggle('v7',view!=='review');top7();
 if(view==='page')return planPage();
 if(view==='students')return students();
 const rows=queue(),r=get(selected),c=Object.values(A.classLow)[0],p=pending();
 const list=(title,rs)=>rs.length?`<div class="section row">${title} <span>${rs.length}</span></div>`+rs.map(x=>btn('select:'+id(x),av(x)+`<span class="grow"><b>${x.st.name}</b><small>${state.done[id(x)]||reason(x)}</small></span>`+(state.done[id(x)]?icon('check'):icon('arrow')),'item '+(x===r?'active':''))).join(''):'';
 const active=rows.filter(x=>!state.done[id(x)]);
 $('#app').innerHTML=`<div class="heading row"><h1>Weekly review</h1><span class="week">Week ${D.current_week} of ${D.course.weeks_in_term}</span><span class="spacer"></span>${btn('rules',icon('info')+' How it works','plain')}${btn('all',icon('users')+' All students ('+A.rows.length+')')}</div>
 <div class="insights">${c?btn('quiz',`<span class="symbol">${icon('quiz')}</span><span><b>${short(c.item.title)} · ${c.item.title.split(' - ')[1]}</b><small>${c.low} of ${c.took} scored below 50% · Class-wide issue</small></span><span class="link">${state.quiz?'TA draft sent':'Review quiz'} ${icon('arrow')}</span>`,'strip'):''}
 ${btn('grades',`<span class="symbol mint">${icon('grade')}</span><span><b>${p.length} submissions to grade</b><small>${short(p[0].toGrade[0].title)} · Submitted, awaiting your grade</small></span><span class="link">View queue ${icon('arrow')}</span>`,'strip')}</div>
 <div class="layout"><aside><div class="row sidehead"><h2>Student queue</h2><span class="spacer"></span>${rows.filter(x=>state.done[id(x)]).length} of ${rows.length} done</div>
 ${list('Needs attention',active.filter(x=>risk(x)!=='Watch'))}${list('Monitor',active.filter(x=>risk(x)==='Watch'))}${list('Done',rows.filter(x=>state.done[id(x)]))}
 ${!active.length?'<p>Nothing left to review.</p>':''}
 <div class="sidefoot">${btn('batch',icon('users')+' Coordinate with TAs','plain')}</div></aside>
 <article>${detail(r)}</article></div><footer class="row">Course snapshot · Week 8 is still in progress<span class="spacer"></span>${btn('history','Activity log','plain')}${btn('reset','Reset demo','plain')}</footer>`;
}
function detail(r){
 const g=group(r),p=action(r),k=id(r),level=risk(r),done=state.done[k],graded=state.grades[k];
 let main=p.kind,why=p.why,title=p.title;
 if(main==='grade'&&graded){main='student';title='Offer office hours to '+first(r);why='You reviewed the submission. Ask how the midterm went and offer a meeting.'}
 const ct={student:'Email '+first(r),ta:'Email TA',grade:'Review submission',watch:'Schedule check-in'};
 const button=(a,cls)=>btn(a+':'+k,icon(a==='watch'?'calendar':a==='grade'?'grade':'mail')+ct[a],cls);
 return `<div class="row profile">${av(r)}<div><div class="row"><h2>${r.st.name}</h2><span class="badge ${level}">${level}</span></div><small>${k} · ${g.name} · TA ${g.ta} · Last active ${date(r.st.last_active_at)}</small></div><span class="spacer"></span>${btn('record:'+k,'Full record '+icon('right'),'plain link')}</div>
 ${done?`<div class="callout row">${icon('check')}<b>${done}</b><span class="spacer"></span>${btn('reopen:'+k,'Reopen')}</div>`:level==='Clear'?'<div class="callout">No active signals. You can restore dismissed signals below.</div>':`
 <div class="callout"><div class="cap row">${icon('target')} Suggested action</div><h2>${title}</h2><p>${why}</p>
 <div class="row buttons">${button(main,'primary')}${button(main==='student'?'ta':'student','')}${main==='grade'?btn('grades','Grading queue','plain'):''}</div></div>`}
 <div class="row evidence"><h3>Student evidence</h3><span class="spacer"></span>${r.facts.length?btn('signals:'+k,icon('edit')+' Review signals','plain'):''}</div>
 <div class="egrid"><div class="panel">${chart(r)}</div><div class="panel"><b>Coursework</b>
 ${r.missing.map(i=>`<div class="stat">${short(i.title)}<span class="red">Missed · ${date(i.due_at)}</span></div>`).join('')}
 ${r.mid?`<div class="stat">Midterm<span>${pct(r.mid.p)}</span></div>`:''}
 ${r.toGrade.map(i=>`<div class="stat">${short(i.title)}<span>Awaiting grade</span></div>`).join('')}
 ${!r.missing.length?'<p>No missed deadlines</p>':''}</div></div>`;
}
function chart(r){
 const pts=Array.from({length:A.full},(_,i)=>r.act[i+1]),max=Math.max(100,...pts),x=i=>12+i*46,y=v=>84-v/max*69;
 const line=pts.map((v,i)=>v==null?'':(i&&pts[i-1]!=null?'L':'M')+x(i)+' '+y(v)).join(' ');
 return `<b>Online activity</b><small>Minutes per week · Completed weeks</small>
 <svg class="chart" viewBox="0 0 300 112" role="img" aria-label="${pts.map((v,i)=>'Week '+(i+1)+': '+(v??'no data')).join(', ')}">
 <defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#7563ef" stop-opacity=".24"/><stop offset="1" stop-color="#7563ef" stop-opacity=".015"/></linearGradient></defs>
 ${[16,50,84].map(y=>`<path d="M12 ${y}H288" stroke="#e5e7f0" stroke-dasharray="3 3"/>`).join('')}
 ${pts.includes(undefined)?'':`<path d="${line}L288 84H12Z" fill="url(#area)"/>`}
 <path d="${line}" fill="none" stroke="#6454d9" stroke-width="2.5" stroke-linejoin="round"/>
 ${pts.map((v,i)=>`${v==null?'':`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#6454d9" stroke="white" stroke-width="1.5"><title>${v} min</title></circle><text x="${x(i)}" y="${y(v)-7}" font-size="10" text-anchor="middle" fill="#5144ac">${v}</text>`}<text x="${x(i)}" y="105" text-anchor="middle" fill="#606778" font-size="11">W${i+1}</text>`).join('')}</svg>
 <small>${pts.slice(-2).every(v=>v===0)?'0 min in weeks 6–7':r.avgLate!=null?r.avgLate+' min/week in W5–7':'Partial history'} · ${r.avgEarly??'—'} min/week in W1–4</small>`;
}
function show(title,html){
 modal.innerHTML=`<div class="row"><h2 id="dialogTitle">${title}</h2><span class="spacer"></span><button class="plain" aria-label="Close" data-act="close">${icon('close')}</button></div>`+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;modal.querySelector('button').focus();
}
function save(message,fn){
 backup=JSON.stringify(state);fn();commit(message);
}
function commit(message){
 try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{message+=' · Session only'}
 modal.close();render();
 $('#notice').innerHTML=message+(backup?btn('undo','Undo','plain'):'')+btn('dismiss','Dismiss','plain');
}
function record(r){
 show(r.st.name,`<p>${id(r)} · ${group(r).name} · ${r.st.status} · Joined ${date(r.st.enrolled_on)}</p>
 <p>${r.st.email} · Next lab ${action(r).lab.label}</p>
 ${D.items.map(i=>{
 const rows=r.byItem[i.id]||[],best=rows.filter(s=>s.status==='graded').sort((a,b)=>b.score-a.score)[0];
 const value=best?[best.score+'/'+i.max_points,rows.length>1?'best of '+rows.length:'',best.late_days?'late penalty included':'',best.extension_until?'extension to '+date(best.extension_until):'',best.score>i.max_points?'bonus':''].filter(Boolean).join(' · '):rows.some(s=>s.status==='submitted')?'Submitted · awaiting grade':rows.some(s=>s.status==='excused')?'Excused':r.missing.includes(i)?'Missing':i.due_at>D.as_of?'Upcoming':'—';
 return `<div class="stat">${short(i.title)}${i.counts_toward_grade?'':' (ungraded)'}<span>${value}</span></div>`
 }).join('')}<p>Online minutes by week</p>${Object.entries(r.act).map(([w,v])=>'W'+w+' · '+v).join(' / ')}
 <div class="buttons row">${r.facts.length?btn('open:'+id(r),'Review student','primary'):''}${btn('all','All students')}</div>`);
}
let recipients,sendLabel;
function draft(kind,rows){
 const r=rows[0],g=r&&group(r),c=Object.values(A.classLow)[0];
 recipients=rows;
 const to=kind==='quiz'?D.course.groups.map(g=>g.ta).join(' & '):kind==='student'?r.st.email:g.ta;
 const subject=kind==='quiz'?'Review '+short(c.item.title):kind==='student'?'Checking in':'Student follow-up · '+g.name;
 sendLabel=kind==='student'?'Emailed student':'Asked '+to+' to follow up';
 const body=kind==='quiz'?`Hi Petar and Selin,\n\n${c.low} of ${c.took} students scored below 50% on ${c.item.title}. Could we review the questions and how we covered the topic in labs this week?\n\nThanks,\nMila`:kind==='student'?action(r).body:
 `Hi ${g.ta.split(' ')[0]},\n\n${action(r).lab.days>2?'Could you contact the following before Friday? The next lab is '+action(r).lab.label+'.':'Could you check in with the following at the lab '+action(r).lab.label+'?'}\n\n${rows.map(x=>x.st.name+' — '+reason(x)).join('\n')}\n\nPlease ask what support would help and let me know how it goes.\n\nThanks,\nMila`;
 show('Email draft',`<p>To · ${to}</p><label>Subject<input value="DA101 · ${subject}" required></label><label>Message<textarea rows="11" required></textarea></label><small>Simulation only. No email leaves this device.</small><div class="buttons row">${btn('send',icon('send')+' Simulate send','primary')}${btn('close','Cancel')}</div>`);
 modal.querySelector('textarea').value=body;
}
function handle(a,k,x){
 const r=get(k),c=Object.values(A.classLow)[0];
 switch(a){
 case 'close':modal.close();break;
 case 'dismiss':$('#notice').innerHTML='';break;
 case 'open':{modal.close();view='students';const r=get(k);if(tab!=='everyone'&&bucket(r)!==tab)tab=bucket(r);pan=k;render();$('#pan7t')?.focus({preventScroll:true});break}
 case 'select':
 selected=k;view='review';pan=null;modal.close();render();$('.active')?.focus({preventScroll:true});
 if(innerWidth<=800)$('article').scrollIntoView();break;
 case 'record':record(r);break;
 case 'all':modal.close();view='students';tab='everyone';pan=null;render();window.scrollTo(0,0);$('#seg7 .on')?.focus();break;
 case 'page':view='page';page7=k;pan=null;bell=false;modal.close();render();window.scrollTo(0,0);$('.tb7.on')?.focus();break;
 case 'list':view='students';pan=null;modal.close();render();window.scrollTo(0,0);break;
 case 'bell':bell=!bell;top7();break;
 case 'home':view='review';pan=null;render();window.scrollTo(0,0);break;
 case 'tab':if(['watch','noflag','left'].includes(k)){tab='everyone';flt=k}else{if(k!==tab)flt='';tab=k}render();$('#seg7 .on')?.focus();break;
 case 'row':{if(pan===k)break;const first=!pan;pan=k;render();
  document.querySelector('#pan7 .dw-body').scrollTop=0;
  document.querySelector('.t8 tr.sel7')?.scrollIntoView({block:'nearest'});
  if(first)$('#pan7t')?.focus({preventScroll:true});
  else if(x==='navp'||x==='navn'){const b=[...document.querySelectorAll('#pan7 .dw-nav')].find(e=>!e.disabled&&e.getAttribute('aria-label')?.startsWith(x==='navp'?'Previous':'Next'));(b||$('#pan7t'))?.focus({preventScroll:true})}
  else document.querySelector('.nm8[data-act="row:'+k+'"]')?.focus({preventScroll:true});
  break}
 case 'panx':{const was=pan,el=$('#pan7');if(!was||closing)break;
  const done=()=>{closing=false;pan=null;render();document.querySelector('.nm8[data-act="row:'+was+'"]')?.focus({preventScroll:true})};
  if(el&&!matchMedia('(prefers-reduced-motion: reduce)').matches){closing=true;el.classList.add('out');el.addEventListener('animationend',done,{once:true});setTimeout(()=>closing&&done(),400)}else done();break}
 case 'more':{const p=document.getElementById('nt-'+k+'-'+x),b=document.querySelector(`[data-act="more:${k}:${x}"]`);if(p&&b){const o=p.classList.toggle('open');b.textContent=o?'Show less':'Show more';b.setAttribute('aria-expanded',o)}break}
 case 'hide':save(state.hide[k+x]?'Signal restored':'Signal dismissed',()=>{state.hide[k+x]=!state.hide[k+x];delete state.done[k]});break;
 case 'rules':show('How students are prioritised',`<p>31 active students are checked. These rules suggest where to look first. They do not predict failure.</p>
 <b>Urgent</b><p>A missed exam or final project, or missed work alongside two full weeks with zero activity.</p>
 <b>High priority</b><p>Two independent signals across missed work, grades and online activity. One signal goes to Monitor.</p>
 <b>What counts?</b><ul><li>One missed assignment or two missed quizzes. The lowest quiz is dropped.</li><li>Midterm below 50% or two low quizzes, using the best attempt. If more than half of at least ten graded students score below 50%, review the quiz separately.</li><li>Two weeks at zero, a drop of over 50% from weeks 1–4 to 5–7, or consistently below half the class median (${A.classMedian/2} min). Activity alone never establishes academic difficulty.</li></ul>
 <p>Week 8 is incomplete. Excused, ungraded and practice work never count as low scores. Verify the record and dismiss irrelevant signals.</p>`);break;
 case 'signals':show('Review signals',`<p>Keep the signals relevant to ${first(r)}. Unchecking one changes the recommendation without editing the course record.</p>`+r.facts.map(f=>`<label class="choice"><input type="checkbox" value="${f.type}" ${live(r).includes(f)?'checked':''}>${labels[f.type]}</label>`).join('')+btn('apply:'+k,'Update priority','primary'));break;
 case 'apply':save('Priority updated',()=>{modal.querySelectorAll('input').forEach(el=>state.hide[k+el.value]=!el.checked);delete state.done[k]});break;
 case 'quiz':show(c.item.title,`<h1>${pct(c.low/c.took)} below 50%</h1><p>${c.low} of ${c.took} graded students scored below half marks on their best attempt. ${c.none.length} active students have no grade for this quiz.</p><p>This pattern may reflect the topic or question design. Low scores here are excluded from individual alerts. Missed submissions still count.</p>${state.quiz?'<p>Both TAs contacted · simulated</p>':btn('quizdraft','Email both TAs','primary')}`);break;
 case 'quizdraft':draft('quiz',[]);break;
 case 'grades':show('Grading queue','<p>These submissions are past the deadline and waiting for your grade. They do not count as missed work.</p>'+pending().map(x=>btn('grade:'+id(x),x.st.name+'<span>'+(state.grades[id(x)]?'Reviewed':'Review →')+'</span>','line')).join(''));break;
 case 'grade':{
 const it=r.toGrade[0],s=r.byItem[it.id].find(x=>x.status==='submitted');
 show(it.title,`<p>${r.st.name} · ${k}</p><div class="stat">Due <span>${date(it.due_at)}</span></div><div class="stat">Submitted <span>${date(s.submitted_at)}</span></div><p>Grade the work in your gradebook. This snapshot contains submission metadata only. Marking it reviewed here does not assign a grade.</p>${btn('reviewed:'+k,'Mark reviewed','primary')}`);break}
 case 'reviewed':save('Submission reviewed',()=>state.grades[k]=true);break;
 case 'batch':show('Coordinate with TAs',D.course.groups.map(g=>{
 const rs=queue().filter(x=>group(x)===g&&!state.done[id(x)]);
 return `<section><b>${g.ta} · ${g.name}</b><small>Next lab ${nextLab(g,D.as_of).label}</small>${rs.map(x=>`<label class="choice"><input name="${g.id}" type="checkbox" value="${id(x)}" ${risk(x)==='Watch'?'':'checked'}>${x.st.name} · ${risk(x)}</label>`).join('')}${rs.length?btn('group:'+g.id,'Draft email'):'No open follow-ups'}</section>`
 }).join(''));break;
 case 'group':{
 const boxes=[...modal.querySelectorAll('input[name="'+k+'"]')],rows=boxes.filter(x=>x.checked).map(x=>get(x.value));
 if(rows.length)draft('ta',rows);else{boxes[0].setCustomValidity('Select a student');boxes[0].reportValidity();boxes[0].setCustomValidity('')}break}
 case 'student':case 'ta':draft(a,[r]);break;
 case 'send':if([...modal.querySelectorAll('input,textarea')].every(el=>{el.setCustomValidity(el.value.trim()?'':'Enter text');return el.reportValidity()}))save('Email sent · simulation',()=>{if(!recipients.length)state.quiz=true;recipients.forEach(x=>state.done[id(x)]=sendLabel)});break;
 case 'watch':save('Check-in scheduled · demo',()=>state.done[k]='Check in Mon, 2 Nov');break;
 case 'reopen':save('Reopened',()=>delete state.done[k]);break;
 case 'history':show('Activity log','<p>Current demo actions on this device</p>'+ (Object.entries(state.done).map(([key,v])=>btn('open:'+key,get(key).st.name+'<span>'+v+'</span>','line')).join('')+Object.keys(state.grades).map(key=>'<p>'+get(key).st.name+' · Submission reviewed</p>').join('')+(state.quiz?'<p>Quiz review sent to both TAs</p>':'')||'No actions yet.'));break;
 case 'reset':show('Reset this demo?','<p>Clear simulated actions and dismissed signals for this snapshot.</p>'+btn('confirm','Reset demo','primary'));break;
 case 'confirm':save('Demo reset',()=>{state={done:{},hide:{},grades:{},quiz:false};selected=id(queue()[0])});break;
 case 'undo':if(backup){state=JSON.parse(backup);backup=null;commit('Change undone')}break;
 }
}
document.addEventListener('click',e=>{if(bell&&!e.target.closest('#bell7')){bell=false;top7()}const b=e.target.closest('[data-act]');if(b){if(b.closest('.menu7')){bell=false;top7()}handle(...b.dataset.act.split(':'))}});
document.addEventListener('submit',e=>{const f=e.target.closest('.nt9-f');if(!f)return;e.preventDefault();const t=f.querySelector('textarea').value.trim();if(!t)return;const k=f.dataset.note;save('Note added',()=>{state.notes=state.notes||{};(state.notes[k]=state.notes[k]||[]).push({by:'me',on:D.as_of.slice(0,10),text:t})});setTimeout(()=>$('.nt9-l li:last-child')?.scrollIntoView({block:'nearest'}),50)});
document.addEventListener('input',e=>{if(e.target.id==='nt9-in'){const t=e.target;t.style.height='auto';t.style.height=Math.min(t.scrollHeight,160)+'px';t.form.querySelector('.nt9-s').disabled=!t.value.trim();t.form.classList.toggle('on',!!t.value.trim())}if(e.target.id==='q7'){q=e.target.value;refresh7()}});
document.addEventListener('change',e=>{if(e.target.id==='g7'){grp=e.target.value;refresh7()}if(e.target.id==='f7'){flt=e.target.value;refresh7()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&view==='students'&&pan&&!modal.open)handle('panx')});
if(window.snapshot)start(window.snapshot);
else fetch('course.json').then(r=>r.json()).then(start).catch(()=>$('#app').textContent='Open DA101-v2.html for the offline version.');
