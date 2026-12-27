"""의약품 표를 만든다: base.json(base.py 의 결과) + 손으로 쓴 자료 -> public/data/drugs.json

python -X utf8 scripts/drugs/build.py <base.json 이 있는 폴더> <industry-dashboard 저장소>
 notes.tsv     한글 이름 · 치료 영역 · 용도 · 기전(직접 썼고 ATC · ChEMBL · 라벨과 견줬다)
 who.txt       한글 상품명 · 처음 낸 회사 · 대표 상품명
 efficacy.txt  치료 효과 한 줄. 숫자는 FDA 라벨 14절이나 PubMed 초록에 있는 것만
 korea.txt     국산 신약
 chembl.tsv    분자 종류 · 쓰는 길 · ATC (ChEMBL, CC BY-SA 3.0)
"""
import json, re, sys, os, collections
from company import clean
HERE = os.path.dirname(os.path.abspath(__file__)); RAW, DASH = sys.argv[1:3]
J = lambda p: json.load(open(p, encoding='utf-8'))
def lines(f, sep='|'):
    for l in open(os.path.join(HERE, f), encoding='utf-8'):
        if l.strip() and l[0] != '#': yield l.rstrip('\n').split(sep)
base = {e['k']: e for e in J(os.path.join(RAW, 'base.json'))}
merge = J(os.path.join(HERE, 'merge.json'))
notes = {f[0]: f[1:] for f in lines('notes.tsv', '\t')}
chem = {f[0]: f[1:] for f in lines('chembl.tsv', '\t')}
who = {f[0]: (f[1:] + ['', '', ''])[:3] for f in lines('who.txt')}
eff = {f[0]: f[1:] for f in lines('efficacy.txt')}
fix = {f[0]: f[1:] for f in lines('fix.txt')}
SRC, OLD = {}, {}
for f in lines('sales.txt'):
    if f[0][0] == '@': SRC[f[0][1:]] = (f[1], f[2], dict((int(a), float(b)) for a, b in (x.split('=') for x in f[3].split(',') if x)), f[4])
    else: OLD[f[0]] = (f[1], {int(a): round(float(b) * SRC[f[1]][2].get(int(a), 1)) for a, b in (x.split('=') for x in f[2].split(','))})
past = {}
for d in J(os.path.join(DASH, 'data/bio/past.json'))['drugs']:
    k = merge.get(d['k'], d['k'])
    if k not in past or (d.get('s') and not past[k].get('s')): past[k] = d

AREA = dict(A='암', C='심장 · 혈관', D='당뇨 · 비만 · 대사', N='뇌 · 신경', P='정신', I='감염', V='백신', M='면역 · 관절', S='피부', R='호흡기 · 알레르기', G='소화기', K='콩팥 · 비뇨', H='혈액', E='호르몬', W='여성 · 생식', O='눈 · 귀', B='뼈 · 근육', T='통증 · 마취', X='진단 · 영상', Z='희귀 · 유전', Q='해독 · 수액 · 기타')
ALLERGEN = re.compile(r'pollen|allergen extract|mite|ragweed|arachis|peanut')
BISPEC = set('blinatumomab emicizumab amivantamab teclistamab talquetamab elranatamab epcoritamab glofitamab mosunetuzumab tarlatamab faricimab zanidatamab tebentafusp linvoseltamab zenocutuzumab ivonescimab odronextamab catumaxomab bimekizumab ozoralizumab'.split()) - {'bimekizumab'}
PEP = set('glucagon octreotide lanreotide pasireotide vasopressin oxytocin carbetocin desmopressin lypressin terlipressin calcitonin teriparatide abaloparatide bivalirudin eptifibatide ziconotide exenatide liraglutide semaglutide tirzepatide albiglutide lixisenatide teduglutide linaclotide plecanatide icatibant enfuvirtide leuprolide goserelin triptorelin nafarelin histrelin buserelin degarelix cetrorelix ganirelix abarelix secretin sincalide corticotropin cosyntropin sermorelin tesamorelin macimorelin nesiritide angiotensin bremelanotide setmelanotide afamelanotide etelcalcetide difelikefalin pegcetacoplan zilucoplan vosoritide palopegteriparatide glatiramer thymalfasin pramlintide dasiglucagon motixafortide aviptadil romiplostim rusfertide icotrokinra enlicitide cagrilintide elamipretide apraglutide avexitide gonadorelin protirelin mifamurtide edotreotide danegaptide aprotinin lepirudin parathyroid'.split()) - {'romiplostim', 'albiglutide', 'mifamurtide', 'macimorelin', 'aprotinin', 'lepirudin'}
OLIGO = re.compile(r'(rsen|siran|bersen|gapersen)\b|pegaptanib|avacincaptad|imetelstat|defibrotide|fomivirsen')
RADIO = re.compile(r'\b(f-?18|c-?11|n-?13|ga-?6[78]|cu-?64|tc-?99m|in-?11[13]m?|lu-?177|i-?1(23|25|31)|y-?90|sm-?153|sr-?89|ra-?223|tl-?201|rb-?82|xe-?133|p-?32|cr-?51|zr-?89|o-?15|fe-?59|se-?75|co-?5[78]|kr-?81m|ho-?166|flurpiridaz)\b|technetium|xenon xe|fluorodopa|radium|iobenguane|rubidium', re.I)
def last(k): return re.split(r' \+ | , ', k)
def classify(k, e, ty, atc):
    """종류(바이오 · 화학 · 사이)와 형태"""
    n = re.sub(r' [a-z]{4}$', '', k); w = set(re.findall(r'[a-z0-9]+', k)); P = e['p']; a = notes[k][1]; ko = notes[k][0] + notes[k][3]
    bla = any((p.get('no') or '').startswith('BLA') or p.get('cber') for p in P)
    has = lambda r: re.search(r, k)
    if ALLERGEN.search(k): return '바이오', '알레르기 추출물'
    if a == 'V' or 'Vaccine component' in ty or 'vaccine' in k: return '바이오', '백신'
    if RADIO.search(k):
        return ('바이오', '방사성 의약품') if has(r'tumomab|tuxetan|albumin|mab\b') else ('사이', '방사성 의약품') if has(r'dotatate|dotatoc|pentetreotide|octreotide|oxodotreotide') else ('화학', '방사성 의약품')
    if has(r'(leucel|temcel|cel-t|cel)\b') or 'Cell' in ty or re.search(r'chondrocyte|fibroblast|keratinocyte|islet|cultured|cell suspension|donislecel|stromal|remestemcel', k): return '바이오', '세포 치료제'
    if has(r'(vec|gene|parvovec|repvec|plasmid)\b'): return '바이오', '유전자 치료제'
    if has(r'microbiota|fecal'): return '바이오', '기타 생물의약품'
    if OLIGO.search(k) or 'Oligonucleotide' in ty: return '사이', '핵산(올리고)'
    if has(r'vedotin|deruxtecan|emtansine|mertansine|ozogamicin|tesirine|soravtansine|ravtansine|govitecan|mafodotin|pelidotin|tirumotecan|brengitecan|rezetecan') or 'Antibody drug conjugate' in ty: return '바이오', '항체-약물 접합체(ADC)'
    if w & BISPEC: return '바이오', '이중항체'
    if has(r'mab\b|(tug|bart|ment)\b|mab |fab\b|fusp\b') or 'Antibody' in ty: return '바이오', '항체'
    if has(r'cept\b|cept ') : return '바이오', '융합 단백질'
    if has(r'toxin'): 
        if has('botulinum') or bla and has('botulism|antitoxin'): return '바이오', '단백질'
    if has(r'insulin|somat|follitropin|gonadotropin|menotropins|urofollitropin|lutropin|interferon|epoetin|grastim|sargramostim|leukin|kinra|pegvisomant|mecasermin|metreleptin|palifermin|becaplermin|thyrotropin|romiplostim|albiglutide|efbemalenograstim|nepidermin'): return '바이오', '호르몬 · 사이토카인'
    if has(r'ase\b|ase |pancrelipase|asparaginase|plase\b|dornase|collagenase|thrombin|trypsin|papain|adamts13') and (bla or 'Enzyme' in ty or 'Protein' in ty): return '바이오', '효소'
    if has(r'immune globulin|globulin|antivenin|antivenom|antitoxin|coagulation|antihemophilic|fibrin|factor |albumin|plasma|prothrombin|c1 esterase|proteinase|antithrombin|protein c|von willebrand|eptacog|octocog|plasminogen|hemin') and (bla or 'albumin' in k or not 'Small molecule' in ty) and 'hemin' != k: return '바이오', '혈장 · 응고 단백질'
    if w & PEP or has(r'(tide|relin|relix|pressin)\b') and 'Small molecule' not in ty: return '사이', '펩타이드'
    if bla or set(ty) & {'Protein', 'Enzyme', 'Gene'}: return '바이오', '단백질'
    if has(r'heparin|parin\b|fondaparinux|hyaluron|pentosan') : return '화학', '다당류'
    if any(x.startswith('B02BD') or x.startswith('J06') for x in atc): return '바이오', '혈장 · 응고 단백질'
    return '화학', '저분자'
ROUTE = [('먹는 약', r'^(ORAL|BUCCAL|SUBLINGUAL)'), ('주사', r'INJECT|INTRAVEN|SUBCUT|INTRAMUSC|INFUS|INTRATHE|INTRAVITR|INTRA-|EPIDURAL|SPINAL|INTRADERM|INTRAVES|INTRAPL|PARENTERAL|INTRACAV|INTRAOC|INTRACAM|INTERSTIT|PERINEURAL|INTRALES|INTRATUM|INTRATRACHEAL_NO'), ('들이마시는 약', r'INHAL|INTRATRACH'), ('코에 뿌리는 약', r'NASAL'), ('바르는 · 붙이는 약', r'TOPICAL|TRANSDERM|^CUTANEOUS|IONTOPH|PERIODONT|DENTAL'), ('눈 · 귀에 넣는 약', r'OPHTH|OTIC|CONJUNCT'), ('질 · 자궁에 넣는 약', r'VAGIN|INTRAUTER|CERVIC'), ('직장에 넣는 약', r'RECTAL'), ('심는 약', r'IMPLANT')]
def routes(k, e, kind, form, chemr, atc):
    s = set()
    for p in e['p']:
        for x in p.get('route') or []:
            for y in x.upper().split(', '):
                for n, r in ROUTE:
                    if re.search(r, y): s.add(n)
        if not p.get('route'):
            f = ' '.join(p.get('form') or []).upper()
            if re.search('TABLET|CAPSULE|SYRUP|ELIXIR', f): s.add('먹는 약')
    if not s:
        if form in ('백신',) and re.search(r'rota|vivotif|vaxchora|adenovirus|cholera', k): s.add('먹는 약')
        elif 'flumist' in k or 'fluenz' in k: s.add('코에 뿌리는 약')
        elif form == '알레르기 추출물': s.add('먹는 약')
        elif kind == '바이오' or form in ('펩타이드', '핵산(올리고)', '방사성 의약품'): s.add('주사')
        else:
            if any(re.match(r'S0[13]', x) for x in atc): s.add('눈 · 귀에 넣는 약')
            elif any(x.startswith('R03') and x[3:4] in 'AB' for x in atc): s.add('들이마시는 약')
            else:
                s |= {dict(O='먹는 약', P='주사', T='바르는 · 붙이는 약')[c] for c in chemr}
    return [n for n, _ in ROUTE if n in s]
def tidy(b):
    b = re.split(r'\s*[(,]', b)[0].strip(' "\'®™'); b = re.sub(r'\s+', ' ', b); b = re.sub(r"\s+\d+/\d+$|\s+Preservative Free$|\s+In .* Container$|\s+Autoinjector$|\s+Kit$|\s+Flexpen$", '', b, flags=re.I)
    if b.isupper() and len(b) > 4 and '-' not in b or b.islower(): b = b.title()
    b = re.sub(r'\b(Ii|Iii|Iv|Vi|Hd|Xr|Er|Sr|Cr|La|Xl|Cd|Odt|Hcl|Fe)\b', lambda m: m[0].upper() if m[0] != 'Fe' else m[0], b)
    return re.sub(r'(?i)\bw/ ', 'with ', b)
letters = lambda s: re.sub('[^a-z]', '', s.lower())
def main(k, e):
    P = sorted(e['p'], key=lambda p: p['date'] or '9'); pb = tidy(re.split(r' · |/', (past.get(k) or {}).get('b') or '')[0]).lower(); ing = letters(k)
    bad = lambda p: not letters(p['brand']) or letters(p['brand'])[:8] == ing[:8] or p['brand'] == 'N/A'
    if who.get(k, ['', '', ''])[2]:
        w = who[k][2]; return ([p for p in P if p['brand'].lower().startswith(w.lower()[:6])] or P)[0], w
    m = [p for p in P if pb and p['brand'].lower().startswith(pb)] or [p for p in P if p['novel'] and p['on'] and not bad(p)] or [p for p in P if p['novel'] and not bad(p)] or [p for p in P if not bad(p)] or P
    return m[0], tidy(m[0]['brand'])
KR = {}
FIRST = {'gemtuzumab ozogamicin': '2000-05-17'}  # 거둬들였다가 다시 허가된 약의 첫 승인일
for f in lines('korea.txt'): KR[f[2]] = f
rows = []; skip = 0; stat = collections.Counter()
for k, e in base.items():
    if k not in notes: skip += 1; continue
    ko, area, use, how = notes[k]; ty, cr, atc, ids = chem.get(k, ['', '', '', '']); ty = ty.split('|'); atc = [x for x in atc.split('|') if x]
    kind, form = classify(k, e, ty, atc); fx = fix.get(k, ['', '', '']); kind, form = fx[0] or kind, fx[1] or form; mp, brand = main(k, e); P = e['p']; d = past.get(k) or {}
    first = lambda s: min((p['date'] for p in P if p['src'] == s and p['date']), default='')
    us, eu = first('FDA'), first('EMA'); kr = KR.get(k)
    al, org, _ = who.get(k, ['', '', '']); co = clean(mp['co'].replace('Bristol-Myers Squibb / Pfizer EEIG', 'Bristol Myers Squibb')) or (d.get('cn') or '')
    ph = {n: (e['ph'].get(n) or [None])[0] for n in '123'}
    us = FIRST.get(k, us)
    dt = [x for x in (us, eu, kr[1] if kr else '') if x]; f0 = min(dt)
    p3 = ph['3']; p2 = ph['2'] if ph['2'] and not (p3 and ph['2'] > p3) else None; nx = p2 or p3; p1 = ph['1'] if ph['1'] and not (nx and ph['1'] > nx) else None
    st = e['start'][0] if e.get('start') and e['start'][0] < f0 else ''
    yrs = round((int(f0[:4]) * 12 + int(f0[5:7]) - int(st[:4]) * 12 - int(st[5:7])) / 12, 1) if st else ''
    # 등록부에 앞 단계 시험이 빠진 약은 걸린 햇수를 적지 않는다
    if st and not (st >= '1985' and yrs <= 22 and ((p1 or p2) and yrs >= 1.5 or e['ph'].get('1') and f0 >= '2020')): st = yrs = ''
    n = d.get('n') or {}; ver = [n.get(x, 0) for x in 'WNPL']; ver = ver if sum(ver) else ''
    s = d.get('s'); sale = ''; o = OLD.get(k)
    if k == 'epoetin': s = None                          # 자료에 있는 값은 바이오시밀러 Retacrit 의 매출이라 뺀다
    if s or o:
        ys = {int(y): v for y, v in s['y'].items()} if s else {}
        new = [y for y in o[1] if y not in ys] if o else []
        for y in new: ys[y] = o[1][y]
        py = max(ys, key=lambda y: ys[y]); pv = ys[py]; ly, my = max(ys), min(ys); prev = [y for y in ys if y < py]; nxt = [y for y in ys if y > py]; fl = ''
        if py == ly and ly >= 2025: fl = 'b'                                                        # 아직 오르는 중
        elif py - my <= 1 and int(f0[:4]) <= my - 3 or prev and py - max(prev) > 2 or nxt and min(nxt) - py > 2: fl = 'a'   # 앞뒤에 빈 해가 있다
        elif ly < 2023: fl = 'c'                                                                    # 그 뒤 기록이 없다
        w = s.get('with') if s else ''; by = (s or {}).get('co') or SRC[o[0]][3]
        if by == '비아트리스' and s and min(map(int, s['y'])) < 2020: by = '화이자와 비아트리스'     # 2020년 11월까지는 화이자 제품이었다
        sale = [[[y, round(v)] for y, v in sorted(ys.items())], py, round(pv), fl, by, ' · '.join(w) if isinstance(w, list) else (w or ''), [f"{min(new)}~{max(new)}" if len(new) > 1 else str(new[0]), *SRC[o[0]][:2]] if new else '']
    ot = []
    for p in sorted(P, key=lambda p: p['date'] or '9'):
        b = tidy(p['brand'])
        if b and b != 'N/A' and letters(b) != letters(brand) and b not in ot and letters(b)[:8] != letters(k)[:8]: ot.append(b)
    ef = eff.get(k); no = next((p['no'] for p in P if p.get('no') and p['date'] == us), '') or (mp.get('no') or '')
    ncts = [(e['ph'].get(x) or [None, ''])[1] if v else '' for x, v in (('1', p1), ('2', p2), ('3', p3))]
    on = any(p['on'] for p in P); fg = ('g' if e['gen'] else '') + ('p' if any(p.get('pri') == 'PRIORITY' and p['novel'] for p in P) else '') + ('o' if any(p.get('orphan') and p['novel'] for p in P) else '')
    en0 = re.sub(r'^(.+?)[/,] ?\1.*$', r'\1', k)
    if not letters(brand) or brand == 'N/A' or re.search(r' (I|N|Tl|Xe|Yb)$', brand): brand = en0[:1].upper() + en0[1:]
    en = ' + '.join(x for x in e['ing']) if len(e['ing']) < 6 else ' + '.join(e['ing'][:5]) + f" 외 {len(e['ing']) - 5}"
    if ' + ' not in k: en = '' if letters(en0.split(',')[0]) == letters(brand) else en0
    rt = [fx[2]] if fx[2] else routes(k, e, kind, form, cr, atc); stat['경로 없음'] += not rt
    rows.append([brand, ko, en, al, kind, form, ' · '.join(rt), area, use, how, co, org if org and clean(org) != co else '', f0, us, eu, kr[1] if kr else '', '판매 중' if on else '중단', fg, p1 or '', p2 or '', p3 or '', st, yrs, ver, ef or '', sale, ot[:12], no, ncts, atc[0] if atc else '', int(kr[0]) if kr else ''])
for k, f in KR.items():
    if len(f) < 6: assert k in base and k in notes, k; continue
    assert k not in base, k
    no, dt, _, br, kb, co, kind, form, rt, area, ko, use, how, st = f
    rows.append([br, ko, k.split(' (')[0], kb, kind, form, rt, area, use, how, co, '', dt, '', '', dt, st, '', '', '', '', '', '', '', eff.get(k, ''), '', [], '', ['', '', ''], '', int(no)])
rows.sort(key=lambda r: (r[12], r[0]))
dup = collections.Counter(r[0] for r in rows)
out = {'asOf': '2026-12-25', 'area': AREA, 'rows': rows}
p = os.path.join(HERE, '../../public/data'); os.makedirs(p, exist_ok=True)
t = json.dumps(out, ensure_ascii=False, separators=(',', ':')); open(os.path.join(p, 'drugs.json'), 'w', encoding='utf-8', newline='\n').write(t)
c = lambda i: collections.Counter(r[i] for r in rows)
meta = {'n': len(rows), 'us': sum(bool(r[13]) for r in rows), 'eu': sum(bool(r[14]) for r in rows), 'kr': sum(bool(r[30]) for r in rows), 'eff': sum(bool(r[24]) for r in rows), 'sales': sum(bool(r[25]) for r in rows), 'p3': sum(bool(r[20]) for r in rows), 'phase': sum(bool(r[18] or r[19] or r[20]) for r in rows), 'skip': skip, 'on': c(16)['판매 중'], 'asOf': out['asOf']}
json.dump(meta, open(os.path.join(HERE, '../../src/data/drugs-meta.json'), 'w', encoding='utf-8'), ensure_ascii=False)
if __name__ == '__main__':
    print(meta, round(len(t.encode()) / 1e6, 2), 'MB', dict(stat)); print(c(4)); print(c(5)); print(c(16)); print(c(6).most_common(20)); print('dup', [a for a, b in dup.items() if b > 1][:80])
    print('옛 매출 안 붙음', [k for k in OLD if k not in base]); print('eff 안 붙음', [k for k in eff if k not in base and k not in KR])
    for q in ('Keytruda', 'Lipitor', 'Humira', 'Ozempic', 'Shingrix', 'K-CAB'): print(next(r for r in rows if r[0] == q))
