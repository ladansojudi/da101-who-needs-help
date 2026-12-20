import { useStore } from '../../app/store';
import { ActButton } from '../../components/ActButton';
import { pct } from '../../lib/format';
import { short } from '../../lib/logic';
import { factLabels } from '../../lib/model';
import type { Fact, Row } from '../../lib/types';
import { ActivityChart } from './ActivityChart';
import { Timeline } from './Timeline';

function Evidence({ row, fact }: { row: Row; fact: Fact }) {
  const { model } = useStore();
  if (fact.type === 'handin') return <Timeline missed={fact.items} />;
  if (fact.type === 'quiet') return <ActivityChart row={row} />;
  if (fact.type === 'low')
    return (
      <>
        <div className="dw-dl">
          {fact.mid && (
            <div><span>Midterm exam</span><span className="red">{`${pct(fact.mid.p)} · pass mark 50%`}</span></div>
          )}
          {fact.quizzes.map((q) => (
            <div key={q.item.id}><span>{short(q.item.title)}</span><span className="red">{pct(q.p)}</span></div>
          ))}
        </div>
        {fact.quizzes.length > 0 && <small>Best attempt counts.</small>}
      </>
    );
  return (
    <>
      <div className="dw-dl">
        <div><span>{`Weeks 1 to ${model.A.full}`}</span><span>{`about ${row.avgAll} min a week`}</span></div>
        <div><span>Half the class median</span><span>{`${Math.round(model.A.classMedian / 2)} min a week`}</span></div>
      </div>
      {!row.facts.some((x) => x.type === 'quiet') && <ActivityChart row={row} />}
    </>
  );
}

export function FlagCard({ row, fact }: { row: Row; fact: Fact }) {
  const { model } = useStore();
  const k = row.st.id;
  const off = !!model.state.hide[k + fact.type];
  const main = model.live(row)[0] === fact && model.bucket(row) === 'now';
  return (
    <div className={off ? 'sig7 off' : 'sig7'}>
      <div className="dw-sh">
        <h3>
          <i className={'dt7' + (off ? ' g' : main ? '' : ' o')} aria-hidden="true" />
          {factLabels[fact.type]}
          {off && <span className="sr"> (dismissed)</span>}
        </h3>
        <ActButton act={`hide:${k}:${fact.type}`} className="dw-lk">{off ? 'Mark as right' : 'Mark as wrong'}</ActButton>
      </div>
      <p className="sum7">{model.phrase(row, fact)}</p>
      <div className="ev7"><Evidence row={row} fact={fact} /></div>
    </div>
  );
}
