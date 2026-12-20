// Review guide: a small floating menu for the reviewer, NOT part of Mila's product (our addition).
// It opens the screen that answers each problem and highlights it. It changes no rule or data.
import { Fragment, useEffect, useRef, useState } from 'react';
import { useStore } from '../../app/store';
import { reviewGroups, type ReviewItem } from '../../data/reviewItems';

const all = reviewGroups.flatMap((g) => g.items);
const clearHighlight = () => document.querySelectorAll('.rv-hl').forEach((e) => e.classList.remove('rv-hl'));

function highlight(item: ReviewItem, scroll: boolean) {
  clearHighlight();
  const found = [...document.querySelectorAll(item.el)].filter((e) => (!item.has || e.textContent!.includes(item.has)) && !e.closest('.rvw'));
  const pick = item.all ? found : found.slice(0, 1);
  if (!pick.length) return false;
  pick.forEach((e) => e.classList.add('rv-hl'));
  if (scroll)
    pick[0].scrollIntoView({
      block: matchMedia('(max-width: 767px)').matches ? 'start' : 'center',
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  return true;
}

export function ReviewGuide({ onResearch }: { onResearch: () => void }) {
  const { goTo, run } = useStore();
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(-1);
  const [openGroups, setOpenGroups] = useState<number[]>([]);
  const box = useRef<HTMLDivElement>(null);

  const show = (i: number) => {
    const item = all[i];
    const group = reviewGroups.findIndex((g) => g.items.includes(item));
    setCurrent(i);
    setOpenGroups((g) => (g.includes(group) ? g : [...g, group]));
    clearHighlight();
    if (!item.go) return;
    goTo(item.go);
    let tries = 0;
    const timer = setInterval(() => {
      if (highlight(item, true) || ++tries > 20) clearInterval(timer);
    }, 60);
  };
  const close = () => {
    setOpen(false);
    setCurrent(-1);
    clearHighlight();
  };

  // the app redraws the page after clicks; put the highlight back when it does
  useEffect(() => {
    const item = all[current];
    if (!open || !item?.go) return;
    const observer = new MutationObserver(() => {
      if (!document.querySelector('.rv-hl')) highlight(item, false);
    });
    observer.observe(document.getElementById('app')!, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [open, current]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open && !document.querySelector('dialog[open]') && !document.querySelector('#pan7')) close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const focusMenuButton = () => box.current?.querySelector<HTMLElement>('.rvb')?.focus();
  /** Close the menu first, so focus returns to the button after the next window closes. */
  const choose = (action: () => void) => {
    setMenu(false);
    focusMenuButton();
    action();
  };

  // the case study menu closes with Escape or a click outside
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setMenu(false);
      focusMenuButton();
    };
    const onClick = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('click', onClick);
    };
  }, [menu]);

  const focusLater = (selector: string) => setTimeout(() => box.current?.querySelector<HTMLElement>(selector)?.focus(), 0);

  let content = null;
  if (!open)
    content = (
      <>
        {menu && (
          <div className="rvmenu" id="case-menu">
            <button type="button" onClick={() => choose(onResearch)}>Research</button>
            <button type="button" onClick={() => { setMenu(false); setOpen(true); focusLater('.rvg'); }}>Review guide</button>
            <button type="button" data-act="reset" onClick={() => choose(() => run('reset'))}>Reset demo</button>
          </div>
        )}
        <button type="button" className="rvb" aria-expanded={menu} aria-controls="case-menu" onClick={() => setMenu(!menu)}>Case study</button>
      </>
    );
  else {
    const item = all[current];
    content = (
      <section className="rvp" role="dialog" aria-label="Review guide">
        <div className="rvh">
          <div>
            <div className="rvk">For reviewers · not part of Mila's screen</div>
            <div className="rvt">Problems → solutions</div>
          </div>
          <button type="button" className="rvx" aria-label="Close the review guide" onClick={() => { close(); focusLater('.rvb'); }}>×</button>
        </div>
        {!item ? (
          <div className="rvs">
            {reviewGroups.map((group, gi) => {
              const on = openGroups.includes(gi);
              return (
                <Fragment key={group.t}>
                  <button type="button" className="rvg" aria-expanded={on} onClick={(e) => {
                    setOpenGroups(on ? openGroups.filter((x) => x !== gi) : [...openGroups, gi]);
                    // on a small screen, keep the opened problems in view
                    const button = e.currentTarget;
                    if (!on) setTimeout(() => button.scrollIntoView({ block: 'center' }), 0);
                  }}>
                    <span>{`${group.t.replace(/^\d+\. /, '')} (${group.items.length})`}</span>
                    <span className="rvc" aria-hidden="true">{on ? '−' : '+'}</span>
                  </button>
                  {on && group.items.map((it) => (
                    <button type="button" className="rvi" key={it.p} onClick={() => show(all.indexOf(it))}>
                      {it.p}
                      {!it.go && <> <span className="rvm">not built</span></>}
                    </button>
                  ))}
                </Fragment>
              );
            })}
          </div>
        ) : (
          <div className="rvs">
            <button type="button" className="rvl" onClick={() => setCurrent(-1)}>‹ All problems</button>
            <div className="rvlab">Problem</div>
            <div className="rvp1">{item.p}</div>
            <div className="rvlab">Solution</div>
            <div className="rvp1">{item.s}</div>
            <div className="rvlab">Why</div>
            <div className="rvtx">{item.r}</div>
            <div className="rvms">
              {item.m.map((mark) => <span className={/not /.test(mark) ? 'rvm rvw-warn' : 'rvm'} key={mark}>{mark}</span>)}
            </div>
            <div className="rvd">{`In the log: ${item.d}`}</div>
            {item.go && <div className="rvd">The highlighted part of the page shows it.</div>}
            <div className="rvnav">
              <button type="button" className="rvl" disabled={!current} onClick={() => show(current - 1)}>‹ Previous</button>
              <button type="button" className="rvl" disabled={current >= all.length - 1} onClick={() => show(current + 1)}>Next ›</button>
            </div>
          </div>
        )}
        {!item && (
          <div className="rvf">
            Beyond the brief: this menu is our addition for review.{' '}
            <button type="button" className="rvl" onClick={onResearch}>Open Research</button>
            <br />
            Not proved: the 15-minute goal and the last-term claim. The TA notes for Nour and Ivan are demo text, not data.
          </div>
        )}
      </section>
    );
  }
  return <div className="rvw" ref={box}>{content}</div>;
}
