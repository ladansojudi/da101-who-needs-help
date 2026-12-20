import { useStore } from '../../app/store';
import { date } from '../../lib/format';
import { short } from '../../lib/logic';
import type { Item } from '../../lib/types';

const byDay = (items: Item[]) => {
  const days: Record<string, string[]> = {};
  items.forEach((i) => (days[i.due_at.slice(0, 10)] ||= []).push(short(i.title)));
  return Object.entries(days).sort((a, b) => (a[0] < b[0] ? -1 : 1));
};

/** Missed deadlines, today, and the next two due dates. */
export function Timeline({ missed }: { missed: Item[] }) {
  const { model } = useStore();
  const { D } = model;
  const upcoming = byDay(D.items.filter((i) => i.counts_toward_grade && i.due_at > D.as_of)).slice(0, 2);
  const line = (kind: string, day: string, titles: string[], status: string) => (
    <li className={kind} key={kind + day}>
      <i aria-hidden="true" />
      <span className="d">{date(day)}</span>
      <span className="t">{titles.join(', ')}</span>
      <span className="st">{status}</span>
    </li>
  );
  return (
    <ul className="dw-tl">
      {byDay(missed).map(([d, t]) => line('miss', d, t, 'Missed'))}
      {line('now', D.as_of, ['Today'], '')}
      {upcoming.map(([d, t]) => line('up', d, t, 'Due'))}
    </ul>
  );
}
