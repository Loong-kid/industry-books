# GPU 비교표에 이 책이 보탠 것.
# 출처: 위키백과 List of Nvidia / AMD graphics processing units · Transistor count · AMD Instinct,
#       에포크 AI "Machine Learning Hardware"(CC BY 4.0) (2026-12-22 확인)
W = 'https://en.wikipedia.org/wiki/'
NV, AM, IN = W + 'List_of_Nvidia_graphics_processing_units', W + 'List_of_AMD_graphics_processing_units', W + 'AMD_Instinct'
EP = 'https://epoch.ai/data/machine-learning-hardware'
M, B = 10**4, 10**8


def nv(n, d, a, p, sh, clk, fp, vr, vt, bus, bw, tr, die, tdp, price, note=''):
    return ('NVIDIA', n, d, a, p, sh, clk, fp, vr, vt, bus, bw, tr, die, tdp, price, note, NV)


def am(n, d, a, p, sh, clk, fp, vr, vt, bus, bw, tr, die, tdp, price, note='', maker='ATI'):
    return (maker, n, d, a, p, sh, clk, fp, vr, vt, bus, bw, tr, die, tdp, price, note, AM)


def fx(n, d, p, clk, vr, bus, bw, tr, price, note, page):
    return ('3dfx', n, d, 'SST', p, '', clk, '', vr, '', bus, bw, tr, None, '', price, note, W + page)


GNEW = [
    # 3D 카드의 시작
    nv('NV1', '1995-09-30', 'NV1', 'SGS 500 nm', '', '75 MHz', '', '2 MB', 'EDO', '64-bit', '0.48 GB/s', 100 * M, None, '', 299, '엔비디아의 첫 칩. 사각형으로 그려 실패했다(7장)'),
    fx('Voodoo Graphics', '1996-11', 'TSMC 500 nm', '50 MHz', '4 MB', '', '', 100 * M, 299, '3D만 맡는 덧카드. PC 게임에 3D를 들여왔다(6장)', 'Voodoo_Graphics'),
    nv('Riva 128', '1997-04-01', 'NV3', 'SGS 350 nm', '', '100 MHz', '', '4 MB', 'SDR', '128-bit', '1.6 GB/s', 350 * M, None, '', 199, '회사를 살린 두 번째 칩(7장)'),
    fx('Voodoo2', '1998-02', 'TSMC 350 nm', '90 MHz', '8 · 12 MB', '', '', 400 * M, None, '두 장을 이어 쓰는 SLI의 시작(6장)', 'Voodoo2'),
    nv('Riva TNT', '1998-08-31', 'NV4', 'TSMC 350 nm', '', '90 MHz', '', '16 MB', 'SDR', '128-bit', '1.76 GB/s', 700 * M, None, '', 199),
    nv('Riva TNT2 Ultra', '1999-03-12', 'NV5', 'TSMC 250 nm', '', '150 MHz', '', '32 MB', 'SDR', '128-bit', '2.93 GB/s', 1500 * M, None, '', 299),
    fx('Voodoo3 3000', '1999-04', 'TSMC 250 nm', '166 MHz', '16 MB', '128-bit', '2.66 GB/s', 810 * M, None, '2D와 3D를 한 칩에', 'Voodoo3'),
    am('Rage 128 Pro', '1999-08', 'Rage 4', 'TSMC 250 nm', '', '125 MHz', '', '32 MB', 'SDR', '128-bit', '2.29 GB/s', 800 * M, 70, '', None),
    nv('GeForce 256 DDR', '1999-12-13', 'NV10', 'TSMC 220 nm', '', '120 MHz', '', '32 MB', 'DDR', '128-bit', '4.8 GB/s', 1700 * M, 139, '', 249, '엔비디아가 GPU라는 이름을 붙인 카드의 DDR판. 첫 판은 10월(8장)'),
    # 고정 기능에서 셰이더로
    am('Radeon DDR (7200)', '2000-04-01', 'R100', 'TSMC 180 nm', '', '183 MHz', '', '64 MB', 'DDR', '128-bit', '5.9 GB/s', 3000 * M, 97, '', None, '첫 라데온'),
    fx('Voodoo5 5500', '2000-06', '250 nm', '166 MHz', '64 MB', '', '', 2800 * M, None, '칩 두 개를 단 3dfx의 마지막 카드(8장)', 'Voodoo_5'),
    nv('GeForce2 Ultra', '2000-08-14', 'NV15', 'TSMC 180 nm', '', '250 MHz', '', '64 MB', 'DDR', '128-bit', '7.36 GB/s', 2500 * M, 88, '', 499),
    nv('GeForce3', '2001-02-27', 'NV20', 'TSMC 150 nm', '4 픽셀 + 1 정점', '200 MHz', '', '64 MB', 'DDR', '128-bit', '7.36 GB/s', 5700 * M, 128, '', 449, '프로그램할 수 있는 셰이더의 시작(10장)'),
    am('Radeon 8500', '2001-08-14', 'R200', 'TSMC 150 nm', '4 픽셀 + 2 정점', '275 MHz', '', '64 MB', 'DDR', '128-bit', '8.8 GB/s', 6000 * M, None, '', None),
    nv('GeForce4 Ti 4600', '2002-02-06', 'NV25', 'TSMC 150 nm', '4 픽셀 + 2 정점', '300 MHz', '', '128 MB', 'DDR', '128-bit', '10.4 GB/s', 6300 * M, 142, '', 399),
    am('Radeon 9700 Pro', '2002-07-18', 'R300', 'TSMC 150 nm', '8 픽셀 + 4 정점', '325 MHz', '', '128 MB', 'DDR', '256-bit', '19.8 GB/s', 10700 * M, 218, '', None, 'ATI가 처음으로 엔비디아를 크게 앞선 카드(10장)'),
    nv('GeForce FX 5800 Ultra', '2003-03-06', 'NV30', 'TSMC 130 nm', '4 픽셀 + 3 정점', '500 MHz', '', '128 MB', 'GDDR2', '128-bit', '16 GB/s', 12500 * M, 199, '66W', 399, '헤어드라이어라는 놀림을 받은 냉각팬'),
    am('Radeon 9800 XT', '2003-09-09', 'R360', 'TSMC 150 nm', '8 픽셀 + 4 정점', '412 MHz', '', '256 MB', 'DDR', '256-bit', '23.4 GB/s', 11700 * M, 218, '', None),
    nv('GeForce FX 5950 Ultra', '2003-10-23', 'NV38', 'TSMC 130 nm', '4 픽셀 + 3 정점', '475 MHz', '', '256 MB', 'DDR', '256-bit', '30.4 GB/s', 13500 * M, 207, '74W', 499),
    am('Radeon X800 XT', '2004-05-04', 'R420', 'TSMC 130 nm', '16 픽셀 + 6 정점', '500 MHz', '', '256 MB', 'GDDR3', '256-bit', '32 GB/s', 16000 * M, None, '', None),
    nv('GeForce 6800 Ultra', '2004-04-14', 'NV40', 'IBM 130 nm', '16 픽셀 + 6 정점', '400 MHz', '', '256 MB', 'GDDR3', '256-bit', '35.2 GB/s', 22200 * M, 287, '81W', 499),
    nv('GeForce 7800 GTX', '2005-06-22', 'G70', 'TSMC 110 nm', '24 픽셀 + 8 정점', '430 MHz', '', '256 MB', 'GDDR3', '256-bit', '38.4 GB/s', 30200 * M, 333, '86W', 599),
    am('Radeon X1800 XT', '2005-10-05', 'R520', 'TSMC 90 nm', '16 픽셀 + 8 정점', '625 MHz', '', '512 MB', 'GDDR3', '256-bit', '48 GB/s', 32100 * M, 288, '113W', 549),
    am('Radeon X1900 XTX', '2006-01-24', 'R580', 'TSMC 90 nm', '48 픽셀 + 8 정점', '650 MHz', '', '512 MB', 'GDDR3', '256-bit', '49.6 GB/s', 38400 * M, 352, '135W', 649),
    nv('GeForce 7900 GTX', '2006-03-09', 'G71', 'TSMC 90 nm', '24 픽셀 + 8 정점', '650 MHz', '', '512 MB', 'GDDR3', '256-bit', '51.2 GB/s', 27800 * M, 196, '84W', 499),
    # 통합 셰이더
    nv('GeForce 8800 GTX', '2006-11-08', 'G80 / Tesla', 'TSMC 90 nm', '128', '1350 MHz(셰이더)', '0.346 TFLOPS', '768 MB', 'GDDR3', '384-bit', '86.4 GB/s', 68100 * M, 484, '155W', 599, '계산 장치를 하나로 통일한 첫 지포스. 쿠다의 출발점(11장)'),
    am('Radeon HD 2900 XT', '2007-05-14', 'R600 / TeraScale', 'TSMC 80 nm', '320', '743 MHz', '0.476 TFLOPS', '512 MB', 'GDDR3', '512-bit', '105.6 GB/s', 72000 * M, 420, '215W', 399, 'AMD가 ATI를 산 뒤의 첫 큰 칩(13장)', 'AMD'),
    nv('GeForce 8800 GT', '2007-10-29', 'G92 / Tesla', 'TSMC 65 nm', '112', '1500 MHz(셰이더)', '0.336 TFLOPS', '512 MB', 'GDDR3', '256-bit', '57.6 GB/s', 75400 * M, 324, '125W', 349),
    am('Radeon HD 3870', '2007-11-19', 'RV670', 'TSMC 55 nm', '320', '777 MHz', '0.497 TFLOPS', '512 MB', 'GDDR4', '256-bit', '72.1 GB/s', 66600 * M, 192, '106W', 219, '작은 칩 전략의 시작(13장)', 'AMD'),
    nv('GeForce 9800 GTX', '2008-03-28', 'G92 / Tesla', 'TSMC 65 nm', '128', '1688 MHz(셰이더)', '0.432 TFLOPS', '512 MB', 'GDDR3', '256-bit', '70.4 GB/s', 75400 * M, 324, '140W', 299),
    nv('GeForce GTX 280', '2008-06-16', 'GT200 / Tesla', 'TSMC 65 nm', '240', '1296 MHz(셰이더)', '0.622 TFLOPS', '1 GB', 'GDDR3', '512-bit', '141.7 GB/s', 14 * B, 576, '236W', 649),
    am('Radeon HD 4870', '2008-06-25', 'RV770', 'TSMC 55 nm', '800', '750 MHz', '1.20 TFLOPS', '512 MB', 'GDDR5', '256-bit', '115.2 GB/s', 95600 * M, 256, '150W', 299, '첫 GDDR5. GTX 280의 절반도 안 되는 값(13장)', 'AMD'),
    am('Radeon HD 5870', '2009-09-23', 'Cypress', 'TSMC 40 nm', '1600', '850 MHz', '2.72 TFLOPS', '1 GB', 'GDDR5', '256-bit', '153.6 GB/s', 215400 * M, 334, '188W', 379, '첫 다이렉트X 11 카드', 'AMD'),
    nv('GeForce GTX 480', '2010-03-26', 'GF100 / Fermi', 'TSMC 40 nm', '480', '1401 MHz(셰이더)', '1.35 TFLOPS', '1.5 GB', 'GDDR5', '384-bit', '177.4 GB/s', 31 * B, 529, '250W', 499, '계산용 GPU로 방향을 튼 페르미(14장)'),
    nv('GeForce GTX 580', '2010-11-09', 'GF110 / Fermi', 'TSMC 40 nm', '512', '1544 MHz(셰이더)', '1.58 TFLOPS', '1.5 GB', 'GDDR5', '384-bit', '192.4 GB/s', 30 * B, 520, '244W', 499, '알렉스넷을 가르친 카드. 두 장을 썼다(15장)'),
    am('Radeon HD 6970', '2010-12-15', 'Cayman', 'TSMC 40 nm', '1536', '880 MHz', '2.70 TFLOPS', '2 GB', 'GDDR5', '256-bit', '176 GB/s', 26.4 * B, 389, '250W', 369, '', 'AMD'),
    am('Radeon HD 7970', '2011-12-22', 'Tahiti / GCN', 'TSMC 28 nm', '2048', '925 MHz', '3.79 TFLOPS', '3 GB', 'GDDR5', '384-bit', '264 GB/s', 43.1 * B, 352, '250W', 550, '라이트코인 채굴로 품절(17장)', 'AMD'),
    nv('GeForce GTX 680', '2012-03-22', 'GK104 / Kepler', 'TSMC 28 nm', '1536', '1058 MHz', '3.25 TFLOPS', '2 GB', 'GDDR5', '256-bit', '192.3 GB/s', 35.4 * B, 294, '195W', 499),
    nv('GeForce GTX TITAN', '2013-02-21', 'GK110 / Kepler', 'TSMC 28 nm', '2688', '876 MHz', '4.71 TFLOPS', '6 GB', 'GDDR5', '384-bit', '288.4 GB/s', 70.8 * B, 561, '250W', 999, '슈퍼컴퓨터 칩을 게이머에게(14장)'),
    am('Radeon R9 290X', '2013-10-24', 'Hawaii / GCN 2', 'TSMC 28 nm', '2816', '1000 MHz', '5.63 TFLOPS', '4 GB', 'GDDR5', '512-bit', '320 GB/s', 62 * B, 438, '250W', 549, '', 'AMD'),
    nv('GeForce GTX 780 Ti', '2013-11-07', 'GK110 / Kepler', 'TSMC 28 nm', '2880', '928 MHz', '5.35 TFLOPS', '3 GB', 'GDDR5', '384-bit', '336.6 GB/s', 70.8 * B, 561, '250W', 699),
    nv('GeForce GTX 980', '2014-09-18', 'GM204 / Maxwell', 'TSMC 28 nm', '2048', '1216 MHz', '4.98 TFLOPS', '4 GB', 'GDDR5', '256-bit', '224.4 GB/s', 52 * B, 398, '165W', 549, '같은 28나노에서 전력을 크게 줄였다'),
    nv('GeForce GTX 970', '2014-09-19', 'GM204 / Maxwell', 'TSMC 28 nm', '1664', '1178 MHz', '3.92 TFLOPS', '4 GB(3.5 + 0.5)', 'GDDR5', '256-bit', '224.4 GB/s', 52 * B, 398, '148W', 329),
    nv('GeForce GTX 980 Ti', '2015-06-02', 'GM200 / Maxwell', 'TSMC 28 nm', '2816', '1076 MHz', '6.06 TFLOPS', '6 GB', 'GDDR5', '384-bit', '336.6 GB/s', 80 * B, 601, '250W', 649),
    am('Radeon R9 Fury X', '2015-06-24', 'Fiji / GCN 3', 'TSMC 28 nm', '4096', '1050 MHz', '8.60 TFLOPS', '4 GB', 'HBM', '4096-bit', '512 GB/s', 89 * B, 596, '275W', 649, '첫 HBM 그래픽 카드(19장)', 'AMD'),
    nv('GeForce GTX 1080', '2016-05-27', 'GP104 / Pascal', 'TSMC 16 nm', '2560', '1733 MHz', '8.87 TFLOPS', '8 GB', 'GDDR5X', '256-bit', '320.3 GB/s', 72 * B, 314, '180W', 599),
    am('Radeon RX 480', '2016-06-29', 'Polaris 10 / GCN 4', 'GF 14 nm', '2304', '1266 MHz', '5.83 TFLOPS', '8 GB', 'GDDR5', '256-bit', '256 GB/s', 57 * B, 232, '150W', 239, '이더리움 채굴 열풍의 주인공(17장)', 'AMD'),
    nv('GeForce GTX 1080 Ti', '2017-03-10', 'GP102 / Pascal', 'TSMC 16 nm', '3584', '1582 MHz', '11.34 TFLOPS', '11 GB', 'GDDR5X', '352-bit', '484.4 GB/s', 118 * B, 471, '250W', 699),
    am('Radeon RX Vega 64', '2017-08-14', 'Vega 10 / GCN 5', 'GF 14 nm', '4096', '1546 MHz', '12.67 TFLOPS', '8 GB', 'HBM2', '2048-bit', '483.8 GB/s', 125 * B, 486, '295W', 499, '', 'AMD'),
    # 광선 추적과 AI
    nv('GeForce RTX 2080 Ti', '2018-09-20', 'TU102 / Turing', 'TSMC 12 nm', '4352', '1545 MHz', '13.45 TFLOPS', '11 GB', 'GDDR6', '352-bit', '616 GB/s', 186 * B, 754, '250W', 999, '광선 추적과 AI 장치를 처음 넣은 세대(24장)'),
    nv('GeForce RTX 2060', '2019-01-07', 'TU106 / Turing', 'TSMC 12 nm', '1920', '1680 MHz', '6.45 TFLOPS', '6 GB', 'GDDR6', '192-bit', '336 GB/s', 108 * B, 445, '160W', 349),
    am('Radeon VII', '2019-02-07', 'Vega 20 / GCN 5', 'TSMC 7 nm', '3840', '1800 MHz', '13.82 TFLOPS', '16 GB', 'HBM2', '4096-bit', '1 TB/s', 132.3 * B, 331, '300W', 699, '첫 7나노 게임 GPU', 'AMD'),
    am('Radeon RX 5700 XT', '2019-07-07', 'Navi 10 / RDNA', 'TSMC 7 nm', '2560', '1905 MHz', '9.75 TFLOPS', '8 GB', 'GDDR6', '256-bit', '448 GB/s', 103 * B, 251, '225W', 399, '', 'AMD'),
    nv('GeForce RTX 3080', '2020-09-17', 'GA102 / Ampere', 'Samsung 8 nm', '8704', '1710 MHz', '29.77 TFLOPS', '10 GB', 'GDDR6X', '320-bit', '760.3 GB/s', 283 * B, 628, '320W', 699, '채굴과 품귀로 정가에 살 수 없던 카드(17장)'),
    nv('GeForce RTX 3090', '2020-09-24', 'GA102 / Ampere', 'Samsung 8 nm', '10496', '1695 MHz', '35.58 TFLOPS', '24 GB', 'GDDR6X', '384-bit', '936.2 GB/s', 283 * B, 628, '350W', 1499),
    am('Radeon RX 6800 XT', '2020-11-18', 'Navi 21 / RDNA 2', 'TSMC 7 nm', '4608', '2250 MHz', '20.74 TFLOPS', '16 GB', 'GDDR6', '256-bit', '512 GB/s', 268 * B, 520, '300W', 649, '큰 캐시(128 MB)로 좁은 메모리를 메웠다', 'AMD'),
    am('Radeon RX 6900 XT', '2020-12-08', 'Navi 21 / RDNA 2', 'TSMC 7 nm', '5120', '2250 MHz', '23.04 TFLOPS', '16 GB', 'GDDR6', '256-bit', '512 GB/s', 268 * B, 520, '300W', 999, '', 'AMD'),
    nv('GeForce RTX 4080', '2022-11-16', 'AD103 / Ada', 'TSMC 4N', '9728', '2505 MHz', '48.74 TFLOPS', '16 GB', 'GDDR6X', '256-bit', '716.8 GB/s', 459 * B, 379, '320W', 1199),
    am('Radeon RX 7900 XTX', '2022-12-13', 'Navi 31 / RDNA 3', 'TSMC N5 + N6', '6144', '2500 MHz', '61.44 TFLOPS', '24 GB', 'GDDR6', '384-bit', '960 GB/s', 577 * B, 529, '355W', 999, '칩렛으로 나눈 첫 게임 GPU', 'AMD'),
    nv('GeForce RTX 4060', '2023-06-29', 'AD107 / Ada', 'TSMC 4N', '3072', '2460 MHz', '15.11 TFLOPS', '8 GB', 'GDDR6', '128-bit', '272 GB/s', 189 * B, 159, '115W', 299),
    nv('GeForce RTX 4080 Super', '2024-01-31', 'AD103 / Ada', 'TSMC 4N', '10240', '2550 MHz', '52.22 TFLOPS', '16 GB', 'GDDR6X', '256-bit', '736.3 GB/s', 459 * B, 379, '320W', 999),
    nv('GeForce RTX 5080', '2025-01-30', 'GB203 / Blackwell', 'TSMC 4N', '10752', '2617 MHz', '56.28 TFLOPS', '16 GB', 'GDDR7', '256-bit', '960 GB/s', 456 * B, 378, '360W', 999),
    nv('GeForce RTX 5060', '2025-05-19', 'GB206 / Blackwell', 'TSMC 4N', '3840', '2497 MHz', '19.18 TFLOPS', '8 GB', 'GDDR7', '128-bit', '448 GB/s', 219 * B, 181, '145W', 299),
    am('Radeon RX 9060 XT 16GB', '2025-06-05', 'Navi 44 / RDNA 4', 'TSMC N4P', '2048', '3130 MHz', '25.64 TFLOPS', '16 GB', 'GDDR6', '128-bit', '320 GB/s', 297 * B, 199, '160W', 349, '', 'AMD'),
]

# 대시보드 표의 빈칸 가운데 채운 것
GFILL = {
    'GeForce RTX 5090': dict(tr=922 * B, die=750, price=1999, fp='104.75 TFLOPS'),
    'GeForce RTX 5070': dict(tr=311 * B, die=263, price=549, fp='30.72 TFLOPS'),
    'GeForce RTX 4090': dict(tr=763 * B, die=608.5, price=1599, fp='82.58 TFLOPS'),
    'GeForce RTX 3060 12GB': dict(tr=120 * B, die=276, price=329, fp='12.74 TFLOPS'),
    'GeForce GTX 1060 6GB': dict(tr=44 * B, die=200, price=249, fp='4.37 TFLOPS'),
    'Radeon RX 9070 XT': dict(tr=539 * B, die=357, price=599, fp='48.66 TFLOPS'),
    'Radeon RX 7800 XT': dict(tr=281 * B, die=346, price=499, fp='37.32 TFLOPS'),
    'Radeon RX 7600': dict(tr=133 * B, die=204, price=269, fp='21.75 TFLOPS'),
}


def ai(maker, n, u, d, a, p, mem, bw, f4, f8, f16, f32, tr, die, tdp, price, note, src):
    return (maker, n, u, d, a, p, mem, bw, f4, f8, f16, f32, tr, die, tdp, price, note, src)


G = 'GPU 모듈'
ANEW = [
    ai('NVIDIA', 'Tesla C2050', G, '2009-11', 'Fermi', 'TSMC 40 nm', '3 GB GDDR5', '144 GB/s', '', '', '', '1.03 TFLOPS', 31 * B, 529, '238 W', None, '오류를 고치는 메모리를 갖춘 첫 계산용 GPU(14장)', EP),
    ai('NVIDIA', 'Tesla K20X', G, '2012-11-12', 'Kepler', 'TSMC 28 nm', '6 GB GDDR5', '250 GB/s', '', '', '', '3.94 TFLOPS', 70.8 * B, 561, '235 W', 7699, '슈퍼컴퓨터 타이탄(14장)', EP),
    ai('NVIDIA', 'Tesla K80', '카드(GPU 2개)', '2014-11-17', 'Kepler', 'TSMC 28 nm', '24 GB GDDR5', '480 GB/s', '', '', '', '8.7 TFLOPS', None, None, '300 W', 5000, 'GPU 둘을 얹은 카드', EP),
    ai('NVIDIA', 'Tesla P40', G, '2016-09-13', 'Pascal', 'TSMC 16 nm', '24 GB GDDR5', '346 GB/s', '', '', '', '11.8 TFLOPS', 118 * B, 471, '250 W', 5699, '추론용', EP),
    ai('NVIDIA', 'Tesla T4', G, '2018-09-13', 'Turing', 'TSMC 12 nm', '16 GB GDDR6', '320 GB/s', '', '', '65 TFLOPS', '8.1 TFLOPS', 136 * B, 545, '70 W', None, '클라우드에 가장 널리 깔린 추론 카드 가운데 하나', EP),
    ai('NVIDIA', 'A100 SXM 40GB', G, '2020-05-14', 'Ampere', 'TSMC N7', '40 GB HBM2', '1.555 TB/s', '', '', '312 / 624 TFLOPS', '19.5 TFLOPS', 542 * B, 826, '400 W', 15000, '처음 나온 A100(18장)', EP),
    ai('NVIDIA', 'H100 PCIe', G, '2022-09-20', 'Hopper', 'TSMC 4N', '80 GB HBM2E', '2.04 TB/s', '', '', '756 / 1512 TFLOPS', '51 TFLOPS', 800 * B, 814, '350 W', None, '', EP),
    ai('NVIDIA', 'A800 SXM', G, '2022-08-11', 'Ampere', 'TSMC N7', '80 GB HBM2E', '2.04 TB/s', '', '', '312 / 624 TFLOPS', '19.5 TFLOPS', 542 * B, 826, '400 W', None, '수출 통제에 맞춰 칩 사이 연결을 늦춘 판(23장)', EP),
    ai('NVIDIA', 'H800 SXM', G, '2023-03-21', 'Hopper', 'TSMC 4N', '80 GB HBM3', '3.36 TB/s', '', '', '989 / 1979 TFLOPS', '67 TFLOPS', 800 * B, 814, '700 W', None, '중국용 H100. 딥시크가 쓴 칩(23장)', EP),
    ai('NVIDIA', 'H20', G, '2023-11-09', 'Hopper', 'TSMC 4N', '96 GB HBM3', '4 TB/s', '', '', '148 / 296 TFLOPS', '', None, 814, '400 W', 12000, '계산을 크게 깎고 메모리는 남긴 중국용(23장)', EP),
    ai('NVIDIA', 'L4', G, '2023-03-21', 'Ada', 'TSMC 4N', '24 GB GDDR6', '300 GB/s', '', '', '121 TFLOPS', '30.3 TFLOPS', 358 * B, 294, '72 W', None, '저전력 추론 카드', EP),
    ai('AMD', 'Radeon Instinct MI25', G, '2017-06-20', 'GCN 5', 'GF 14 nm', '16 GB HBM2', '484 GB/s', '', '', '24.6 TFLOPS', '12.3 TFLOPS', 125 * B, 510, '300 W', None, 'AMD의 첫 AI 카드 묶음(22장)', IN),
    ai('AMD', 'Radeon Instinct MI60', G, '2018-11-18', 'GCN 5', 'TSMC N7', '32 GB HBM2', '1.02 TB/s', '', '', '29.5 TFLOPS', '14.7 TFLOPS', 132 * B, 331, '300 W', None, '첫 7나노 데이터센터 GPU', IN),
    ai('AMD', 'Instinct MI100', G, '2020-11-16', 'CDNA', 'TSMC N7', '32 GB HBM2', '1.23 TB/s', '', '', '184.6 TFLOPS', '23.1 TFLOPS', 256 * B, 750, '300 W', None, '그래픽 기능을 떼어 낸 계산 전용 설계', IN),
    ai('AMD', 'Instinct MI250X', G, '2021-11-08', 'CDNA 2', 'TSMC N6', '128 GB HBM2E', '3.28 TB/s', '', '', '383 TFLOPS', '47.9 TFLOPS', 582 * B, 1540, '500 W', 14500, '슈퍼컴퓨터 프런티어(14 · 22장)', IN),
    ai('AMD', 'Instinct MI300A', 'CPU + GPU', '2023-12-06', 'CDNA 3', 'TSMC N5 + N6', '128 GB HBM3', '5.3 TB/s', '', '1961 TFLOPS', '981 TFLOPS', '122.6 TFLOPS', 1460 * B, 1017, '550~760 W', None, 'CPU와 GPU를 한 묶음에. 엘캐피탄', IN),
    ai('AMD', 'Instinct MI300X', G, '2023-12-06', 'CDNA 3', 'TSMC N5 + N6', '192 GB HBM3', '5.3 TB/s', '', '2615 TFLOPS', '1307 TFLOPS', '163.4 TFLOPS', 1530 * B, 1017, '750 W', 15000, 'H100보다 큰 메모리로 추론을 겨눴다(22장)', IN),
    ai('AMD', 'Instinct MI325X', G, '2024-10-10', 'CDNA 3', 'TSMC N5 + N6', '256 GB HBM3E', '6 TB/s', '', '2615 TFLOPS', '1307 TFLOPS', '163.4 TFLOPS', 1530 * B, 1017, '1000 W', None, '', IN),
    ai('AMD', 'Instinct MI350X', G, '2025-06-12', 'CDNA 4', 'TSMC N3 + N6', '288 GB HBM3E', '8 TB/s', '', '4600 TFLOPS', '2300 TFLOPS', '144.2 TFLOPS', 1850 * B, 1017, '1000 W', 25000, '', IN),
    ai('AMD', 'Instinct MI355X', G, '2025-06-12', 'CDNA 4', 'TSMC N3 + N6', '288 GB HBM3E', '8 TB/s', '', '5000 TFLOPS', '2500 TFLOPS', '157.3 TFLOPS', 1850 * B, 1017, '1400 W', 30000, '물로 식히는 판', IN),
    ai('AMD', 'Instinct MI455X', G, '2026-07-23', 'CDNA 5', '', '432 GB HBM4', '23.3 TB/s', '', '', '5 PFLOPS', '', None, None, '', None, '헬리오스 랙에 들어가는 세대', EP),
    ai('Intel', 'Data Center GPU Max 1550', G, '2023-01-10', 'Ponte Vecchio', 'Intel 7 + TSMC N5', '128 GB HBM2E', '3.28 TB/s', '', '', '', '52 TFLOPS', 1000 * B, 1280, '600 W', None, '슈퍼컴퓨터 오로라. 조각 47개를 이어 붙였다(22장)', EP),
    ai('Biren', 'BR100', G, '2022-08-22', 'Biren', 'TSMC 7 nm', '64 GB HBM2E', '1.64 TB/s', '', '', '1024 TFLOPS', '', 770 * B, 1074, '550 W', None, '중국 GPU. 수출 통제로 TSMC 생산이 막혔다(23장)', EP),
    ai('Moore Threads', 'MTT S4000', G, '2023-12-19', 'MUSA', '', '48 GB GDDR6', '768 GB/s', '', '', '100 TFLOPS', '25 TFLOPS', None, None, '450 W', None, '중국 GPU(23장)', EP),
]

AFILL = {
    'GK180': dict(name='Tesla K40 (GK180)', bw='288 GB/s', price=7699, src=EP),
    'GM200': dict(name='Tesla M40 (GM200)', bw='288 GB/s', price=10799, src=EP),
    'Tesla P100 SXM2 16GB': dict(price=5699),
    'GV100': dict(name='Tesla V100 SXM2 16GB (GV100)', fp16='125 TFLOPS', nv='300 GB/s', price=11500, src=EP),
    'H100 SXM': dict(price=33600),
    'H200 SXM': dict(rel='2024-11-18', proc='TSMC 4N', tr=800 * B, die=814, price=30000),
    'B200 · HGX/DGX 프로파일': dict(rel='2024-11-15'),
    'B300 · HGX 프로파일': dict(rel='2025-08-22', tr=2080 * B),
    'GB200': dict(rel='2025-02-15'),
    'Blackwell Ultra · GB300 프로파일': dict(rel='2025-08-22', price=43000),
}
