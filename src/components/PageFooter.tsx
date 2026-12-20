import { useStore } from '../app/store';
import { date } from '../lib/format';
import { ActButton } from './ActButton';

export function PageFooter() {
  const { model } = useStore();
  return (
    <footer className="row foot7">
      {`Data as of Wed ${date(model.D.as_of)}, 10:00 · Week 8 is still in progress`}
      <span className="spacer" />
      <ActButton act="history" className="plain">Activity log</ActButton>
      <ActButton act="reset" className="plain">Reset demo</ActButton>
    </footer>
  );
}
