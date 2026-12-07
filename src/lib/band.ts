export type BandRow = { min: number; band: number };
export const bandFor = (rows: BandRow[], correct: number) => [...rows].sort((a, b) => b.min - a.min).find((r) => correct >= r.min)?.band ?? 0;
// Practice tests may not have exactly 40 questions, so scale to /40 before using the conversion table.
export const scaleTo40 = (correct: number, total: number) => (total > 0 ? Math.round((correct / total) * 40) : 0);
