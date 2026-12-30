# 스위치 칩 표 → src/data/specs/switch.json.  python -X utf8 scripts/specs/switch.py
# bw 는 "한 방향 초당 테라비트"로 맞춘 값이고, 회사가 다르게 센 숫자는 said 에 그대로 적는다. 확인하지 못한 칸은 비운다.
import json,os,re,collections
here=os.path.dirname(os.path.abspath(__file__)); out=os.path.join(here,'../../src/data/specs'); ASOF='2026-12-30'
E='이더넷'; D='이더넷(깊은 버퍼)'; F='라우터 그물용'; I='InfiniBand'; G='GPU 사이'; H='슈퍼컴퓨터 전용'; P='PCIe · CXL'
W='https://people.ucsc.edu/~warner/Bufs/'; BH=W+'buf-hist.html'; IPI='https://www.ipinfusion.com/technology/broadcom-silicon/'; NP='https://www.nextplatform.com/'
S1='https://www.cisco.com/c/en/us/solutions/collateral/silicon-one/silicon-one-product-family-wp.html'
CO='회사 발표'; BU='회사 발표, 버퍼는 제3자 정리'; TP='제3자 정리'
R=[]
def s(name,maker,kind,fam,rel,bw,said='',lane='',port='',proc='',tr=None,die=None,buf='',ext='',lat='',tdp='',parts='',sys='',st='',basis=CO,note='',src=''):
    R.append(dict(name=name,maker=maker,kind=kind,fam=fam,rel=rel,bw=bw,said=said,lane=lane,port=port,proc=proc,tr=tr,die=die,buf=buf,ext=ext,lat=lat,tdp=tdp,parts=parts,sys=sys,st=st,basis=basis,note=note,src=src))
B='Broadcom'
# ---- 브로드컴 토마호크: 나르는 양
fam='Tomahawk'
s('Tomahawk',B,E,fam,'2014-09',3.2,lane='128 × 25G',port='32 × 100G',proc='28nm',tr=7e9,buf='16MB',parts='BCM56960',sys='Dell Z9100-ON, Accton AS7712-32X, Juniper QFX5200-32C',basis=BU,note='버퍼는 4MB씩 네 덩어리로 나뉘어 있다. 트랜지스터는 70억 개가 넘는다고 밝혔다',src=NP+'2019/12/12/broadcom-launches-another-tomahawk-into-the-datacenter/')
s('Tomahawk 2',B,E,fam,'2016-10',6.4,lane='256 × 25G',port='64 × 100G',proc='16nm',buf='42MB',parts='BCM56970',sys='Arista 7260CX3-64, Dell Z9264F-ON, Accton AS7816-64X',basis=BU,note='버퍼는 네 덩어리로 나뉘어 있다',src=BH)
s('Tomahawk 3',B,E,fam,'2017-12',12.8,lane='256 × 50G',port='32 × 400G',proc='16nm',buf='64MB',parts='BCM56980',sys='Arista 7060DX4-32, Accton AS9716-32D, Facebook Minipack',src=NP+'2019/12/12/broadcom-launches-another-tomahawk-into-the-datacenter/')
s('Tomahawk 4',B,E,fam,'2019-12',25.6,lane='512 × 50G',port='64 × 400G',proc='7nm',tr=31e9,buf='113MB',parts='BCM56990',sys='Arista 7060DX5-64S, Dell Z9664F-ON',basis=BU,note='뒤에 SerDes를 100G × 256가닥으로 바꾼 것이 나왔다',src=NP+'2019/12/12/broadcom-launches-another-tomahawk-into-the-datacenter/')
s('Tomahawk 5',B,E,fam,'2022-08',51.2,lane='512 × 100G',port='64 × 800G',proc='5nm',tdp='500W 미만',parts='BCM78900',sys='Micas M2-W6940-64OC, Ufispace S9321-64E',note='800G 문 하나를 여덟으로 쪼개 512개까지 쓸 수 있다',src='https://www.nextplatform.com/2022/08/16/like-a-drumbeat-broadcom-doubles-ethernet-bandwidth-with-tomahawk-5')
s('Tomahawk Ultra',B,E,fam,'2025-07',51.2,lane='512 × 100G',port='64 × 800G',proc='5nm',lat='250ns',parts='BCM78920',note='랙 안에서 GPU끼리 잇는 자리를 노려 지연을 줄였다. 1초에 패킷 770억 개. Tomahawk 5와 핀이 맞는다',src='https://www.broadcom.com/company/news/product-releases/63341')
s('Tomahawk 6',B,E,fam,'2025-06',102.4,st='양산',lane='512 × 200G 또는 1,024 × 100G',port='64 × 1.6T',proc='3nm',parts='BCM78910',note='SerDes를 따로 뗀 칩렛 구조. 2026년 3월에 본격 양산에 들어갔다',src='https://theregister.com/2025/06/04/broadcom_tomahawk_6')
s('Tomahawk 6 Davisson',B,E,fam,'2025-10',102.4,lane='512 × 200G',port='광 엔진 16 × 6.4T',proc='3nm',parts='BCM78919',note='빛 부품을 칩 옆에 붙인 CPO판',src='https://news.broadcom.com/releases/broadcom-announces-tomahawk-6-davisson-the-industrys-first-102-4-tbps-ethernet-switch-with-co-packaged-optics')
# ---- 트라이던트: 기업용 기능
fam='Trident'
s('Trident+',B,E,fam,'2010-03',0.64,lane='64 × 10G',port='64 × 10G',proc='40nm',buf='9MB',parts='BCM56840',sys='Arista 7050S-64, Juniper QFX3500, Cisco Nexus 3064X, IBM G8264',basis=TP,note='남의 칩으로 만든 10G 스위치를 널리 퍼뜨린 칩',src=BH)
s('Trident 2',B,E,fam,'2012-08',1.28,lane='128 × 10G',port='32 × 40G',proc='40nm',buf='12MB',parts='BCM56850',sys='Arista 7050QX-32, Dell S6000, Juniper QFX5100, Cisco Nexus 3100',basis=TP,note='많이 풀린 것은 2013년 11월부터',src='https://people.ucsc.edu/~warner/Bufs/buf-hist.html')
s('Trident 2+',B,E,fam,'2015-04',1.28,proc='28nm',buf='16MB',parts='BCM56860',basis=TP,src=BH)
s('Trident 3-X7',B,E,fam,'2017-06',3.2,lane='128 × 25G',port='32 × 100G',proc='16nm',buf='32MB',parts='BCM56870',sys='Accton AS7726-32X',basis=BU,note='처리 순서를 프로그램으로 바꿀 수 있는 첫 Trident',src=BH)
s('Trident 3-X5',B,E,fam,'',2.0,proc='16nm',parts='BCM56770',basis=TP,src='https://www.broadcom.com/products/ethernet-connectivity/switching/strataxgs/bcm56770-series')
s('Trident 4-X11',B,E,fam,'2019-06',12.8,lane='256 × 50G',port='32 × 400G',proc='7nm',tr=21e9,buf='132MB',parts='BCM56880',sys='Dell Z9432F-ON, Ufispace S9300-32D',basis=BU,note='같은 때의 Tomahawk 3과 나르는 양이 같다. 트랜지스터 수는 제3자 정리',src='https://people.ucsc.edu/~warner/Bufs/Trident-4.html')
s('Trident 4-X9',B,E,fam,'',8.0,proc='7nm',sys='Dell S5448F-ON',basis=TP,src=IPI)
s('Trident 5-X12',B,E,fam,'2023-11',16,lane='160 × 100G',proc='5nm',parts='BCM78800',note='칩 안에 막힘을 알아채는 작은 신경망(NetGNT)을 넣었다',src='https://www.theregister.com/2023/11/30/broadcom_trident_npu')
# ---- 제리코 · 큐므란 · 라몬: 깊은 버퍼
fam='Jericho'
s('Jericho',B,D,fam,'2015-03',0.72,proc='28nm',ext='DDR4 · GDDR5',tdp='120W',parts='BCM88670',basis=TP,note='이스라엘 듄 네트웍스를 산 뒤 이어진 계열',src=W+'dune.html')
s('Jericho+',B,D,fam,'',0.9,ext='D램',tdp='150W',parts='BCM88680',basis=TP,src='https://www.broadcom.com/products/ethernet-connectivity/switching/stratadnx/bcm88680')
s('Jericho 2',B,D,fam,'2018-03',4.8,said='9.6T(문 4.8T + 그물 쪽)',proc='16nm',ext='HBM 8GB',tdp='300~350W',parts='BCM88690',sys='Arista 7280CR3-32D4',basis=TP,note='HBM을 버퍼로 쓴 첫 세대. 양산은 2019년 2월',src=W+'jericho-plus.html')
s('Jericho 2c+',B,D,fam,'2020-09',7.2,said='14.4T(문 7.2T + 그물 쪽 7.2T)',proc='7nm',ext='HBM',parts='BCM88850',src='https://www.broadcom.com/news/product-releases/broadcom-samples-industrys-highest-performing-routing-chip-at-14.4-terabits-per-second')
s('Jericho 3-AI',B,D,fam,'2023-04',14.4,said='28.8T(문 14.4T + 그물 쪽)',lane='SerDes 100G급',proc='5nm',ext='HBM',parts='BCM88890',note='GPU 3만 2,000개까지 잇는다고 밝혔다',src='https://www.broadcom.com/products/ethernet-connectivity/switching/stratadnx/bcm88890')
s('Jericho 4',B,D,fam,'2025-08',51.2,lane='SerDes 200G급',proc='3nm',ext='HBM',parts='BCM99450',note='100km 넘게 떨어진 데이터센터 사이를 잇는 용도. 문 넷을 묶어 3.2T 하나처럼 쓴다',src='https://www.nextplatform.com/2025/08/13/broadcom-stretches-switching-across-datacenters-with-jericho-4')
fam='Qumran'
s('Qumran-MX',B,D,fam,'2015-03',0.8,proc='28nm',ext='D램',parts='BCM88370',basis=TP,note='칩 하나로 끝나는 작은 라우터용. Jericho에서 그물 쪽 문을 뺀 것',src=W+'dune.html')
s('Qumran-AX',B,D,fam,'',0.3,ext='D램',parts='BCM88470',basis=TP,src=IPI)
s('Qumran 2c',B,D,fam,'',2.4,buf='16MB',ext='HBM 4GB',parts='BCM88820',basis=TP,src=IPI)
s('Qumran 2a',B,D,fam,'',0.8,parts='BCM88480',basis=TP,src=IPI)
s('Qumran 2u',B,D,fam,'',0.36,parts='BCM88280',basis=TP,src=IPI)
s('Qumran 3D',B,D,fam,'',25.6,ext='HBM',basis=TP,src=IPI)
fam='Ramon'
s('Ramon',B,F,fam,'2018-03',9.6,parts='BCM88790',basis=TP,note='Jericho 여러 개를 서로 이어 큰 라우터 하나로 만드는 칩. 패킷을 잘게 나눠 뿌린다',src=W+'jericho-plus.html')
s('Ramon 3',B,F,fam,'2023',51.2,proc='5nm',parts='BCM88920',basis=TP,note='Jericho 3-AI와 짝을 이룬다',src='https://www.broadcom.com/products/ethernet-connectivity/switching/stratadnx/bcm88920')
# ---- 엔비디아(멜라녹스)
N='NVIDIA'; fam='Spectrum'; MX='멜라녹스 때 나온 칩. '
s('Spectrum',N,E,fam,'2015-06',3.2,said='6.4T(두 방향)',lane='128 × 25G',port='32 × 100G',proc='28nm',buf='16MB',sys='SN2700, SN2410, SN2100',basis=BU,note=MX+'엔비디아는 2020년에 멜라녹스를 샀다',src=BH)
s('Spectrum-2',N,E,fam,'2017-07',6.4,proc='16nm',buf='42MB',sys='SN3700',basis=BU,note=MX.strip(),src=BH)
s('Spectrum-3',N,E,fam,'2020-03',12.8,lane='256 × 50G',port='32 × 400G',proc='16nm',buf='64MB',sys='SN4700',basis=BU,src=BH)
s('Spectrum-4',N,E,fam,'2022-03',51.2,lane='512 × 100G',port='64 × 800G',proc='TSMC 4N',sys='SN5600',note='AI용 이더넷 묶음 스펙트럼-X의 스위치',src='https://nvidianews.nvidia.com/news/nvidia-announces-spectrum-high-performance-data-center-networking-infrastructure-platform')
s('Spectrum-6',N,E,fam,'2026',102.4,lane='512 × 200G',buf='256MB',sys='SN6600, SN6810(CPO), SN6800(CPO, 칩 4개)',note='루빈 세대. 버퍼는 2026년 11월의 SN6600 사양 문서 값이고, 그 전 문서에는 160MB였다',src='https://networking-docs.nvidia.com/sn6000hw/specifications')
fam='InfiniBand'
s('InfiniScale IV',N,I,fam,'2008',1.44,said='2.88T(두 방향)',port='36 × 40G',lat='100ns',note=MX.strip(),src='https://cw.infinibandta.org/files/showcase_product/100824.085521.313.InfiniScale_IV.pdf')
s('SwitchX',N,I,fam,'2011',2.0,said='4T(두 방향)',port='36 × 56G',buf='4.6MB',lat='170ns',sys='SX1036, SX1024',basis=BU,note=MX+'이더넷으로도 쓸 수 있었다. 버퍼와 장비 이름은 이더넷 스위치의 것',src='https://cw.infinibandta.org/files/showcase_product/120330.104655.244.PB_SX6036.pdf')
s('Switch-IB',N,I,fam,'2014',3.6,said='7.2T(두 방향)',lane='144 × 25G',port='36 × 100G',lat='130ns',note=MX.strip(),src='https://www.nextplatform.com/2016/11/10/infiniband-breaks-200g-barrier')
s('Switch-IB 2',N,I,fam,'2015',3.6,said='7.2T(두 방향)',lane='144 × 25G',port='36 × 100G',lat='90ns',note=MX+'계산 결과를 스위치 안에서 더하는 SHARP가 처음 들어갔다',src='https://www.nextplatform.com/2016/11/10/infiniband-breaks-200g-barrier')
s('Quantum',N,I,fam,'2016-11',8.0,said='16T(두 방향)',lane='160 × 50G',port='40 × 200G',lat='130ns',note=MX.strip(),src='https://network.nvidia.com/sites/default/files/doc-2020/pb-quantum-hdr-switch-silicon.pdf')
s('Quantum-2',N,I,fam,'2020-11',25.6,said='51.2T(두 방향)',lane='256 × 100G',port='64 × 400G',proc='7nm',tr=57e9,note='제품은 2021년 11월에 본격적으로 내놓았다',src='https://www.computerbase.de/2021-11/nvidia-quantum-2-ein-400-gbit-s-switch-mit-57-milliarden-transistoren')
s('Quantum-3',N,I,fam,'2024-03',28.8,lane='144 × 200G',port='36 × 800G',sys='Q3400(칩 4개), Q3450-LD(CPO)',basis='상자의 수에서 셈함',note='800G 문이 144개인 상자(115.2T)에 칩 넷이 들어간 것으로 보고 나눴다',src='https://docs.nvidia.com/networking/nvidia-quantum-x800-xdr-clusters/index.html')
fam='NVLink'
s('NVSwitch',N,G,fam,'2018-03',3.6,said='900GB/s(두 방향)',lane='144 × 25G',port='NVLink 18개',proc='TSMC 12FFN',tr=2e9,die=106,sys='DGX-2',src='https://www.nextplatform.com/2018/03/27/nvidia-memory-switch-welds-together-massive-virtual-gpu')
s('NVSwitch 2세대',N,G,fam,'2020-05',7.2,said='1.8TB/s(두 방향)',lane='144 × 50G',port='NVLink 36개',proc='TSMC 7nm',tr=6e9,sys='DGX A100, HGX A100',basis='회사 자료에서 셈함',note='문의 수는 나르는 양을 NVLink 3 한 가닥의 속도로 나눠 구했다',src='https://developer.nvidia.com/blog/upgrading-multi-gpu-interconnectivity-with-the-third-generation-nvidia-nvswitch')
s('NVSwitch 3세대',N,G,fam,'2022-03',12.8,said='3.2TB/s(두 방향)',lane='128 × 100G',port='NVLink 64개',proc='TSMC 4N',tr=25.1e9,die=294,sys='DGX H100, HGX H100',note='계산 결과를 스위치 안에서 더하는 SHARP가 들어갔다. 13.6T라고 적은 자료도 있다',src='https://developer.nvidia.com/blog/upgrading-multi-gpu-interconnectivity-with-the-third-generation-nvidia-nvswitch')
s('NVLink 5 스위치',N,G,fam,'2024-03',28.8,said='7.2TB/s(두 방향)',lane='144 × 200G',port='NVLink 72개',sys='GB200 NVL72(스위치 상자 하나에 칩 2개)',basis='상자의 수에서 셈함',note='상자 하나의 문 144개를 칩 둘로 나눴다',src='https://docs.nvidia.com/multi-node-nvlink-systems/multi-node-tuning-guide/overview.html')
s('NVLink 6 스위치',N,G,fam,'2026-01',28.8,said='7.2TB/s(두 방향)',sys='베라 루빈 NVL72(스위치 상자 하나에 칩 4개, 랙에 36개)',basis='상자의 수에서 셈함',note='상자 하나의 28.8TB/s를 칩 넷으로 나눴다. 칩 하나의 양은 앞 세대와 같고 칩의 수를 두 배로 늘렸다',src='https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/')
# ---- 시스코
C='Cisco'; fam='Silicon One'
def so(n,rel,bw,lane,proc,kind=E,**k): s('Silicon One '+n,C,kind,fam,rel,bw,lane=lane,proc=proc,**{'src':S1,**k})
so('Q100','2019-12',10.8,'216 × 50G','16nm',D,ext='HBM',sys='Cisco 8000 라우터',note='시스코가 다른 회사에도 칩만 팔겠다고 선언한 첫 제품')
so('Q200','2020-10',12.8,'256 × 50G','7nm',D,sys='Cisco 8000 라우터')
so('Q211','2020-10',8,'','7nm',D)
so('Q201','2020-10',6.4,'','7nm',D)
so('Q202','2020-10',3.2,'','7nm',D)
so('G100','2021-03',25.6,'256 × 100G','7nm')
so('P100','',19.2,'192 × 100G','7nm',D)
so('K100','',6.4,'','7nm',D)
so('E100','',6.4,'','7nm')
so('A100','',1.2,'','16nm',note='200G부터 1.2T까지 여러 크기가 있다')
so('G200','2023-06',51.2,'512 × 100G','5nm')
so('G202','2023-06',25.6,'512 × 50G','5nm')
so('G204','',12.8,'','5nm')
so('P200','2025-10',51.2,'','',D,sys='Cisco 8223',note='떨어진 데이터센터 사이를 잇는 깊은 버퍼 칩',src='https://blogs.cisco.com/sp/cisco-silicon-one-p200-powers-the-first-51-2t-scale-across-routing-systems')
so('G300','2026-02',102.4,'512 × 200G','',note='P4로 처리 순서를 고쳐 쓸 수 있다',src='https://www.theregister.com/2026/02/10/cisco_challenges_broadcom_nvidia_switch_chips')
fam='이전 칩'
s('Algo Boost',C,E,fam,'2012-09',0.48,port='48 × 10G',buf='18MB',sys='Nexus 3548',basis=TP,note='주식 거래소처럼 지연이 중요한 곳을 겨눈 칩',src=BH)
s('UADP 2.0',C,E,fam,'2017-06',0.24,proc='28nm',sys='Catalyst 9000',basis=TP,note='사무실과 학교의 스위치에 들어가는 계열',src=BH)
s('UADP 3.0',C,E,fam,'2018-03',1.6,proc='16nm',buf='36MB',sys='Catalyst 9500',basis=TP,src=BH)
s('Cloud Scale LSE',C,E,fam,'2016-03',1.8,said='3.6T(두 방향)',proc='16nm',buf='40MB',sys='Nexus 9300-EX',basis=TP,note='버퍼는 20MB씩 두 덩어리',src=BH)
# ---- 마벨
M='Marvell'; fam='Teralynx'; IV='이노비움이 만든 칩. '
s('XPliant CNX880xx',M,E,'XPliant','2014-09',3.2,lane='128 × 25G',port='32 × 100G',proc='28nm',buf='24MB',sys='Arista 7160',basis=TP,note='캐비움이 만든, 처리 순서를 고쳐 쓰는 칩. 마벨은 2018년에 캐비움을 샀다',src='https://people.ucsc.edu/~warner/Bufs/buf-hist.html')
s('Teralynx 7',M,E,fam,'2017-03',12.8,lane='256 × 50G',port='32 × 400G',proc='16nm',buf='70MB',parts='IVM77700',sys='Supermicro SSE-T7132S, Wistron sw-to3200k',basis=BU,note=IV+'마벨은 2021년에 이노비움을 샀다',src='https://www.marvell.com/content/dam/marvell/en/public-collateral/switching/marvell-teralynx-7-product-brief.pdf')
s('Teralynx 5',M,E,fam,'2019',6.4,basis=TP,note=IV.strip(),src='https://www.servethehome.com/marvell-acquiring-innovium-for-high-end-switch-asic')
s('Teralynx 8',M,E,fam,'2020-05',25.6,proc='7nm',buf='170MB',basis=BU,note=IV.strip(),src='https://www.marvell.com/content/dam/marvell/en/public-collateral/switching/marvell-teralynx-8-product-brief.pdf')
s('Teralynx 10',M,E,fam,'2023-03',51.2,lane='512 × 100G',port='64 × 800G',proc='5nm',parts='98TX9180',src='https://www.marvell.com/blogs/2023/03/51-2t-teralynx-10-industrys-lowest-latency-programmable-switch.html')
s('Teralynx T100',M,E,fam,'2026-06',102.4,proc='3nm',tdp='1,000W 미만',parts='MV-TX93xxx',st='발표',note='칩렛으로 나누지 않고 한 덩어리로 만들었다고 밝혔다. 전력은 보통 때의 값',src='https://www.theregister.com/networks/2026/06/02/marvell-enters-the-ai-network-fray-with-1024-tbps-switch-silicon/5250180')
s('Prestera CX 8500',M,E,'Prestera','2019-03',12.8,lane='256 × 50G',port='32 × 400G',proc='16nm',parts='98CX8580',src='https://www.theregister.com/2019/03/13/marvell_unleashes_400gbps_switching_silicon_for_the_edge')
s('Prestera DX 7300',M,E,'Prestera','',1.6,proc='5nm',note='300G부터 1.6T까지 여러 크기가 있다',src='https://www.marvell.com/content/dam/marvell/en/public-collateral/switching/marvell-switching-prestera-98dx73xx-product-brief.pdf')
# ---- 인텔
L='Intel'; BF='베어풋이 만든 칩. '
s('Tofino',L,E,'Tofino','2016-06',6.5,lane='260 × 25G',port='65 × 100G',proc='16nm',buf='22MB',parts='BFN-T10',sys='Arista 7170-64C, Accton Wedge 100BF-65X',basis=BU,note=BF+'P4로 처리 순서를 통째로 고쳐 쓴다. 인텔은 2019년에 베어풋을 샀다',src=BH)
s('Tofino 2',L,E,'Tofino','2018-12',12.8,lane='256 × 50G',port='32 × 400G',proc='7nm',buf='64MB',basis=BU,note=BF+'계산 다이와 SerDes 다이를 나눈 칩렛 구조',src=W+'barefoot2.html')
s('Tofino 3',L,E,'Tofino','2022-05',25.6,proc='7nm',st='취소',note='시제품을 공개했지만 2023년 1월에 인텔이 새 스위치 칩 개발을 멈춘다고 밝혔다',src='https://www.servethehome.com/massive-64x-400gbe-intel-tofino-3-switch-chip-at-vision-2022')
s('Omni-Path 100 (Prairie River)',L,H,'Omni-Path','2015-11',4.8,said='9.6T(두 방향)',lane='192 × 25G',port='48 × 100G',note='슈퍼컴퓨터용 그물. 2020년에 코넬리스로 떼어 냈다',src='https://en.wikipedia.org/wiki/Omni-Path')
# ---- 그 밖
s('CN5000 스위치',"Cornelis",H,'Omni-Path','2025-06',19.2,port='48 × 400G',note='인텔 옴니패스를 이어받은 회사',src='https://insidehpc.com/2025/06/cornelis-launches-cn5000-ai-and-hpc-scale-out-network')
s('CN6000 스위치',"Cornelis",H,'Omni-Path','2026',38.4,said='76.8T(두 방향)',port='48 × 800G',lat='105ns',tdp='856W',note='전력은 스위치 상자의 값일 수 있다',src='https://www.storagereview.com/news/cornelis-cn6000-800g-omni-path-supernic-switch')
s('Rosetta (Slingshot 200)','HPE',H,'Slingshot','2019',12.8,said='25.6T(두 방향)',lane='256 × 50G',port='64 × 200G',proc='TSMC 16nm',die=685,tdp='250W',sys='슈퍼컴퓨터 프런티어, 오로라, 엘 캐피탄',note='크레이가 만들었고 HPE가 2019년에 크레이를 샀다. 이더넷과 말이 통한다',src='https://en.wikichip.org/wiki/cray/microarchitectures/rosetta')
s('Slingshot 400','HPE',H,'Slingshot','2024-11',25.6,said='51.2T(두 방향)',port='64 × 400G',src='https://servethehome.com/hpe-slingshot-400-brings-a-liquid-cooled-51-2t-switch-and-400gbps-networking')
s('Express 5 BXX','Juniper',D,'Express','2022',28.8,proc='7nm',note='칩렛 구조. 2024년 2월에 이 칩을 넣은 라우터가 나왔다. 주니퍼는 2025년에 HPE의 회사가 됐다',src='https://community.juniper.net/blogs/dmitry-shokarev1/2024/03/12/express-5-overview')
s('Express 5 BXF','Juniper',D,'Express','2022',14.4,proc='7nm',src='https://community.juniper.net/blogs/dmitry-shokarev1/2024/03/12/express-5-overview')
s('Trio 6','Juniper',D,'Trio','2022-01',1.6,proc='7nm',sys='MX 라우터',note='가입자를 하나하나 다루는 통신사 라우터용',src='https://futurumgroup.com/insights/juniper-unleashes-trio-6-and-express-5-chipsets')
s('Q5','Juniper',D,'Express','2015',0.5,ext='HMC',sys='QFX10000',basis=TP,note='쌓은 메모리 HMC를 버퍼로 썼다',src='https://www.oreilly.com/library/view/juniper-qfx10000-series/9781491922248/ch01.html')
s('FP3','Nokia',D,'FP','2011',0.4,note='알카텔루슨트가 만들었다. 통신사 라우터용',src='https://nokia.com/ip-networks/fp-network-processor-technology')
s('FP4','Nokia',D,'FP','2017',3.0,sys='7750 SR',src='https://nokia.com/ip-networks/fp-network-processor-technology')
s('FP5','Nokia',D,'FP','2021-09',6.0,sys='7750 SR',note='계산 칩과 메모리를 한 포장에 넣은 2.5D',src='https://nokia.com/networks/technologies/fp5')
s('Xsight X1','Xsight Labs',E,'X','2020-12',25.6,proc='7nm',tdp='300W 미만',st='발표',src='https://www.servethehome.com/xsight-labs-x1-25-6t-switch-chip-for-the-800gbps-era')
s('Xsight X2','Xsight Labs',E,'X','',12.8,tdp='200W 미만',src='https://xsightlabs.com/switches/x2')
s('Taurus','Nephos',E,'Taurus','2017',6.4,port='64 × 100G',proc='16nm',parts='NP8360',sys='Ingrasys S9230-64X, S9130-32X',basis=TP,note='대만 미디어텍이 떼어 낸 회사',src=BH)
s('GoldenGate','Centec',E,'CTC','2015',1.2,parts='CTC8096',basis=TP,note='중국 쑤저우의 스위치 칩 회사',src='https://lightwaveonline.com/optical-tech/electronics/article/16651607/centec-networks-goldengate-switch-chip-aims-at-broadcom-trident-ii')
s('TsingMa','Centec',E,'CTC','',0.44,parts='CTC7132',sys='Micas M2-W6010-48GT4X',basis=TP,note='Arm 코어가 들어 있어 작은 장비를 칩 하나로 만든다',src='https://www.servethehome.com/centec-zx530s-24s2cq-review/3')
s('TsingMa.MX','Centec',E,'CTC','',2.4,parts='CTC8180',basis=TP,src='https://damodev.csdn.net/6a431c70662f9a54cb85ef1b.html')
s('Arctic','Centec',E,'CTC','',25.6,note='12.8T와 25.6T가 있다',basis=TP,src='https://damodev.csdn.net/6a431c70662f9a54cb85ef1b.html')
# ---- PCIe · CXL: 레인 수 × 세대 속도(부호화 손실을 빼지 않은 값)
def pci(name,maker,fam,rel,gen,n,**k):
    r={3:8,4:16,5:32,6:64}[gen]; k['note']=(k.get('note','')+' 나르는 양은 레인 수 × 레인 속도로 셈했다').strip()
    s(name,maker,P,fam,rel,round(n*r/1000,2),lane=f'{n} × {r}G',port=f'PCIe {gen}.0 {n}레인',**{'basis':'레인 수에서 셈함',**k})
pci('PEX9797',B,'PEX','',3,97,src='https://www.broadcom.com/products/pcie-switches-retimers/pcie-switches/pex9797',note='브로드컴이 2014년에 산 PLX의 계열.')
pci('PEX88096',B,'PEX','',4,98,src='https://www.broadcom.com/products/pcie-switches-retimers/pcie-switches/pex88096')
pci('PEX89144',B,'PEX','2022-02',5,144,src='https://www.broadcom.com/products/pcie-switches-retimers/expressfabric/gen5/pex89144')
pci('PEX90144',B,'PEX','2025-02',6,144,src='https://www.broadcom.com/products/pcie-switches-retimers/expressfabric/gen6/pex90144')
MC='Microchip'
pci('Switchtec PFX Gen 3',MC,'Switchtec','2016-08',3,96,src='https://www.servethehome.com/a-new-pcie-switch-option-the-microsemi-switchtec-pcie-3-switch')
pci('Switchtec PFX Gen 4',MC,'Switchtec','',4,100,src='https://www.mouser.com/new/microchip/microchip-switchtec-pfx-switches')
pci('Switchtec PFX Gen 5',MC,'Switchtec','2021-02',5,100,src='https://techpowerup.com/278136/microchip-announces-worlds-first-pci-express-5-0-switches')
pci('Switchtec Gen 6',MC,'Switchtec','2025-10',6,160,proc='3nm',parts='PM60160',src='https://www.globenewswire.com/news-release/2025/10/13/3165386/0/en/Microchip-Unveils-First-3-nm-PCIe-Gen-6-Switch-to-Power-Modern-AI-Infrastructure.html')
pci('Scorpio X-Series','Astera Labs','Scorpio','2026-05',6,320,note='GPU끼리 잇는 용도. 앞서 2024년 10월에 GPU와 CPU · 저장장치를 잇는 P-Series가 나왔다.',src='https://ir.asteralabs.com/news-releases/news-release-details/astera-labs-broadens-scorpio-x-series-smart-fabric-switch')
pci('Apollo (XC50256)','XConn','Apollo','2023',5,256,parts='XC50256',note='CXL 2.0으로 메모리를 여러 서버가 나눠 쓰게 한다. 마벨은 2026년 1월에 XConn을 사기로 했다.',src='https://prnewswire.com/news-releases/xconn-technologies-launches-the-industrys-first-and-only-hybrid-cxl-2-0-and-pcie-gen-5-switch-301895313.html')
pci('Structera S 30260',M,'Structera','2026',6,260,note='CXL 메모리 스위치.',st='발표',src='https://cn.marvell.com/blogs/structera-s-scaling-the-ai-memory-wall-with-cxl-switching.html')

COLS=[('name','제품','s',190),('maker','만든 곳','s',90),('kind','종류','s',130),('fam','계열','s',90),('rel','나온 때','d',90),('bw','한 방향 (Tb/s)','n',84),('said','회사가 적은 값','s',150),('lane','SerDes (수 × 속도)','s',150),('port','문','s',120),('proc','공정','n',90),('tr','트랜지스터','t',90),('die','다이 면적','m',80),('buf','칩 안 버퍼','b',84),('ext','칩 밖 버퍼','s',100),('lat','지연','q',70),('tdp','전력','w',90),('parts','부품 번호','s',110),('sys','들어간 장비','s',240),('st','상태','s',60),('basis','근거','s',150),('note','메모','s',320),('src','출처','u',170)]
VIEWS=[dict(id='main',label='한눈에',cols='name maker kind rel bw lane port proc buf'.split()),dict(id='size',label='크기와 성격',cols='name bw proc tr die buf ext lat tdp'.split()),dict(id='port',label='문과 장비',cols='name bw said lane port sys'.split()),dict(id='num',label='부품 번호와 근거',cols='name parts fam basis note src'.split())]
UI=dict(home='',first='회사 → 계열 → 세대',find='이름 · 부품 번호 · 장비 찾기',filters=[['maker','만든 곳'],['kind','종류'],['fam','계열']])
ids=[c[0] for c in COLS]; n=collections.Counter(r['name'] for r in R); assert max(n.values())==1,[k for k,v in n.items() if v>1]
bad=[r['name'] for r in R if re.match(r'https?://[^/]+/?$',r['src']) or r['src'].endswith('/') and re.search(r'/\d\d/$',r['src'])]; assert not bad,bad
json.dump(dict(columns=[dict(id=a,label=b,type=c,w=d) for a,b,c,d in COLS],views=VIEWS,rows=[[['' if r[i] is None else r[i] for i in ids],0,[]] for r in R],asOf=ASOF,ui=UI),open(os.path.join(out,'switch.json'),'w',encoding='utf-8',newline='\n'),ensure_ascii=False,separators=(',',':'))
print(len(R),'행',collections.Counter(r['maker'] for r in R).most_common(),collections.Counter(r['kind'] for r in R).most_common()); print({i:sum(1 for r in R if r[i] not in('',None)) for i in ids})
