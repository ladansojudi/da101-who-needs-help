// @ts-nocheck -- ported one to one from the plain JS tests; the made-up data is deliberately minimal.
import assert from 'node:assert';
import { test } from 'vitest';
import course from '../../src/data/course.json';
import { analyse, levelOf, nextLab, plan, priority } from '../../src/lib/logic';

const levels = A => Object.fromEntries(A.rows.map(r => [r.st.id, levelOf(r, r.facts.length)]));
const row = (A, id) => A.rows.find(r => r.st.id === id);
const types = (A, id) => row(A, id).facts.map(f => f.type);

// A small made-up course: 20 active students, week 8, everyone active 100 minutes a week.
function mini() {
  const students = Array.from({ length: 20 }, (_, i) => ({ id: 'T' + i, name: 'T ' + i, status: 'active' }));
  const item = (id, category, title, counts = true) =>
    ({ id, category, title, max_points: 10, due_at: '2026-10-01T00:00', counts_toward_grade: counts });
  const activity = [];
  students.forEach(s => { for (let w = 1; w <= 7; w++) activity.push({ student_id: s.id, week: w, minutes_active: 100 }); });
  return {
    as_of: '2026-10-28T10:00', current_week: 8, students, activity, submissions: [],
    items: [item('Q1', 'quiz', 'Quiz 1'), item('Q2', 'quiz', 'Quiz 2'), item('A1', 'assignment', 'Assignment 1'),
      item('M1', 'exam', 'Midterm'), item('P1', 'practice', 'Practice', false)]
  };
}
const add = (D, student_id, item_id, status, score = null) =>
  D.submissions.push({ student_id, item_id, status, score });
// every student gets a graded score on a quiz; the first `low` students get 2/10
const quiz = (D, id, low) => D.students.forEach((s, i) => add(D, s.id, id, 'graded', i < low ? 2 : 9));

test('course data: 4 need help now, 1 to watch', () => {
  const l = levels(analyse(course));
  const pick = v => Object.keys(l).filter(k => l[k] === v).sort();
  assert.deepStrictEqual(pick('now'), ['S010', 'S013', 'S015', 'S032']);
  assert.deepStrictEqual(pick('watch'), ['S027']);
});

test('course data: only Quiz 4 is low for the whole class', () => {
  const c = analyse(course).classLow;
  assert.deepStrictEqual(Object.keys(c), ['Q4']);
  assert.deepStrictEqual([c.Q4.low, c.Q4.took, c.Q4.none.length], [21, 28, 3]);
});

test('course data: withdrawn student is not flagged', () => {
  const A = analyse(course);
  assert.strictEqual(row(A, 'S023').withdrawn, true);
  assert.deepStrictEqual(types(A, 'S023'), []);
});

test('course data: excused midterm (S008) is not low and not missing', () => {
  const r = row(analyse(course), 'S008');
  assert.strictEqual(r.mid, null);
  assert.ok(!r.missing.some(i => i.id === 'M1'));
  assert.ok(!r.facts.some(f => f.type === 'low' && f.mid));
});

test('quiz rule: more than half under 50% is low for the class, exactly half is not', () => {
  const half = mini(); quiz(half, 'Q1', 10);
  assert.deepStrictEqual(Object.keys(analyse(half).classLow), []);
  const more = mini(); quiz(more, 'Q1', 11);
  assert.deepStrictEqual(Object.keys(analyse(more).classLow), ['Q1']);
});

test('a class-wide low quiz does not count against one student', () => {
  const D = mini(); quiz(D, 'Q1', 11); quiz(D, 'Q2', 1);
  assert.deepStrictEqual(types(analyse(D), 'T0'), []); // only Q2 counts: 1 low quiz is not a flag
});

test('two low quizzes give "low"; 50% is not low', () => {
  const D = mini(); add(D, 'T0', 'Q1', 'graded', 2); add(D, 'T0', 'Q2', 'graded', 2);
  add(D, 'T1', 'M1', 'graded', 5);
  const A = analyse(D);
  assert.deepStrictEqual(types(A, 'T0'), ['low']);
  assert.deepStrictEqual(types(A, 'T1'), []);
});

test('1 missing quiz is not a flag; 2 missing quizzes or 1 missing assignment are', () => {
  const D = mini();
  add(D, 'T0', 'Q1', 'missing');
  add(D, 'T1', 'Q1', 'missing'); add(D, 'T1', 'Q2', 'missing');
  add(D, 'T2', 'A1', 'missing');
  add(D, 'T3', 'P1', 'missing'); // practice does not count
  const A = analyse(D);
  assert.deepStrictEqual(types(A, 'T0'), []);
  assert.deepStrictEqual(types(A, 'T1'), ['handin']);
  assert.deepStrictEqual(types(A, 'T2'), ['handin']);
  assert.deepStrictEqual(types(A, 'T3'), []);
});

test('excused and withdrawn in the small course', () => {
  const D = mini();
  add(D, 'T0', 'A1', 'excused');
  D.students[1].status = 'withdrawn'; add(D, 'T1', 'A1', 'missing');
  const A = analyse(D);
  assert.deepStrictEqual(types(A, 'T0'), []);
  assert.deepStrictEqual(types(A, 'T1'), []);
});

test('gone quiet and always low online', () => {
  const D = mini();
  D.activity.forEach(a => {
    if (a.student_id === 'T0' && a.week >= 6) a.minutes_active = 0;
    if (a.student_id === 'T1') a.minutes_active = 40;
  });
  const A = analyse(D);
  assert.deepStrictEqual(types(A, 'T0'), ['quiet']);
  assert.deepStrictEqual(types(A, 'T1'), ['lowact']);
});

test('a missed midterm alone is urgent',()=>{
 const D=mini();add(D,'T0','M1','missing');
 assert.equal(priority(row(analyse(D),'T0').facts),'Urgent');
});
test('two activity measures count as one signal',()=>{
 assert.equal(priority([{type:'quiet',zero:true},{type:'lowact'}]),'Watch');
});
test('Wednesday snapshot uses future labs',()=>{
 assert.deepEqual(course.course.groups.map(g=>nextLab(g,course.as_of).days),[6,1]);
});
test('suggestions reflect different situations and avoid promising extensions',()=>{
 const a=analyse(course);
 for(const [key,kind] of Object.entries({S010:'student',S013:'student',S015:'student',S027:'watch',S032:'student'})){
  const r=row(a,key),p=plan(r,r.facts,course.course.groups.find(g=>g.id===r.st.group_id),course.as_of);
  assert.equal(p.kind,kind);assert.doesNotMatch(p.body,/extension/i);
 }
});
test('all students who need help now get the same kind of action',()=>{
 const a=analyse(course),urgent=a.rows.filter(r=>['Urgent','High'].includes(priority(r.facts)));
 assert.ok(urgent.length>=4);
 const ps=urgent.map(r=>plan(r,r.facts,course.course.groups.find(g=>g.id===r.st.group_id),course.as_of));
 for(const p of ps){assert.equal(p.kind,'student');assert.match(p.title,/^Contact \w+ today$/)}
});
test('only six overdue submissions need grading',()=>{
 assert.equal(analyse(course).rows.flatMap(r=>r.toGrade).length,6);
});
