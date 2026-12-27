// 퀀트 책 계산기의 공용 틀. 단추(예시) · 슬라이더 · 그림 칸을 묶는다.
export const rng = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
export const cdf = (z: number) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989422804 * Math.exp((-z * z) / 2), p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; };
export const median = (a: number[]) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
export const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length;
export const fx = (x: number, d = 1) => (x < 0 && Math.abs(x) >= 0.5 * 10 ** -d ? '−' : '') + Math.abs(x).toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const pct = (x: number, d = 1) => `${fx(x, d)}%`;
export const won = (e: number) => { // 억 원 단위
  const a = Math.abs(e), s = e < 0 ? '−' : ''; if (a >= 10000) return `${s}${(a / 10000).toFixed(a >= 100000 ? 0 : 1)}조 원`;
  if (a >= 1) return `${s}${a >= 100 ? (Math.round(a / 10) * 10).toLocaleString('ko-KR') : a >= 10 ? Math.round(a) : a.toFixed(1)}억 원`; const m = Math.round(a * 10000); return `${s}${m >= 100 ? (Math.round(m / 10) * 10).toLocaleString('ko-KR') : m}만 원`;
};
const n1 = (x: number) => (Math.round(x * 10) / 10).toString();
export const T = (x: number, y: number, t: string, c = '', a = 'start') => `<text x="${n1(x)}" y="${n1(y)}" class="${c}" text-anchor="${a}">${t}</text>`;
export const L = (a: number, b: number, c: number, d: number, k = 'gr') => `<line x1="${n1(a)}" y1="${n1(b)}" x2="${n1(c)}" y2="${n1(d)}" class="${k}"/>`;
export const R = (x: number, y: number, w: number, h: number, k = 'key') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="2" class="${k}"/>`;
export const C = (x: number, y: number, r = 5, k = 'dot') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" class="${k}"/>`;
export const path = (p: [number, number][], k = 'l') => `<path d="M${p.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}" class="${k}"/>`;
export function mount(p: string, ids: string[], presets: [string, number[]][], upd: (v: Record<string, number>, set: (id: string, t: string) => void, draw: (s: string) => void) => void) {
  const root = document.getElementById(`${p}-sim`); if (!root) return;
  const el = (id: string) => document.getElementById(`${p}-${id}`)!, box = root.querySelector('.qts-btns')!;
  const clear = () => box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  const run = () => { const v: Record<string, number> = {}; ids.forEach((i) => { v[i] = +(el(i) as HTMLInputElement).value; }); upd(v, (id, t) => { el(id).textContent = t; }, (s) => { el('draw').innerHTML = s; }); };
  presets.forEach(([t, v]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => { clear(); b.setAttribute('aria-pressed', 'true'); v.forEach((x, k) => { (el(ids[k]) as HTMLInputElement).value = String(x); }); run(); }); box.appendChild(b);
  });
  ids.forEach((i) => el(i).addEventListener('input', () => { clear(); run(); }));
  (box.firstElementChild as HTMLButtonElement | null)?.click();
}
