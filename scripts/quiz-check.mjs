// 퀴즈 편향 검사: node scripts/quiz-check.mjs [책 id ...]
// 정답이 유일하게 가장 긴 선택지인 비율, 정답이 다른 선택지보다 1.3배 넘게 긴 문제를 보여 준다.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const root = 'src/content/books';
const want = process.argv.slice(2);
const books = readdirSync(root).filter((b) => statSync(join(root, b)).isDirectory() && (!want.length || want.includes(b)));
let all = 0, allLong = 0;
for (const b of books) {
  let n = 0, long = 0; const flagged = [];
  for (const f of readdirSync(join(root, b)).filter((x) => x.endsWith('.mdx'))) {
    const s = readFileSync(join(root, b, f), 'utf8');
    for (const m of s.matchAll(/<Quiz\b([\s\S]*?)\/>/g)) {
      const c = m[1].match(/choices=\{\[([\s\S]*?)\]\}/), a = m[1].match(/answer=\{(\d+)\}/), q = m[1].match(/q="([^"]*)"/);
      if (!c || !a) continue;
      const ch = [...c[1].matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"/g)].map((x) => x[1] ?? x[2]);
      const ans = +a[1], L = ch.map((x) => [...x].length), others = L.filter((_, i) => i !== ans);
      n++;
      if (L[ans] > Math.max(...others)) long++;
      if (L[ans] > 1.3 * Math.max(...others)) flagged.push(`  ${f}: ${q ? q[1].slice(0, 50) : ''}`);
    }
  }
  if (!n) continue;
  all += n; allLong += long;
  console.log(`${b.padEnd(14)} ${String(n).padStart(4)}문제  정답이 가장 긺 ${Math.round((100 * long) / n)}%  정답이 1.3배 넘게 긺 ${flagged.length}`);
  if (want.length) flagged.forEach((x) => console.log(x));
}
console.log(`전체 ${all}문제, 정답이 가장 긺 ${Math.round((100 * allLong) / all)}% (목표: 4지선다 무작위 수준인 25~35%)`);
