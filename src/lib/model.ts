// What the screens show for a student. No React here; the flag rules stay in logic.ts.
import { date, fold, pct } from './format';
import { analyse, plan, priority, short } from './logic';
import type { Course, Fact, Item, Row } from './types';

export interface DemoState {
  done: Record<string, string>;
  hide: Record<string, boolean>;
  quiz: boolean;
  grades: Record<string, boolean>;
  notes?: Record<string, { by: 'me'; on: string; text: string }[]>;
}
export type Bucket = 'now' | 'watch' | 'noflag' | 'left';
export interface Filters { tab: string; flt: string; q: string; grp: string; sig: string }

/** Extra filters on "All students". They use what the rules already know. */
export const WORK_FILTERS = [['missing', 'Missing work'], ['low', 'Low results'], ['quiet', 'Gone quiet'], ['grade', 'Waiting for my grade']] as const;

export const factLabels = { handin: 'Missed deadlines', quiet: 'Activity drop', low: 'Low results', lowact: 'Consistently low activity' };
export const TABS = [['now', 'Who needs help'], ['everyone', 'All students']] as const;
export const FLAG_FILTERS = [['now', 'Contact today'], ['watch', 'Keep an eye on'], ['noflag', 'No flag'], ['left', 'Left']] as const;

export function createModel(D: Course, state: DemoState) {
  const A = analyse(D);
  const id = (r: Row) => r.st.id;
  const first = (r: Row) => r.st.name.split(' ')[0];
  const get = (k: string) => A.rows.find((r) => id(r) === k)!;
  const live = (r: Row) => r.facts.filter((f) => !state.hide[id(r) + f.type]);
  const risk = (r: Row) => priority(live(r));
  const group = (r: Row) => D.course.groups.find((g) => g.id === r.st.group_id)!;
  const action = (r: Row) => plan(r, live(r), group(r), D.as_of);
  const bucket = (r: Row): Bucket =>
    r.withdrawn ? 'left' : risk(r) === 'Watch' ? 'watch' : risk(r) === 'Clear' ? 'noflag' : 'now';
  const pending = () => A.rows.filter((r) => r.toGrade.length);
  const midItem = () => D.items.find((i) => i.category === 'exam' && /midterm/i.test(i.title));
  const quizItems = () => D.items.filter((i) => i.category === 'quiz' && i.counts_toward_grade);
  const classQuiz = () => Object.values(A.classLow)[0];

  const shown = (f: Filters) => {
    const t = fold(f.q.trim());
    return A.rows.filter((r) => (!f.grp || r.st.group_id === f.grp) && (!t || fold(r.st.name).includes(t) || fold(id(r)).includes(t)));
  };
  const inTab = (f: Filters) => (r: Row) => (f.tab === 'now' ? bucket(r) === 'now' : !f.flt || bucket(r) === f.flt);
  const buckets = ['now', 'watch', 'noflag', 'left'];
  const risks = ['Urgent', 'High', 'Watch', 'Clear'];
  const order = (a: Row, b: Row) =>
    Number(a.withdrawn ?? false) - Number(b.withdrawn ?? false) ||
    buckets.indexOf(bucket(a)) - buckets.indexOf(bucket(b)) ||
    risks.indexOf(risk(a)) - risks.indexOf(risk(b)) ||
    b.missing.length - a.missing.length ||
    id(a).localeCompare(id(b));
  const matches = (r: Row, sig: string) =>
    sig === 'missing' ? r.missing.length > 0
    : sig === 'grade' ? r.toGrade.length > 0
    : !sig || live(r).some((f) => f.type === sig);
  const list = (f: Filters) =>
    shown(f).filter(inTab(f)).filter((r) => f.tab !== 'everyone' || matches(r, f.sig)).sort(order);

  /** Short reason used in the TA email. */
  const reason = (r: Row) => {
    const facts = live(r);
    const h = facts.find((f) => f.type === 'handin');
    const l = facts.find((f) => f.type === 'low');
    return [
      h?.items.some((i) => i.category === 'exam') ? 'Missed midterm' : h ? h.items.length + ' missed deadlines' : l?.mid ? 'Midterm ' + pct(l.mid.p) : '',
      facts.some((f) => f.type === 'quiet' && f.zero) ? '2 weeks offline'
        : l?.mid && h ? 'Midterm ' + pct(l.mid.p)
        : facts.some((f) => f.type === 'quiet') ? 'Activity down ' + pct(1 - r.avgLate! / r.avgEarly!)
        : l && !l.mid ? 'Low quiz scores'
        : facts.some((f) => f.type === 'lowact') ? 'Low activity' : '',
    ].filter(Boolean).join(' · ');
  };

  const phrase = (r: Row, f: Fact) => {
    if (f.type === 'handin') {
      const n = f.items.length;
      return f.items.some((i) => i.category === 'exam')
        ? 'Missed the midterm' + (n > 1 ? ' + ' + (n - 1) + ' more' : '')
        : n + ' item' + (n > 1 ? 's' : '') + ' not handed in';
    }
    if (f.type === 'quiet') return f.zero ? '0 min online, 2 weeks' : `Online ${r.avgEarly} → ${r.avgLate} min a week`;
    if (f.type === 'low') return f.mid ? 'Midterm ' + pct(f.mid.p) : f.quizzes.length + ' quizzes under 50%';
    return 'Low online since week 1';
  };
  const why = (r: Row) => {
    if (r.withdrawn) return 'Left on ' + date(r.st.status_changed_on!);
    const L = live(r);
    if (!L.length) return r.facts.length ? 'Signals dismissed' : '';
    return L.slice(0, 2).map((f) => phrase(r, f)).join(' · ');
  };
  const midterm = (r: Row): [text: string, tone: '' | 'bad' | 'mut'] => {
    if (r.withdrawn) return ['left', 'mut'];
    if (r.mid) return [pct(r.mid.p), ''];
    const m = midItem();
    if (m && r.missing.includes(m)) return ['missing', 'bad'];
    if (m && (r.byItem[m.id] || []).some((x) => x.status === 'excused')) return ['excused', ''];
    return ['–', 'mut'];
  };

  /** One student and one item. Best attempt counts; never "missing" before the deadline, before joining or after leaving. */
  const cell = (r: Row, it: Item): { t: string; c: '' | 'bad' | 'mut' | 'amb'; tip: string; note?: string } => {
    const s = r.st;
    const rows = r.byItem[it.id] || [];
    const g = rows.filter((x) => x.status === 'graded' && x.score != null);
    if (g.length) {
      const b = g.reduce((m, x) => (x.score! > m.score! ? x : m));
      const p = b.score! / it.max_points;
      const late = (b.late_days ?? 0) > 0;
      const note = [late ? 'late' : '', b.score! > it.max_points ? 'bonus' : '', b.extension_until ? 'ext.' : ''].filter(Boolean).join(', ');
      const tip = [
        short(it.title) + ': best attempt ' + b.score + '/' + it.max_points,
        g.length > 1 ? 'best of ' + g.length : '',
        late ? 'late ' + b.late_days + ' d, penalty already in the score' : '',
        b.extension_until ? 'extension to ' + date(b.extension_until) : '',
      ].filter(Boolean).join(' · ');
      return { t: pct(p), c: p < 0.5 ? 'bad' : '', note, tip };
    }
    const o = rows[0];
    if (o?.status === 'excused') return { t: 'excused', c: 'mut', tip: 'Excused. Not counted as missing.' };
    if (o?.status === 'submitted')
      return it.due_at < D.as_of ? { t: 'to grade', c: 'amb', tip: 'Handed in. Waiting for your grade.' } : { t: 'early', c: 'mut', tip: 'Handed in early. Not due yet.' };
    if (o?.status === 'missing') {
      if (r.withdrawn && it.due_at.slice(0, 10) > s.status_changed_on!)
        return { t: 'left', c: 'mut', tip: 'Left the course on ' + date(s.status_changed_on!) + '. Not counted.' };
      return { t: 'missing', c: 'bad', tip: 'Nothing handed in. Due ' + date(it.due_at) + '.' };
    }
    if (it.due_at > D.as_of) return { t: 'not due', c: 'mut', tip: 'Not due yet. Never called missing.' };
    if (s.enrolled_on! > it.due_at.slice(0, 10))
      return { t: 'not joined', c: 'mut', tip: 'Joined ' + date(s.enrolled_on!) + ', after the deadline. Not counted.' };
    return { t: '–', c: 'mut', tip: 'No row in the data for this item.' };
  };

  /** The suggested step. A reviewed submission turns "review" into "offer office hours". */
  const nextStep = (r: Row) => {
    const p = action(r);
    if (p.kind === 'grade' && state.grades[id(r)])
      return { ...p, kind: 'student' as const, title: 'Offer office hours to ' + first(r), why: 'You reviewed the submission. Ask how the midterm went and offer a meeting.' };
    return p;
  };

  return { D, A, state, id, first, get, live, risk, group, action, nextStep, bucket, pending, midItem, quizItems, classQuiz, shown, matches, list, reason, phrase, why, midterm, cell };
}
export type Model = ReturnType<typeof createModel>;
