// Weeks under half of the class median are red, so a problem shows at once.
import { useStore } from '../../app/store';
import { Icon } from '../../components/Icon';
import { date } from '../../lib/format';
import type { Row } from '../../lib/types';

export function ActivityChart({ row }: { row: Row }) {
  const { model } = useStore();
  const W = model.A.full;
  const median = model.A.classMedian;
  const half = median / 2;
  const points: (number | undefined)[] = Array.from({ length: W }, (_, i) => row.act[i + 1]);
  const values = points.filter((v): v is number => v != null);
  const max = Math.max(median * 1.3, ...values, 60);
  const height = (v: number) => Math.round((v / max) * 1000) / 10;
  const signal = model.live(row).find((f) => f.type === 'quiet' || f.type === 'lowact');
  const bad = (v: number) => v < half;
  const average = values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : null;

  let caption;
  if (row.withdrawn) caption = <p className="cap8">Left the course on {date(row.st.status_changed_on!)}. No activity after that is counted.</p>;
  else if (signal)
    caption = (
      <p className="cap8 bad">
        {signal.type === 'lowact'
          ? `Under half of the class median every week (about ${row.avgAll} min a week).`
          : signal.type === 'quiet' && signal.zero
            ? `0 min in weeks ${W - 1} and ${W}. Weeks 1 to 4: about ${row.avgEarly} min a week.`
            : `Fell from about ${row.avgEarly} to ${row.avgLate} min a week.`}
      </p>
    );
  else if (values.some(bad)) caption = <p className="cap8">Some weeks are low, but not enough for a signal. About {average} min a week.</p>;
  else caption = <p className="cap8 ok"><Icon name="check" /> Online time looks normal: about {average} min a week.</p>;

  const summary = `Minutes online per week. ${points.map((v, i) => 'Week ' + (i + 1) + ': ' + (v ?? 'no data')).join(', ')}. Class median ${median}, half ${Math.round(half)}.`;
  return (
    <>
      <div className="bc8" role="img" aria-label={summary}>
        <div className="bc8p">
          <i className="ln8" style={{ bottom: height(median) + '%' }}><span>{`median ${median}`}</span></i>
          <i className="ln8 h" style={{ bottom: height(half) + '%' }}><span>{`half ${Math.round(half)}`}</span></i>
          {points.map((v, i) => (
            <div className="bcol8" key={i}>
              {v == null ? (
                <span className="bv8 mut">–</span>
              ) : (
                <>
                  <span className={bad(v) ? 'bv8 r' : 'bv8'}>{v}</span>
                  <b className={bad(v) ? 'bar8 r' : 'bar8'} style={{ height: Math.max(height(v), v ? 1.5 : 0) + '%' }} />
                </>
              )}
            </div>
          ))}
        </div>
        <div className="bx8">{points.map((_, i) => <span key={i}>{`W${i + 1}`}</span>)}</div>
      </div>
      {caption}
    </>
  );
}
