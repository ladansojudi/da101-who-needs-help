const paths = {
  book: 'M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2zM12 6v15',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  grade: 'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6',
  close: 'M6 6l12 12M18 6 6 18',
  check: 'M4 12l5 5L20 6',
  send: 'M21 3 9 15m12-12-7 18-5-6-6-5z',
  calendar: 'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4',
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
