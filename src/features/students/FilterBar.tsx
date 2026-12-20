import { useStore } from '../../app/store';
import { ActButton } from '../../components/ActButton';
import { FLAG_FILTERS, TABS } from '../../lib/model';

export function FilterBar() {
  const { model, ui, patch } = useStore();
  const all = model.shown(ui);
  const count = (k: string) => (k === 'everyone' ? all.length : all.filter((r) => model.bucket(r) === k).length);
  return (
    <div className="top7">
      <nav className="seg7" role="tablist" aria-label="Filter students" id="seg7">
        {TABS.map(([k, label]) => (
          <ActButton key={k} act={'tab:' + k} role="tab" aria-selected={ui.tab === k} className={ui.tab === k ? 'on' : undefined}>
            {label} <span>{count(k)}</span>
          </ActButton>
        ))}
      </nav>
      <div className="tools7">
        <input type="search" id="q7" placeholder="Search students" aria-label="Search students" value={ui.q} onChange={(e) => patch({ q: e.target.value })} />
        {ui.tab === 'everyone' && (
          <select id="f7" aria-label="Filter by flag" value={ui.flt} onChange={(e) => patch({ flt: e.target.value })}>
            <option value="">All flags</option>
            {FLAG_FILTERS.map(([k, label]) => (
              <option key={k} value={k}>{`${label} (${count(k)})`}</option>
            ))}
          </select>
        )}
        <select id="g7" aria-label="Filter by group" value={ui.grp} onChange={(e) => patch({ grp: e.target.value })}>
          <option value="">All groups</option>
          {model.D.course.groups.map((g) => (
            <option key={g.id} value={g.id}>{`${g.name} · ${g.ta}`}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
