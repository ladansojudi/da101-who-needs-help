// Rules for "who needs help". No screen code here, so the rules can be tested.
// "from brief" = written in the task or its data README.
// "our assumption" = our own choice, not tested with a real teacher.
// The brief gives no rule for "needs help", so every flag rule below is our assumption.
import type { Analysis, ClassLow, Fact, FactType, Group, Lab, Plan, Priority, Row, RuleData, Student, Submission } from './types';

export const LIMIT = 0.5; // half = the pass mark (from brief); using it as the limit is our choice
const FLAG_ORDER: FactType[] = ['handin', 'quiet', 'low', 'lowact']; // strongest first (our assumption)
export const short = (t: string) => t.split(' - ')[0];
function median(a: number[]){const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2}
export function analyse(D: RuleData): Analysis {
  // "now" is the data snapshot time, not today (from brief). The current week is not over,
  // so weekly rules use full weeks only (our assumption).
  const now=D.as_of, full=D.current_week-1;
  const items=Object.fromEntries(D.items.map(i=>[i.id,i]));
  const activeIds=new Set(D.students.filter(s=>s.status==='active').map(s=>s.id));
  const act: Record<string, Record<number, number>>={};D.activity.forEach(a=>{(act[a.student_id]=act[a.student_id]||{})[a.week]=a.minutes_active});
  // class median: active students, full weeks only (week 8 is part of a week)
  const classMedian=median(D.activity.filter(a=>a.week<=full&&activeIds.has(a.student_id)).map(a=>a.minutes_active));
  const subs: Record<string, Submission[]>={};D.submissions.forEach(s=>{(subs[s.student_id]=subs[s.student_id]||[]).push(s)});
  // Best attempt counts (from brief). Only graded rows with a score are used.
  // "excused" rows have no grade, so they are never low and never missing.
  const bestPct=(byItem: Record<string, Submission[]>,id: string): number | null=>{const g=(byItem[id]||[]).filter(x=>x.status==='graded'&&x.score!=null);
    return g.length?Math.max(...g.map(x=>x.score as number))/items[id].max_points:null};
  // A quiz is "low for the whole class" if more than half of the students with a graded best attempt are under the limit.
  // Found from the data, not typed by name. Low scores on such a quiz do not count in student flags.
  const classLow: Record<string, ClassLow>={};
  D.items.filter(i=>i.category==='quiz'&&i.counts_toward_grade).forEach(q=>{
    const got: { s: Student; p: number }[]=[],none: { s: Student; p: number | null }[]=[];
    D.students.filter(s=>activeIds.has(s.id)).forEach(s=>{
      const by: Record<string, Submission[]>={};(subs[s.id]||[]).forEach(x=>{(by[x.item_id]=by[x.item_id]||[]).push(x)});
      const p=bestPct(by,q.id);if(p===null)none.push({s,p});else got.push({s,p})});
    // our assumption: at least 10 graded students, and "more than half" of them under 50%
    if(got.length>=10&&got.filter(x=>x.p<LIMIT).length/got.length>0.5)
      classLow[q.id]={item:q,took:got.length,low:got.filter(x=>x.p<LIMIT).length,none:none.map(x=>x.s),active:got.length+none.length};
  });
  const rows: Row[]=[];
  for(const st of D.students){
    const r: Row={st,facts:[],byItem:{},missing:[],toGrade:[],onlyQuiz:null,act:act[st.id]||{}};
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
    r.mid=midp===null?null:{item:mid!,p:midp};
    const lowQ=D.items.filter(i=>i.category==='quiz'&&!classLow[i.id]&&bestPct(r.byItem,i.id)!==null&&bestPct(r.byItem,i.id)!<LIMIT)
      .map(i=>({item:i,p:bestPct(r.byItem,i.id)!}));
    const lowMid=midp!==null&&midp<LIMIT;
    if(lowMid||lowQ.length>=2)r.facts.push({type:'low',mid:lowMid?r.mid!:null,quizzes:lowQ});
    // FLAG "Gone quiet" (our assumption): 0 minutes in the last 2 full weeks,
    // or the last 3 full weeks under half of weeks 1 to 4.
    const a=r.act,wk=(w: number)=>a[w];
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
    const present: number[]=[];for(let w=1;w<=full;w++)if(wk(w)!==undefined)present.push(w);
    r.avgAll=present.length?Math.round(present.reduce((s,w)=>s+wk(w),0)/present.length):null;
    if(present.length>=3&&present.every(w=>wk(w)<LIMIT*classMedian))r.facts.push({type:'lowact'});
    r.facts.sort((x,y)=>FLAG_ORDER.indexOf(x.type)-FLAG_ORDER.indexOf(y.type));
    rows.push(r);
  }
  return {rows,classMedian,items,classLow,full,bestPct};
}
// One high-impact deadline can outweigh several weak activity signals.
export function priority(facts: Fact[]): Priority {
  const missed = facts.find(f => f.type === 'handin')?.items ?? [];
  if(missed.some(i=>['exam','project'].includes(i.category)) ||
    (missed.length && facts.some(f=>f.type==='quiet'&&f.zero))) return 'Urgent';
  const signals = new Set(facts.map(f=>['quiet','lowact'].includes(f.type)?'activity':f.type));
  return signals.size>=2?'High':signals.size?'Watch':'Clear';
}
export function levelOf(r: Row,count: number){
  const p=priority(r.facts.slice(0,count));
  return p==='Clear'?'':p==='Watch'?'watch':'now';
}
export function nextLab(group: Group,asOf: string): Lab {
  const [day,time]=group.lab.split(' ');
  const date=new Date(asOf+'Z');
  let days=(['Sundays','Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays'].indexOf(day)-date.getUTCDay()+7)%7;
  if(!days && time<=asOf.slice(11,16))days=7;
  date.setUTCDate(date.getUTCDate()+days);
  const when=days===0?'today':days===1?'tomorrow':date.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});
  return {days,when,time,label:when+' at '+time};
}
export function plan(r: Row, facts: Fact[], group: Group, asOf: string): Plan {
  const name=r.st.name.split(' ')[0], ta=group.ta.split(' ')[0], lab=nextLab(group,asOf);
  const risk=priority(facts), hand=facts.find(f=>f.type==='handin'),low=facts.find(f=>f.type==='low');
  const exam=hand?.items.some(i=>i.category==='exam');
  const quiet=facts.some(f=>f.type==='quiet'&&f.zero);
  const reason=[
    exam?'you missed the midterm':hand?'some coursework is still missing':'',
    quiet?'there has been no course activity for two full weeks':low?.mid?'your midterm score was '+Math.round(low.mid.p*100)+'%':low?'a few quizzes were difficult':''
  ].filter(Boolean).join(' and ');
  let title: string,why: string,kind: Plan['kind']='student',ask: string | undefined;
  if(risk==='Urgent'||risk==='High'){
    // Our assumption: every "Needs help now" student gets the same action box (same title, same buttons).
    // Only the "why" line depends on the student's data. The lab date does not change the button.
    title='Contact '+name+' today';
    why=(risk==='Urgent'?(exam?'The missed midterm counts for 20% of the final grade. ':'There are missed deadlines and two weeks without activity. '):'There is more than one warning sign: '+(hand?'some coursework is missing':'')+(hand&&(low||quiet)?' and ':'')+(quiet?'no course activity for two full weeks':low?.mid?'the midterm score is '+Math.round(low.mid.p*100)+'%':low?'a few quizzes were difficult':'')+'. ')
      +(r.toGrade.length?name+' has also submitted work that is not graded yet ('+short(r.toGrade[0].title)+'). ':'')
      +'The next lab is '+lab.label+'.';
    ask='Could you reply by Friday so we can discuss your options and make a plan for this week?';
  }else if(risk==='Watch'){
    title='Check again next week';kind='watch';
    why='There is one signal to review. Check the next submission and the next full week of activity before escalating.';
  }else if(r.toGrade.length){
    title='Review '+short(r.toGrade[0].title)+' before reaching out';
    why=name+' has already submitted the work. Grade it first, then offer office hours if support would help.';
    kind='grade';
  }else if(lab.days<=2){
    title='Ask the TA to check in '+lab.when;kind='ta';
    why='The next lab is '+lab.label+'. A brief conversation could help '+name+' choose what to work on first.';
  }else{
    title='Invite '+name+' to office hours';
    why='Offer a one-to-one meeting to review recent results and agree on one achievable goal before the next lab.';
  }
  const body='Hi '+name+',\n\n'+(reason?'I noticed '+reason+'. How are things going?':'I wanted to check in. How is the course going for you?')+'\n\n'+(ask||'Would you like to meet during office hours this week? We can go through the material together and plan your next steps.')+'\n\nBest,\nMila';
  return {title,why,kind,body,lab};
}
