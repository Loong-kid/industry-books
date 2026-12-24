# 공유기 안테나에서 휴대폰까지 가는 빛 한 줄기를 셈한다. numpy만 있으면 된다.
import numpy as np
c, e, h, me = 299792458.0, 1.602176634e-19, 6.62607015e-34, 9.1093837e-31
mu0 = 1.25663706127e-6
eps0 = 1 / (mu0 * c**2)
Z0 = mu0 * c
F, P, R, WIRE = 2.45e9, 0.1, 5.0, 1e-3          # 진동수, 내보내는 전력, 거리, 안테나 굵기
n_cu, s_cu = 8.49e28, 5.96e7                     # 구리의 전자 밀도와 전도도
lam, w = c / F, 2 * np.pi * F

def dipole(L_over_lam=0.5, N=200001):
    """가운데로 전류를 넣는 곧은 안테나: (방사 저항, 지향성)"""
    t = np.linspace(1e-9, np.pi - 1e-9, N); a = np.pi * L_over_lam
    g = ((np.cos(a * np.cos(t)) - np.cos(a)) / np.sin(t))**2
    f = g * np.sin(t); I = np.sum((f[1:] + f[:-1]) / 2) * (t[1] - t[0])
    return Z0 / (2 * np.pi) * I / np.sin(a)**2, 2 * g.max() / I

def work_resistance(N=200001):
    """같은 반파장 안테나의 방사 저항을, 막대 위의 전류가 장을 거슬러 하는 일로 다시 구한다"""
    z = np.linspace(-0.25, 0.25, N); k = 2 * np.pi               # 길이의 단위는 파장
    f = lambda r: k * np.sinc(k * r / np.pi)                      # sin(kr)/r
    g = (f(0.25 - z) + f(0.25 + z)) * np.cos(k * z)
    return Z0 / (4 * np.pi) * np.sum((g[1:] + g[:-1]) / 2) * (z[1] - z[0])

def skin(sigma, f): return 1 / np.sqrt(np.pi * f * mu0 * sigma)

def relax(top=1.0, n=41, tol=1e-7):
    """네모 상자의 전위: 위 뚜껑만 1볼트, 나머지 벽은 0볼트"""
    V = np.zeros((n, n)); V[0, 1:-1] = top; k = 0
    while True:
        U = V.copy()
        V[1:-1, 1:-1] = (U[2:, 1:-1] + U[:-2, 1:-1] + U[1:-1, 2:] + U[1:-1, :-2]) / 4
        k += 1
        if abs(V - U).max() < tol: return V, k

def fdtd(n_glass=1.5, N=3000, steps=2600):
    """공기에서 유리로 가는 짧은 펄스. (반사된 E, 넘어간 E)를 들어온 E에 견준 값"""
    x = np.arange(N); eps = np.where(x < 1500, 1.0, n_glass**2); S = 0.5
    E = np.exp(-((x - 700) / 40.0)**2); H = np.exp(-((x[:-1] + 0.5 - 700 + 0.5 * S) / 40.0)**2)
    for _ in range(steps):
        H -= S * (E[1:] - E[:-1])                        # 패러데이의 법칙 한 줄
        E[1:-1] -= S / eps[1:-1] * (H[1:] - H[:-1])      # 앙페르 · 맥스웰의 법칙 한 줄
    a, b = E[:1500], E[1500:]
    return a[np.abs(a).argmax()], b[np.abs(b).argmax()]

if __name__ == '__main__':
    Rr, D = dipole(); I0 = np.sqrt(2 * P / Rr)
    d = skin(s_cu, F); J = I0 / (np.pi * WIRE * d); v = J / (n_cu * e)
    S = D * P / (4 * np.pi * R**2); E0 = np.sqrt(2 * Z0 * S); A = D * lam**2 / (4 * np.pi)
    print(f'파장 {lam*100:.2f} cm, 반파장 {lam*50:.2f} cm, 주기 {1e12/F:.0f} ps')
    print(f'방사 저항 {Rr:.2f} 옴, 지향성 {D:.3f}, 전류 진폭 {I0*1e3:.1f} mA')
    print(f'다른 길로 구한 방사 저항 {work_resistance():.2f} 옴')
    print(f'구리의 표피 깊이 {d*1e6:.2f} um, 표면 전류 밀도 {J:.2e} A/m2')
    print(f'전자의 속력 진폭 {v*1e3:.2f} mm/s, 떨림의 폭(진폭) {v/w:.1e} m')
    print(f'{R:.0f} m 밖: 세기 {S*1e3:.3f} mW/m2, E {E0:.3f} V/m, B {E0/c*1e9:.2f} nT')
    print(f'가는 시간 {R/c*1e9:.1f} ns, 복사압 {S/c:.1e} Pa, 에너지 밀도 {S/c:.1e} J/m3')
    print(f'받는 넓이 {A*1e4:.1f} cm2, 받는 전력 {S*A*1e6:.2f} uW ({10*np.log10(S*A*1e3):.1f} dBm)')
    print(f'광자 하나 {h*F:.2e} J = {h*F/e*1e6:.1f} ueV, 1초에 {P/(h*F):.1e}개')
    Nel = n_cu * np.pi * WIRE * d * lam / 2; one = e**2 * (w * v)**2 / (12 * np.pi * eps0 * c**3)
    print(f'함께 떠는 전자 {Nel:.1e}개, 하나의 전력 {one:.1e} W, 박자를 맞추면 {Nel**2*one*(2/np.pi)**2:.2f} W')
    V, k = relax(); print(f'네모 상자 한가운데 {V[20,20]:.4f} V ({k}번 되풀이)')
    r, t = fdtd(); print(f'유리에서 반사 {r:+.3f}, 투과 {t:.3f}, 반사율 {100*r*r:.1f}%')
