// 수용체와 보상 학습 개념도(도파민 1 · 7 · 11 · 12 · 13장).
// 1장 box: 구석 상자와 레버 상자, brain: 자극이 잘 듣던 길
// 7장 relay: 수용체에서 G단백질로, family: 두 계열의 반대 신호, five: 다섯 수용체의 자리와 양
// 11장 raster: 원숭이 도파민 뉴런의 발화 기록 읽기(점은 설명용으로 만든 것)
// 12장 weather: 토요일 비 예보, states: 상태와 사건, discount: 할인율에 따른 값
// 13장 spread: 평균이 같은 두 카페, cells: 세포마다 다른 기준, taste: 2024년 쥐 실험
// Astro 프런트매터는 템플릿 문자열을 겹쳐 쓰면 잘못 읽어서, 그림 코드를 이 파일에 따로 둔다.
export type RewardMode = 'box' | 'brain' | 'relay' | 'family' | 'five' | 'raster' | 'weather' | 'states' | 'discount' | 'spread' | 'cells' | 'taste';

export function rewardFigure(mode: RewardMode): string {
const id = `rw-${mode}`;
const defs = `<defs><marker id="${id}-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path class="drwd-hd" d="M0 0 L10 5 L0 10 Z"/></marker><marker id="${id}-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path class="drwd-ho" d="M0 0 L10 5 L0 10 Z"/></marker><marker id="${id}-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto"><path class="drwd-b1" d="M0 0 L10 5 L0 10 Z"/></marker><pattern id="${id}-p" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="drwd-pb" width="7" height="7"/><rect class="drwd-pl" width="3" height="7"/></pattern></defs>`;
const t = (x: number, y: number, s: string, c = '', a = 'middle') => `<text class="drwd-t ${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
const ln = (x1: number, y1: number, x2: number, y2: number, c = 'drwd-ax', m = '') => `<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${m ? `marker-end="url(#${id}-${m})"` : ''}/>`;
const svg = (w: number, h: number, label: string, s: string) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${defs}${s}</svg>`;
const zap = (x: number, y: number) => `<path class="drwd-zap" d="M${x + 3} ${y - 11} L${x - 6} ${y + 2} L${x} ${y + 2} L${x - 3} ${y + 11} L${x + 6} ${y - 3} L${x} ${y - 3} Z"/>`;
const cap = (a: string, b: string) => `<figcaption>${a}<small>${b}</small></figcaption>`;
const foot = (s: string) => `<p class="drwd-foot">${s}</p>`;

// 1장
function cornerSvg(): string {
  let s = `<rect class="drwd-box" x="20" y="14" width="200" height="176" rx="4"/>`;
  s += `<path class="drwd-hot" d="M21 15 H92 A71 71 0 0 1 21 86 Z"/>`;
  s += t(36, 36, 'A', 'b or') + t(206, 36, 'B', 'b') + t(206, 180, 'C', 'b') + t(34, 180, 'D', 'b') + zap(56, 32);
  s += `<path class="drwd-trail" d="M98 44 C146 36 192 58 188 102 C184 144 146 166 120 156 C104 150 102 140 108 130" marker-end="url(#${id}-h)"/>`;
  // 위에서 본 쥐
  s += `<g transform="translate(70 82) rotate(-135)"><path class="drwd-tail" d="M-20 0 C-28 5 -34 -5 -42 0"/><ellipse class="drwd-rat" cx="-4" cy="0" rx="18" ry="11"/><path class="drwd-rat" d="M10 -8 C20 -8 28 -3 31 0 C28 3 20 8 10 8 Z"/><circle class="drwd-rat" cx="13" cy="-8" r="4"/><circle class="drwd-rat" cx="13" cy="8" r="4"/></g>`;
  return svg(240, 204, '상자를 위에서 본 모습. 쥐가 돌아다니다가 자극을 받는 구석 A로 되돌아간다', s);
}
function leverSvg(): string {
  let s = `<rect class="drwd-box" x="14" y="52" width="176" height="138" rx="4"/>`;
  s += `<rect class="drwd-dev" x="62" y="6" width="96" height="30" rx="6"/>` + t(110, 26, '자극 장치', 'b');
  s += `<path class="drwd-wire" d="M118 36 C118 70 112 78 112 98"/><path class="drwd-wire dash" d="M190 133 H226 V21 H162" marker-end="url(#${id}-h)"/>`;
  s += `<path class="drwd-tail" d="M44 176 C24 182 22 160 30 152"/><path class="drwd-rat" d="M40 186 C34 160 54 130 84 118 C92 104 112 96 126 104 C138 110 148 118 150 122 C146 128 132 130 122 130 C112 144 110 160 104 186 Z"/><circle class="drwd-rat" cx="108" cy="103" r="8"/><circle class="drwd-eye" cx="130" cy="114" r="2.4"/><path class="drwd-leg" d="M114 136 C130 138 144 134 158 130"/>`;
  s += `<rect class="drwd-lever" x="156" y="128" width="36" height="9" rx="3"/>` + t(168, 156, '레버', 'b or') + zap(96, 82);
  return svg(240, 204, '상자를 옆에서 본 모습. 쥐가 레버를 누르면 신호가 자극 장치로 가고 머리에 꽂은 전극에 전류가 흐른다', s);
}
function brainSvg(): string {
  let s = `<path class="drwd-brain" d="M24 152 C18 128 44 112 72 116 C92 66 160 42 236 46 C296 48 330 66 346 92 C366 74 410 82 416 112 C422 134 410 148 396 156 C424 160 446 172 458 190 L446 214 C412 200 386 204 360 208 C330 226 286 232 250 222 C214 232 168 216 142 196 C104 196 60 184 24 152 Z"/>`;
  s += `<path class="drwd-path" d="M312 180 C280 192 262 196 238 190 C206 184 192 180 170 172"/><path class="drwd-path" d="M238 190 C214 176 204 158 194 138"/><path class="drwd-path" d="M170 172 C142 160 122 146 110 128"/>`;
  const dot = (x: number, y: number) => `<circle class="drwd-node" cx="${x}" cy="${y}" r="7"/>`;
  s += dot(312, 180) + dot(238, 190) + dot(170, 172) + dot(110, 128);
  s += t(316, 204, 'VTA', 'b bl') + t(240, 214, '외측시상하부', 'b bl') + t(150, 190, '측좌핵', 'b bl', 'end') + t(104, 112, '전전두피질', 'b bl', 'start');
  s += `<circle class="drwd-miss" cx="352" cy="148" r="13"/>` + ln(352, 22, 352, 133, 'drwd-lead') + t(352, 16, '노린 곳: 중뇌 망상체');
  s += ln(194, 30, 194, 126, 'drwd-probe') + `<circle class="drwd-hit" cx="194" cy="134" r="8"/>` + t(194, 16, '실제로 닿은 곳: 중격 쪽', 'b or') + t(208, 130, '중격', 'or b', 'start');
  s += t(24, 232, '← 코 쪽', '', 'start') + t(456, 232, '척수 쪽 →', '', 'end');
  return svg(480, 240, '쥐의 뇌를 옆에서 본 그림. VTA에서 외측시상하부를 지나 측좌핵, 중격, 전전두피질로 이어지는 길', s);
}

// 7장: 세포막을 일곱 번 지나는 수용체
function recv(x: number, y: number, on: boolean): string {
  let s = '';
  for (let i = 0; i < 6; i++) { const a = x + 8 + i * 17, up = i % 2 === 1; s += `<path class="drwd-loop" d="M${a} ${up ? y : y + 52} q8.5 ${up ? -15 : 15} 17 0"/>`; }
  for (let i = 0; i < 7; i++) s += `<rect class="drwd-tm ${on ? 'on' : ''}" x="${x + 2 + i * 17}" y="${y}" width="12" height="52" rx="6"/>`;
  return s + `<path class="drwd-loop" d="M${x + 8} ${y} q-6 -14 -16 -12 M${x + 110} ${y + 52} q4 14 16 12"/>`;
}
const memb = (w: number, y: number) => `<rect class="drwd-memb" x="0" y="${y}" width="${w}" height="40"/>` + ln(0, y, w, y, 'drwd-ml') + ln(0, y + 40, w, y + 40, 'drwd-ml');
const daDot = (x: number, y: number) => `<circle class="drwd-pt" cx="${x}" cy="${y}" r="7"/>`;
const gp = (x: number, y: number, tag: string, on: boolean, w = 44) => `<rect class="drwd-ga ${on ? 'on' : ''}" x="${x}" y="${y}" width="${w}" height="34" rx="12"/>` + t(x + w / 2, y + 15, 'α', 'b') + `<text class="drwd-t drwd-sm" x="${x + w / 2}" y="${y + 29}" text-anchor="middle">${tag}</text>`;
const bg = (x: number, y: number) => `<rect class="drwd-gb" x="${x}" y="${y}" width="40" height="34" rx="12"/>` + t(x + 20, y + 22, 'βγ', 'b');
function relaySvg(k: 0 | 1 | 2): string {
  let s = memb(220, 52) + recv(62, 46, k > 0);
  s += k === 0 ? daDot(72, 16) + daDot(192, 24) : daDot(121, 38);
  s += t(0, 42, '세포 밖', '', 'start') + t(0, 110, '세포 안', '', 'start');
  if (k === 0) s += gp(78, 122, 'GDP', false) + bg(124, 122);
  if (k === 1) s += gp(78, 116, 'GTP', true) + bg(124, 116) + `<path class="drwd-ex" fill="none" d="M74 134 C54 138 44 148 42 160" marker-end="url(#${id}-h)"/>` + t(40, 176, 'GDP 나감');
  if (k === 2) s += gp(18, 134, 'GTP', true) + bg(164, 134) + ln(88, 130, 68, 142, 'drwd-ex', 'h') + ln(134, 130, 158, 142, 'drwd-ex', 'h');
  return svg(220, 184, ['도파민이 오기 전에는 G단백질에 GDP가 붙어 있다', '도파민이 붙으면 수용체 모양이 바뀌고 GDP가 나간 자리에 GTP가 들어간다', 'G단백질이 알파와 베타감마로 나뉘어 각각 신호를 전한다'][k], s);
}
function familySvg(up: boolean): string {
  let s = memb(250, 46) + `<g transform="translate(6 46) scale(.78)">${recv(0, -6, true)}</g>` + daDot(54, 28);
  s += `<rect class="drwd-ac ${up ? 'on' : ''}" x="160" y="38" width="74" height="58" rx="10"/>` + t(197, 64, '아데닐릴') + t(197, 81, '고리화효소');
  s += gp(70, 100, up ? 'Gs · Golf' : 'Gi/o', true, 66);
  s += up ? `<path class="drwd-arc bl" d="M138 117 C160 117 176 114 184 102" marker-end="url(#${id}-a)"/>` + t(168, 132, '켠다', 'b bl', 'start') : `<path class="drwd-arc orr" d="M138 117 C160 117 176 114 184 104"/>` + `<path class="drwd-arc orr fat" d="M174 101 L196 104"/>` + t(168, 132, '누른다', 'b or', 'start');
  const P = [[18, 164], [44, 176], [70, 162], [96, 178], [122, 164], [148, 176], [174, 162], [200, 177], [226, 164]];
  s += P.map(([x, y], i) => up || i === 2 || i === 6 ? `<path class="drwd-camp" d="M${x} ${y - 8} L${x + 8} ${y + 6} L${x - 8} ${y + 6} Z"/>` : '').join('');
  s += t(125, 208, up ? 'cAMP가 늘어난다 ▲' : 'cAMP가 줄어든다 ▼', 'b');
  return svg(250, 216, up ? 'D1 계열은 Gs나 Golf를 거쳐 아데닐릴 고리화효소를 켜고 cAMP를 늘린다' : 'D2 계열은 Gi나 Go를 거쳐 아데닐릴 고리화효소를 누르고 cAMP를 줄인다', s);
}
const spots: Record<string, [number, number, string]> = { cx: [34, 50, '이마 쪽 피질'], st: [84, 44, '선조체'], na: [62, 66, '측좌핵'], hp: [124, 62, '해마'], hy: [90, 74, '시상하부'], mb: [112, 92, '중뇌'], am: [62, 90, '편도체'], pt: [84, 108, '뇌하수체'] };
const spotNo = ['cx', 'st', 'na', 'am', 'hy', 'hp', 'mb', 'pt'];
function miniBrain(big: string[], small: string[], name: string): string {
  let s = `<path class="drwd-brain" d="M16 74 C4 50 22 16 66 10 C112 2 156 22 164 56 C168 74 160 84 148 86 C154 100 142 114 124 110 C118 112 118 120 120 132 L102 132 C102 118 98 108 90 102 C74 106 56 104 46 92 C32 92 20 86 16 74 Z"/>`;
  s += small.map((k) => `<circle class="drwd-sp" cx="${spots[k][0]}" cy="${spots[k][1]}" r="8"/><text class="drwd-t drwd-sm" x="${spots[k][0]}" y="${spots[k][1] + 4}" text-anchor="middle">${spotNo.indexOf(k) + 1}</text>`).join('') + big.map((k) => `<circle class="drwd-pt" cx="${spots[k][0]}" cy="${spots[k][1]}" r="12"/><text class="drwd-t drwd-w" x="${spots[k][0]}" y="${spots[k][1] + 5}" text-anchor="middle">${spotNo.indexOf(k) + 1}</text>`).join('');
  return svg(176, 136, `${name}이 많은 곳: ${big.map((k) => spots[k][2]).join(', ') || '없음'}. 적게 보이는 곳: ${small.map((k) => spots[k][2]).join(', ') || '없음'}`, s);
}

// 11장: 발화 기록. 같은 씨앗으로 만들어 빌드마다 같은 그림이 나온다.
function rng(seed: number) { let a = seed; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let z = Math.imul(a ^ (a >>> 15), 1 | a); z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z; return ((z ^ (z >>> 14)) >>> 0) / 4294967296; }; }
function rasterSvg(burst: number | null, pause: number | null, light: boolean, juice: 'yes' | 'no', seed: number, label: string): string {
  const r = rng(seed), rows = 15, T0 = -0.5, T1 = 1.9, X0 = 12, W = 416, sx = (v: number) => X0 + ((v - T0) / (T1 - T0)) * W;
  const top = 74, rh = 6.4, bins = 60, hist = new Array(bins).fill(0), dots: string[] = [];
  for (let i = 0; i < rows; i++) {
    const sp: number[] = []; let v = T0 - 0.25 * r();
    while (v < T1) { v += 0.07 + -Math.log(1 - r()) * 0.15; if (v > T0 && v < T1) sp.push(v); }
    let keep = sp.filter((q) => pause === null || q < pause + 0.08 || q > pause + 0.42);
    if (burst !== null) { keep = keep.filter((q) => q < burst + 0.05 || q > burst + 0.25); for (let k = 0; k < 4; k++) keep.push(burst + 0.05 + k * 0.045 + r() * 0.045); }
    keep.forEach((q) => { dots.push(`<rect x="${(sx(q) - 1.2).toFixed(1)}" y="${(top + 6 + i * rh).toFixed(1)}" width="2.6" height="4.4"/>`); hist[Math.min(bins - 1, Math.floor(((q - T0) / (T1 - T0)) * bins))]++; });
  }
  const H = rows * rh + 12, bw = W / bins, mx = 17;
  let s = '';
  if (burst !== null) s += `<rect class="drwd-band" x="${sx(burst + 0.04)}" y="20" width="${sx(0.22) - sx(0)}" height="${top + H - 20}"/>`;
  if (pause !== null) s += `<rect class="drwd-band or" x="${sx(pause + 0.06)}" y="20" width="${sx(0.38) - sx(0)}" height="${top + H - 20}"/>`;
  s += `<rect class="drwd-frame" x="${X0}" y="${top}" width="${W}" height="${H}"/>`;
  s += `<g class="drwd-spk">${hist.map((n, i) => n ? `<rect x="${(X0 + i * bw).toFixed(1)}" y="${(top - 2 - Math.min(n, mx) * 2.6).toFixed(1)}" width="${(bw - 0.6).toFixed(1)}" height="${(Math.min(n, mx) * 2.6).toFixed(1)}"/>` : '').join('')}${dots.join('')}</g>`;
  const ev = (v: number, name: string, on: boolean) => ln(sx(v), top, sx(v), top + H, `drwd-ev ${on ? '' : 'off'}`) + `<path class="${on ? 'drwd-tri' : 'drwd-tri off'}" d="M${sx(v)} ${top + H + 3} l6 11 h-12 Z"/>` + t(sx(v), top + H + 30, name, on ? 'b' : '');
  if (light) s += ev(0, '빛', true);
  s += ev(1, juice === 'yes' ? '주스' : '(주스 없음)', juice === 'yes');
  if (burst !== null) s += t(sx(burst + 0.15), 14, '짧게 늘어남', 'b bl');
  if (light && juice === 'yes') s += t(sx(1.15), 14, '거의 그대로');
  if (pause !== null) s += t(sx(pause + 0.25), 14, '줄어듦', 'b or');
  return svg(440, top + H + 36, label, s);
}
function monkeySvg(): string {
  let s = `<rect class="drwd-dev" x="14" y="16" width="104" height="44" rx="7"/>` + t(66, 35, '발화 기록 장치', 'b') + `<path class="drwd-sig" d="M26 50 H46 V43 V54 V50 H66 V43 V54 V50 H72 V43 V54 V50 H106"/>`;
  s += `<path class="drwd-wire" d="M118 36 C160 30 178 30 186 46"/>`;
  s += `<path class="drwd-fur" d="M124 196 C122 160 138 128 166 116 L206 120 C216 144 218 172 216 196 Z"/>`;
  s += `<path class="drwd-fur" d="M150 90 C146 58 172 42 198 46 C222 50 232 66 232 80 C244 84 252 92 250 102 C248 112 232 116 218 116 C200 128 160 122 150 90 Z"/>`;
  s += `<path class="drwd-face" d="M206 72 C218 66 230 72 231 81 C243 85 250 93 248 101 C246 110 230 113 216 112 C204 102 200 84 206 72 Z"/><circle class="drwd-face" cx="168" cy="86" r="10"/><circle class="drwd-eye" cx="218" cy="81" r="3.2"/><path class="drwd-mouth" d="M246 102 C238 104 230 104 224 101"/>`;
  s += ln(186, 46, 190, 92, 'drwd-probe') + `<circle class="drwd-hit" cx="190" cy="95" r="4"/>`;
  s += `<path class="drwd-tube" d="M340 60 V92 C340 102 330 104 318 104 H254"/><rect class="drwd-dev" x="308" y="18" width="64" height="44" rx="7"/>` + t(340, 45, '주스', 'b');
  s += `<path class="drwd-drop" d="M258 110 c5 7 5 12 0 12 s-5 -5 0 -12 Z"/>`;
  s += `<circle class="drwd-lamp" cx="352" cy="156" r="15"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map((d) => { const c = Math.cos((d * Math.PI) / 180), q = Math.sin((d * Math.PI) / 180); return ln(352 + 20 * c, 156 + 20 * q, 352 + 27 * c, 156 + 27 * q, 'drwd-ray'); }).join('') + t(352, 200, '빛 신호', 'b');
  s += t(66, 84, 'VTA 등 중뇌의') + t(66, 101, '도파민 뉴런');
  return svg(400, 208, '원숭이의 중뇌에 가는 전극을 두고 빛 신호와 주스에 대한 발화를 기록한다', s);
}

// 12장
function weatherSvg(td: boolean): string {
  const days = ['월', '화', '수', '목', '금', '토'], pr = ['50%', '75%', '70%', '85%', '90%', '비'];
  let s = '';
  days.forEach((d, i) => { const x = 28 + i * 43; s += `<rect class="drwd-cell ${i === 5 ? 'or' : ''}" x="${x - 19}" y="88" width="38" height="46" rx="6"/>` + t(x, 106, d, i === 5 ? 'b or' : 'b') + t(x, 125, pr[i], i === 5 ? 'b or' : ''); });
  for (let i = 0; i < 5; i++) {
    const a = 28 + (td ? i + 1 : 5) * 43 - (td ? 6 : 0), b = 28 + i * 43 + (td ? 6 : 0), h = td ? 24 : 22 + (5 - i) * 11;
    s += `<path class="drwd-arc ${td ? 'bl' : ''}" d="M${a} 84 C${a - 4} ${84 - h} ${b + 4} ${84 - h} ${b} 82" marker-end="url(#${id}-${td ? 'a' : 'h'})"/>`;
  }
  return svg(272, 142, td ? '매일 다음 날의 예보를 보고 바로 전날의 예보를 고친다' : '토요일이 되어야 결과를 보고 월요일부터 금요일까지의 예보를 한꺼번에 고친다', s);
}
function statesSvg(): string {
  const X = [6, 96, 226, 356, 434];
  const nm = ['주문 전', '접수', '준비 완료', '끝'], v = ['0', '7.2', '8', '0'];
  let s = '';
  nm.forEach((n, i) => { const c = (X[i] + X[i + 1]) / 2, on = i === 1 || i === 2; s += `<rect class="drwd-cell ${on ? 'on' : ''}" x="${X[i] + 2}" y="62" width="${X[i + 1] - X[i] - 4}" height="48" rx="6"/>` + t(c, 92, n, on ? 'b' : ''); s += t(c, 138, on ? `가치 ${v[i]}` : v[i], on ? 'b bl' : ''); });
  ['접수 알림', '준비 완료 알림', '주스 8점'].forEach((n, i) => { const x = X[i + 1], or = i === 2; s += ln(x, 30, x, 56, 'drwd-evt', or ? 'o' : 'h') + t(x, 20, n, or ? 'b or' : 'b'); });
  return svg(440, 146, '주문 전, 접수, 준비 완료, 끝의 네 상태와 그 사이에 일어나는 세 사건', s);
}
function discSvg(g: number): string {
  let s = ln(10, 132, 210, 132);
  for (let k = 1; k <= 4; k++) { const v = 8 * g ** (k - 1), x = 16 + (4 - k) * 48, h = v * 12; s += `<rect class="${k === 1 ? 'drwd-b2' : 'drwd-b1'}" ${k === 1 ? `fill="url(#${id}-p)"` : ''} x="${x}" y="${132 - h}" width="38" height="${h}"/>` + t(x + 19, 126 - h, v % 1 ? v.toFixed(1) : `${v}`, 'b') + t(x + 19, 150, `${k}`); }
  return svg(220, 156, `할인율이 ${g}일 때 주스까지 남은 단계별 가치`, s);
}

// 13장
function spreadSvg(b: boolean): string {
  const sx = (v: number) => 30 + v * 25;
  let s = ln(20, 150, 242, 150) + [0, 2, 4, 6, 8].map((v) => ln(sx(v), 150, sx(v), 155) + t(sx(v), 171, `${v}`)).join('');
  const dot = (v: number, k: number) => `<circle class="drwd-pt" cx="${sx(v) + (b && k === 4 ? 0 : k % 2 ? 8 : -8)}" cy="${141 - Math.floor(k / 2) * 16}" r="6.5"/>`;
  for (let k = 0; k < (b ? 5 : 10); k++) s += b ? dot(0, k) + dot(8, k) : dot(4, k);
  s += ln(sx(4), b ? 34 : 34, sx(4), b ? 150 : 62, 'drwd-mean') + t(sx(4), 26, '평균 4점', 'b or');
  if (b) s += ln(sx(4) - 3, 84, sx(0) + 8, 84, 'drwd-ex', 'h') + ln(sx(4) + 3, 84, sx(8) - 8, 84, 'drwd-ex', 'h') + t(sx(2), 76, '오차 −4', 'b') + t(sx(6), 76, '오차 +4', 'b');
  return svg(260, 178, b ? '주문 열 번 가운데 다섯 번은 0점, 다섯 번은 8점이다' : '주문 열 번이 모두 4점이다', s);
}
function cellsSvg(v: number[], name: string): string {
  const sy = (q: number) => 142 - q * 14;
  let s = [0, 2, 4, 6, 8].map((q) => ln(34, sy(q), 236, sy(q), 'drwd-grid') + t(26, sy(q) + 5, `${q}`, '', 'end')).join('');
  s += ln(34, sy(4), 236, sy(4), 'drwd-mean');
  v.forEach((q, i) => { const x = 68 + i * 66; s += ln(x, sy(0), x, sy(8), 'drwd-stem') + `<path class="drwd-cellb" d="M${x} ${sy(q) - 13} L${x + 15} ${sy(q)} L${x} ${sy(q) + 13} L${x - 15} ${sy(q)} Z"/>` + `<text class="drwd-t drwd-w" x="${x}" y="${sy(q) + 5}" text-anchor="middle">${q}</text>` + t(x, 166, ['가', '나', '다'][i], 'b'); });
  return svg(250, 172, `${name}에서 세 세포가 기대하는 점수: ${v.join(', ')}`, s);
}
const sugar = (x: number, y: number) => `<path class="drwd-drop" d="M${x} ${y - 11} c9 12 9 20 0 20 s-9 -8 0 -20 Z"/>`;
const pellet = (x: number, y: number) => `<rect class="drwd-pel" x="${x - 9}" y="${y - 7}" width="9" height="9" rx="2"/><rect class="drwd-pel" x="${x + 1}" y="${y - 3}" width="9" height="9" rx="2"/><rect class="drwd-pel" x="${x - 5}" y="${y + 3}" width="9" height="9" rx="2"/>`;
function tasteSvg(k: 1 | 2): string {
  const row = (y: number, l: string, pic: string, r: string) => `<rect class="drwd-cell ${k === 2 ? 'on' : ''}" x="4" y="${y}" width="88" height="40" rx="7"/>` + t(48, y + 25, l, 'b') + ln(98, y + 20, 124, y + 20, 'drwd-ex', 'h') + pic + t(162, y + 25, r, '', 'start');
  const n = k === 1 ? ['왼쪽 레버', '오른쪽 레버'] : ['쉬익 소리', '딸깍 소리'];
  return svg(224, 112, `${n[0]}는 설탕물, ${n[1]}는 먹이 알갱이와 짝지어진다`, row(6, n[0], sugar(142, 26), '설탕물') + row(64, n[1], pellet(142, 84), '알갱이'));
}
function pressSvg(l: number, r: number, name: string): string {
  let s = ln(14, 104, 186, 104) + ln(14, 74, 186, 74, 'drwd-mean');
  s += `<rect class="drwd-b1" x="36" y="${104 - l}" width="48" height="${l}"/><rect class="drwd-b2" fill="url(#${id}-p)" x="116" y="${104 - r}" width="48" height="${r}"/>` + t(60, 122, '왼쪽', 'b') + t(140, 122, '오른쪽', 'b') + sugar(60, 142) + pellet(140, 142);
  return svg(200, 156, `${name}: 왼쪽과 오른쪽 레버를 누른 정도`, s);
}

const two = (a: string[], b: string[], keep = false) => `<div class="drwd-two ${keep ? 'keep' : ''}">${[a, b].map(([h, pic, n]) => `<div><b class="drwd-h">${h}</b>${pic}<small>${n}</small></div>`).join('')}</div>`;
const M: Record<RewardMode, () => string> = {
  box: () => cap('우연히 본 행동을 셀 수 있는 행동으로 바꾸다', '올즈와 밀너의 두 실험을 단순하게 그렸다. 번개 표시는 전기 자극이다.') + two(['1. 구석 A로 갈 때 자극한다', cornerSvg(), '자극은 실험자가 준다. 쥐는 다른 데로 갔다가도 A로 되돌아왔다.'], ['2. 쥐가 레버로 직접 자극한다', leverSvg(), '레버를 누르면 전극에 잠깐 전류가 흐른다. 누른 횟수를 셀 수 있다.']),
  brain: () => cap('쥐가 열심히 누르던 자리는 한 줄로 이어졌다', '쥐의 뇌를 옆에서 본 그림이다. 파란 선은 VTA에서 앞뇌로 가는 도파민 축삭의 큰 줄기를 단순하게 그린 것이다.') + `<div class="drwd-one">${brainSvg()}</div>` + foot('첫 쥐의 전극은 중뇌 망상체를 노렸지만 훨씬 앞쪽에 닿았다. 뒤에 뇌 전체를 훑어 보니 외측시상하부를 지나는 축삭 다발에서 가장 안정적으로 레버를 눌렀다.'),
  relay: () => cap('도파민은 세포 안으로 들어가지 않고 신호만 전한다', '파란 원은 도파민, 세포막을 지나는 기둥 일곱 개가 수용체 하나다.') + `<div class="drwd-three">${[['1. 기다린다', 'G단백질의 알파(α)에 GDP가 붙어 있다. 꺼진 상태다.'], ['2. 도파민이 붙는다', '수용체 안쪽 모양이 바뀌고, 알파가 GDP를 놓고 GTP를 잡는다.'], ['3. 나뉘어 신호를 전한다', '켜진 알파와 베타감마(βγ)가 떨어져 효소나 이온 통로에 작용한다.']].map(([h, n], i) => `<div><b class="drwd-h">${h}</b>${relaySvg(i as 0 | 1 | 2)}<small>${n}</small></div>`).join('')}</div>`,
  family: () => cap('같은 도파민이 붙어도 cAMP는 반대로 움직인다', '주황 삼각형이 cAMP다. 효소가 만드는 양의 방향만 나타냈다.') + two(['D1 계열: D1, D5', familySvg(true), 'cAMP가 늘면 PKA가 더 활발해진다.'], ['D2 계열: D2, D3, D4', familySvg(false), 'cAMP가 줄면 PKA가 덜 활발해진다.']),
  five: () => {
    const card = (n: string, rank: string, pic: string, where: string, note: string) => `<div><b class="drwd-h">${n}</b>${pic}<dl><dt>양</dt><dd>${rank}</dd><dt>자리</dt><dd>${where}</dd><dt>특징</dt><dd>${note}</dd></dl></div>`;
    return cap('다섯 수용체는 양도 자리도 다르다', '사람 뇌를 왼쪽을 보는 옆모습으로 그렸다. 큰 원은 많이 나타나는 곳, 작은 빈 원은 적게 나타나는 곳이다. 대표적인 자리만 골랐다.') +
      `<p class="drwd-read mid"><b>D1 계열</b> cAMP를 늘린다</p><div class="drwd-five d1">` + card('D1', '첫째로 많다', miniBrain(['st', 'na'], ['cx', 'hp'], 'D1'), '선조체, 측좌핵', '선조체 직접경로 뉴런에 많다') + card('D5', '넷째', miniBrain([], ['cx', 'hp', 'hy', 'mb'], 'D5'), '피질, 해마, 시상하부', 'D1과 아미노산의 58%가 같다') +
      `</div><p class="drwd-read mid"><b>D2 계열</b> cAMP를 줄인다</p><div class="drwd-five">` + card('D2', '둘째로 많다', miniBrain(['st', 'na'], ['mb', 'pt', 'cx'], 'D2'), '선조체, 중뇌, 뇌하수체', '도파민 뉴런 자신에도 있다') + card('D3', '셋째', miniBrain(['na'], ['cx', 'am'], 'D3'), '측좌핵 등 배쪽 선조체', '좁은 영역에 몰려 있다') + card('D4', '가장 적다', miniBrain([], ['cx', 'am', 'hy'], 'D4'), '이마 쪽 피질, 편도체', '다른 수용체보다 훨씬 적다') + `</div>` + foot(spotNo.map((k, i) => `${i + 1} ${spots[k][2]}`).join(' · '));
  },
  raster: () => {
    const row = (h: string, a: string, b: string, pic: string) => `<div class="drwd-row"><div><span class="drwd-tag">${h}</span><b>${a}</b><b>${b}</b></div>${pic}</div>`;
    return cap('같은 주스인데 도파민 뉴런이 반응하는 때가 달라진다', '슐츠 연구진의 기록 방식을 본떠 만든 설명용 그림이다. 점의 위치는 실제 자료가 아니다.') + `<div class="drwd-one monkey">${monkeySvg()}</div>` +
      `<p class="drwd-read"><b>읽는 법</b> 가로는 시간이다. 네모 안의 점 하나가 발화 한 번, 점 한 줄이 시험 한 번이다. 위쪽 기둥은 같은 시각의 점을 세로로 모두 더한 것이다.</p>` +
      row('배우기 전', '예측 없음', '주스가 나옴', rasterSvg(1, null, false, 'yes', 11, '빛 신호 없이 주스가 나오면 주스 직후에 발화가 늘어난다')) +
      row('배운 뒤', '주스를 예측함', '주스가 나옴', rasterSvg(0, null, true, 'yes', 23, '빛 직후에 발화가 늘고 주스 때는 거의 그대로다')) +
      row('배운 뒤', '주스를 예측함', '주스가 안 나옴', rasterSvg(0, 1, true, 'no', 37, '빛 직후에 발화가 늘고 주스가 나왔어야 할 때 발화가 줄어든다'));
  },
  weather: () => cap('토요일에 비가 올까', '화살표는 어느 정보를 보고 어느 날의 예보를 고치는지 나타낸다. 월요일 50%와 화요일 75%는 서튼 논문의 예이고 나머지 숫자는 채워 넣었다.') + two(['결과를 기다렸다 고치기', weatherSvg(false), '토요일이 되어야 다섯 날의 예보를 고칠 수 있다.'], ['다음 예보를 보고 고치기', weatherSvg(true), '화요일이 되면 월요일의 예보를 바로 고친다.']),
  states: () => cap('알림은 사건이고, 알림과 알림 사이가 상태다', '가치는 충분히 배운 뒤의 값이다. 할인율은 0.9로 두었다.') + `<div class="drwd-one">${statesSvg()}</div>`,
  discount: () => cap('주스가 멀수록 지금의 가치는 얼마나 줄어드나', '가로축은 주스까지 남은 단계 수다. 빗금 막대가 준비 완료(1단계), 그 왼쪽이 접수(2단계)에 해당한다. 주스는 모두 8점이다.') + `<div class="drwd-three">${[[1, '1단계든 4단계든 똑같다.'], [0.9, '한 단계마다 10%씩 줄어든다.'], [0.5, '한 단계마다 절반으로 준다.']].map(([g, n]) => `<div><b class="drwd-h">γ = ${g}</b>${discSvg(g as number)}<small>${n}</small></div>`).join('')}</div>`,
  spread: () => cap('평균은 같고 흩어진 정도만 다르다', '점 하나가 주문 한 번에 받은 적립이다. 열 번씩 그렸다.') + two(['카페 A: 매번 4점', spreadSvg(false), '오차의 평균 0, 오차를 제곱한 평균 0'], ['카페 B: 0점 아니면 8점', spreadSvg(true), '오차의 평균 0, 오차를 제곱한 평균 16']),
  cells: () => cap('세 세포의 기준이 흩어지면 카페 B의 모양이 남는다', '마름모는 충분히 배운 뒤 각 세포가 기준으로 삼는 점수다. 주황 선은 평균 4점이다.') + two(['카페 A: 매번 4점', cellsSvg([4, 4, 4], '카페 A'), '셋 모두 4점을 기대한다.'], ['카페 B: 0점 아니면 8점', cellsSvg([2, 4, 6], '카페 B'), '2점, 4점, 6점으로 갈라진다.']) + foot('가는 나쁜 소식에 3배 크게, 다는 좋은 소식에 3배 크게 반응하는 세포이고, 나는 양쪽에 똑같이 반응한다.'),
  taste: () => cap('쥐는 소리를 듣고 어느 음식인지 떠올릴까', '2024년 실험의 순서를 줄여 그렸다. 막대는 결과의 방향만 나타내며 측정값이 아니다.') + two(['1. 레버 배우기', tasteSvg(1), '레버마다 나오는 음식이 다르다.'], ['2. 소리 배우기', tasteSvg(2), '소리마다 뒤따르는 음식이 다르다. 음식이 나올 때마다 한 집단은 VTA에서 편도체로 가는 도파민 길을 3초 동안 끈다.']) + `<p class="drwd-read mid"><b>3. 시험</b> 음식 없이 쉬익 소리만 들려주고 어느 레버를 누르는지 본다.</p>` + two(['길을 그대로 둔 쥐', pressSvg(78, 31, '그대로 둔 쥐'), '설탕물이 나오던 왼쪽을 더 누른다.'], ['길을 껐던 쥐', pressSvg(58, 62, '껐던 쥐'), '들뜨기는 하지만 양쪽을 다 누른다.'], true) + foot('주황 선은 소리가 없을 때 누르던 정도다.'),
};
return M[mode]();
}
