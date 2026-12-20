import { useStore } from '../../app/store';
import { PageFooter } from '../../components/PageFooter';
import { FLAG_FILTERS } from '../../lib/model';
import { StudentPanel } from '../panel/StudentPanel';
import { FilterBar } from './FilterBar';
import { StudentsTable } from './StudentsTable';

export function StudentsPage() {
  const { model, ui } = useStore();
  const rows = model.list(ui);
  const title = ui.tab === 'now' ? 'Act now' : ui.flt ? FLAG_FILTERS.find((f) => f[0] === ui.flt)![1] : 'All students';
  return (
    <>
      <FilterBar />
      <div id="lst7">
        <h1 className="h17">
          {title} <span className="cnt8">{rows.length}</span>
        </h1>
        {rows.length ? (
          <StudentsTable rows={rows} />
        ) : (
          <p className="empty7">{ui.q.trim() || ui.grp ? 'No student matches the search or the group.' : 'No students in this tab.'}</p>
        )}
      </div>
      <PageFooter />
      {ui.pan && <StudentPanel key={ui.pan} row={model.get(ui.pan)} />}
    </>
  );
}
