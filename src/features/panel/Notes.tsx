import { useState, type FormEvent } from 'react';
import { useStore } from '../../app/store';
import { MyAvatar, TaAvatar } from '../../components/Avatar';
import { taNotes, type Note } from '../../data/taNotes';
import { date } from '../../lib/format';
import type { Row } from '../../lib/types';

function NoteItem({ note, row, index }: { note: Note; row: Row; index: number }) {
  const { model } = useStore();
  const [open, setOpen] = useState(false);
  const group = model.group(row);
  const mine = note.by === 'me';
  const long = note.text.length > 170;
  const textId = `nt-${row.st.id}-${index}`;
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

export function Notes({ row }: { row: Row }) {
  const { model, addNote } = useStore();
  const [draft, setDraft] = useState('');
  const k = row.st.id;
  const ta = model.group(row).ta.split(' ')[0];
  const notes: Note[] = [...(taNotes[k] || []), ...(model.state.notes?.[k] || [])];
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    addNote(k, text);
  };
  return (
    <section className="blk7">
      <h3 className="lb7">Notes <span>{`${notes.length || 'none yet'} · shared with ${ta} (TA)`}</span></h3>
      <div className="nts9">
        {notes.length ? (
          <ul className="nt9-l">{notes.map((n, i) => <NoteItem key={i} note={n} row={row} index={i} />)}</ul>
        ) : (
          <p className="nt9-e">No notes about {model.first(row)} yet. Add what you know so {ta} sees it before the lab.</p>
        )}
        <form className={draft.trim() ? 'nt9-f on' : 'nt9-f'} onSubmit={submit}>
          <MyAvatar size={28} />
          <label className="sr" htmlFor="nt9-in">Add a note about {model.first(row)}</label>
          <textarea
            id="nt9-in"
            rows={1}
            placeholder={`Add a note for ${ta}…`}
            maxLength={1000}
            value={draft}
            onChange={(e) => {
              const t = e.target;
              setDraft(t.value);
              t.style.height = 'auto';
              t.style.height = Math.min(t.scrollHeight, 160) + 'px';
            }}
          />
          <button type="submit" className="b7 pri nt9-s" disabled={!draft.trim()}>Add note</button>
        </form>
      </div>
    </section>
  );
}
