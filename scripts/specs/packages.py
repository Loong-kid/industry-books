"""제품마다 패키지 타입(pt)과 안쪽 구성(pi)을 붙인다. build.py 가 부른다.
pt: 여러 값을 " · " 로 잇는다. 앞이 기판과 닿는 모양(DIP LCC QFP PGA LGA BGA 카트리지 SiP), 뒤가 속을 짜는 법(여러 다이 · 2.5D · 3D 적층 · PoP · 팬아웃 · D램 같은 기판)
pi: 다이와 메모리를 어떻게 담았는지 한 줄. 확인하지 못했으면 비운다. 근거는 두 책 부록 E 의 "출처와 확인할 것"
"""
import re
ONE='다이 1개'; TOP='D램을 위에 얹음'; SEP='D램은 메인보드에 따로'; SIDE='D램을 같은 기판 옆에'
# ---- 소켓 · 패키지 이름(pk)만 보고 정해지는 것
PGA='Socket 478|Socket 370|Socket 423|Socket 7|Socket 5|Socket 8|Socket 4\\b|Socket A\\b|Socket 754|Socket 939|Socket 940|Socket AM[234]|Socket FM2|Socket 1/2/3|Socket 3\\b|PGA'
def shape(pk):
    t=[]
    if 'DIP' in pk: return ['DIP']
    if re.search(r'SECC|Slot|PAC\d',pk): t.append('카트리지')
    if re.search(PGA,pk.replace('FCLGA','').replace('LGA','')): t.append('PGA')
    if 'PLCC' in pk: t.append('LCC')
    if 'PQFP' in pk: t.append('QFP')
    if 'LGA' in pk or re.search(r'Socket (AM5|SP\d|sTR)',pk): t.append('LGA')
    if 'BGA' in pk or re.search(r'Socket (P|M|479)\b',pk): t.append('BGA')
    if re.search(r'Socket (P|M|479)\b',pk) and 'PGA' not in t: t.insert(0,'PGA')
    return t
# ---- CPU: 이름 → (pt 전체 또는 None(소켓에서 셈), 더할 말, pi, pk)
def x(pi,add='',pt=None,pk=None): return dict(pi=pi,add=add,pt=pt,pk=pk)
M='여러 다이'
CPU={
 'R80286-16':x(ONE,pt='LCC'),
 'Intel 8085':x(ONE,pt='DIP',pk='40-pin DIP'),'Intel 80186':x(ONE,pt='PGA · LCC'),
 '6800':x(ONE,pt='DIP',pk='40-pin DIP'),'6502':x(ONE,pt='DIP',pk='40-pin DIP'),'Z80':x(ONE,pt='DIP',pk='40-pin DIP'),'68000':x(ONE,pt='DIP · LCC',pk='64-pin DIP / LCC'),
 '68020':x(ONE,pt='PGA · QFP',pk='PGA114 / QFP100'),'68030':x(ONE,pt='PGA · QFP',pk='PGA128 / QFP132'),'68040':x(ONE,pt='PGA'),'ARM1':x(ONE,pt='LCC'),'ARM2':x(ONE,pt='LCC',pk='84-pin PLCC'),
 'R2000':x(ONE,pt='PGA'),'R4000':x(ONE,pt='PGA',pk='PGA179 / PGA447'),'R10000':x(ONE,pt='LGA',pk='LGA599'),'SPARC MB86900':x(ONE,pt='PGA'),'POWER1':x('일을 나눈 칩 여러 개를 따로 포장해 카드에 얹음',pt='PGA'),
 'Alpha 21064':x(ONE,pt='PGA',pk='PGA431'),'Alpha 21164':x(ONE,pt='PGA',pk='PGA499'),'Alpha 21264':x(ONE,pt='PGA',pk='PGA587'),'PowerPC 601':x(ONE,pt='QFP',pk='QFP304'),'PowerPC 750 (G3)':x(ONE,pt='BGA',pk='BGA360'),'PowerPC 7400 (G4)':x(ONE,pt='BGA',pk='BGA360'),'PowerPC 970 (G5)':x(ONE,pt='BGA'),
 '6x86':x(ONE,pt='PGA',pk='Socket 7'),'UltraSPARC':x(ONE,pt='BGA',pk='BGA521'),'StrongARM SA-110':x(ONE,pt='QFP',pk='TQFP144'),'UltraSPARC T1':x(ONE,pt='LGA'),'Cell':x(ONE,pt='BGA'),'Freedom U540':x(ONE,pt='BGA'),
 'POWER4':x('CPU 다이 1개, 큰 서버용은 4개',pt='LGA · '+M),'POWER5':x('CPU 다이 1개 + L3 다이 1개, 큰 서버용은 4개 + 4개',pt='LGA · '+M),'POWER6':x(ONE,pt=''),'POWER7':x('CPU 다이 1개, 계산 서버용은 4개',pt=''),'POWER8':x('CPU 다이 1개 또는 2개',pt='LGA'),'POWER9':x(ONE,pt='LGA',pk='LGA2601'),'Power10':x('CPU 다이 1개 또는 2개',pt='LGA'),
 'Pentium Pro 200':x('CPU 다이 1개 + L2 캐시 다이',M),'Itanium 800 MHz':x('CPU + L3 캐시 칩을 카트리지에 함께'),'Itanium 2 1 GHz':x(ONE,pt='카트리지',pk='PAC611'),
 'Pentium D 950':x('CPU 다이 2개',M),'Pentium Extreme Edition 965':x('CPU 다이 2개',M),'Core 2 Quad Q6600':x('듀얼 코어 다이 2개',M),'Core 2 Quad Q9550':x('듀얼 코어 다이 2개',M),'Core 2 Extreme QX9650':x('듀얼 코어 다이 2개',M),'Core i7-620M':x('CPU 다이 + 그래픽 · 메모리 제어 다이',M),
 'Core i9-7980XE':x(ONE,pt='LGA',pk='FCLGA2066'),'Xeon CPU Max 9480':x('CPU 다이 4개를 EMIB로 잇고 HBM2e 4개를 옆에',M+' · 2.5D'),'Xeon Platinum 8490H':x('CPU 다이 4개를 EMIB로 이음',pt='LGA · '+M+' · 2.5D',pk='FCLGA4677'),'Xeon Platinum 8592+':x('CPU 다이 2개를 EMIB로 이음',pt='LGA · '+M+' · 2.5D',pk='FCLGA4677'),'Xeon 6780E':x('CPU 다이 1개 + 입출력 다이 2개를 EMIB로 이음',pt='LGA · '+M+' · 2.5D',pk='FCLGA4710'),'Xeon 6980P':x('CPU 다이 3개 + 입출력 다이 2개를 EMIB로 이음',M+' · 2.5D'),
 'Athlon 64 FX-57':x(ONE,pt='PGA',pk='Socket 939'),'Ryzen Threadripper 1950X':x('CPU 다이 2개(빈 다이 2개는 받침)',M),'EPYC 7601':x('CPU 다이 4개',M),'Opteron 6174':x('CPU 다이 2개',pt='LGA · '+M,pk='Socket G34'),
 'EPYC 9996':x('CPU 다이 8개 + 입출력 다이 2개',M+' · 2.5D'),'Ryzen AI Max+ 392':x('CPU 다이 2개 + 그래픽 · 입출력 다이 1개',M+' · 팬아웃'),'Ryzen AI Max+ 395':x('CPU 다이 2개 + 그래픽 · 입출력 다이 1개',M+' · 팬아웃'),
 'Graviton2':x(ONE,pt=''),'Graviton3':x('CPU 다이 1개 + 메모리 · 입출력 다이 6개',pt=M),'Graviton5':x('CPU 다이 4개',pt=M),'Azure Cobalt 200':x('CPU 다이 2개',pt=M),'Arm AGI CPU':x('CPU 다이 2개',pt=M),'Vera CPU':x('CPU 다이 1개 + 메모리 · 입출력 다이 여러 개',pt=M),
 'Grace CPU Superchip':x('Grace 칩 2개와 LPDDR5X를 모듈 기판 하나에',pt=''),'A64FX':x('CPU 다이 1개 + HBM2 4개',pt='BGA · 2.5D',pk='BGA594'),'Altra Q80-30':x(ONE,pt='LGA',pk='LGA4926'),'KX-7000':x('',pt='LGA · BGA'),'Centriq 2460':x(ONE,pt='LGA'),'Dragonfly C1000':x('',pt=''),'Kirin 9000S':x(TOP,pt='BGA · PoP'),
 'H2':x('다른 부품과 한 덩어리',pt='SiP'),'R1':x('칩 옆에 전용 D램(LLW)을 붙임',pt='BGA · 팬아웃 · D램 같은 기판'),'M6':x('',pt='BGA'),'M5 Ultra':x('',pt='BGA'),
 'M1 Ultra':x('M1 Max 다이 2개를 이음, '+SIDE,pt='BGA · '+M+' · 2.5D · D램 같은 기판'),'M2 Ultra':x('M2 Max 다이 2개를 이음, '+SIDE,pt='BGA · '+M+' · 2.5D · D램 같은 기판'),'M3 Ultra':x('M3 Max 다이 2개를 이음, '+SIDE,pt='BGA · '+M+' · 2.5D · D램 같은 기판'),
 'M5 Pro':x('CPU 다이 + 그래픽 다이, '+SIDE,pt='BGA · '+M+' · D램 같은 기판'),'M5 Max':x('CPU 다이 + 그래픽 다이, '+SIDE,pt='BGA · '+M+' · D램 같은 기판'),'A20':x(SIDE,pt='BGA · D램 같은 기판'),
 'Snapdragon X2 Elite Extreme':x(SIDE+' 3개',pt='BGA · D램 같은 기판'),'Snapdragon X2 Elite (18-core)':x(SEP),'Snapdragon X2 Elite (12-core)':x(SEP),'Snapdragon X Elite':x(SEP),'Snapdragon X Plus (10-core)':x(SEP),'Snapdragon XR2 Gen 2':x(SEP),'Snapdragon XR2+ Gen 1':x(SEP),'Snapdragon QSD8250':x(SEP),
 'Exynos W920':x('전원 칩 · D램 · 낸드와 한 덩어리',pt='SiP · PoP · 팬아웃'),'Exynos W1000':x('D램 · 낸드를 위에 얹음',pt='BGA · PoP · 팬아웃'),'Exynos 2600':x(TOP+'(절반을 비켜 방열판을 닿게)',pt='BGA · PoP · 팬아웃'),'Exynos 2400':x(TOP,pt='BGA · PoP · 팬아웃'),
 'Dimensity 9200':x(TOP+'(사이에 배선 판을 끼움)',pt='BGA · PoP'),'Dimensity 9200+':x(TOP+'(사이에 배선 판을 끼움)',pt='BGA · PoP'),
}
for n in 'Snapdragon S4 Pro APQ8064|Snapdragon S4 Plus MSM8960|Snapdragon 600 APQ8064T|Snapdragon 800 MSM8974|Snapdragon 805 APQ8084|Snapdragon 810 MSM8994|Snapdragon 820 MSM8996|Snapdragon 835|Snapdragon 845|Snapdragon 855|Snapdragon 865|Snapdragon 888|Snapdragon 8 Gen 1|Snapdragon 8 Gen 2|Snapdragon 8 Elite|Snapdragon XR2|Exynos 3 Single 3110|Exynos 3 Quad 3470|Exynos 4 Dual 4210|Exynos 4 Quad 4412|Exynos 5 Octa 5430|Exynos 7 Octa 7420|Exynos 7 Octa 7870|Exynos 8 Octa 8890|Exynos 9611|Helio X20|Helio X23|Helio X25|Helio X27|Dimensity 9300|Dimensity 9300+|Dimensity 9400e|Dimensity 9500|A4|A5|A6|A7|A8|A9'.split('|'): CPU[n]=x(TOP,pt='BGA · PoP')
for n in 'A10 Fusion|A11 Bionic|A12 Bionic|A13 Bionic|A14 Bionic|A15 Bionic|A16 Bionic|A17 Pro|A18 Pro|A19 Pro'.split('|'): CPU[n]=x(TOP,pt='BGA · PoP · 팬아웃')
for n in 'MediaTek MT6575|MediaTek MT6580|MediaTek MT6582|MediaTek MT6589|MediaTek MT6739|Helio A22|Helio G85|Helio P35|Kompanio 500|Exynos 5 Dual 5250'.split('|'): CPU[n]=x(SEP,pt='BGA')
for n in 'M1|M1 Pro|M1 Max|M2|M2 Pro|M2 Max|M3|M3 Pro|M3 Max|M4|M4 Pro|M4 Max|M5'.split('|'): CPU[n]=x('다이 1개, '+SIDE,pt='BGA · D램 같은 기판')
for n in 'Pentium II 233 MHz|Pentium II 300|Pentium II 450 MHz|Pentium III 500 MHz|Pentium II Xeon 450|Athlon 650|Athlon 1 GHz'.split('|'): CPU[n]=x('CPU + L2 캐시 칩을 카트리지 기판에 함께')
AMD={'Ryzen 9 9950X':(2,0),'Ryzen 9 7950X':(2,0),'Ryzen 9 5950X':(2,0),'Ryzen 9 3950X':(2,0),'Ryzen 9 7950X3D':(2,1),'Ryzen 9 9950X3D':(2,1),'Ryzen 7 5800X3D':(1,1),'Ryzen 7 7800X3D':(1,1),'Ryzen 7 9800X3D':(1,2),'Ryzen 7 9850X3D':(1,2),'Ryzen Threadripper 3990X':(8,0),'Ryzen Threadripper PRO 9995WX':(12,0),'EPYC 7742':(8,0),'EPYC 7763':(8,0),'EPYC 9654':(12,0),'EPYC 9754':(8,0),'EPYC 9965':(12,0),'EPYC 9684X':(12,3)}
AMD['Ryzen 9 9950X3D']=(2,4)
for n,(c,v) in AMD.items():
    CPU[n]=x(f'CPU 다이 {c}개 + 입출력 다이 1개'+{0:'',1:', CPU 다이'+(' 하나' if c>1 else '')+' 위에 캐시 다이',2:', CPU 다이 밑에 캐시 다이',3:', CPU 다이마다 위에 캐시 다이',4:', CPU 다이 하나 밑에 캐시 다이'}[v],M+(' · 3D 적층' if v else ''),pt=('LGA · '+M+' · 3D 적층') if n in('Ryzen 7 7800X3D','Ryzen 7 9800X3D','Ryzen 9 9950X3D','EPYC 9684X') else ('LGA · '+M if n=='EPYC 9754' else None),pk={'Ryzen 7 7800X3D':'Socket AM5','Ryzen 7 9800X3D':'Socket AM5','Ryzen 9 9950X3D':'Socket AM5','EPYC 9684X':'Socket SP5','EPYC 9754':'Socket SP5'}.get(n))
FOV={'FCBGA2049':'타일 4개를 받침 다이 위에 세움(포베로스)','FCBGA2114':'타일 4개를 받침 다이 위에 세움(포베로스)','FCLGA1851':'타일 4개를 받침 다이 위에 세움(포베로스)','FCBGA2540':'타일 3개를 받침 다이 위에 세움(포베로스)','FCBGA2833':'타일 2개를 받침 다이 위에 세움(포베로스), '+SIDE}
def cpu(v):
    n=v['name']; pk=v.get('pk') or ''; r=CPU.get(n)
    if re.match(r'(BGA \(|SiP/BGA \(|서버 패키지|LGA/BGA 서버)',pk): v['pk']=''      # 소켓 이름이 아니라 설명뿐이던 칸
    if n=='Core i7-1195G7' or pk in('FCBGA1168','FCBGA1356','FCBGA1528','FCBGA1526','FCBGA1449','FCBGA1744'): t,pi='BGA · '+M,'CPU 다이 + 칩셋 다이'
    elif pk in FOV: t,pi=('LGA' if 'LGA' in pk else 'BGA')+' · '+M+' · 3D 적층'+(' · D램 같은 기판' if pk=='FCBGA2833' else ''),FOV[pk]
    elif r:
        t=r['pt'] if r['pt'] is not None else ' · '.join(shape(pk)+([r['add']] if r['add'] else [])); pi=r['pi']
        if r['pk'] and not v.get('pk'): v['pk']=r['pk']
    elif v['maker'] in('Qualcomm','MediaTek','Samsung'): t,pi=('SiP' if pk.startswith('SiP') else 'BGA'),''
    else: t=' · '.join(shape(pk)); pi=ONE if t else ''
    v['pt'],v['pi']=t,pi
# ---- GPU
QF={'NV1':ONE,'Voodoo Graphics':'일을 나눈 칩 2개를 따로 포장해 카드에','Voodoo2':'일을 나눈 칩 3개를 따로 포장해 카드에'}
HB={'Radeon R9 Fury X':'GPU 다이 1개 + HBM 4개','Radeon RX Vega 64':'GPU 다이 1개 + HBM2 2개','Radeon VII':'GPU 다이 1개 + HBM2 4개'}
FO={'Radeon RX 7900 XTX':'계산 다이 1개 + 메모리 제어 · 캐시 다이 6개','Radeon RX 7800 XT':'계산 다이 1개 + 메모리 제어 · 캐시 다이 4개'}
TILE=('Intel Graphics 4 Xe3','Intel Arc B390','Intel Arc B370','Intel Arc 140T','Intel Arc Graphics 8-Core')
def gpu(v):
    n=v['name']
    if v['use'].startswith('내장'): v['pt']='CPU와 한 패키지'; v['pi']='CPU와 다른 다이에 든 GPU' if n in TILE or n=='Radeon 8060S' else 'CPU와 같은 다이에 든 GPU'
    elif n in QF: v['pt'],v['pi']='QFP',QF[n]
    elif n in HB: v['pt'],v['pi']='BGA · 2.5D',HB[n]
    elif n in FO: v['pt'],v['pi']='BGA · 여러 다이 · 팬아웃',FO[n]
    else: v['pt'],v['pi']='BGA','같은 칩 2개를 따로 포장해 카드에' if n=='Voodoo5 5500' else ONE
# ---- AI 가속기: 이름 → (꽂는 모양, pt, pi)
G1='GPU 다이 1개 + '; S='BGA · 2.5D'; L='BGA · 여러 다이 · 2.5D'; D3='BGA · 여러 다이 · 2.5D · 3D 적층'; G2='GPU 다이 2개 + '
P='PCIe 카드'; BL=G2+'HBM3E 8개(CoWoS-L)'; RU=G2+'HBM4 8개(CoWoS-L)'; H1=G1+'HBM3 5개(CoWoS-S)'; H2=G1+'HBM3E 6개(CoWoS-S)'
AI={
 'Tesla C2050':(P,'BGA',ONE),'Tesla K20X':(P,'BGA',ONE),'Tesla K40 (GK180)':(P,'BGA',ONE),'Tesla K80':(P,'BGA','다이 1개짜리 GPU 2개를 카드 한 장에'),'Tesla M40 (GM200)':(P,'BGA',ONE),'Tesla P40':(P,'BGA',ONE),'Tesla T4':(P,'BGA',ONE),'L4':(P,'BGA',ONE),
 'Tesla P100 SXM2 16GB':('SXM',S,G1+'HBM2 4개(CoWoS-S)'),'Tesla V100 SXM2 16GB (GV100)':('SXM',S,G1+'HBM2 4개(CoWoS-S)'),'A100 SXM':('SXM',S,G1+'HBM2e 5개(CoWoS-S)'),'A100 SXM 40GB':('SXM',S,G1+'HBM2 5개(CoWoS-S)'),'A800 SXM':('SXM',S,G1+'HBM2e 5개(CoWoS-S)'),
 'H100 SXM':('SXM',S,H1),'H800 SXM':('SXM',S,H1),'H100 PCIe':(P,S,G1+'HBM2e 5개(CoWoS-S)'),'H200 SXM':('SXM',S,H2),'H20':('SXM',S,G1+'HBM3(CoWoS-S)'),
 'B100':('SXM',L,BL),'B200 · HGX/DGX 프로파일':('SXM',L,BL),'B300 · HGX 프로파일':('SXM',L,BL),'Blackwell 최대':('',L,BL),'Blackwell Ultra · GB300 프로파일':('슈퍼칩 모듈',L,BL),
 'Rubin GPU · NVL72 제품':('슈퍼칩 모듈',L,RU),'Rubin GPU · HGX/아키텍처 최대':('',L,RU),
 'DGX A100 · 640GB':('서버',S,'GPU마다 '+G1+'HBM2e 5개(CoWoS-S)'),'DGX H100':('서버',S,'GPU마다 '+H1),'DGX H200':('서버',S,'GPU마다 '+H2),'DGX B200':('서버',L,'GPU마다 '+BL),
 'GH200 · HBM3 96GB':('슈퍼칩 모듈',S,'CPU 칩과 GPU 칩을 모듈 기판 하나에. GPU는 '+G1+'HBM3(CoWoS-S)'),'GH200 · HBM3E 144GB':('슈퍼칩 모듈',S,'CPU 칩과 GPU 칩을 모듈 기판 하나에. GPU는 '+G1+'HBM3E(CoWoS-S)'),
 'GB200':('슈퍼칩 모듈',L,'CPU 칩 1개와 GPU 칩 2개를 모듈 기판 하나에. GPU마다 '+BL),'GB300 Grace Blackwell Ultra Superchip':('슈퍼칩 모듈',L,'CPU 칩 1개와 GPU 칩 2개를 모듈 기판 하나에. GPU마다 '+BL),'Vera Rubin Superchip':('슈퍼칩 모듈',L,'CPU 칩 1개와 GPU 칩 2개를 모듈 기판 하나에. GPU마다 '+RU),
 'DGX GB200 · NVL72 계열':('랙',L,'GPU마다 '+BL),'GB200 NVL72':('랙',L,'GPU마다 '+BL),'GB300 NVL72':('랙',L,'GPU마다 '+BL),'Vera Rubin NVL72':('랙',L,'GPU마다 '+RU),
 'Radeon Instinct MI25':(P,S,G1+'HBM2 2개'),'Radeon Instinct MI60':(P,S,G1+'HBM2 4개'),'Instinct MI100':(P,S,G1+'HBM2 4개'),'Instinct MI250X':('OAM',L,G2+'HBM2e 8개(실리콘 다리로 이음)'),
 'Instinct MI300A':('소켓(SH5)','LGA · 여러 다이 · 2.5D · 3D 적층','입출력 다이 4개 위에 GPU 다이 6개 + CPU 다이 3개를 쌓고, 옆에 HBM3 8개'),'Instinct MI300X':('OAM',D3,'입출력 다이 4개 위에 GPU 다이 8개를 쌓고, 옆에 HBM3 8개'),'Instinct MI325X':('OAM',D3,'입출력 다이 4개 위에 GPU 다이 8개를 쌓고, 옆에 HBM3E 8개'),
 'Instinct MI350X':('OAM',D3,'입출력 다이 2개 위에 GPU 다이 8개를 쌓고, 옆에 HBM3E 8개'),'Instinct MI355X':('OAM',D3,'입출력 다이 2개 위에 GPU 다이 8개를 쌓고, 옆에 HBM3E 8개'),'Instinct MI455X':('',D3,'받침 다이 2개 위에 GPU 다이 8개를 쌓고, 옆에 HBM4 12개'),
 'Data Center GPU Max 1550':('OAM',D3,'타일 47개. 포베로스로 쌓고 EMIB로 HBM2e 8개와 이음'),'BR100':('OAM',L,G2+'HBM2e 4개'),'MTT S4000':(P,'BGA',''),
}
def ai(v): v['ff'],v['pt'],v['pi']=AI[v['name']]
