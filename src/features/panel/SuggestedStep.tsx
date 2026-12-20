import { useStore } from '../../app/store';
import { ActButton } from '../../components/ActButton';
import { Icon } from '../../components/Icon';
import { date } from '../../lib/format';
import type { Row } from '../../lib/types';

/** Every "Contact today" student gets the same box; only the "why" line changes. */
export function SuggestedStep({ row }: { row: Row }) {
  const { model } = useStore();
  const k = row.st.id;
  const done = model.state.done[k];
  const label = <div className="dw-lb">Suggested action</div>;

  if (row.withdrawn)
    return (
      <section>
        {label}
        <div className="dw-act">No action needed</div>
        <p className="dw-tx">{model.first(row)} left the course on {date(row.st.status_changed_on!)}. Work due after that is not counted.</p>
      </section>
    );
  if (done)
    return (
      <section>
        {label}
        <div className="dw-act row"><Icon name="check" /> {done}</div>
        <div className="dw-btns"><ActButton act={'reopen:' + k} className="b7">Reopen</ActButton></div>
      </section>
    );
  if (model.risk(row) === 'Clear')
    return (
      <section>
        {label}
        <div className="dw-act">No action needed</div>
        <p className="dw-tx">{row.facts.length ? 'You dismissed every signal. You can restore them below.' : 'No active signals this week.'}</p>
      </section>
    );

  const step = model.nextStep(row);
  const main = step.kind;
  const alt = main === 'student' ? 'ta' : 'student';
  const text = { student: 'Email ' + model.first(row), ta: 'Email TA', grade: 'Review submission', watch: 'Schedule check-in' };
  const icon = (a: string) => <Icon name={a === 'watch' ? 'calendar' : a === 'grade' ? 'grade' : 'mail'} />;
  const [due, tone] = step.title.startsWith('Contact') ? ['Today', 'red']
    : main === 'ta' ? ['Lab ' + step.lab.when, 'org']
    : main === 'watch' ? ['Next week', 'gry']
    : main === 'grade' ? ['First', 'acc'] : ['This week', 'acc'];
  return (
    <section className="act7 act9">
      <div className="a9-e">
        <span className="dw-lb">Next step</span>
        <span className={'a9-due ' + tone}>{due}</span>
      </div>
      <div className="dw-act">{step.title}</div>
      <p className="dw-tx">{step.why}</p>
      <div className="a9-btns">
        <ActButton act={main + ':' + k} className="b7 pri">{icon(main)}{text[main]}</ActButton>
        <ActButton act={alt + ':' + k} className="a9-alt">{text[alt]}</ActButton>
      </div>
    </section>
  );
}
