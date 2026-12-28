# 엑시노스 · 미디어텍. 기본 사양은 ap_rows.json(ap_fetch.py 가 위키백과 표에서 만든다), 여기는 고친 값과 보탠 값.
# 캐시 · 트랜지스터 출처(2026-12-23 확인): 미디어텍 제품 페이지, 아난드텍 S9 · S10 · S21 리뷰, 테크파워업(엑시노스 2600 다이 사진), 노트북체크 · 더레지스터 보도
import json,os,re
here=os.path.dirname(os.path.abspath(__file__)); W='https://en.wikipedia.org/wiki/'; B=10**8
MT='https://www.mediatek.com/products/smartphones/mediatek-dimensity-'; SS='https://semiconductor.samsung.com/processor/mobile-processor/exynos-'
# 이름 끝 글자만 다른 변형(M · T · P · N · S, 접는 폰용 X)과 모뎀만 뺀 판은 본 제품 한 줄로 묶는다
SKIP={'MediaTek MT'+x for x in '6515 6517 6517T 6575M 6577T 6572M 6582M 6589M 6589T 6592M 6595M 6735P 6735M 6737T 6732M 6738T 6750N 6750T 6750S 6752M'.split()}|{'Dimensity '+x for x in('7300X','7400X','7450X','7550X')}
FIX={
'Exynos 2400/2400e':dict(name='Exynos 2400',boost='3.2 GHz',l3='8 MB',src=SS+'2400/',note='갤럭시 S24 일부. S24 FE의 2400e는 3.1GHz'),
'Exynos 3 Single 3110':dict(l2='512 KB',note='허밍버드(S5PC110)의 새 이름. 갤럭시 S에서는 1GHz로 돌았다(25 · 30장)'),
'Exynos 4 Dual 4210':dict(l2='1 MB',boost='1.4 GHz',note='갤럭시 S II(1.2GHz) · 첫 갤럭시 노트(1.4GHz). 엑시노스가 Samsung AP의 대표 이름이 됐다(25 · 30장)'),
'Exynos 4 Dual 4212':dict(note='갤럭시 탭 3 8.0'),'Exynos 4 Quad 4412':dict(note='갤럭시 S III · 노트 II'),'Exynos 4 Quad 4415':dict(note='갤럭시 메가 2'),
'Exynos 3 Quad 3470':dict(note='갤럭시 S5 미니'),'Exynos 5 Dual 5250':dict(note='넥서스 10 · Samsung 크롬북'),'Exynos 5 Hexa 5260':dict(note='갤럭시 노트 3 네오. 큰 코어 둘에 작은 코어 넷'),
'Exynos 5 Octa 5410':dict(note='갤럭시 S4 일부. 첫 big.LITTLE 옥타코어지만 여덟 개를 한꺼번에 쓰지 못했다(28장)'),'Exynos 5 Octa 5420':dict(note='갤럭시 노트 3 일부 · 갤럭시 탭 S'),'Exynos 5 Octa 5422':dict(note='갤럭시 S5 일부'),'Exynos 5 Octa 5430':dict(note='갤럭시 알파. Samsung 20나노'),'Exynos 5 Octa 5800':dict(note='Samsung 크롬북 2',use='PC SoC'),
'Exynos 7 Octa 5433':dict(note='갤럭시 노트 4 일부. 엑시노스의 첫 64비트 코어'),'Exynos 7 Octa 7420':dict(note='갤럭시 S6 · 노트 5. 14나노 핀펫(28장)'),
'Exynos 8 Octa 8890':dict(boost='2.6 GHz',note='갤럭시 S7 일부. 첫 자체 코어 몽구스. 큰 코어 둘까지만 쓸 때 2.6GHz(30장)'),
'Exynos 8895':dict(l2='M2 2 MB / A53 512 KB',note='갤럭시 S8 일부'),
'Exynos 9810':dict(l2='M3 512 KB ×4',l3='M3 4 MB / A55 512 KB',note='갤럭시 S9 일부. S9에서는 큰 코어 넷을 함께 쓰면 1.8GHz까지 내려간다'),
'Exynos 9820':dict(l2='M4 512 KB ×2 / A75 256 KB ×2',l3='4 MB',note='갤럭시 S10 일부. 코어를 세 묶음으로'),'Exynos 9825':dict(note='갤럭시 노트 10 일부. Samsung의 7나노 EUV'),
'Exynos 990':dict(note='갤럭시 S20 일부. 마지막 몽구스 M5. 시스템 캐시 2MB(30장)'),
'Exynos 2100':dict(l2='X1 512 KB',l3='4 MB',note='갤럭시 S21 일부. 몽구스를 접고 ARM 코어로 돌아왔다. 시스템 캐시 6MB(30장)'),
'Exynos 2200':dict(l2='X2 1 MB',src=SS+'2200/',note='갤럭시 S22 일부. AMD 설계에서 온 그래픽 엑스클립스 920, GOS 사건. 시스템 캐시 8MB(30장)'),
'Exynos 2500':dict(l3='16 MB',src=SS+'2500/',note='갤럭시 Z 플립7. 3나노 GAA. S25에서는 빠졌다(30장)'),
'Exynos 2600':dict(l2='C1-Ultra 3 MB / C1-Pro 1 MB ×3',l3='16 MB',src=SS+'2600/',note='갤럭시 S26 일부. 첫 2나노 폰 칩. 모뎀은 칩 밖. 시스템 캐시 24MB는 다이 사진 분석(30장)'),
'Exynos 3 Dual 3250':dict(note='기어 2 · 기어 S2'),'Exynos 9110':dict(note='갤럭시 워치 · 워치 액티브'),'Exynos 7 Dual 7270':dict(note='기어 S3 · 기어 스포츠'),
'Exynos 7 Quad 7578':dict(note='갤럭시 A3(2016)'),'Exynos 7 Octa 7580':dict(note='갤럭시 A5 · A7(2016)'),'Exynos 7880':dict(note='갤럭시 A5 · A7(2017)'),'Exynos 7885':dict(note='갤럭시 A8(2018)'),'Exynos 1080':dict(note='비보 X60(중국). 갤럭시가 아니라 남의 폰에 들어간 칩'),
'Exynos W1000':dict(note='갤럭시 워치 7 · 워치 울트라. 3나노'),
'MediaTek MT6575':dict(note='1GHz 싱글코어 안드로이드 칩. 모뎀을 뺀 판이 MT6515'),'MediaTek MT6577':dict(note='MT6575의 듀얼코어판'),'MediaTek MT6589':dict(note='보급형 쿼드코어. 클럭을 1.5GHz로 올린 판이 MT6589T'),
'MediaTek MT6592':dict(src='https://www.prnewswire.com/news-releases/mediatek-launches-mt6592-true-octa-core-mobile-platform-232626171.html',note='2013-11-20 발표. 여덟 코어를 한꺼번에 쓰는 "진짜 옥타코어"라고 내세웠다(28장)'),
'Helio X10':dict(note='플래그십을 노린 헬리오 X의 첫 칩(31장)'),'Helio X20':dict(note='코어 열 개를 세 묶음으로 나눴다'),'Helio X30':dict(note='마지막 헬리오 X. 10나노(31장)'),
'Helio A20':dict(bw='9.6 GB/s'),'Helio A22':dict(bw='12.8 GB/s'),'Helio A25':dict(bw='12.8 GB/s'),
'Dimensity 1000':dict(note='디멘시티의 첫 세대. 5G 모뎀을 칩 안에'),
'Dimensity 8300':dict(l3='4 MB',src=MT+'8300'),
'Dimensity 8400':dict(l2='1 MB + 512 KB ×3 + 256 KB ×4',l3='6 MB',src=MT+'8400',note='여덟 코어가 모두 같은 A725. 시스템 캐시 5MB'),
'Dimensity 9000':dict(tr=153*B,l3='8 MB',src=MT+'9000',note='첫 TSMC N4, 첫 Armv9 칩. 시스템 캐시 6MB(31장)'),
'Dimensity 9200':dict(tr=170*B,l3='8 MB',src=MT+'9200',note='시스템 캐시 6MB'),
'Dimensity 9300':dict(tr=227*B,l3='8 MB',src=MT+'9300',note='작은 코어(A5xx)를 없애고 큰 코어로만 여덟 개. 시스템 캐시 10MB'),
'Dimensity 9400':dict(tr=291*B,l2='X925 2 MB / X4 1 MB ×3 / A720 512 KB ×4',l3='12 MB',src=MT+'9400',note='미디어텍의 첫 3나노 폰 칩. 시스템 캐시 10MB'),
'Dimensity 9500':dict(tr=300*B,l2='Ultra 2 MB / Premium 1 MB ×3 / Pro 512 KB ×4',l3='16 MB',src=MT+'9500',note='미디어텍 첫 4GHz 넘는 칩. 시스템 캐시 10MB(31장)'),
'Dimensity 9500M':dict(note='9500에서 GPU 코어 하나를 줄인 판'),'Dimensity 9600M':dict(l3='16 MB',note='이름은 9600이지만 CPU 구성과 공정은 9500과 같다. 시스템 캐시 10MB'),
'Dimensity 9600 Pro':dict(tr=330*B,l2='Ultra 2 MB ×2 / Pro 1 MB ×3 / Pro 512 KB ×3',l3='16 MB',ch='4×16-bit(LPDDR6는 4×24-bit)',src=MT+'9600-pro',note='미디어텍 첫 2나노. 가장 큰 코어가 둘. 트랜지스터 수는 원문을 확인하지 못한 보도 값. 시스템 캐시 10MB(28 · 31장)'),
'Dimensity 9500s':dict(note='이름은 9500이지만 9400+와 같은 칩'),'Dimensity 9400e':dict(note='이름은 9400이지만 9300+와 같은 칩'),
'Kompanio Ultra 910':dict(l2='X925 2 MB / X4 1 MB ×3 / A720 512 KB ×4',l3='12 MB',note='크롬북용. 디멘시티 9400과 같은 CPU 구성. 시스템 캐시 10MB'),
}
# 같은 실리콘(같은 MT 번호)이라 트랜지스터 · 캐시를 물려받는 제품
SAME={'Dimensity 9000+':'Dimensity 9000','Dimensity 9200+':'Dimensity 9200','Dimensity 9300+':'Dimensity 9300','Dimensity 9400e':'Dimensity 9300','Dimensity 9400+':'Dimensity 9400','Dimensity 9500s':'Dimensity 9400','Dimensity 8350':'Dimensity 8300','Dimensity 8450':'Dimensity 8400'}
def dev(L):
    L=[x for x in L if re.search('Galaxy|Gear|Vivo|Meizu|Motorola',x)]
    L=sorted(L,key=lambda x:'Galaxy' not in x)[:2]
    for a,b in(('Samsung Galaxy ','갤럭시 '),('Samsung Gear ','기어 '),('Watch ','워치 '),('Tab ','탭 '),('Vivo ','비보 '),('Meizu ','메이주 '),('Motorola One ','모토로라 원 '),(' Prime',' 프라임'),('Folder','폴더')): L=[x.replace(a,b) for x in L]
    return ' · '.join(L)+(' 등' if len(L)>1 else '')
AP=[dict(name='MediaTek MT6573',maker='MediaTek',use='모바일 SoC',rel='2010',proc='65 nm',isa='Armv6',ct='1C/1T',comp='1× ARM11 650 MHz',boost='650 MHz',arch='ARM11',note='3G 스마트폰 칩. GPU PowerVR SGX531',src=W+'List_of_MediaTek_systems_on_chips')]
rows=json.load(open(os.path.join(here,'ap_rows.json'),encoding='utf-8')); known={r['name'] for r in rows}
assert not (set(FIX)|SKIP|set(SAME))-known,(set(FIX)|SKIP|set(SAME))-known
for r in rows:
    n=r['name']
    if n in SKIP or (n=='Exynos 4 Dual 4212' and r['use']=='웨어러블 SoC'): continue
    f=dict(FIX.get(SAME.get(n),{})); f.pop('note',None); own=FIX.get(n,{}); slc=re.search(r'시스템 캐시 \d+MB',FIX.get(SAME.get(n),{}).get('note',''))
    if n in SAME: f.pop('src',None)
    f.update(own); v={k:x for k,x in r.items() if k not in('gpu','dev','ren','cache')}; v.update({k:x for k,x in f.items() if k!='note'})
    c=re.findall(r'(\d+ [KM]B) (L\d)',r.get('cache') or '')
    for s,l in c: v[l.lower()]=s+(' I + '+s+' D' if l=='L1' else '')
    if n.startswith('Kompanio'): v['use']='모바일/태블릿 SoC' if n.endswith('T') else 'PC SoC'
    p=[own.get('note') or (r['ren'].replace('Dimensity','디멘시티')+'의 새 이름' if r.get('ren') else dev(r.get('dev',[])) or (f"{SAME[n].replace('Dimensity','디멘시티')}과 같은 칩" if n in SAME else '크롬북 · 태블릿용' if n.startswith('Kompanio') else ''))]
    if n in SAME and slc and slc[0] not in p[0]: p.append(slc[0])
    g=re.sub(r' ?"[^"]*"','',r['gpu']).replace('Mali G5','Mali-G5').replace('Arm ','')
    if g: p.append('GPU '+g)
    v['note']='. '.join(x for x in p if x); v.setdefault('src',W+('Exynos' if r['maker']=='Samsung' else 'List_of_MediaTek_systems_on_chips'))
    v['gen']={'E':'Exynos(엑시노스)','M':'MT65xx · MT67xx','H':'Helio '+n.split()[1][0]+'(헬리오)','D':'Dimensity(디멘시티)','K':'Kompanio(컴패니오)'}[n[0]]
    v['bw']=re.sub(r'(\d+\.\d\d+)',lambda m:f'{float(m[1]):.1f}',v['bw'])
    AP.append(v)
