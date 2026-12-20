export const date = (s: string) =>
  new Date(s.slice(0, 10) + 'T00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
export const pct = (p: number) => Math.round(100 * p) + '%';
export const initials = (n: string) => n.split(' ').slice(0, 2).map((x) => x[0]).join('');
/** Lower case without accents, so "jovanovic" finds "Jovanović". */
export const fold = (t: string) =>
  String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
