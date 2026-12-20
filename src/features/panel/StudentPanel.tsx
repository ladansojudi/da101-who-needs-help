import { useEffect, useLayoutEffect, useRef } from 'react';
import { useStore } from '../../app/store';
import { ActButton } from '../../components/ActButton';
import { StudentAvatar } from '../../components/Avatar';
import { date } from '../../lib/format';
import { short } from '../../lib/logic';
import type { Row } from '../../lib/types';
import { ActivityChart } from './ActivityChart';
import { Coursework } from './Coursework';
import { FlagCard } from './FlagCard';
import { KeyFacts } from './KeyFacts';
import { Notes } from './Notes';
import { Pill } from './Pill';
import { SuggestedStep } from './SuggestedStep';

/** Previous / next arrows, in the order of the table. */
function PanelNav({ row }: { row: Row }) {
  const { model, ui } = useStore();
  const list = model.list(ui).map(model.id);
  const at = list.indexOf(row.st.id);
  if (at < 0 || list.length < 2) return null;
  const arrow = (k: string | undefined, from: 'navp' | 'navn', label: string, sign: string) =>
    k ? (
      <ActButton act={`row:${k}:${from}`} className="dw-nav" aria-label={`${label} student: ${model.get(k).st.name}`}>{sign}</ActButton>
    ) : (
      <button type="button" className="dw-nav" disabled aria-label={label + ' student'}>{sign}</button>
    );
  return (
    <>
      <span className="pos8">{`${at + 1} of ${list.length}`}</span>
      <span className="pn8">
        {arrow(list[at - 1], 'navp', 'Previous', '‹')}
        {arrow(list[at + 1], 'navn', 'Next', '›')}
      </span>
    </>
  );
}

/** Side panel. Not modal: the table stays in view. */
export function StudentPanel({ row }: { row: Row }) {
  const { model, ui } = useStore();
  const panel = useRef<HTMLElement>(null);
  const place = () => {
    const header = document.querySelector('header');
    if (panel.current && header) panel.current.style.top = Math.max(0, header.getBoundingClientRect().bottom) + 'px';
  };
  useLayoutEffect(place);
  useEffect(() => {
    addEventListener('scroll', place, { passive: true });
    addEventListener('resize', place);
    return () => {
      removeEventListener('scroll', place);
      removeEventListener('resize', place);
    };
  }, []);

  const k = row.st.id;
  const g = model.group(row);
  const hasActivityFlag = row.facts.some((f) => f.type === 'quiet' || f.type === 'lowact');
  return (
    <aside className={`pan7 ${ui.panAnim}${ui.closing ? ' out' : ''}`} id="pan7" role="dialog" aria-labelledby="pan7t" ref={panel}>
      <div className="dw-h">
        <div className="dw-id">
          <StudentAvatar row={row} size="big" />
          <div>
            <h2 className="dw-nm" id="pan7t" tabIndex={-1}>
              {row.st.name} <Pill row={row} />
            </h2>
            <div className="dw-mt">{`${k} · ${g.name} · TA ${g.ta} · Last active ${date(row.st.last_active_at!)}`}</div>
          </div>
        </div>
        <div className="dw-ha">
          <PanelNav row={row} />
          <ActButton act="panx" className="dw-x" aria-label={'Close ' + row.st.name}>×</ActButton>
        </div>
      </div>
      <div className="dw-body">
        <SuggestedStep row={row} />
        {!row.withdrawn && <Notes row={row} />}
        {!row.withdrawn && <KeyFacts row={row} />}
        {row.facts.length > 0 && (
          <section className="blk7">
            <h3 className="lb7">Why flagged <span>{`${model.live(row).length} of ${row.facts.length} signals`}</span></h3>
            <div className="dw-two">{row.facts.map((f) => <FlagCard key={f.type} row={row} fact={f} />)}</div>
          </section>
        )}
        {!hasActivityFlag && (
          <section className="blk7">
            <h3 className="lb7">Online activity <span>minutes per week, full weeks</span></h3>
            <div className="sig7"><ActivityChart row={row} /></div>
          </section>
        )}
        <Coursework row={row} />
        {row.toGrade.length > 0 && (
          <section>
            <p className="dw-s">{row.toGrade.map((i) => short(i.title) + ' was submitted and is waiting for your grade.').join(' ')}</p>
          </section>
        )}
      </div>
    </aside>
  );
}
