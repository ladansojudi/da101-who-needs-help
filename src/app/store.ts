// All screen state and the actions of the demo. Buttons send a command such as "row:S010".
// Nothing is really sent: actions are saved only in this browser.
import { createContext, useContext, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { course as D } from '../data/course';
import { createModel, type DemoState, type Filters, type Model } from '../lib/model';

export interface Ui extends Filters {
  view: 'students' | 'page';
  page: string;
  pan: string | null;
  panAnim: 'in' | 'sw';
  closing: boolean;
  bell: boolean;
}
export type DialogState =
  | { kind: 'record' | 'grade'; k: string }
  | { kind: 'quiz' | 'grades' | 'history' | 'reset' }
  | { kind: 'draft'; to: 'quiz' | 'student' | 'ta'; k: string };
export interface Notice { message: string; canUndo: boolean }

const storageKey = 'da101-v2-' + D.as_of;
const emptyState = (): DemoState => ({ done: {}, hide: {}, quiz: false, grades: {} });
const loadState = (): DemoState => {
  const state = emptyState();
  try {
    Object.assign(state, JSON.parse(localStorage.getItem(storageKey)!));
  } catch {
    /* no saved demo */
  }
  return state;
};
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s);
const focus = (s: string) => $(s)?.focus({ preventScroll: true });
const openButton = (k: string) => `.nm8[data-act="row:${k}"]`;

/** State that can also be read right after it was set (several commands can run in one click). */
function useLiveState<T>(initial: () => T) {
  const [value, setValue] = useState(initial);
  const ref = useRef(value);
  const set = (next: T) => {
    ref.current = next;
    setValue(next);
  };
  return [value, ref, set] as const;
}

export function useAppStore() {
  const [ui, uiRef, setUi] = useLiveState<Ui>(() => ({
    view: 'students', page: '', pan: null, panAnim: 'in', closing: false, bell: false, tab: 'now', flt: '', q: '', grp: '', sig: '',
  }));
  const [demo, demoRef, setDemo] = useLiveState(loadState);
  const [dialog, dialogRef, setDialog] = useLiveState<DialogState | null>(() => null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const backup = useRef<string | null>(null);
  const recipients = useRef<{ ids: string[]; label: string }>({ ids: [], label: '' });

  const model = useMemo(() => createModel(D, demo), [demo]);
  const now = (): Model => createModel(D, demoRef.current);
  const patch = (p: Partial<Ui>) => setUi({ ...uiRef.current, ...p });
  const sync = (fn: () => void) => flushSync(fn);

  function commit(message: string, next: DemoState) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      message += ' · Session only';
    }
    sync(() => {
      setDemo(next);
      setDialog(null);
      setNotice({ message, canUndo: !!backup.current });
    });
  }
  function save(message: string, change: (draft: DemoState) => void) {
    backup.current = JSON.stringify(demoRef.current);
    const next: DemoState = structuredClone(demoRef.current);
    change(next);
    commit(message, next);
  }

  function closePanel() {
    const was = uiRef.current.pan;
    const el = $('#pan7');
    if (!was || uiRef.current.closing) return;
    const done = () => {
      sync(() => patch({ closing: false, pan: null }));
      focus(openButton(was));
    };
    if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sync(() => patch({ closing: true }));
      el.addEventListener('animationend', done, { once: true });
      setTimeout(() => uiRef.current.closing && done(), 400);
    } else done();
  }

  function openRow(k: string, from?: string) {
    const pan = uiRef.current.pan;
    if (pan === k) return;
    sync(() => patch({ pan: k, panAnim: pan ? 'sw' : 'in' }));
    const body = $('#pan7 .dw-body');
    if (body) body.scrollTop = 0;
    $('.t8 tr.sel7')?.scrollIntoView({ block: 'nearest' });
    if (!pan) focus('#pan7t');
    else if (from === 'navp' || from === 'navn') {
      const label = from === 'navp' ? 'Previous' : 'Next';
      const b = [...document.querySelectorAll<HTMLButtonElement>('#pan7 .dw-nav')].find((e) => !e.disabled && e.getAttribute('aria-label')?.startsWith(label));
      (b || $('#pan7t'))?.focus({ preventScroll: true });
    } else focus(openButton(k));
  }

  function run(command: string) {
    const [a, k, x] = command.split(':');
    const m = now();
    switch (a) {
      case 'close': setDialog(null); break;
      case 'dismiss': setNotice(null); break;
      case 'open': {
        const r = m.get(k);
        const { tab } = uiRef.current;
        const bucket = m.bucket(r);
        sync(() => {
          setDialog(null);
          patch({ view: 'students', pan: k, panAnim: uiRef.current.pan ? 'sw' : 'in', tab: tab !== 'everyone' && bucket !== tab ? bucket : tab });
        });
        focus('#pan7t');
        break;
      }
      case 'all':
      case 'list':
      case 'page':
        sync(() => {
          setDialog(null);
          patch(a === 'page' ? { view: 'page', page: k, pan: null, bell: false } : a === 'all' ? { view: 'students', tab: 'everyone', pan: null } : { view: 'students', pan: null });
        });
        window.scrollTo(0, 0);
        if (a === 'all') $('#seg7 .on')?.focus();
        if (a === 'page') $('.tb7.on')?.focus();
        break;
      case 'bell': patch({ bell: !uiRef.current.bell }); break;
      case 'tab':
        sync(() => {
          if (['watch', 'noflag', 'left'].includes(k)) patch({ tab: 'everyone', flt: k, sig: '' });
          else {
            const { tab, flt, sig } = uiRef.current;
            patch({ tab: k, flt: k !== tab ? '' : flt, sig: k !== tab ? '' : sig });
          }
        });
        $('#seg7 .on')?.focus();
        break;
      case 'row': openRow(k, x); break;
      case 'panx': closePanel(); break;
      case 'hide': save(demoRef.current.hide[k + x] ? 'Signal restored' : 'Signal dismissed', (s) => { s.hide[k + x] = !s.hide[k + x]; delete s.done[k]; }); break;
      case 'record': setDialog({ kind: 'record', k }); break;
      case 'quiz': setDialog({ kind: 'quiz' }); break;
      case 'quizdraft':
        recipients.current = { ids: [], label: 'Asked ' + D.course.groups.map((g) => g.ta).join(' & ') + ' to follow up' };
        setDialog({ kind: 'draft', to: 'quiz', k: '' });
        break;
      case 'student':
      case 'ta':
        recipients.current = { ids: [k], label: a === 'student' ? 'Emailed student' : 'Asked ' + m.group(m.get(k)).ta + ' to follow up' };
        setDialog({ kind: 'draft', to: a, k });
        break;
      case 'grades': setDialog({ kind: 'grades' }); break;
      case 'grade': setDialog({ kind: 'grade', k }); break;
      case 'reviewed': save('Submission reviewed', (s) => { s.grades[k] = true; }); break;
      case 'send': {
        const fields = [...document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('dialog input, dialog textarea')];
        const ok = fields.every((el) => {
          el.setCustomValidity(el.value.trim() ? '' : 'Enter text');
          return el.reportValidity();
        });
        if (ok)
          save('Email sent · simulation', (s) => {
            const { ids, label } = recipients.current;
            if (!ids.length) s.quiz = true;
            ids.forEach((i) => { s.done[i] = label; });
          });
        break;
      }
      case 'watch': save('Check-in scheduled · demo', (s) => { s.done[k] = 'Check in Mon, 2 Nov'; }); break;
      case 'reopen': save('Reopened', (s) => { delete s.done[k]; }); break;
      case 'history': setDialog({ kind: 'history' }); break;
      case 'reset': setDialog({ kind: 'reset' }); break;
      case 'confirm': save('Demo reset', (s) => { s.done = {}; s.hide = {}; s.grades = {}; s.quiz = false; delete s.notes; }); break;
      case 'undo':
        if (backup.current) {
          const previous: DemoState = JSON.parse(backup.current);
          backup.current = null;
          commit('Change undone', previous);
        }
        break;
    }
  }

  function addNote(k: string, text: string) {
    save('Note added', (s) => {
      s.notes = s.notes || {};
      (s.notes[k] = s.notes[k] || []).push({ by: 'me', on: D.as_of.slice(0, 10), text });
    });
    setTimeout(() => $('.nt9-l li:last-child')?.scrollIntoView({ block: 'nearest' }), 50);
  }

  /** Used by the review guide: go to the screen that answers a problem. */
  function goTo(command: string) {
    const [a] = command.split(':');
    if (dialogRef.current) sync(() => setDialog(null));
    if (a === 'tab' || a === 'open') {
      if (uiRef.current.view !== 'students' || uiRef.current.pan) run('list');
      if (a === 'tab') patch({ flt: '', sig: '' });
    }
    run(command);
  }

  return { model, ui, patch, dialog, notice, run, addNote, goTo };
}

export type Store = ReturnType<typeof useAppStore>;
export const StoreContext = createContext<Store | null>(null);
export const useStore = () => useContext(StoreContext)!;
