// Rules for "who needs help". No screen code here, so the rules can be tested.
// "from brief" = written in the task or its data README.
// "our assumption" = our own choice, not tested with a real teacher.
// The brief gives no rule for "needs help", so every flag rule below is our assumption.
// D-numbers point to our project decision log (not part of this repo).
const LIMIT = 0.5; // half = the pass mark (from brief); using it as the limit is our choice
const FLAG_ORDER = ['handin', 'quiet', 'low', 'lowact']; // strongest first (our assumption)
const short = t => t.split(' - ')[0];
function median(a){const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2}
function analyse(D){
  // "now" is the data snapshot time, not today (from brief). The current week is not over,
  // so weekly rules use full weeks only (our assumption).
  const now=D.as_of, full=D.current_week-1;
  const items=Object.fromEntries(D.items.map(i=>[i.id,i]));
  const activeIds=new Set(D.students.filter(s=>s.status==='active').map(s=>s.id));
  const act={};D.activity.forEach(a=>{(act[a.student_id]=act[a.student_id]||{})[a.week]=a.minutes_active});
  // class median: active students, full weeks only (week 8 is part of a week)
  const classMedian=median(D.activity.filter(a=>a.week<=full&&activeIds.has(a.student_id)).map(a=>a.minutes_active));
  const subs={};D.submissions.forEach(s=>{(subs[s.student_id]=subs[s.student_id]||[]).push(s)});
  // Best attempt counts (from brief). Only graded rows with a score are used.
  // "excused" rows have no grade, so they are never low and never missing.
  const bestPct=(byItem,id)=>{const g=(byItem[id]||[]).filter(x=>x.status==='graded'&&x.score!=null);
    return g.length?Math.max(...g.map(x=>x.score))/items[id].max_points:null};
  // A quiz is "low for the whole class" if more than half of the students with a graded best attempt are under the limit.
  // Found from the data, not typed by name. Low scores on such a quiz do not count in student flags.
  const classLow={};
  D.items.filter(i=>i.category==='quiz'&&i.counts_toward_grade).forEach(q=>{
    const got=[],none=[];
    D.students.filter(s=>activeIds.has(s.id)).forEach(s=>{
      const by={};(subs[s.id]||[]).forEach(x=>{(by[x.item_id]=by[x.item_id]||[]).push(x)});
      const p=bestPct(by,q.id);(p===null?none:got).push({s,p})});
    // our assumption: at least 10 graded students, and "more than half" of them under 50%
    if(got.length>=10&&got.filter(x=>x.p<LIMIT).length/got.length>0.5)
      classLow[q.id]={item:q,took:got.length,low:got.filter(x=>x.p<LIMIT).length,none:none.map(x=>x.s),active:got.length+none.length};
  });
  const rows=[];
  for(const st of D.students){
    const r={st,facts:[],byItem:{},missing:[],toGrade:[],onlyQuiz:null,act:act[st.id]||{}};
    (subs[st.id]||[]).forEach(x=>{(r.byItem[x.item_id]=r.byItem[x.item_id]||[]).push(x)});
    // our assumption: withdrawn students are never flagged
    if(st.status!=='active'){r.withdrawn=true;rows.push(r);continue}
    // Missing = every row is "missing" and the due time has passed. Practice sets do not count (from brief).
    for(const [id,rs] of Object.entries(r.byItem)){
      const it=items[id];if(!it||!it.counts_toward_grade)continue;
      if(rs.every(x=>x.status==='missing')&&it.due_at<now)r.missing.push(it);
      if(rs.some(x=>x.status==='submitted')&&it.due_at<now&&!rs.some(x=>x.status==='graded'))r.toGrade.push(it);
    }
    r.missing.sort((a,b)=>a.due_at<b.due_at?-1:1);
    // FLAG "Not handing in" (our assumption): 1 missing assignment or other item, or 2 missing quizzes.
    // 1 missing quiz alone is not a flag, because the lowest quiz is dropped (from brief).
    const mq=r.missing.filter(i=>i.category==='quiz'),mo=r.missing.filter(i=>i.category!=='quiz');
    if(mo.length>=1||mq.length>=2)r.facts.push({type:'handin',items:r.missing});
    else if(mq.length===1)r.onlyQuiz=mq[0];
    // FLAG "Low results" (our assumption): midterm under 50%, or 2 or more quizzes under 50%.
    const mid=D.items.find(i=>i.category==='exam'&&/midterm/i.test(i.title));
    const midp=mid?bestPct(r.byItem,mid.id):null;
    r.mid=midp===null?null:{item:mid,p:midp};
    const lowQ=D.items.filter(i=>i.category==='quiz'&&!classLow[i.id]&&bestPct(r.byItem,i.id)!==null&&bestPct(r.byItem,i.id)<LIMIT)
      .map(i=>({item:i,p:bestPct(r.byItem,i.id)}));
    const lowMid=midp!==null&&midp<LIMIT;
    if(lowMid||lowQ.length>=2)r.facts.push({type:'low',mid:lowMid?r.mid:null,quizzes:lowQ});
    // FLAG "Gone quiet" (our assumption): 0 minutes in the last 2 full weeks,
    // or the last 3 full weeks under half of weeks 1 to 4.
    const a=r.act,wk=w=>a[w];
    const early=[1,2,3,4].filter(w=>wk(w)!==undefined),late=[full-2,full-1,full].filter(w=>wk(w)!==undefined);
    const zero=wk(full-1)===0&&wk(full)===0;
    let drop=false;
    if(early.length&&late.length===3){
      r.avgEarly=Math.round(early.reduce((s,w)=>s+wk(w),0)/early.length);
      r.avgLate=Math.round(late.reduce((s,w)=>s+wk(w),0)/late.length);
      drop=late.reduce((s,w)=>s+wk(w),0)/3<LIMIT*(early.reduce((s,w)=>s+wk(w),0)/early.length);
    }
    if(zero||drop)r.facts.push({type:'quiet',zero,drop});
    // FLAG "Always low online" (our assumption): every full week under half of the class median.
    const present=[];for(let w=1;w<=full;w++)if(wk(w)!==undefined)present.push(w);
    r.avgAll=present.length?Math.round(present.reduce((s,w)=>s+wk(w),0)/present.length):null;
    if(present.length>=3&&present.every(w=>wk(w)<LIMIT*classMedian))r.facts.push({type:'lowact'});
    r.facts.sort((x,y)=>FLAG_ORDER.indexOf(x.type)-FLAG_ORDER.indexOf(y.type));
    rows.push(r);
  }
  return {rows,classMedian,items,classLow,full,bestPct};
}
// How urgent (our assumption): 2 or more flags = "needs help now", 1 = "to watch".
// liveCount is the number of flags the teacher did not mark as wrong.
function levelOf(r,liveCount){return r.withdrawn?'':liveCount>=2?'now':liveCount===1?'watch':r.facts.length?'none':''}
// Order in the list (our assumption): no activity first, then more flags, then more missing work, then id.
function urgencyOf(r,liveFacts){return [liveFacts.some(f=>f.type==='quiet'&&f.zero)?0:1,-liveFacts.length,-r.missing.length,r.st.id]}
function compareUrgency(x,y){for(let i=0;i<4;i++){if(x[i]<y[i])return-1;if(x[i]>y[i])return 1}return 0}
if(typeof module!=='undefined')module.exports={analyse,short,levelOf,urgencyOf,compareUrgency,LIMIT};
