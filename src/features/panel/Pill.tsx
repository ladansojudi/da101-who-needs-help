import { useStore } from '../../app/store';
import type { Row } from '../../lib/types';

export function Pill({ row }: { row: Row }) {
  const { model } = useStore();
  const bucket = model.bucket(row);
  if (bucket === 'now') return <span className="p7 ph">Act now</span>;
  if (bucket === 'watch') return <span className="p7 pw">To watch</span>;
  if (bucket === 'left') return <span className="p7 pl">Left course</span>;
  return <span className="p7 pl">{row.facts.length ? 'Dismissed' : 'No flag'}</span>;
}
