// One row per student: main value on top, a short grey line under it. Detail is in the side panel.
import { useStore } from '../../app/store';
import { ActButton } from '../../components/ActButton';
import { StudentAvatar } from '../../components/Avatar';
import { date, pct } from '../../lib/format';
import { short } from '../../lib/logic';
import type { Row } from '../../lib/types';

const TIPS: Record<string, string> = {
  Student: 'Name, student ID, group and TA. Students with the same name have different IDs.',
  Status: 'Contact today: a missed exam or project, or two kinds of signal. Keep an eye on: one signal. Point at a status to see why. Signals: missed deadlines, activity drop, low results, consistently low activity.',
  Missing: 'Past-due graded work with nothing handed in. One missing quiz alone is not a flag, because the lowest quiz is dropped. Point at a number to see the items.',
  Midterm: 'Best attempt. Pass mark 50%. The midterm is 20% of the final grade. Red: missing or under 50%.',
  Quizzes: 'Average of best attempts on graded quizzes. The grey line counts quizzes under 50%; red from 2. Quiz 4 was hard for the whole class and is not counted.',
  Online: 'Minutes online in the last full week. Red: under half of the class median (half = MEDIAN min). "was" = the weeks 1 to 4 average, shown when time fell by a third or more.',
  'Last active': 'Days since the student last did anything in the course. Red: 14 days or more. Point at it for the date.',
  'Next step': 'The suggested action from the rules. ✓ means it was done in this demo. Open the student to act.',
};

function Th({ label, tip = label, className, right }: { label: string; tip?: string; className?: string; right?: boolean }) {
  const { model } = useStore();
  const text = TIPS[tip].replace('MEDIAN', String(Math.round(model.A.classMedian / 2)));
  return (
    <th scope="col" className={className}>
      <span className="th8">
        {label}
        <button type="button" className={right ? 'i8 r8' : 'i8'} aria-label={`About ${label}: ${text}`} data-tip={text}>i</button>
      </span>
    </th>
  );
}

const Dash = ({ text = '–' }: { text?: string }) => <span className="mut8">{text}</span>;

function Status({ r }: { r: Row }) {
  const { model } = useStore();
  const [label, tone] = { now: ['Contact today', 'ph'], watch: ['Keep an eye on', 'pw'], left: ['Left course', 'pl'], noflag: ['No flag', 'ok8'] }[model.bucket(r)];
  const why = r.withdrawn ? 'Left the course on ' + date(r.st.status_changed_on!) + '.' : model.why(r);
  if (!why) return <span className={`p7 ${tone} sm8`}>{label}</span>;
  // the reason is a tooltip on the status (hover or focus); screen readers get it as text
  return (
    <span className={`p7 ${tone} sm8 tp8`} tabIndex={0} data-tip={why}>
      {label}
      <span className="sr">: {why}</span>
    </span>
  );
}

function Missing({ r }: { r: Row }) {
  if (r.withdrawn) return <Dash />;
  if (!r.missing.length) return <Dash text="0" />;
  return (
    <span className={r.facts.some((f) => f.type === 'handin') ? 'bad8' : ''} title={r.missing.map((i) => short(i.title) + ' · due ' + date(i.due_at)).join('\n')}>
      {r.missing.length}
    </span>
  );
}

function Midterm({ r }: { r: Row }) {
  const { model } = useStore();
  const [text, tone] = model.midterm(r);
  const item = model.midItem();
  const cell = item && !r.withdrawn ? model.cell(r, item) : null;
  return (
    <span className={tone === 'bad' ? 'bad8' : tone === 'mut' ? 'mut8' : ''} title={cell?.tip}>
      {text}
    </span>
  );
}

function Quizzes({ r }: { r: Row }) {
  const { model } = useStore();
  const { A } = model;
  if (r.withdrawn) return <Dash />;
  const quizzes = model.quizItems();
  const scores = quizzes.map((i) => A.bestPct(r.byItem, i.id)).filter((p): p is number => p != null);
  if (!scores.length) return <Dash />;
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const low = quizzes.filter((i) => {
    const p = A.bestPct(r.byItem, i.id);
    return !A.classLow[i.id] && p != null && p < 0.5;
  });
  return (
    <>
      <span className={avg < 0.5 ? 'bad8' : ''} title={`${scores.length} of ${quizzes.length} graded`}>{pct(avg)}</span>
      {low.length > 0 && (
        <span className={low.length >= 2 ? 'sub8 bad8' : 'sub8'} title={low.map((i) => short(i.title)).join(', ')}>
          {`${low.length} under 50%`}
        </span>
      )}
    </>
  );
}

function Online({ r }: { r: Row }) {
  const { model } = useStore();
  if (r.withdrawn) return <Dash text="left" />;
  const v = r.act[model.A.full];
  if (v == null) return <Dash />;
  const dropped = r.avgEarly != null && r.avgEarly >= v * 1.5;
  return (
    <>
      <span className={v < model.A.classMedian / 2 ? 'bad8' : ''}>{`${v} min`}</span>
      {dropped && <span className="sub8">{`was ~${r.avgEarly}`}</span>}
    </>
  );
}

function LastActive({ r }: { r: Row }) {
  const { model } = useStore();
  const d = r.st.last_active_at;
  if (!d) return <Dash />;
  const n = Math.round((Date.parse(model.D.as_of.slice(0, 10)) - Date.parse(d.slice(0, 10))) / 864e5);
  return (
    <span className={n >= 14 && !r.withdrawn ? 'bad8' : ''} title={date(d)}>
      {n <= 0 ? 'today' : n === 1 ? 'yesterday' : n + ' days ago'}
    </span>
  );
}

function NextStep({ r }: { r: Row }) {
  const { model } = useStore();
  if (r.withdrawn) return <Dash />;
  const done = model.state.done[r.st.id];
  if (done) return <span className="ok9">{`✓ ${done}`}</span>;
  if (model.risk(r) === 'Clear') return <Dash text="No action" />;
  return <span className="nx8">{model.action(r).title}</span>;
}

export function StudentsTable({ rows }: { rows: Row[] }) {
  const { model, ui, run } = useStore();
  return (
    <>
      <div className="wrap8 sum8" tabIndex={0} role="region" aria-label="Students table">
        <table className="t8 fx8">
          <colgroup>
            {['st', 'sta', 'mi', 'md', 'qz', 'on', 'la', 'nx'].map((c) => <col key={c} className={'c-' + c} />)}
          </colgroup>
          <caption className="sr">{rows.length} students, flagged students first. Select a name to open the details.</caption>
          <thead>
            <tr>
              <Th label="Student" className="stk7" />
              <Th label="Status" />
              <Th label="Missing" />
              <Th label="Midterm" />
              <Th label="Quizzes" />
              <Th label={'Online, week ' + model.A.full} tip="Online" />
              <Th label="Last active" right />
              <Th label="Next step" className="nxc" right />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const k = r.st.id;
              const g = model.group(r);
              const selected = ui.pan === k;
              return (
                <tr key={k} data-act={'row:' + k} className={selected ? 'sel7' : undefined} aria-selected={selected || undefined} onClick={() => run('row:' + k)}>
                  <th scope="row" className="stk7">
                    <div className="who8">
                      <StudentAvatar row={r} size="small" />
                      <div>
                        {/* stop the click here, or the row would handle it a second time */}
                        <ActButton act={'row:' + k} className="nm8" onClick={(e) => e.stopPropagation()}>{r.st.name}</ActButton>
                        <span className="sid8">{`${k} · ${g.name} · ${g.ta.split(' ')[0]}`}</span>
                      </div>
                    </div>
                  </th>
                  <td className="st8"><Status r={r} /></td>
                  <td><Missing r={r} /></td>
                  <td><Midterm r={r} /></td>
                  <td><Quizzes r={r} /></td>
                  <td><Online r={r} /></td>
                  <td><LastActive r={r} /></td>
                  <td className="nxc"><NextStep r={r} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="ft7">Flagged students first. Point at ⓘ in a column header for what it means.</p>
    </>
  );
}
