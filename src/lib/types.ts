export interface Group { id: string; name: string; lab: string; ta: string }
export interface Student {
  id: string;
  name: string;
  status: string;
  email?: string;
  group_id?: string;
  status_changed_on?: string | null;
  enrolled_on?: string;
  last_active_at?: string;
}
export interface Item {
  id: string;
  title: string;
  category: string;
  max_points: number;
  due_at: string;
  counts_toward_grade: boolean;
}
export interface Submission {
  student_id: string;
  item_id: string;
  status: string;
  score?: number | null;
  late_days?: number;
  extension_until?: string | null;
  submitted_at?: string | null;
}
export interface Activity { student_id: string; week: number; minutes_active: number }
export interface Course {
  as_of: string;
  current_week: number;
  course: { code: string; title: string; weeks_in_term: number; teacher: { name: string }; groups: Group[] };
  students: Student[];
  items: Item[];
  submissions: Submission[];
  activity: Activity[];
}
export type RuleData = Pick<Course, 'as_of' | 'current_week' | 'students' | 'items' | 'submissions' | 'activity'>;

export type FactType = 'handin' | 'quiet' | 'low' | 'lowact';
export interface ScoredItem { item: Item; p: number }
export type Fact =
  | { type: 'handin'; items: Item[] }
  | { type: 'low'; mid: ScoredItem | null; quizzes: ScoredItem[] }
  | { type: 'quiet'; zero: boolean; drop: boolean }
  | { type: 'lowact' };

export interface Row {
  st: Student;
  facts: Fact[];
  byItem: Record<string, Submission[]>;
  missing: Item[];
  toGrade: Item[];
  onlyQuiz: Item | null;
  act: Record<number, number>;
  withdrawn?: boolean;
  mid?: ScoredItem | null;
  avgEarly?: number;
  avgLate?: number;
  avgAll?: number | null;
}
export interface ClassLow { item: Item; took: number; low: number; none: Student[]; active: number }
export interface Analysis {
  rows: Row[];
  classMedian: number;
  items: Record<string, Item>;
  classLow: Record<string, ClassLow>;
  full: number;
  bestPct: (byItem: Record<string, Submission[]>, id: string) => number | null;
}
export type Priority = 'Urgent' | 'High' | 'Watch' | 'Clear';
export interface Lab { days: number; when: string; time: string; label: string }
export interface Plan { title: string; why: string; kind: 'student' | 'ta' | 'grade' | 'watch'; body: string; lab: Lab }
