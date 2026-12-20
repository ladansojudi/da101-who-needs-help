import { useStore } from '../../app/store';
import { pct } from '../../lib/format';
import { short } from '../../lib/logic';
import type { Row } from '../../lib/types';

function Fact({ label, value, tip }: { label: string; value: string | number; tip: string }) {
  return (
    <div className="kf9">
      <div className="dw-lb">
        {label} <button type="button" className="i8 kf9-i" data-tip={tip} aria-label={`About ${label}: ${tip}`}>i</button>
      </div>
      <div className={/^(0 min|Missed)$/.test(String(value)) ? 'dw-v bad' : 'dw-v'}>{value}</div>
    </div>
  );
}

export function KeyFacts({ row }: { row: Row }) {
  const { model } = useStore();
  const { A } = model;
  const midItem = model.midItem();
  const missed = row.missing.length;
  const online: [string, string] = row.facts.some((f) => f.type === 'quiet' && f.zero)
    ? ['0 min', 'Minutes online in the last 2 full weeks. In weeks 1 to 4 it was about ' + row.avgEarly + ' min a week.']
    : row.avgLate != null
      ? [row.avgLate + ' min/wk', `Average minutes online a week in weeks ${A.full - 2} to ${A.full}. In weeks 1 to 4 it was about ${row.avgEarly} min a week.`]
      : [(row.avgAll ?? '–') + ' min/wk', 'Average minutes online a week, counting full weeks only.'];
  const midterm: [string, string] = row.mid
    ? [pct(row.mid.p), 'Midterm score. The pass mark is 50%.']
    : midItem && row.missing.includes(midItem)
      ? ['Missed', 'The midterm was not taken. It counts for 20% of the final grade.']
      : ['–', 'No midterm grade yet.'];
  return (
    <section className="blk7">
      <h3 className="lb7">Key facts</h3>
      <div className="dw-stats">
        <Fact label="Online" value={online[0]} tip={online[1]} />
        <Fact label="Missed" value={missed} tip={missed ? 'Missed deadlines: ' + row.missing.map((i) => short(i.title)).join(', ') + '.' : 'No missed deadlines.'} />
        <Fact label="Midterm" value={midterm[0]} tip={midterm[1]} />
      </div>
    </section>
  );
}
