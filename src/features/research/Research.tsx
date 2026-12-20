import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './research.css';
import { tabs } from './tabs';

/** Research pages for reviewers. Beyond the brief (our addition). Works offline. */
export function Research({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const back = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    back.current = document.activeElement;
    setTab(0);
    document.body.style.overflow = 'hidden';
    box.current?.querySelector<HTMLButtonElement>('.rsx-x')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      onClose();
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = '';
      const el = back.current as HTMLElement | null;
      if (el?.isConnected) el.focus();
    };
  }, [open, onClose]);

  useLayoutEffect(() => {
    if (box.current) box.current.scrollTop = 0;
  }, [tab, open]);

  return (
    <div className="rsx" hidden={!open} role="dialog" aria-modal="true" aria-label="Research" ref={box}>
      <nav className="tabs">
        <div className="in" role="tablist">
          {tabs.map((t, i) => (
            <button type="button" role="tab" key={t.label} className={i === tab ? 'on' : ''} aria-selected={i === tab} onClick={() => setTab(i)}>
              {i + 1}. {t.label}
            </button>
          ))}
        </div>
        <button type="button" className="rsx-x" onClick={onClose}>
          Close ×
        </button>
      </nav>
      {tabs.map(({ label, Content }, i) => (
        <section className={i === tab ? 'pane on' : 'pane'} key={label}>
          <Content />
        </section>
      ))}
    </div>
  );
}
