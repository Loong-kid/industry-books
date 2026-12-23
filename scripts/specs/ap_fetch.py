"""엑시노스 · 미디어텍 목록을 위키백과 표에서 읽어 ap_rows.json 으로 적는다. 사람이 고친 값은 ap_add.py 에 따로 둔다.
쓰는 법: python scripts/specs/ap_fetch.py <Exynos.html> <List_of_MediaTek_systems_on_chips.html>
  (html 은 https://en.wikipedia.org/w/index.php?title=…&action=render 로 받은 것)
"""
import sys,re,os,json
from lxml import html
here=os.path.dirname(os.path.abspath(__file__))
sp=lambda s:re.sub(r'\s+',' ',s.replace('\xa0',' ').replace('\u200b','')).strip()
def tables(path):
    t=html.fromstring(open(path,encoding='utf-8').read())
    for x in t.xpath('//sup[contains(@class,"reference") or contains(@class,"noprint")]|//style'): x.drop_tree()
    for b in t.xpath('//br'): b.tail=' / '+(b.tail or '')
    head=''
    for e in t.iter('h2','h3','table'):
        if e.tag!='table': head=sp(e.text_content()); continue
        if 'wikitable' not in (e.get('class') or ''): continue
        G={}
        for i,tr in enumerate(e.xpath('./tbody/tr|./tr')):
            j=0
            for c in tr.xpath('./td|./th'):
                while (i,j) in G: j+=1
                rs,cs=[int(re.match(r'\d+',c.get(k) or '1')[0]) for k in('rowspan','colspan')]
                for a in range(rs):
                    for b in range(cs): G[i+a,j+b]=(sp(c.text_content()),[sp(x.text_content()) for x in c.xpath('.//li[not(.//li)]')])
                j+=cs
        n,m=max(i for i,_ in G)+1,max(j for _,j in G)+1
        yield head,[[G.get((i,j),('',[])) for j in range(m)] for i in range(n)]
def rel(s):
    m=re.search(r'Q(\d) (\d{4})',s)
    return f'{m[2]}-Q{m[1]}' if m else (re.search(r'\d{4}',s) or [''])[0]
def cores(s):
    """'1 + 3 + 4 cores (2.9 GHz Cortex-X1 + …)' · '4× Cortex-A53 @ 2.0 GHz / …' · '1.3 GHz Quad-core / ARM Cortex-A7' → [(개수, 코어, 'GHz')]"""
    s=re.sub(r'\bARM? |\bArm ','',s).replace('"','').replace('up to ','')
    W=dict(Single=1,single=1,Dual=2,Quad=4,quad=4,Hexa=6,Octa=8,octa=8)
    if re.search(r'\d ?[×x] ',s): return [(int(a),sp(b),c) for a,b,c in re.findall(r'(\d+) ?[×x] ([A-Za-z0-9\- ]+?) @ ([\d./?]+) GHz',s)]
    r=re.findall(r'([\d.–\-]+) GHz (\w+)-core / (Cortex-A\d+)',s)
    if r: return [(W[b],c,a) for a,b,c in r]
    m=re.match(r'([\d+ ]+) ?cores? \((.+?)\)',s)
    if m:
        n=[int(x) for x in m[1].split('+')]; p=[re.match(r'([\d./]+) GHz,? ?(?:[\d.]+ GHz in dual-core load, )?(.+)',sp(x)) for x in m[2].split(' + ')]
        assert len(n)==len(p) and all(p),s
        return [(k,sp(x[2]),x[1]) for k,x in zip(n,p)]
    return [(int(a),c,b) for a,b,c in re.findall(r'(\d+) cores? (?:/ )?([\d.]+) GHz (Cortex-A\d+)',s)]
top=lambda s:max(float(x) for x in re.findall(r'\d+\.?\d*',s))
def cpu(s):
    c=cores(s); assert c,s; big=max(top(x[2]) for x in c if '?' not in x[2]); n=sum(x[0] for x in c)
    seen=list(dict.fromkeys(x[1] for x in c))
    return dict(ct=f'{n}C/{n}T',comp=' + '.join(f'{k}× {a}'+('' if '?' in g else f' {g} GHz') for k,a,g in c),boost=f'{big:g} GHz',arch=' + '.join(seen))
def isa(s): m=re.search(r'v(\d+(?:\.\d)?)(-?A)?',s.replace(' ','')); return 'Armv'+m[1]+'-A'
def mem(s):
    s=s.replace('LPDDR2/3','LPDDR2/LPDDR3')
    b=[float(x) for x in re.findall(r'\(([\d.]+) ?GB/s',s)]; f=[int(x) for x in re.findall(r'(\d{3,4}) MHz',s)]; mt=[int(x) for x in re.findall(r'(\d{4}) MT/s',s)]
    return dict(bw=f'{max(b):g} GB/s' if b else '',ms=f'{max(f)} MHz' if f else f'{max(mt)} MT/s' if mt else '')
kinds=lambda s:' / '.join(dict.fromkeys(x.upper() if x!='LPDDR3e' else x for x in re.findall(r'LPDDR\dX?|LPDDR3e|LPDDR(?!\d)|(?<!P)DDR\d',s)))
clean=lambda s:sp(re.sub(r'\([^()]*\)','',s)).strip(' /')
out=[]
for h,g in tables(sys.argv[1]):
    if g[0][0][0]!='SoC' or 'modem' in h.lower() or 'IoT' in h: continue
    for r in g[2:]:
        v=[x[0] for x in r]
        if len(v)<16 or not v[4] or not v[14].strip() or not re.search(r'\d{4}',v[14]): print('건너뜀',v[0]); continue
        if 'Lite' in v[5]: continue
        nm=clean(v[0]); d=re.match(r'[\d.]+',v[2]); p=re.match(r'(\d+) nm \(Samsung ?(.*?)\)',v[1]); node=re.sub(r'^\d+ nm ?','',p[2])
        o=dict(name=nm,maker='Samsung',use='웨어러블 SoC' if 'Wear' in h else '모바일 SoC',rel=rel(v[14]),isa=isa(v[3]),proc=f'Samsung {p[1]} nm'+(f' {node}' if node else ''),die=float(d[0]) if d else '',mt=kinds(v[8]),gpu=clean(v[5]),dev=[clean(x) for x in r[15][1]][:6] or [v[15][:60]],**cpu(v[4]))
        o.update(mem(v[10])); c=re.search(r'\((\d×\d+-bit)\)',v[9]); o['ch']=c[1] if c else re.match(r'[\d\-bit]*',v[9])[0]; out.append(o)
for h,g in tables(sys.argv[2]):
    if not re.search(r'Helio|Dimensity|ARMv[678]|Kompanio',h): continue
    H=[x[0] for x in g[0]]; at=lambda *k:next((i for i,x in enumerate(H) if any(x.startswith(y) for y in k)),None)
    for r in g[1:]:
        v=[x[0] for x in r]; F=lambda *k:(v[at(*k)] if at(*k) is not None else '')
        nm=v[0]; s=F('CPU (Core')
        if not cores(s): print('건너뜀',nm); continue
        fab=F('Fab'); p=re.match(r'(\d+) nm',fab); t=re.search(r'(?:TSMC ?/? ?)(N?\w+\+?)\)',fab)
        d=re.match(r'[\d.]+',F('Die')) if at('Die') else None
        mm=F('Memory'); n=re.sub(r' (?:/ )?\(.*','',nm.split(' / ')[0]).strip(); ren=re.search(r'\((Dimensity \d+)(?: / | )renamed',nm)
        o=dict(name=('' if re.match('Helio|Dim|Komp',n) else 'MediaTek ')+n,maker='MediaTek',use='모바일 SoC',rel=rel(F('Released')),isa=isa(F('CPU ISA','CPU (ISA)')),proc=(('TSMC ' if 'TSMC' in fab else '')+(p[1]+' nm' if p else '')+(' '+t[1] if t and not t[1].isdigit() else '')).strip(),die=float(d[0]) if d else '',mt=kinds(mm.replace('LPDDR2/3','LPDDR2/LPDDR3')),gpu=clean(F('GPU').split('@')[0].split(' / ')[0]),ren=ren[1] if ren else '',cache=F('CPU cache'),**cpu(s))
        o.update(mem(mm)); w=re.search(r'(single|dual|quad)-channel (\d+)-bit',mm); o['ch']=f"{dict(single=1,dual=2,quad=4)[w[1]]}×{w[2]}-bit" if w else ''; out.append(o)
json.dump(out,open(os.path.join(here,'ap_rows.json'),'w',encoding='utf-8',newline='\n'),ensure_ascii=False,indent=0)
print(len(out),'행')
