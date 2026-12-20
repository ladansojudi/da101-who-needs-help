import { useStore } from '../app/store';
import { date } from '../lib/format';

export function PageFooter() {
  const { model } = useStore();
  return (
    <footer className="row foot7">
      {`Data as of Wed ${date(model.D.as_of)}, 10:00 · Week 8 is still in progress`}
    </footer>
  );
}
