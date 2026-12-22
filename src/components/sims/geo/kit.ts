// 지질학 책 계산기들이 같이 쓰는 작은 도구
export const $ = (id: string) => document.getElementById(id)!;
export const inp = (id: string) => document.getElementById(id) as HTMLInputElement;
const NS = 'http://www.w3.org/2000/svg';
export const el = (tag: string, a: Record<string, string | number>, t?: string) => {
  const e = document.createElementNS(NS, tag);
  for (const k in a) e.setAttribute(k, String(a[k]));
  if (t !== undefined) e.textContent = t;
  return e;
};
export const num = (v: number, d = 0) => v.toLocaleString('ko-KR', { maximumFractionDigits: d, minimumFractionDigits: 0 });
/** 백만 년(Ma)을 우리말로 */
export const ma = (v: number) => {
  if (v >= 100) { const man = Math.round(v * 100 / (v >= 1000 ? 1000 : 100)) * (v >= 1000 ? 1000 : 100); const eok = Math.floor(man / 10000), r = man % 10000; return `${eok}억${r ? ' ' + num(r) + '만' : ''} 년`; }
  if (v >= 1) return `${num(Math.round(v * 100 / (v >= 10 ? 10 : 1)) * (v >= 10 ? 10 : 1))}만 년`;
  if (v >= 0.01) return `${num(v * 100, 1)}만 년`;
  return `${num(v * 1e6)}년`;
};
export const eons: [number, string][] = [[0.0117, '홀로세'], [2.58, '플라이스토세'], [23.04, '신제3기'], [66, '고제3기'], [143.1, '백악기'], [201.4, '쥐라기'], [251.9, '삼첩기'], [298.9, '페름기'], [358.86, '석탄기'], [419.62, '데본기'], [443.1, '실루리아기'], [486.85, '오르도비스기'], [538.8, '캄브리아기'], [2500, '원생누대'], [4031, '시생누대'], [4567, '하데스누대']];
export const era = (v: number) => (eons.find(([a]) => v <= a) ?? [0, '지구보다 늙었다'])[1];
