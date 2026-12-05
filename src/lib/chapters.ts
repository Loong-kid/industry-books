export const statusText = {
  outline: '골격',
  draft: '초고',
  review: '검토 중',
  done: '완성',
} as const;

export function chapterLabel(d: { order: number; label?: string }) {
  if (d.label) return d.label;
  return String(d.order).padStart(2, '0');
}

// 'quantum/qubit' -> 'qubit'
export function chapterSlug(id: string) {
  return id.split('/').slice(1).join('/');
}

export function fmtDate(d: Date) {
  return d.toISOString().slice(0, 10);
}
