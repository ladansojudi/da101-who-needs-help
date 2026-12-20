import { useStore } from '../app/store';
import { ActButton } from './ActButton';

export function NoticeBar() {
  const { notice } = useStore();
  return (
    <div id="notice" role="status">
      {notice && (
        <>
          {notice.message}
          {notice.canUndo && <ActButton act="undo" className="plain">Undo</ActButton>}
          <ActButton act="dismiss" className="plain">Dismiss</ActButton>
        </>
      )}
    </div>
  );
}
