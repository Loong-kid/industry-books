"""대시보드(industry-dashboard)의 CPU · GPU · AI 가속기 표를 가져와 이 책이 보탠 값과 합친다.
쓰는 법: python scripts/specs/build.py [대시보드 폴더]   → src/data/specs/{cpu,gpu,gpuai}.json
"""
import json,sys,os,re
sys.path.insert(0,os.path.dirname(__file__))
from cpu_add import DIE,NEW,POWER_FIX
from ap_add import AP
from gpu_add import GNEW,GFILL,ANEW,AFILL
import packages
here=os.path.dirname(os.path.abspath(__file__)); out=os.path.join(here,'..','..','src','data','specs')
dash=sys.argv[1] if len(sys.argv)>1 else os.path.expanduser('~/Desktop/코딩/industry-dashboard')
J=lambda n: json.load(open(os.path.join(dash,'data','semicon',n+'.json'),encoding='utf-8'))
def save(n,cols,views,rows,asof):
    for r in rows: {'cpu':packages.cpu,'gpu':packages.gpu,'gpuai':packages.ai}[n](r[0])  # 패키지 타입 · 안쪽 구성
    ids=[c[0] for c in cols]; R=[]
    for v,add,filled in rows:
        a=[v.get(i,'') if v.get(i) not in(None,) else '' for i in ids]
        for k in range(len(a)):
            if isinstance(a[k],float) and a[k]==int(a[k]): a[k]=int(a[k])
        R.append([a,1 if add else 0,[ids.index(f) for f in filled if f in ids and v.get(f) not in(None,'')]])
    json.dump(dict(columns=[dict(id=c[0],label=c[1],type=c[2],w=c[3]) for c in cols],views=views,rows=R,asOf=asof),open(os.path.join(out,n+'.json'),'w',encoding='utf-8',newline='\n'),ensure_ascii=False,separators=(',',':'))
    print(n,len(R),'행, 보탠 제품',sum(r[1] for r in R),', 채운 칸',sum(len(r[2]) for r in R if not r[1]))
clean=lambda s:'' if s in('-','—','x') else re.sub(r'\s+',' ',s or '').strip()
# ---- CPU
C=[('name','CPU','s',170),('maker','만든 곳','s',84),('use','용도','s',110),('rel','출시','d',100),('gen','세대','s',130),('arch','설계 · 코드명','s',150),('proc','공정','n',120),('ct','코어/스레드','n',90),('comp','코어 구성','s',170),('base','기본 클럭','c',90),('boost','최대 클럭','c',96),('isa','명령어 집합','s',110),('tr','트랜지스터','t',96),('die','다이 면적','m',84),('tdp','전력','n',110),('price','출시가','p',86),('l1','L1 캐시','s',150),('l2','L2 캐시','b',130),('l3','L3 캐시','b',130),('mt','메모리','s',110),('ms','메모리 속도','s',120),('bw','메모리 대역폭','g',104),('mm','최대 메모리','b',92),('ch','채널','s',80),('pt','패키지 타입','k',130),('pi','안쪽 구성','s',220),('pk','소켓 · 패키지 이름','s',120),('g6s','GB6 싱글','n',78),('g6m','GB6 멀티','n',78),('g7s','GB7 싱글','n',78),('g7m','GB7 멀티','n',78),('note','메모','s',260),('src','출처','u',60)]
V=[dict(id='main',label='한눈에',cols='name maker rel proc ct boost tr tdp price pt g6s g6m'.split()),dict(id='pack',label='패키지',cols='name pt pi pk maker use rel die tr'.split()),dict(id='phys',label='크기 · 전력 · 값',cols='name maker rel proc tr die tdp price note'.split()),dict(id='core',label='코어 · 클럭 · 설계',cols='name maker use rel gen arch isa ct comp base boost'.split()),dict(id='mem',label='캐시 · 메모리',cols='name maker rel l1 l2 l3 mt ms bw mm ch'.split()),dict(id='bench',label='긱벤치',cols='name maker rel ct boost g6s g6m g7s g7m'.split()),dict(id='all',label='전부',cols=[c[0] for c in C])]
d=J('cpu_specs'); P=json.load(open(os.path.join(here,'cpu_power.json'),encoding='utf-8')); P.update(POWER_FIX)
ix=dict(maker=0,use=1,name=2,gen=3,rel=6,proc=7,comp=8,base=9,boost=10,isa=11,arch=12,mt=13,ms=14,bw=15,mm=16,ch=17,l1=18,l2=19,l3=20,pk=21,note=22,ct=23,g6s=31,g6m=32,g7s=33,g7m=34,src=36)
rows=[]; names=set()
for r in d['rows']:
    g=lambda i:clean((r['supplements'].get(str(i)) or {}).get('value') or r['values'][i])
    v={k:g(i) for k,i in ix.items()}; f=[]
    if r.get('foundry'): v['proc']=r['foundry']['foundry']+' '+r['foundry']['node']
    if not v['rel'] or '미정' in v['rel']: v['rel']=v['rel'] or g(5)
    n=v['name']; names.add(n)
    if n=='Intel 4004': v['base']='740 kHz'  # 대시보드의 108 kHz 는 본문 5장(740 kHz)과 다르다
    if v['boost'] in('','N/A') or '터보 없음' in v['boost']: v['boost']=v['base'] if v['base'] not in('N/A',) else ''
    if n in DIE:
        t,m=DIE[n]
        if t: v['tr']=t; f.append('tr')
        if m: v['die']=m; f.append('die')
    if n in P:
        if P[n][0]: v['tdp']=P[n][0]; f.append('tdp')
        if P[n][1]: v['price']=P[n][1]; f.append('price')
    rows.append((v,0,f))
miss=[k for k in list(DIE)+list(P) if k not in names]; print('이름 안 맞음:',miss)
K='maker use name rel proc ct base boost isa arch tr die tdp price l1 l2 l3 note src'.split()
for a in NEW:
    assert len(a)==len(K),a[2]; assert a[2] not in names,a[2]; rows.append((dict(zip(K,a)),1,[]))
for v in AP:
    assert v['name'] not in names,v['name']; names.add(v['name']); rows.append((v,1,[]))
save('cpu',C,V,rows,'2026-10-25')
# ---- GPU
C=[('name','GPU','s',180),('maker','만든 곳','s',80),('use','형태','s',120),('rel','출시','d',100),('arch','설계 · 코드명','s',130),('proc','공정','n',110),('sh','계산 장치','n',110),('core','코어 구성','s',130),('rt','광선 추적 장치','s',110),('ai','AI 장치','s',120),('clk','최대 클럭','c',90),('fp','FP32 성능','f',90),('vr','메모리','b',86),('vt','메모리 종류','s',96),('bus','버스','n',80),('bw','메모리 대역폭','g',100),('pt','패키지 타입','k',130),('pi','안쪽 구성','s',220),('tr','트랜지스터','t',96),('die','다이 면적','m',84),('tdp','전력','n',96),('price','출시가','p',80),('up','업스케일','s',110),('ts','타임 스파이','n',84),('ocl','GB7 OpenCL','n',88),('vk','GB7 Vulkan','n',88),('host','들어간 CPU','s',150),('note','메모','s',250),('src','출처','u',60)]
V=[dict(id='main',label='한눈에',cols='name maker rel arch proc sh fp vr bw tr tdp price pt'.split()),dict(id='pack',label='패키지',cols='name pt pi maker use rel vr vt die tr'.split()),dict(id='phys',label='크기 · 전력 · 값',cols='name maker rel proc tr die tdp price note'.split()),dict(id='mem',label='메모리',cols='name maker rel vr vt bus bw'.split()),dict(id='core',label='코어 · AI · 광선 추적',cols='name maker use rel arch sh core rt ai clk fp up'.split()),dict(id='bench',label='벤치마크',cols='name maker use rel ts ocl vk tdp'.split()),dict(id='all',label='전부',cols=[c[0] for c in C])]
d=J('gpu_specs'); ix=dict(maker='A',use='B',name='C',rel='released',arch='F',proc='G',sh='J',core='I',rt='K',ai='L',clk='M',fp='N',vr='P',vt='Q',bus='R',bw='S',tdp='T',up='V',ts='W',ocl='gb7_opencl',vk='gb7_vulkan',host='H',note='X',src='Y')
rows=[]; names=set()
for r in d['rows']:
    g=lambda k:clean((r['reviews'].get(k) or {}).get('value') or r['original'].get(k,''))
    v={k:g(i) for k,i in ix.items()}; f=[]; names.add(v['name'])
    if re.fullmatch(r'[\d.,]+',v['fp']): v['fp']+=' TFLOPS'
    for k,x in GFILL.get(v['name'],{}).items():
        if not v.get(k): v[k]=x; f.append(k)
    rows.append((v,0,f))
print('이름 안 맞음:',[k for k in GFILL if k not in names])
K='maker name rel arch proc sh clk fp vr vt bus bw tr die tdp price note src'.split()
for a in GNEW:
    assert len(a)==len(K),a; v=dict(zip(K,a)); v['use']='외장 GPU (데스크톱)'; assert v['name'] not in names,v['name']; rows.append((v,1,[]))
save('gpu',C,V,rows,'2026-10-25')
# ---- AI 가속기
C=[('name','제품','s',210),('maker','만든 곳','s',80),('use','단위','s',90),('rel','발표 · 출시','d',100),('arch','설계','s',110),('conf','구성','s',150),('proc','공정','n',100),('mem','메모리','b',130),('bw','메모리 대역폭','g',110),('fp4','FP4','f',140),('fp8','FP8','f',140),('fp16','FP16','f',140),('fp32','FP32','f',100),('nv','칩 사이 연결','g',110),('pt','패키지 타입','k',130),('pi','안쪽 구성','s',240),('ff','꽂는 모양','s',100),('tr','트랜지스터','t',96),('die','다이 면적','m',84),('tdp','전력','w',120),('price','추정 값','p',90),('cpu','함께 든 CPU','s',200),('note','메모','s',240),('src','출처','u',60)]
V=[dict(id='main',label='한눈에',cols='name maker rel arch proc mem bw fp8 fp16 tdp price pt'.split()),dict(id='pack',label='패키지',cols='name pt pi ff maker use rel mem die tr'.split()),dict(id='perf',label='계산 성능',cols='name maker use rel fp4 fp8 fp16 fp32'.split()),dict(id='mem',label='메모리 · 연결',cols='name maker use rel conf mem bw nv cpu'.split()),dict(id='phys',label='크기 · 전력 · 값',cols='name maker rel proc tr die tdp price note'.split()),dict(id='all',label='전부',cols=[c[0] for c in C])]
d=J('nvidia_ai_specs'); ix=dict(name='name',arch='architecture',conf='configuration',mem='memory',bw='bandwidth',tdp='power',nv='nvlink',fp4='fp4',fp8='fp8',fp16='fp16',fp32='fp32',proc='process',tr='transistors',die='die_size',cpu='cpu',rel='released')
rows=[]; names=set()
for r in d['rows']:
    if r['group']=='네트워크' or r['name'] in('DGX-1','GB200 NVL36 * 2'): continue
    g=lambda k:clean((r['reviews'].get(k) or {}).get('value') or r['original'].get(k,''))
    v={k:g(i) for k,i in ix.items()}; v['maker']='NVIDIA'; v['use']=r['group']; f=[]
    v['conf']=v['conf'].replace('시트 Die 표기: ',''); v['tr']=int(v['tr'].replace(',','')) if v['tr'] else ''; v['die']=float(v['die']) if v['die'] else ''
    v['name']=v['name'].replace(' · 원본 Full B200',''); names.add(v['name'])
    src=next((x['source'] for x in r['reviews'].values() if x.get('source') in d['sources']),None); v['src']=d['sources'][src]['url'] if src else ''
    for k,x in AFILL.get(v['name'],{}).items():
        if k=='name' or not v.get(k) : v[k]=x; f.append(k)
    rows.append((v,0,f))
print('이름 안 맞음:',[k for k in AFILL if k not in names])
K='maker name use rel arch proc mem bw fp4 fp8 fp16 fp32 tr die tdp price note src'.split()
for a in ANEW:
    assert len(a)==len(K),a; rows.append((dict(zip(K,a)),1,[]))
save('gpuai',C,V,rows,'2026-10-25')
