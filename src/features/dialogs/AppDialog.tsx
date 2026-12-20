import { useLayoutEffect, useRef } from 'react';
import { useStore } from '../../app/store';
import { ActButton } from '../../components/ActButton';
import { Icon } from '../../components/Icon';
import { dialogContent } from './contents';

export function AppDialog() {
  const { model, dialog, run } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  const content = dialog && dialogContent(model, dialog);

  useLayoutEffect(() => {
    const el = ref.current!;
    if (!dialog) {
      if (el.open) el.close();
      return;
    }
    if (!el.open) el.showModal();
    el.scrollTop = 0;
    el.querySelector('button')?.focus();
  }, [dialog]);

  return (
    <dialog aria-labelledby="dialogTitle" ref={ref} onClose={() => dialog && run('close')}>
      {content && (
        // a new window gets fresh form fields
        <div key={JSON.stringify(dialog)} style={{ display: 'contents' }}>
          <div className="row">
            <h2 id="dialogTitle">{content.title}</h2>
            <span className="spacer" />
            <ActButton act="close" className="plain" aria-label="Close"><Icon name="close" /></ActButton>
          </div>
          {content.body}
        </div>
      )}
    </dialog>
  );
}
