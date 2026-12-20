import { useStore } from '../app/store';
import { portraits, taPortraits } from '../data/portraits';
import { initials } from '../lib/format';
import type { Row } from '../lib/types';

const COLOURS = [['#e8eef7', '#2d4a72'], ['#f3ece4', '#7a5530'], ['#e7f1ec', '#2f6b4f'], ['#f1e9f3', '#6b3f78'], ['#f6efdf', '#7a6224'], ['#e6eff2', '#2f5e6b']];

export function StudentAvatar({ row, size }: { row: Row; size?: 'big' | 'small' }) {
  const photo = portraits[row.st.id];
  const box = size === 'big' ? { width: 48, height: 48, fontSize: 16 } : size === 'small' ? { width: 32, height: 32, fontSize: 12 } : {};
  if (photo) return <img className="av7 ph8" src={photo} alt="" style={box} />;
  const [background, color] = COLOURS[Number(row.st.id.slice(1)) % COLOURS.length];
  return (
    <span className="av7" style={{ background, color, ...box }} aria-hidden="true">
      {initials(row.st.name)}
    </span>
  );
}

export function TaAvatar({ name, size = 32 }: { name: string; size?: number }) {
  const photo = taPortraits[name];
  const style = { width: size, height: size };
  return photo ? <img className="av7 ph8" src={photo} alt="" style={style} /> : <span className="av7" style={style} aria-hidden="true">{initials(name)}</span>;
}

export function MyAvatar({ size = 32 }: { size?: number }) {
  const { model } = useStore();
  return (
    <span className="av7 me9" style={{ width: size, height: size }} aria-hidden="true">
      {initials(model.D.course.teacher.name)}
    </span>
  );
}
