"""메모리 표를 만든다: python scripts/specs/mem.py → src/data/specs/{dram,hbm}.json
mem_parts.json  회사가 낸 부품 번호 목록(삼성 제품 가이드 · SK하이닉스 데이터북 · 마이크론 · 난야 제품 목록)을 다이 세대마다 한 줄로 묶은 것
mem_old.json    1970~80년대 부품 번호(minuszerodegrees.net)를 계열마다 한 줄로 묶은 것
mem_src.json    부품 번호 목록 원본의 주소(웹 아카이브)
여기에 이 파일의 NOTE(공정 · 다이 면적), ANN(회사 발표), EARLY(이름이 남은 초기 제품), HBM 을 더한다. 모르는 칸은 비운다.
"""
import json,os,re,collections
here=os.path.dirname(os.path.abspath(__file__)); out=os.path.join(here,'..','..','src','data','specs')
J=lambda n: json.load(open(os.path.join(here,n),encoding='utf-8'))
SRC=J('mem_src.json'); ASOF='2026-12-29'
def cap(mb): return '' if not mb else f'{mb//1024}Gb' if mb>=1024 and mb%1024==0 else f'{mb}Mb'
def size(mb): b=mb/8; return f'{b/1024:g}GB' if b>=1024 else f'{b:g}MB'
USE={**dict.fromkeys(['SDR','DDR','DDR2','DDR3','DDR4','DDR5'],'PC · 서버'),**dict.fromkeys(['LPSDR','LPDDR','LPDDR2','LPDDR3','LPDDR4','LPDDR4X','LPDDR5','LPDDR5X','LPDDR6','Wide I/O','PSRAM'],'모바일'),
 **dict.fromkeys(['GDDR','gDDR2','GDDR3','gDDR3','GDDR4','GDDR5','GDDR5X','GDDR6','GDDR6X','GDDR7','SGRAM','VRAM'],'그래픽'),**dict.fromkeys(['RDRAM','XDR','RLDRAM 2','RLDRAM 3'],'램버스 · 네트워크'),'비동기 D램':'초기 D램'}
FAM=['비동기 D램','VRAM','SGRAM','PSRAM','SDR','DDR','DDR2','DDR3','DDR4','DDR5','LPSDR','LPDDR','LPDDR2','Wide I/O','LPDDR3','LPDDR4','LPDDR4X','LPDDR5','LPDDR5X','LPDDR6','GDDR','gDDR2','GDDR3','gDDR3','GDDR4','GDDR5','GDDR5X','GDDR6','GDDR6X','GDDR7','RDRAM','XDR','RLDRAM 2','RLDRAM 3']
MAKER=['Samsung','SK hynix','Micron','CXMT','Nanya','Winbond','Elpida','Qimonda']
TI1='https://www.techinsights.com/blog/industry-leading-ddr5-technology'; TI2='https://www.techinsights.com/blog/samsung-d1z-lpddr5-dram-euv-lithography-euvl-memory-techstream-blog'
TI3='https://www.techinsights.com/blog/memory/micron-1a-dram-technology'; HUB='https://hub.vlsi.kr/dram'; P='https://phys.org/news/'
SDW='https://en.wikipedia.org/wiki/Synchronous_dynamic_random-access_memory'; RAW='https://en.wikipedia.org/wiki/Random-access_memory'
# ---- 다이 글자까지 확인된 공정 · 면적 · 출시: (회사, 규격, Mb, 글자)
NOTE={
 ('Samsung','DDR3',1024,'F'):dict(proc='48nm',die=28.6,src='https://www.semiconductor-digest.com/?p=48'),
 ('Samsung','DDR3',2048,'D'):dict(proc='30nm급',die=35,src='https://www.semiconductor-digest.com/?p=48',note='칩웍스가 갈라 잰 값. 재는 법에 따라 32nm로도 39nm로도 읽힌다'),
 ('Samsung','DDR4',8192,'B'):dict(proc='20nm',src='https://www.anandtech.com/show/12179'),
 ('Samsung','DDR4',8192,'C'):dict(proc='1x (18nm)',rel='2016-02 양산',src='https://news.samsung.com/global/samsung-starts-mass-producing-industrys-first-10-nanometer-class-dram',note='삼성의 첫 10nm급 D램. C다이와의 짝은 테크인사이츠의 분석 목록에 이 부품 번호가 있는 것을 보고 이었다'),
 ('Samsung','DDR4',8192,'D'):dict(proc='1y',rel='2017-12 발표',src='https://www.anandtech.com/show/12179',note='발표 때 속도는 3600. 앞 세대가 C다이라는 설명을 보고 D다이로 이었다'),
 ('Samsung','DDR5',16384,'B'):dict(proc='1y',die=73.58,src=TI1),
 ('Samsung','GDDR6',16384,'M'):dict(proc='10nm급',die=225,rel='2018-01 양산',src=SDW),
 ('Samsung','gDDR3',1024,'G'):dict(die=100,rel='2010',src=SDW),
 ('SK hynix','DDR3',1024,'T'):dict(proc='54nm',rel='2009-10 양산',src='https://news.skhynix.com/en/hynix-introduces-the-second-generation-1gb-ddr3/'),
 ('SK hynix','DDR4',16384,'C'):dict(proc='1z',die=54.1,rel='2019-10 개발',src=TI3,note='면적은 테크인사이츠가 잰 1mm²당 0.296Gb에서 셈했다'),
 ('SK hynix','DDR5',16384,'M'):dict(proc='1y',die=75.21,rel='2018-11 개발',src=TI1),
 ('SK hynix','DDR5',16384,'A'):dict(proc='1a (EUV)',die=52.61,src='https://www.techinsights.com/zh-cn/node/51799'),
 ('Micron','DDR4',8192,'R'):dict(proc='1α (14nm)',die=25.41,rel='2021',src=TI3),
 ('Micron','DDR5',16384,'A'):dict(proc='1z',die=66.26,src=TI1),
}
PART={ # 다이 글자 대신 부품 번호로 확인된 것
 'K3LK7K70BM':dict(cap=16384,proc='1z',die=61.2,src=TI2,note='테크인사이츠는 이 다이에서 EUV를 쓴 자국을 찾지 못했다'),
 'K3LK4K40CM':dict(cap=12288,proc='1z (EUV)',die=43.98,src=TI2),
}
ST={'Production':'양산','MP':'양산','Available':'양산','Sampling':'시제품','Introduction':'시제품','CS':'시제품','In Development':'개발 중','Contact Sales':'문의 판매','End of Life':'단종','Obsolete':'단종','EOL':'단종','EOL Announced':'단종 예고'}
MON={m:i+1 for i,m in enumerate('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split())}
def tnum(k):
    m=re.match(r'(\d{4})(?:-Q(\d)|-(\d\d))?',k); return int(m[1])*12+(int(m[2])*3-1 if m[2] else int(m[3]) if m[3] else 6)
def avail(s):
    s=re.sub(r'[^\w\s]',' ',s.replace('’',"'")); m=re.search(r'(?:Q(\d)|(\d)Q)\s*(\d\d)\b',s)
    if m: return f'20{m[3]}-Q{m[1] or m[2]}'
    m=re.search(r'([A-Z][a-z]{2})[a-z]*\s*(\d\d)\b',s)
    return f'20{m[2]}-{MON[m[1]]:02d}' if m and m[1] in MON else None
def when(r):
    ks=sorted(r['seen'],key=tnum); a=ks[0]
    if a=='2026-12': return ''
    av=r['seen'][a]; ds=[d for d in map(avail,av) if d]
    if ds and 'Now' not in av:
        d=min(ds,key=tnum)
        if -12<=tnum(d)-tnum(a)<=18: return d+(' 예정' if tnum(d)>tnum(a) else '')
    return a+(' 시제품' if set(av)=={'CS'} else ' 이전')
def state(r):
    if r['st']:
        s=[]; [s.append(ST[x]) for x in r['st'] if ST[x] not in s]
        s.sort(key=['개발 중','시제품','양산','문의 판매','단종 예고','단종'].index)
        return '양산 · 일부 단종' if '양산' in s and '단종' in s else ' · '.join(s)
    last=max(r['seen'],key=tnum)
    if last=='2026-12': return '제품 목록에 있음'
    if 'EOL' in r['seen'][last] and 'Now' not in r['seen'][last]: return '단종'
    return '옛 자료에만 있음'
SITE={'mic_cat':'https://www.micron.com/products/memory/dram-components','nan_site':'https://www.nanya.com/en/Product/List/','hy_site':'https://product.skhynix.com/products/dram/ddr.go','sam_site':'https://semiconductor.samsung.com/dram/','sam_site_old':'https://semiconductor.samsung.com/dram/'}
HY={'2008-Q4':'hy_4q08_databook_computingmemory_2010','2009-Q1':'hy_1q09_databook_all_2010','2010-Q3':'hy_q3_10_databook_all_2010','2011':'hy_databook_all_2011','2012-Q3':'hy_databook_3q_2012_all_2012','2013-Q1':'hy_databook_2013_1q_all_2014','2014-Q2':'hy_databook_2q_2014_all_2014','2014-Q3':'hy_databook_3q_2014_all_2015','2014-Q4':'hy_databook_q4_2014_graphics_2015','2015-Q1':'hy_databook_q1_2015_consumer_2015','2015-Q3':'hy_databook_q3_2015_computing_2015'}
def where(r):
    for s in r['src']:
        if s in SITE and s!='sam_site_old': return SITE[s]
    if 'hy_book' in r['src']: return SRC[HY[sorted(r['seen'],key=tnum)[0]]]
    for s in r['src']:
        if s in SRC: return SRC[s]
    return SITE['sam_site_old']
def pack(pk):
    t=[]
    for x in pk:
        k='TSOP' if 'TSOP' in x else 'QFP' if 'QFP' in x else 'BGA' if 'BGA' in x else ''
        if k and k not in t: t.append(k)
    return ' · '.join(t)
def period(r):
    k=sorted(r['seen'],key=tnum); return k[0] if len(k)==1 else k[0]+' ~ '+k[-1]
def dies(d): return '' if not d else '다이 '+' · '.join(sorted(d,key=int))+'개' if len(d)>1 else f'다이 {d[0]}개'
ONLYBGA=[f for f in FAM if re.match(r'DDR[2-5]|LPDDR|gDDR|GDDR[3-7]|XDR',f)]  # 표준이 처음부터 BGA만 정한 규격
def inside(r,fam):
    d=r['dies']
    if r['maker']!='Samsung' or fam.startswith('LP'): return dies(d)
    if not d: return '다이 1개'
    # 삼성 목록은 겹친 부품(DDP · QDP)만 따로 표시한다. 한 겹 부품이 함께 있으면 1을 더한다
    return dies(d if len(r['parts'])==1 else ['1']+d)
R=[]
for r in J('mem_parts.json'):
    mk,fam,mb,g=r['maker'],r['fam'],r['dens'],(r['gen'] or '')
    m=re.match(r'(NT6\w\w)\W+(\w)$',g); cod=''
    if m: cod,g=m[1],m[2]
    root=r['parts'][0]; n=NOTE.get((mk,fam,mb,g),{}); pc=r.get('pkgcap') or (size(r['pd']) if r.get('pd') else '')
    # 두 벌을 겹친 부품(…30n)만 있어 다이 용량을 가를 수 없는 것
    if mk=='Samsung' and mb and all(re.search(r'^K4\w\w[EG]30[34]',p) for p in r['parts']): pc,mb,n=size(mb),None,{}
    if not mb:
        n=PART.get(root,{}); mb=n.get('cap')
        if mk=='Samsung': name=f'{mk} {fam} {root}'
        else:
            q=re.match(r'(H9\w{9}|H58G\w{5}|H58\w{6})',root)[1]; name=f'{mk} {fam} {pc} 포장 {q}'
    else: name=f'{mk} {fam} {cap(mb)} {g}다이'+(f' ({cod})' if cod else '')
    v=dict(name=name,maker=mk,fam=fam,use=USE[fam],cap=cap(mb),gen=g,org=' · '.join(sorted(r['org'],key=lambda x:int(x[1:]))),sp=r['sp'] or '',v=' · '.join(x.replace(',','V · ').replace('VV','V') for x in r['volt']),rel=n.get('rel') or when(r),proc=n.get('proc',''),die=n.get('die',''),
      st=state(r),pt=pack(r['pkg']) or ('BGA' if fam in ONLYBGA else ''),pk=' · '.join(r['pkg']),pi=inside(r,fam),pc=pc,parts=', '.join(r['parts']),seen=period(r),basis=r['basis'],note=n.get('note',''),src=n.get('src') or where(r),_mb=mb or r.get('pd') or 0)
    if v['name']=='SK hynix GDDR7 16Gb M다이': v['sp']=''; v['note']='회사 제품 찾기에는 속도가 DDR 8.0GHz로 적혀 있다. 핀당 속도로 바꾸는 셈을 확인하지 못해 비웠다'
    if cod in('NT6AP','NT6AT'): v['note']=(v['note']+' 부품 번호가 '+cod+'로 시작하는 계열').strip()
    R.append(v)
# 삼성 LPDDR4 16Gb B다이 줄의 K4F6E304HB는 두 벌을 겹친 부품이라 뺀다
for v in R:
    if v['name']=='Samsung LPDDR4 16Gb B다이': v['parts']=v['parts'].replace('K4F6E304HB, ',''); v['note']='K4F6E304HB(16Gb 포장)는 8Gb 다이 두 장짜리로 보여 이 줄에서 뺐다'
# ---- 분해 분석에만 나온 다이
def add(maker,fam,mb,tag,rel='',sp='',proc='',die='',parts='',basis='회사 발표',note='',src='',st='',g='',pk='',v='',pi='',org='',acc=''):
    R.append(dict(name=f'{maker} {fam} {cap(mb)} {tag}'.replace('  ',' ').strip(),maker=maker,fam=fam,use=USE[fam],cap=cap(mb),gen=g,rel=rel,sp=sp,proc=proc,die=die,parts=parts,basis=basis,note=note,src=src,st=st,pk=pk,pt=pack([pk]) or ('BGA' if fam in ONLYBGA else ''),v=v,pi=pi,org=org,acc=acc,_mb=mb or 0))
A='분해 분석'; S='Samsung'; H='SK hynix'; M='Micron'; E='Elpida'; Q='Qimonda'; C='CXMT'; W='Winbond'
add(S,'LPDDR5',8192,'E다이 (1y)',proc='1y',die=39.12,parts='K3LK3K30EM',basis=A,g='E',src=TI2)
add(S,'LPDDR5',12288,'B다이 (1y)',rel='2019',proc='1y',die=53.53,parts='K3LK4K40BM',basis=A,g='B',src=TI2)
add(S,'DDR5',16384,'12nm급',proc='1b (12nm급, EUV)',die=48.9,basis=A,note='6.46 × 7.57mm. 다이 글자는 확인하지 못했다',src='https://www.tomshardware.com/pc-components/dram/china-made-ddr5-memory-chips-are-nearly-40-percent-larger-than-samsungs-ddr5-due-to-less-advanced-chipmaking-technology')
add(H,'DDR5',16384,'B다이',proc='1b',parts='H5CG48BHBD',basis=A,g='B',src='https://techinsights.com/ko/node/58314')
add(H,'DDR5',16384,'C다이',rel='2024-08 개발',proc='1c',parts='H5CG4XCX',basis=A,g='C',note='1c 공정을 처음 쓴 D램',src='https://techinsights.com/ko/node/61643')
add(M,'LPDDR4X',16384,'A다이',proc='1z',die=68.34,parts='MT53E1G32D2NP-046 WT:A',basis=A,g='A',src=TI2)
# ---- 회사 발표: 다이 글자를 밝히지 않아 위의 줄과 겹칠 수 있다
X=lambda *a,**k: add(*a,**k)
X(S,'DDR',512,'90nm','2004-09 양산',proc='90nm',src=P+'2004-09-industry-mass-production-dram-90nm.html')
X(S,'DDR2',1024,'80nm','2006-08 양산',proc='80nm',src=P+'2006-08-samsung-mass-produce-1gb-ddr2-memory.html')
X(S,'DDR2',1024,'60nm급','2007-03 양산',proc='60nm급',src=P+'2007-03-samsung-world-60nm-dram-mass-production.html')
X(S,'DDR3',2048,'20nm급','2011',proc='20nm급',src=HUB); X(S,'DDR3',4096,'20nm','2014',proc='20nm',src=HUB)
X(S,'LPDDR4',8192,'20nm','2014',proc='20nm',src=HUB); X(S,'GDDR5',8192,'20nm','2015',proc='20nm',src=HUB)
X(S,'LPDDR4X',16384,'1x','2016',proc='1x',src=HUB); X(S,'LPDDR4X',16384,'1y','2019',proc='1y',src=HUB); X(S,'DDR4',8192,'1z','2019',proc='1z',src=HUB)
X(S,'LPDDR5',16384,'1z EUV','2020',6400,'1z (EUV)',src='https://news.samsung.com/us/16gb-lpddr5-dram-largest-semiconductor')
X(S,'DDR5',16384,'14nm','2021-10 양산',proc='1a (14nm, EUV 5층)',src='https://www.asiae.co.kr/en/article/2021101210103759978'); X(S,'LPDDR5X',16384,'14nm','2021',proc='1a (14nm)',src=HUB)
X(S,'DDR5',32768,'1b','2023',proc='1b (12nm급)',src='https://doi.org/10.1109/ISSCC49657.2024.10454327'); X(S,'GDDR7',16384,'첫 제품','2023',src=HUB); X(S,'GDDR7',24576,'1b','2024-10 개발',40000,'1b',note='전력 조건이 좋으면 42.5Gbps까지라고 밝혔다',src=HUB)
X(S,'LPDDR6',None,'첫 제품','2026-01 발표',proc='1b (12nm급)',note='속도와 용량은 확인하지 못했다')
X(H,'DDR3',1024,'44nm','2009-02 개발',2133,'44nm',src='https://news.skhynix.co.kr/?p=10655'); X(H,'DDR3',2048,'40nm급','2009-11 양산',proc='40nm급',src='https://www.digitimes.com/news/a20091120PR200.html')
X(H,'LPDDR',2048,'54nm','2008-12 개발',400,'54nm',src='https://news.skhynix.com/en/hynix-semiconductor-developed-the-worlds-first-2gb-mobile-dram/')
X(H,'DDR4',8192,'1y','2018-11 개발',3200,'1y'); X(H,'DDR5',24576,'첫 제품','2021',proc='1a (EUV)',src=HUB); X(H,'LPDDR6',16384,'1c','2026 하반기 예정',proc='1c',note='실제로 양산을 시작했는지는 확인하지 못했다',src='https://www.techpowerup.com/351135/sk-hynix-lpddr6-enters-mass-production-in-second-half-of-2026')
X(M,'DDR4',16384,'1z','2019-08 양산',proc='1z',die=64.8,note='면적은 테크인사이츠가 잰 1mm²당 0.247Gb에서 셈했다',src=TI3); X(M,'DDR4',16384,'1α','2021',proc='1α',src=HUB); X(M,'LPDDR5X',16384,'1β','2022',8500,'1β',src='https://www.tomshardware.com/news/micron-unveils-1beta-dram-process-node-and-lpddr5x-8500-drams')
X(M,'DDR5',16384,'1β','2023-10',7200,'1β',src='https://www.techpowerup.com/314565/micron-delivers-high-speed-7-200-mt-s-ddr5-memory-using-1-technology')
X(M,'DDR5',16384,'1γ','2025 시제품',9200,'1γ (EUV)',parts='다이 표시 Y62E',src='https://techinsights.com/ko/node/61812'); X(M,'GDDR7',16384,'1β','2024',proc='1β',src=HUB)
X(M,'GDDR5X',8192,'MT58K256M32JA','2016-03',proc='20nm',die=140,parts='MT58K256M32JA',src=SDW); X(M,'GDDR6X',8192,'1y','2020',proc='1y',src=HUB,note='엔비디아와 함께 만든 규격'); X(M,'GDDR6X',16384,'첫 제품','2022',src=HUB)
X(E,'DDR2',512,'90nm','2005-04',667,'90nm',69.9,src=P+'2005-04-elpida-production-ddr2-sdram-nm.html'); X(E,'DDR2',2048,'80nm','2005-06 개발',proc='80nm',src=P+'2005-06-elpida-memory-gigabit-ddr2-sdram.html')
X(E,'DDR3',None,'50nm','2008-11 개발',proc='50nm',note='용량은 밝히지 않았고 다이가 40mm²보다 작다고 했다',src=P+'2008-11-elpida-50nm-ddr3-sdram.html')
X(E,'DDR3',1024,'A다이',parts='EDJ1108BABG',basis='데이터시트',g='A',pk='FBGA'); X(E,'DDR3',1024,'F다이','2010-07 이전',parts='EDJ1104BFBG, EDJ1108BFBG',basis='데이터시트',g='F',pk='FBGA'); X(E,'DDR3',2048,'D다이','2012-12 이전',parts='EDJ2104BDBG, EDJ2108BDBG',basis='데이터시트',g='D',pk='FBGA')
X(E,'DDR3',2048,'40nm','2009-12 양산',proc='40nm',src=P+'2009-12-elpida-mass-production-40nm-gigabit.pdf'); X(E,'DDR3',2048,'30nm','2010-09 개발',proc='30nm',src=P+'2010-09-elpida-industry-smallest-30nm-gigabit.html'); X(E,'DDR3',2048,'25nm','2011',proc='25nm',src='https://en.wikipedia.org/wiki/Elpida_Memory')
X(E,'LPDDR',2048,'50nm','2008-12 개발',proc='50nm',src=P+'2008-12-elpida-50nm-gigabit-mobile-ram.html'); X(E,'LPDDR2',2048,'50nm','2009-09 개발',proc='50nm',src=P+'2009-09-elpida-unveils-industry-gigabit-ddr2.html'); X(E,'LPDDR2',2048,'40nm','2010-07 개발',proc='40nm',src=P+'2010-07-elpida-smallest-gigabit-ddr2-mobile.html'); X(E,'LPDDR2',4096,'30nm','2011-04',1066,'30nm',src=P+'2011-04-elpida-gigabit-ddr2-mobile-ram.html')
X(E,'Wide I/O',4096,'30nm','2011 시제품',200,'30nm',org='x512',note='데이터 선을 512가닥으로 늘리고 천천히 돌린다. HBM과 생각이 같다',src=P+'2011-11-elpida-next-generation-mobile-dram-product.html'); X(E,'LPDDR3',4096,'30nm','2011 시제품',proc='30nm',src=P+'2011-11-elpida-next-generation-mobile-dram-product.html')
X(E,'XDR',512,'70nm','2007-12 시제품',4800,'70nm',parts='EDX5116ADSE',pk='FBGA 104',src='https://www.rambus.com/?p=12178'); X(E,'XDR',1024,'65nm','2009-01 개발',proc='65nm',v='1.5V',org='x32',src=P+'2009-01-elpida-industry-x32-bit-gigabit-xdr.html')
X(E,'GDDR5',2048,'A다이','2010-06 개발',6000,'50nm',parts='EDW2032BABG',g='A',pk='FBGA 170',src=P+'2010-06-elpida-gigabit-gddr5.html'); X(E,'GDDR5',2048,'B다이','2011-12 이전',parts='EDW2032BBBG',basis='데이터시트',g='B',pk='FBGA')
X(Q,'DDR2',512,'75nm','2006-09',proc='75nm',note='난야와 함께 개발'); X(Q,'DDR2',512,'HYB18TC512160BF',parts='HYB18TC512160BF',basis='데이터시트',g='B',pk='FBGA'); X(Q,'GDDR3',1024,'HYB18H1G321AF',parts='HYB18H1G321AF',basis='데이터시트',g='A',pk='FBGA'); X(Q,'GDDR5',512,'첫 시제품','2007-11 시제품',src='https://betanews.com/article/new-qimonda-gddr5-memory-promises-3x-performance-of-gddr3/'); X(Q,'XDR',512,'시제품','2008 시제품')
CX='https://cxmt.com/en/product.html'; CXL='https://www.trendforce.com/news/2025/10/29/news-cxmt-confirms-lpddr5x-mass-production-began-in-may-high-speed-variant-under-customer-trials/'
X(C,'DDR4',8192,'A다이',parts='CXDQ3A8AM',basis='데이터시트',g='A',org='x8',pk='FBGA 78',note='테크인사이츠가 확인한 CXMT의 첫 DDR4 다이'); X(C,'DDR4',8192,'B다이','2021-10 이전',parts='CXDQ3BFAM',basis='데이터시트',g='B',org='x16',pk='FBGA 96',src='https://www.lcsc.com/product-detail/DDR-SDRAM_CXMT-CXDQ3BFAM-IJ-A_C20598567.html')
X(C,'LPDDR4X',None,'CXDB4CBAM',parts='CXDB4CBAM',basis='데이터시트'); X(C,'LPDDR4X',None,'CXDB5CBAM',parts='CXDB5CBAM',basis='데이터시트'); X(C,'LPDDR4X',None,'CXDBCCCDM',parts='CXDBCCCDM',basis='데이터시트'); R[-1]['pc']=''; R[-2]['pc']='4GB'; R[-3]['pc']='2GB'
X(C,'DDR5',16384,'G4','2024',8000,'16nm (G4)',66.99,note='같은 용량의 삼성 12nm급 다이보다 37% 크다',src='https://www.tomshardware.com/pc-components/dram/china-made-ddr5-memory-chips-are-nearly-40-percent-larger-than-samsungs-ddr5-due-to-less-advanced-chipmaking-technology'); X(C,'DDR5',24576,'',sp=8000,src=CX)
X(C,'LPDDR5',12288,'','2023-11 발표',6400,src='https://www.tomshardware.com/pc-components/ssds/cxmt-unveils-chinas-first-homegrown-low-power-memory-new-lpddr5-6400-adopted-by-chinese-smartphone-makers-xiaomi-and-transsion'); X(C,'LPDDR5X',12288,'','2025-05 양산',10667,note='양산 속도는 8533 · 9600, 10667은 시제품이라고 보도됐다',src=CXL); X(C,'LPDDR5X',16384,'','2025-05 양산',10667,src=CXL); X(C,'LPDDR6',None,'',sp=12800,src=CX)
WN='https://www.winbond.com/hq/product/dram/?__locale=en'
for f,ds in dict(SDR=[64,128,256],DDR=[64,128,256],DDR2=[128,256,512,1024,2048],DDR3=[1024,2048,4096,8192],DDR4=[4096,16384],LPDDR4=[2048,4096,8192,16384]).items():
    for mb in ds: X(W,f,mb,'','2026-11 발표' if (f,mb) in(('DDR4',16384),('LPDDR4',8192),('LPDDR4',16384)) else '',proc='16nm' if mb==16384 or (f,mb)==('LPDDR4',8192) else '',basis='제품 묶음',src=WN,note='회사 사이트에는 용량별로만 올라 있어 부품 번호와 다이 세대는 확인하지 못했다')
# ---- 이름이 남은 초기 제품
def early(maker,part,kb,fam,rel,proc='',die='',note='',src=RAW,parts=None,sp=''):
    R.append(dict(name=f'{maker} {part}',maker=maker,fam=fam,use=USE[fam],cap=f'{kb}Kb' if kb<1024 else f'{kb//1024}Mb',rel=rel,proc=proc,die=die,parts=parts or part,basis='연표',note=note,src=src,sp=sp,_mb=kb/1024))
early('Intel','1102',1,'비동기 D램','1970',note='허니웰과 함께 만든 칩'); early('Intel','1103',1,'비동기 D램','1970-10','8µm',10,'널리 팔린 첫 D램. 자기 코어를 밀어냈다'); early('NEC','μPD403',1,'비동기 D램','1971'); early('Intel','2107',4,'비동기 D램','1972'); early('Mostek','MK4096',4,'비동기 D램','1973',note='주소를 두 번에 나눠 보내 핀을 줄였다'); early('Intel','2116',16,'비동기 D램','1975')
early('Mostek','MK4816',16,'PSRAM','1979',note='새로고침을 칩이 스스로 해서 겉으로는 S램처럼 보이는 D램'); early('TI','TMS4161',64,'VRAM','1984',note='화면으로 내보내는 문이 따로 달린 첫 비디오 메모리'); early('NEC','μPD41264',256,'VRAM','1985-01')
early('Hitachi','HM5283206',8192,'SGRAM','1994-11','350nm',58,src=SDW); early('NEC','μPD481850',8192,'SGRAM','1994-12',src=SDW); early('NEC','μPD4811650',16384,'SGRAM','1997','350nm',src=SDW); early('Samsung','KM4132G112',32768,'SGRAM','1999',src=SDW); early('Toshiba','TC51W3216XB',32768,'PSRAM','2001-06'); early('Samsung','GDDR 256Mb F다이',262144,'GDDR','2005-03',die=77,parts='K4D553238F',src=SDW)
early('Samsung','SDR 16Mb 첫 제품',16384,'SDR','1992',note='SDR SDRAM의 첫 제품. 부품 번호는 KM48SL2000으로 알려져 있다',parts='KM48SL2000',src=SDW); early('Samsung','DDR 64Mb 첫 제품',65536,'DDR','1998-06',parts='',src=SDW)
# ---- 1970~80년대 부품 번호
FIX={'MM5290J':'MM5290','MK4128N':'MK4128'}; OLD=collections.OrderedDict()
for r in J('mem_old.json'):
    if r['root'] in('ZA1250NL','8493286'): continue  # 무엇인지 확인하지 못했다
    k=(r['maker'],FIX.get(r['root'],r['root'].replace('MM5290N','MM5290')))
    if k in OLD: o=OLD[k]; o['ns']=sorted(set(o['ns']+r['ns'])); o['parts']+=r['parts']
    else: OLD[k]=dict(r)
WAS={'SK hynix':'당시 이름은 현대전자','LG(금성)':'당시 이름은 금성반도체. D램 사업은 1999년 현대전자로 넘어갔다'}
for (mk,root),r in OLD.items():
    ns=[str(n) for n in sorted(set(r['ns']))]; two=r['dies']==2
    R.append(dict(name=f'{mk} {root}',maker=mk,fam='비동기 D램',use='초기 D램',cap=f"{r['kb']//r['dies']}Kb",pc='' if not two else f"{r['kb']//8}KB",org='x1',acc=(ns[0]+' ~ '+ns[-1] if len(ns)>1 else ns[0])+'ns' if ns else '',proc=' · '.join(t for t in r['tech'] if t!='?'),pt='DIP',pk='DIP' if two else 'DIP 16',pi='칩 2개를 겹치거나 붙임' if two else '다이 1개',
      parts=', '.join(r['parts']),basis='수집 목록',st='옛 자료에만 있음',src='https://minuszerodegrees.net/memory/'+r['page'],note=WAS.get(mk,''),_mb=r['kb']/r['dies']/1024))
# ---- 실물 사진에서 확인한 포장
SEEN={'Samsung KM4132G112':dict(pt='QFP',pk='QFP'),'Intel 1103':dict(pt='DIP',pk='DIP 18'),'Vitelic V53C256':dict(pt='DIP · LCC',pk='DIP 16 · PLCC 18',plus='V53C256J80L')}
for v in R:
    if v['name'] in SEEN:
        s=SEEN.pop(v['name']); v['pt'],v['pk']=s['pt'],s['pk']
        if 'plus' in s: v['parts']+=', '+s['plus']
assert not SEEN,SEEN
# ---- 순서: 회사 → 규격 → 용량 → 때
vint=[m for m,_ in collections.Counter(v['maker'] for v in R).most_common() if m not in MAKER]
def yr(v): m=re.match(r'\d{4}',v.get('rel') or ''); return int(m[0]) if m else 9999
R.sort(key=lambda v:((MAKER+sorted(vint,key=str)).index(v['maker']),FAM.index(v['fam']),v['_mb'],yr(v),v.get('gen',''),v['name']))
names=collections.Counter(v['name'] for v in R); assert max(names.values())==1,[k for k,n in names.items() if n>1]
def dump(n,cols,views,rows,ui):
    ids=[c[0] for c in cols]
    for v in rows:
        for k in v: assert k in ids or k=='_mb',k
    json.dump(dict(columns=[dict(id=c[0],label=c[1],type=c[2],w=c[3]) for c in cols],views=views,rows=[[[v.get(i,'') if v.get(i) is not None else '' for i in ids],0,[]] for v in rows],asOf=ASOF,ui=ui),open(os.path.join(out,n+'.json'),'w',encoding='utf-8',newline='\n'),ensure_ascii=False,separators=(',',':'))
    print(n,len(rows),'행',collections.Counter(v['maker'] for v in rows).most_common(9)); print('  채운 칸',{c:sum(1 for v in rows if v.get(c) not in('',None)) for c in ids})
C1=[('name','제품','s',210),('maker','만든 곳','s',84),('fam','종류','s',90),('use','쓰는 곳','s',100),('cap','다이 용량','x',84),('gen','다이 세대','s',70),('rel','나온 때','d',110),('sp','핀 속도 (Mbps)','n',90),('acc','접근 시간','n',100),('v','전압','s',100),('proc','공정','s',110),('die','다이 면적','m',84),
 ('st','상태','s',110),('pt','패키지','k',90),('pk','패키지 이름 · 핀 수','s',150),('pi','안쪽 구성','s',130),('pc','포장 용량','b',84),('org','데이터 폭','s',90),('parts','부품 번호','s',240),('seen','실린 자료의 때','s',130),('basis','근거','s',110),('note','메모','s',240),('src','출처','u',150)]
V1=[dict(id='main',label='한눈에',cols='name maker fam cap rel sp v proc die pt st'.split()),dict(id='pack',label='패키지',cols='name pt pk pi pc org maker fam cap'.split()),dict(id='num',label='부품 번호와 근거',cols='name parts gen seen st basis note src'.split()),dict(id='old',label='초기 D램',cols='name maker fam cap acc rel proc pt pi parts'.split())]
dump('dram',C1,V1,R,dict(home='',first='회사 → 종류 → 용량',find='이름 · 부품 번호 · 메모 찾기',filters=[['maker','만든 곳'],['fam','종류'],['cap','다이 용량'],['pt','패키지']]))
# ==== HBM
HB=[]
def h(name,maker,g,gb,hi,die,rel,sp,bw,parts='',proc='',base='',bond='',st='',note='',src='',area='',basis='회사 발표'):
    HB.append(dict(name=name,maker=maker,gen=g,cap=f'{gb}GB' if gb else '',hi=f'{hi}단' if hi else '',dcap=die,rel=rel,sp=sp,bw=bw,io=2048 if g.startswith('HBM4') else 1024,proc=proc,base=base,bond=bond,pt='3D 적층',pi=f'D램 다이 {hi}장 + 베이스 다이 1장' if hi else '',die=area,st=st,parts=parts,basis=basis,note=note,src=src))
exec(open(os.path.join(here,'mem_hbm.py'),encoding='utf-8').read())
C2=[('name','제품','s',210),('maker','만든 곳','s',84),('gen','세대','s',80),('cap','용량','b',74),('hi','D램 층수','q',74),('dcap','다이 용량','x',84),('rel','나온 때','d',110),('sp','핀 속도 (Gbps)','q',84),('bw','대역폭','g',90),('io','데이터 선','n',80),('proc','D램 공정','s',100),('base','베이스 다이','s',120),('bond','쌓는 방법','s',130),('die','D램 다이 면적','m',90),('st','상태','s',100),('pt','패키지','k',80),('pi','안쪽 구성','s',180),('parts','부품 번호','s',220),('basis','근거','s',100),('note','메모','s',260),('src','출처','u',150)]
V2=[dict(id='main',label='한눈에',cols='name maker gen rel cap hi sp bw proc bond st'.split()),dict(id='pack',label='쌓기와 패키지',cols='name gen hi dcap pi bond base proc die io'.split()),dict(id='num',label='부품 번호와 근거',cols='name parts st basis note src'.split())]
dump('hbm',C2,V2,HB,dict(home='',first='회사 → 세대',find='이름 · 부품 번호 · 메모 찾기',filters=[['maker','만든 곳'],['gen','세대'],['hi','D램 층수']]))
