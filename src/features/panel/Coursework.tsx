import { useStore } from '../../app/store';
import { date } from '../../lib/format';
import { short } from '../../lib/logic';
import type { Row } from '../../lib/types';

export function Coursework({ row }: { row: Row }) {
  const { model } = useStore();
  const { items } = model.D;
  return (
    <section className="blk7">
      <details className="all8">
        <summary>
          <span className="lb7" style={{ margin: 0 }}>All coursework <span>{`${items.length} items · best attempt`}</span></span>
        </summary>
        <div className="dw-dl">
          {items.map((i) => {
            const c = model.cell(row, i);
            const tone = c.c === 'bad' ? 'red' : c.c === 'mut' ? 'mut8' : c.c === 'amb' ? 'amb8' : '';
            return (
              <div key={i.id}>
                <span>
                  {short(i.title)}
                  {!i.counts_toward_grade && <> <span className="mut8">(practice)</span></>} <span className="mut8">· due {date(i.due_at)}</span>
                </span>
                <span className={tone} title={c.tip}>{c.t + (c.note ? ' · ' + c.note : '')}</span>
              </div>
            );
          })}
        </div>
      </details>
    </section>
  );
}
