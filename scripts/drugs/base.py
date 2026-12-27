"""의약품 표 1단계: FDA(신약 · 생물의약품) + FDA CBER(백신 · 혈액 · 세포 · 유전자) + EMA 승인 목록을 성분 하나로 묶는다.

python -X utf8 scripts/drugs/base.py <원자료 폴더> <industry-dashboard 폴더>
묶는 규칙은 industry-dashboard/scripts/bio_past.py 의 Entities 를 읽기 전용으로 빌려 쓴다. 결과: <원자료 폴더>/base.json
"""
import json, re, sys, zipfile, hashlib, urllib.request
from collections import Counter, defaultdict
from pathlib import Path
RAW, DASH = Path(sys.argv[1]), Path(sys.argv[2])
sys.dont_write_bytecode = True
sys.path.insert(0, str(DASH / 'scripts'))
import bio_past
from bio_names import Aliases, drugs_of

def get(url):
    f = RAW / (hashlib.md5(url.encode()).hexdigest() if url != bio_past.FDA else 'fda.zip')
    if not f.exists():
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'research-table/1.0'}), timeout=100) as r: f.write_bytes(r.read())
    return f.read_bytes()

M = DASH / 'manual' / 'bio'
load = lambda p: json.loads(Path(p).read_text(encoding='utf-8'))
cder, generic = bio_past.fda_products(get)
cber, ema = bio_past.purple_products(get), bio_past.ema_products(get)
# ClinicalTrials.gov 1~3상 원자료(대시보드가 받아 둔 것). 약 이름의 별칭과 임상 날짜를 여기서 얻는다
SLIM = RAW / 'trials_slim.json'
if not SLIM.exists():
    raw = load(DASH / '.cache' / 'bio' / 'raw.json')
    keep = ('statusModule', 'designModule', 'sponsorCollaboratorsModule', 'armsInterventionsModule')
    SLIM.write_text(json.dumps({s['protocolSection']['identificationModule']['nctId']: {k: s['protocolSection'][k] for k in keep if k in s['protocolSection']} for g, v in raw.items() if not g.startswith('verdict') for s in v}), encoding='utf-8')
    del raw
trials = load(SLIM)
aliases = Aliases(load(M / 'drug_aliases.json'))
for t in trials.values():
    for i in t.get('armsInterventionsModule', {}).get('interventions', []):
        if i.get('type') in ('DRUG', 'BIOLOGICAL', 'GENETIC', 'COMBINATION_PRODUCT'): aliases.add(i)
aliases.build()
ent = bio_past.Entities(cder + cber + ema, aliases, generic, load(M / 'past_names.json'))
MERGE = {k: v for k, v in load(Path(__file__).with_name('merge.json')).items() if k != '_'}
for k, v in MERGE.items():
    if k not in ent.items or v not in ent.items: print('합칠 항목 없음', k, '→', v); continue
    a, b = ent.items[k], ent.items[v]; b['products'] += a['products']; b['novel'] = b['novel'] or a['novel']; b['generic'] = b.get('generic') or a.get('generic')
# 신약(새 성분)이 아니어도 매출 자료가 있거나 따로 고른 약은 넣는다
EXTRA = {d['k'] for d in load(DASH / 'data' / 'bio' / 'past.json')['drugs'] if d.get('s')} | set(load(Path(__file__).with_name('extra.json')))
# 단계별로 가장 먼저 끝난 기업 시험(1차 완료일)과 첫 시험의 시작일. 1/2상은 2상, 2/3상은 3상으로 센다
PH = {('PHASE1',): '1', ('EARLY_PHASE1',): '1', ('PHASE1', 'PHASE2'): '2', ('PHASE2',): '2', ('PHASE2', 'PHASE3'): '3', ('PHASE3',): '3'}
phase = defaultdict(lambda: defaultdict(list))
for n, t in trials.items():
    ph = PH.get(tuple(t.get('designModule', {}).get('phases', [])))
    if not ph or t.get('sponsorCollaboratorsModule', {}).get('leadSponsor', {}).get('class') != 'INDUSTRY': continue
    st = t['statusModule']; pc = st.get('primaryCompletionDateStruct', {}) or {}; end = pc.get('date', '') if pc.get('type') != 'ESTIMATED' else ''
    for k in {MERGE.get(k, k) for k in ent.of_trial(drugs_of(t.get('armsInterventionsModule', {}), aliases)[0])}:
        phase[k][ph].append((end[:7], st.get('startDateStruct', {}).get('date', '')[:7], n, t.get('designModule', {}).get('enrollmentInfo', {}).get('count', 0)))
# FDA 원자료에서 투여 경로 · 제형 · 심사 구분을 다시 붙인다
z = zipfile.ZipFile(RAW / 'fda.zip'); detail = {}
for a in json.loads(z.read(z.namelist()[0]))['results']:
    if a['application_number'].startswith('ANDA'): continue
    o = [s for s in a.get('submissions', []) if s.get('submission_type') == 'ORIG' and s.get('submission_status') == 'AP' and s.get('submission_status_date')]
    if not o: continue
    f = min(o, key=lambda s: s['submission_status_date']); d = f['submission_status_date']
    for p in a.get('products', []):
        k = (bio_past.norm(bio_past.tidy_brand((p.get('brand_name') or '').strip().title(), True)), f'{d[:4]}-{d[4:6]}-{d[6:]}')
        e = detail.setdefault(k, {'no': a['application_number'], 'route': [], 'form': [], 'pri': f.get('review_priority', ''), 'cls': f.get('submission_class_code', ''), 'orphan': any(x.get('code') == 'Orphan' for x in f.get('submission_property_type', [])),
            'epc': a.get('openfda', {}).get('pharm_class_epc', []), 'st': set()})
        for x in (p.get('route') or '').split(';'): e['route'].append(x.strip()) if x.strip() and x.strip() not in e['route'] else None
        if p.get('dosage_form') and p['dosage_form'] not in e['form']: e['form'].append(p['dosage_form'])
        e['st'].add(p.get('marketing_status', ''))
out, rest = [], []
for key, e in ent.items.items():
    if key in MERGE: continue
    if not e['novel'] and key not in EXTRA: rest.append([key, min((p['date'], p['brand']) for p in e['products']), any(p['on'] for p in e['products'])]); continue
    P = []
    for p in sorted(e['products'], key=lambda p: p['date']):
        q = {k: p[k] for k in ('brand', 'ing', 'date', 'on', 'src', 'novel', 'co')}
        d = detail.get((bio_past.norm(p['brand']), p['date'])) if p.get('cder') else None
        if d: q |= {**d, 'st': sorted(d['st'])}
        elif p['src'] == 'FDA' and not p.get('cder'): q['cber'] = 1
        P.append(q)
    first = P[0]['date'][:7]; ph = {}  # 처음 허가된 날. 새 성분 표시가 없는 옛 허가도 센다
    for n, v in phase.get(key, {}).items():
        done = sorted(x for x in v if x[0] and x[0] <= first)
        if done: ph[n] = [done[0][0], done[0][2], len(done), sum(x[3] or 0 for x in done)]
    starts = sorted((x[1], x[2]) for v in phase.get(key, {}).values() for x in v if x[1] and x[1] <= first)
    out.append({'k': key, 'ing': e['ing'], 'gen': bool(e.get('generic')), 'p': P, 'ph': ph, 'start': starts[0] if starts else None})
json.dump(rest, open(RAW / 'rest.json', 'w', encoding='utf-8'), ensure_ascii=False)
json.dump(out, open(RAW / 'base.json', 'w', encoding='utf-8'), ensure_ascii=False)
src = Counter(tuple(sorted({p['src'] for p in e['p']})) for e in out)
print('성분', len(out), dict(src), '복합', sum(len(e['ing']) > 1 for e in out))
print('CBER', sum(any(p.get('cber') for p in e['p']) for e in out), 'FDA 상세 없음', sum(1 for e in out for p in e['p'] if p['src'] == 'FDA' and not p.get('cber') and 'no' not in p))
