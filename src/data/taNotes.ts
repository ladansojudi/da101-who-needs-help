export interface Note { by: 'ta' | 'me'; on: string; text: string }

// TA notes. DEMO DATA: not in course.json. The note for Nour is copied from canvas board V7 12g.
// In a real product the TAs would write these after the lab.
export const taNotes: Record<string, Note[]> = {
  S010: [{ by: 'ta', on: '2026-10-23', text: 'Nour was not at the last 2 labs. I sent her a message on Friday. No reply yet.' }],
  S015: [{ by: 'ta', on: '2026-10-22', text: 'Ivan came to the lab on Thursday and worked on the Quiz 5 corrections. He asked whether Assignment 2 can still be handed in late, and I told him to ask you. He was unsure about the regression part of the midterm, so we went through two examples together. He wants to try the practice set before the next lab.' }],
};
