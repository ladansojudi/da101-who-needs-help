import { useStore } from '../app/store';
import { short } from '../lib/logic';
import { ActButton } from './ActButton';
import { Icon } from './Icon';

const NAV = [['help', 'Who needs help'], ['home', 'Home'], ['assignments', 'Assignments'], ['grades', 'Grades'], ['people', 'People']];

function Bell() {
  const { model, ui, patch } = useStore();
  const quiz = model.classQuiz();
  const waiting = model.pending();
  const items: [string, string][] = [];
  if (quiz) items.push(['quiz', `${short(quiz.item.title)}: ${quiz.low} of ${quiz.took} scored below 50%`]);
  if (waiting.length) items.push(['grades', `${waiting.length} submissions to grade`]);
  return (
    <span id="bell7">
      <ActButton act="bell" className="bell7" aria-label={`Notifications, ${items.length}`} aria-expanded={ui.bell}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {items.length > 0 && <span className="badge7">{items.length}</span>}
      </ActButton>
      {ui.bell && (
        <div className="menu7" role="menu">
          <b>Notifications</b>
          {items.map(([act, text]) => (
            <ActButton act={act} role="menuitem" key={act} onClick={() => patch({ bell: false })}>
              {text}
            </ActButton>
          ))}
        </div>
      )}
    </span>
  );
}

export function Header() {
  const { model, ui } = useStore();
  const { course } = model.D;
  const on = ui.view === 'page' ? ui.page : 'help';
  return (
    <header>
      <div className="wrap row" id="top">
        <span className="logo"><Icon name="book" /></span>
        <b>{course.code}</b>
        <span className="course">/</span>
        <strong className="course">{course.title}</strong>
        <span className="spacer" />
        <Bell />
        <span className="person row">
          <span className="avatar">MN</span>
          {course.teacher.name}
        </span>
      </div>
      <nav className="wrap nav7" id="nav7" aria-label="Course menu">
        {NAV.map(([k, label]) => (
          <ActButton
            key={k}
            act={k === 'help' ? 'list' : 'page:' + k}
            className={`tb7${on === k ? ' on' : ''}${k === 'help' ? '' : ' soon'}`}
            title={k === 'help' ? undefined : 'Plan only, not built yet'}
            aria-current={on === k ? 'page' : undefined}
          >
            {label}
          </ActButton>
        ))}
      </nav>
    </header>
  );
}
