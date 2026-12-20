import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';
import { useStore } from '../../app/store';
import { MyAvatar, TaAvatar } from '../../components/Avatar';
import { taNotes, type Note } from '../../data/taNotes';
import { date } from '../../lib/format';
import type { Row } from '../../lib/types';

function NoteItem({ note, row }: { note: Note; row: Row }) {
  const { model } = useStore();
  const [open, setOpen] = useState(false);
  const group = model.group(row);
  const mine = note.by === 'me';
  const long = note.text.length > 170;
  const textId = useId();
  return (
    <li className="nt9">
      {mine ? <MyAvatar /> : <TaAvatar name={group.ta} />}
      <div className="nt9-b">
        <div className="nt9-h">
          <b>{mine ? model.D.course.teacher.name : group.ta}</b>
          <span className="nt9-r">{mine ? 'Teacher' : 'TA · ' + group.name}</span>
          <time dateTime={note.on}>{date(note.on)}</time>
        </div>
        <p className={`nt9-t${long ? ' cl9' : ''}${open ? ' open' : ''}`} id={textId}>{note.text}</p>
        {long && (
          <button type="button" className="nt9-more" aria-expanded={open} aria-controls={textId} onClick={() => setOpen(!open)}>
            {open ? 'Show less' : 'Show more'}
          </button>
        )}
      </div>
    </li>
  );
}

/** Notes on one student, newest first. The writing box opens only when asked for. */
export function Notes({ row }: { row: Row }) {
  const { model, addNote } = useStore();
  const [writing, setWriting] = useState(false);
  const [draft, setDraft] = useState('');
  const openButton = useRef<HTMLButtonElement>(null);
  const k = row.st.id;
  const ta = model.group(row).ta.split(' ')[0];
  const notes: Note[] = [...(taNotes[k] || []), ...(model.state.notes?.[k] || [])].reverse();

  const close = () => {
    flushSync(() => {
      setWriting(false);
      setDraft('');
    });
    openButton.current?.focus({ preventScroll: true });
  };
  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text) return;
    close();
    addNote(k, text);
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit();
    if (e.key === 'Escape') {
      // close the writing box only, not the whole side panel
      e.stopPropagation();
      close();
    }
  };

  return (
    <section className="blk7">
      <div className="nt9-top">
        <h3 className="lb7">Notes {notes.length > 0 && <span>{notes.length}</span>}</h3>
        {!writing && (
          <button type="button" className="nt9-add" ref={openButton} onClick={() => setWriting(true)}>+ Add note</button>
        )}
      </div>
      <div className="nts9">
        {writing && (
          <form className="nt9-f" onSubmit={submit}>
            <label className="sr" htmlFor="nt9-in">Add a note about {model.first(row)}</label>
            <textarea id="nt9-in" rows={3} autoFocus placeholder={`What should ${ta} know about ${model.first(row)}?`} maxLength={1000} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={onKey} />
            <div className="nt9-bar">
              <span className="nt9-who">{`Shared with ${ta} (TA)`}</span>
              <button type="button" className="b7" onClick={close}>Cancel</button>
              <button type="submit" className="b7 pri nt9-s" disabled={!draft.trim()}>Save note</button>
            </div>
          </form>
        )}
        {notes.length > 0 ? (
          <ul className="nt9-l">{notes.map((n) => <NoteItem key={n.by + n.on + n.text} note={n} row={row} />)}</ul>
        ) : (
          !writing && <p className="nt9-e">{`No notes yet. Notes you add here are shared with ${ta} (TA).`}</p>
        )}
      </div>
    </section>
  );
}
