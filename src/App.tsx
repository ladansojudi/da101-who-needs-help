import { useCallback, useEffect, useState } from 'react';
import { StoreContext, useAppStore, type Store } from './app/store';
import { Header } from './components/Header';
import { NoticeBar } from './components/NoticeBar';
import { AppDialog } from './features/dialogs/AppDialog';
import { PlanPage } from './features/plan/PlanPage';
import { Research } from './features/research/Research';
import { ReviewGuide } from './features/review/ReviewGuide';
import { StudentsPage } from './features/students/StudentsPage';
import { planPages } from './data/planPages';

/** Page title, "click outside closes notifications" and "Escape closes the side panel". */
function useDocumentBehaviour({ ui, patch, run }: Store) {
  useEffect(() => {
    document.title = (ui.view === 'page' ? planPages[ui.page][0] : 'Who needs help') + ' · DA101';
  }, [ui.view, ui.page]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ui.bell && !(e.target as Element).closest('#bell7')) patch({ bell: false });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && ui.view === 'students' && ui.pan && !document.querySelector('dialog[open]')) run('panx');
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  });
}

export function App() {
  const store = useAppStore();
  const [research, setResearch] = useState(false);
  const closeResearch = useCallback(() => setResearch(false), []);
  useDocumentBehaviour(store);

  return (
    <StoreContext.Provider value={store}>
      <a className="skip8" href="#app">Skip to content</a>
      <Header />
      <main className="wrap" id="app" tabIndex={-1}>
        {store.ui.view === 'page' ? <PlanPage /> : <StudentsPage />}
      </main>
      <AppDialog />
      <NoticeBar />
      <ReviewGuide onResearch={() => setResearch(true)} />
      <Research open={research} onClose={closeResearch} />
    </StoreContext.Provider>
  );
}
