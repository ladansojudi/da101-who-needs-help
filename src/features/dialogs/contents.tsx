// The content of each small window. Each returns a title and a body.
import type { ReactNode } from 'react';
import type { DialogState } from '../../app/store';
import { ActButton } from '../../components/ActButton';
import { Icon } from '../../components/Icon';
import { date, pct } from '../../lib/format';
import { short } from '../../lib/logic';
import type { Model } from '../../lib/model';

interface Content { title: string; body: ReactNode }

function record(m: Model, k: string): Content {
  const r = m.get(k);
  const { D } = m;
  return {
    title: r.st.name,
    body: (
      <>
        <p>{`${k} · ${m.group(r).name} · ${r.st.status} · Joined ${date(r.st.enrolled_on!)}`}</p>
        <p>{`${r.st.email} · Next lab ${m.action(r).lab.label}`}</p>
        {D.items.map((i) => {
          const rows = r.byItem[i.id] || [];
          const best = rows.filter((s) => s.status === 'graded').sort((a, b) => b.score! - a.score!)[0];
          const value = best
            ? [best.score + '/' + i.max_points, rows.length > 1 ? 'best of ' + rows.length : '', best.late_days ? 'late penalty included' : '', best.extension_until ? 'extension to ' + date(best.extension_until) : '', best.score! > i.max_points ? 'bonus' : ''].filter(Boolean).join(' · ')
            : rows.some((s) => s.status === 'submitted') ? 'Submitted · awaiting grade'
            : rows.some((s) => s.status === 'excused') ? 'Excused'
            : r.missing.some((x) => x.id === i.id) ? 'Missing'
            : i.due_at > D.as_of ? 'Upcoming' : '—';
          return (
            <div className="stat" key={i.id}>
              {short(i.title)}{i.counts_toward_grade ? '' : ' (ungraded)'}<span>{value}</span>
            </div>
          );
        })}
        <p>Online minutes by week</p>
        {Object.entries(r.act).map(([w, v]) => 'W' + w + ' · ' + v).join(' / ')}
        <div className="buttons row">
          {r.facts.length > 0 && <ActButton act={'open:' + k} className="primary">Review student</ActButton>}
          <ActButton act="all">All students</ActButton>
        </div>
      </>
    ),
  };
}

function draft(m: Model, to: 'quiz' | 'student' | 'ta', k: string): Content {
  const { D } = m;
  const quiz = m.classQuiz();
  const r = k ? m.get(k) : null;
  const g = r && m.group(r);
  const address = to === 'quiz' ? D.course.groups.map((x) => x.ta).join(' & ') : to === 'student' ? r!.st.email : g!.ta;
  const subject = to === 'quiz' ? 'Review ' + short(quiz.item.title) : to === 'student' ? 'Checking in' : 'Student follow-up · ' + g!.name;
  let body: string;
  if (to === 'quiz')
    body = `Hi Petar and Selin,\n\n${quiz.low} of ${quiz.took} students scored below 50% on ${quiz.item.title}. Could we review the questions and how we covered the topic in labs this week?\n\nThanks,\nMila`;
  else if (to === 'student') body = m.action(r!).body;
  else {
    const lab = m.action(r!).lab;
    const ask = lab.days > 2 ? 'Could you contact the following before Friday? The next lab is ' + lab.label + '.' : 'Could you check in with the following at the lab ' + lab.label + '?';
    body = `Hi ${g!.ta.split(' ')[0]},\n\n${ask}\n\n${r!.st.name} — ${m.reason(r!)}\n\nPlease ask what support would help and let me know how it goes.\n\nThanks,\nMila`;
  }
  return {
    title: 'Email draft',
    body: (
      <>
        <p>{`To · ${address}`}</p>
        <label>Subject<input defaultValue={'DA101 · ' + subject} required /></label>
        <label>Message<textarea rows={11} required defaultValue={body} /></label>
        <small>Simulation only. No email leaves this device.</small>
        <div className="buttons row">
          <ActButton act="send" className="primary"><Icon name="send" /> Simulate send</ActButton>
          <ActButton act="close">Cancel</ActButton>
        </div>
      </>
    ),
  };
}

function quizWindow(m: Model): Content {
  const c = m.classQuiz();
  return {
    title: c.item.title,
    body: (
      <>
        <h1>{pct(c.low / c.took)} below 50%</h1>
        <p>{c.low} of {c.took} graded students scored below half marks on their best attempt. {c.none.length} active students have no grade for this quiz.</p>
        <p>This pattern may reflect the topic or question design. Low scores here are excluded from individual alerts. Missed submissions still count.</p>
        {m.state.quiz ? <p>Both TAs contacted · simulated</p> : <ActButton act="quizdraft" className="primary">Email both TAs</ActButton>}
      </>
    ),
  };
}

function gradingQueue(m: Model): Content {
  return {
    title: 'Grading queue',
    body: (
      <>
        <p>These submissions are past the deadline and waiting for your grade. They do not count as missed work.</p>
        {m.pending().map((x) => (
          <ActButton act={'grade:' + x.st.id} className="line" key={x.st.id}>
            {x.st.name}<span>{m.state.grades[x.st.id] ? 'Reviewed' : 'Review →'}</span>
          </ActButton>
        ))}
      </>
    ),
  };
}

function grade(m: Model, k: string): Content {
  const r = m.get(k);
  const item = r.toGrade[0];
  const submission = r.byItem[item.id].find((x) => x.status === 'submitted')!;
  return {
    title: item.title,
    body: (
      <>
        <p>{r.st.name} · {k}</p>
        <div className="stat">Due <span>{date(item.due_at)}</span></div>
        <div className="stat">Submitted <span>{date(submission.submitted_at!)}</span></div>
        <p>Grade the work in your gradebook. This snapshot contains submission metadata only. Marking it reviewed here does not assign a grade.</p>
        <ActButton act={'reviewed:' + k} className="primary">Mark reviewed</ActButton>
      </>
    ),
  };
}

function history(m: Model): Content {
  const done = Object.entries(m.state.done);
  const graded = Object.keys(m.state.grades);
  return {
    title: 'History',
    body: (
      <>
        <p>What you did in this demo, on this device.</p>
        {done.map(([k, v]) => (
          <ActButton act={'open:' + k} className="line" key={k}>{m.get(k).st.name}<span>{v}</span></ActButton>
        ))}
        {graded.map((k) => <p key={k}>{m.get(k).st.name} · Submission reviewed</p>)}
        {m.state.quiz && <p>Quiz review sent to both TAs</p>}
        {!done.length && !graded.length && !m.state.quiz && 'Nothing done yet. Emails and check-ins you do here show up in this list.'}
      </>
    ),
  };
}

export function dialogContent(model: Model, dialog: DialogState): Content {
  switch (dialog.kind) {
    case 'record': return record(model, dialog.k);
    case 'draft': return draft(model, dialog.to, dialog.k);
    case 'quiz': return quizWindow(model);
    case 'grades': return gradingQueue(model);
    case 'grade': return grade(model, dialog.k);
    case 'history': return history(model);
    case 'reset':
      return {
        title: 'Reset this demo?',
        body: (
          <>
            <p>Clear simulated actions and dismissed signals for this snapshot.</p>
            <ActButton act="confirm" className="primary">Reset demo</ActButton>
          </>
        ),
      };
  }
}
