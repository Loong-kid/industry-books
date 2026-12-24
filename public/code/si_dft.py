"""규소 결정의 밀도범함수 계산: 평면파 + 유사퍼텐셜 + 국소 밀도 근사(LDA).
numpy 하나로 돌아가는 교육용 코드다. 단위는 원자 단위(하트리, 보어).
근거: Hohenberg-Kohn(1964), Kohn-Sham(1965), Goedecker-Teter-Hutter 유사퍼텐셜(1996).
실행: python si_dft.py
"""
import numpy as np

HA = 27.211386          # 1 하트리 = 27.2 eV
BOHR = 0.529177         # 1 보어 = 0.529 옹스트롬
GPA = 29421.02          # 1 하트리/보어^3 = 29421 GPa
Z = 4                   # 규소의 겉전자 수
RL, C1 = 0.44, -7.336103                                    # 유사퍼텐셜: 국소 부분
RS, HS = 0.422738, np.array([[5.906928, -1.261894], [-1.261894, 3.258196]])  # s
RP, HP = 0.484278, 2.727013                                 # p


def diamond(a, stretch=0.0):
    """다이아몬드 구조. 원자 둘을 결합 가운데(원점)에서 마주 보게 놓는다. a, stretch 는 보어."""
    A = a / 2 * np.array([[0, 1, 1], [1, 0, 1], [1, 1, 0.0]])
    t = (a / 4 + stretch / np.sqrt(3)) * np.ones(3) / 2
    return A, np.array([t, -t])


def betatin(v, ca):
    """베타 주석 구조(체심 정방, 원자 둘). v = 원자 둘의 부피, ca = c/a."""
    a = (2 * v / ca) ** (1 / 3); c = ca * a
    A = np.array([[-a, a, c], [a, -a, c], [a, a, -c]]) / 2
    t = np.array([0, a / 2, c / 4]) / 2
    return A, np.array([t, -t])


def ewald(A, pos):
    """이온끼리의 정전기 에너지(바탕 전하 포함)."""
    V = abs(np.linalg.det(A)); B = 2 * np.pi * np.linalg.inv(A).T
    eta = 1.8 / V ** (1 / 3) * 1.0; n = np.arange(-6, 7)
    I = np.array(np.meshgrid(n, n, n)).reshape(3, -1).T
    E = 0.0
    R = I @ A; G = I @ B; g2 = (G ** 2).sum(1); m = g2 > 1e-9
    from math import erfc
    for p in pos:
        for q in pos:
            r = np.linalg.norm(R + p - q, axis=1); r = r[r > 1e-9]; r = r[r * eta < 7]
            E += 0.5 * Z * Z * sum(erfc(eta * x) / x for x in r)
            E += 2 * np.pi / V * Z * Z * (np.exp(-g2[m] / 4 / eta ** 2) / g2[m] * np.cos(G[m] @ (p - q))).sum()
    N = len(pos)
    return E - N * Z * Z * eta / np.sqrt(np.pi) - np.pi * (N * Z) ** 2 / (2 * V * eta ** 2)


def xc(n):
    """국소 밀도 근사의 교환-상관 에너지(전자 하나당)와 퍼텐셜. Goedecker-Teter-Hutter 의 맞춤식."""
    a = [0.4581652932831429, 2.217058676663745, 0.7405551735357053, 0.01968227878617998]
    b = [1.0, 4.504130959426697, 1.110667363742916, 0.02359291751427506]
    n = np.maximum(n, 1e-12); rs = (3 / (4 * np.pi * n)) ** (1 / 3)
    P = a[0] + rs * (a[1] + rs * (a[2] + rs * a[3])); Q = rs * (b[0] + rs * (b[1] + rs * (b[2] + rs * b[3])))
    dP = a[1] + rs * (2 * a[2] + 3 * rs * a[3]); dQ = b[0] + rs * (2 * b[1] + rs * (3 * b[2] + 4 * rs * b[3]))
    e = -P / Q; de = -(dP * Q - P * dQ) / Q ** 2
    return e, e - rs / 3 * de


class Crystal:
    def __init__(s, A, pos, ecut=12.0, nk=4, shift=0.5, smear=0.0):
        s.A, s.pos, s.ecut, s.smear = A, pos, ecut, smear
        s.V = abs(np.linalg.det(A)); s.B = 2 * np.pi * np.linalg.inv(A).T
        gmax = 2 * np.sqrt(2 * ecut)
        s.N = [int(2 * np.floor(gmax * np.linalg.norm(A[i]) / (2 * np.pi)) + 2) for i in range(3)]
        s.N = [next(m for m in (8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72) if m >= n) for n in s.N]
        f = [np.fft.fftfreq(n, 1 / n).astype(int) for n in s.N]
        s.I = np.array(np.meshgrid(*f, indexing='ij')); s.G = np.einsum('ixyz,ij->jxyz', s.I, s.B)
        s.G2 = (s.G ** 2).sum(0)
        # 원자핵(유사퍼텐셜)의 국소 부분
        S = np.cos(np.einsum('aj,jxyz->axyz', pos, s.G)).sum(0)
        g2 = np.where(s.G2 > 1e-9, s.G2, 1); x = s.G2 * RL ** 2
        v = np.exp(-x / 2) * (-4 * np.pi * Z / g2 + (2 * np.pi) ** 1.5 * RL ** 3 * C1)
        v = np.where(s.G2 > 1e-9, v, 2 * np.pi * Z * RL ** 2 + (2 * np.pi) ** 1.5 * RL ** 3 * C1)
        s.vloc = v * S / s.V
        s.ops = s.symmetry()
        # k 점: 고른 그물을 결정의 대칭과 시간 되돌림으로 줄인다
        u = [(np.arange(nk) + shift) / nk] * 3
        K = np.array(np.meshgrid(*u, indexing='ij')).reshape(3, -1).T
        R = [np.rint(np.linalg.inv(W)).astype(int) for W, _ in s.ops]
        seen, s.k, s.w = {}, [], []
        for k in K:
            stars = {tuple(np.round((sg * (k @ r)) % 1, 6) % 1) for r in R for sg in (1, -1)}
            hit = next((seen[x] for x in stars if x in seen), None)
            if hit is None:
                hit = len(s.k); s.k.append((k + .5) % 1 - .5); s.w.append(0)
                for x in stars: seen[x] = hit
            s.w[hit] += 1
        s.w = np.array(s.w) / len(K); s.ew = ewald(A, pos)
        s.basis = [s._basis(k @ s.B) for k in s.k]

    def symmetry(s):
        """격자와 원자 자리를 그대로 두는 회전 W 와 밀기 w 를 모두 찾고, 격자점의 짝 표를 만든다."""
        g = s.A @ s.A.T; f = s.pos @ np.linalg.inv(s.A); ops = []; s.perm = []
        r = np.arange(-1, 2); allW = np.array(np.meshgrid(*[r] * 9)).reshape(9, -1).T.reshape(-1, 3, 3)
        ok = np.abs(np.einsum('nji,jk,nkl->nil', allW, g, allW) - g).max((1, 2)) < 1e-6
        x = np.array(np.meshgrid(*[np.arange(n) for n in s.N], indexing='ij')).reshape(3, -1)
        for W in allW[ok]:
            for b in range(len(f)):
                w = f[b] - W @ f[0]; m = (f @ W.T + w)[:, None] - f[None]
                if (np.abs(m - np.rint(m)).max(2).min(1) < 1e-6).all():
                    sh = w * s.N
                    y = (W @ (x / np.array(s.N)[:, None]) + w[:, None]) * np.array(s.N)[:, None]
                    if np.abs(y - np.rint(y)).max() > 1e-6: continue
                    ops.append((W, w)); s.perm.append(np.ravel_multi_index(np.rint(y).astype(int) % np.array(s.N)[:, None], s.N))
        return ops

    def _basis(s, k):
        q = s.G + k[:, None, None, None]; ke = 0.5 * (q ** 2).sum(0); m = ke < s.ecut
        q = q[:, m].T; idx = s.I[:, m].T; g = np.linalg.norm(q, axis=1)
        P, D = [], []
        c = np.pi ** 1.25 / np.sqrt(s.V)
        for t in s.pos:
            co = np.exp(-1j * (q @ t))
            p1 = 4 * np.sqrt(2 * RS ** 3) * c * np.exp(-(g * RS) ** 2 / 2) / np.sqrt(4 * np.pi)
            p2 = 8 * np.sqrt(2 * RS ** 3 / 15) * c * (3 - (g * RS) ** 2) * np.exp(-(g * RS) ** 2 / 2) / np.sqrt(4 * np.pi)
            P.append((np.array([p1, p2]) * co, HS))
            pp = 8 * np.sqrt(RP ** 5 / 3) * c * np.exp(-(g * RP) ** 2 / 2) * np.sqrt(3 / (4 * np.pi)) * q.T
            P.append((pp * co, HP * np.eye(3)))
        nl = sum((p.conj().T @ h @ p) for p, h in P).real      # 뒤집기 대칭 덕분에 실수
        d = [(idx[:, None, i] - idx[None, :, i]) % s.N[i] for i in range(3)]
        return ke[m], idx, nl, np.ravel_multi_index(d, s.N)

    def hamiltonian(s, b, vG):
        ke, idx, nl, tab = b
        H = vG.ravel()[tab] + nl
        H[np.diag_indices(len(ke))] += ke
        return H

    def occupy(s, eps):
        """전자 여덟 개를 아래에서부터 채운다. smear 가 있으면 페르미-디랙."""
        if not s.smear:
            f = np.zeros_like(eps); f[:, :Z] = 2; return f, 0.0, eps[:, :Z].max()
        lo, hi = eps.min(), eps.max()
        for _ in range(80):
            mu = (lo + hi) / 2; f = 2 / (1 + np.exp(np.clip((eps - mu) / s.smear, -50, 50)))
            if (f.sum(1) * s.w).sum() > 2 * Z: hi = mu
            else: lo = mu
        x = np.clip(f / 2, 1e-15, 1 - 1e-15)
        S = -2 * ((x * np.log(x) + (1 - x) * np.log(1 - x)).sum(1) * s.w).sum()
        return f, -s.smear * S, mu

    def scf(s, n=None, tol=1e-7, verbose=False, mix=0.7):
        nt = np.prod(s.N); s.log = []
        n = np.full(s.N, 2 * Z / s.V) if n is None else n * (2 * Z / (n.mean() * s.V))
        nb = Z if not s.smear else Z + 5; Eold = 0; Xh, Fh = [], []
        for it in range(60):
            nG = np.fft.fftn(n) / nt
            vh = np.where(s.G2 > 1e-9, 4 * np.pi * nG / np.where(s.G2 > 1e-9, s.G2, 1), 0)
            ex, vx = xc(n); vG = (s.vloc + vh + np.fft.fftn(vx) / nt).real; s.vG = vG
            eps, vec = [], []
            for b in s.basis:
                e, c = np.linalg.eigh(s.hamiltonian(b, vG)); eps.append(e[:nb]); vec.append(c[:, :nb])
            eps = np.array(eps); f, TS, s.mu = s.occupy(eps)
            new = np.zeros(s.N)
            for b, c, w, ff in zip(s.basis, vec, s.w, f):
                for j in range(nb):
                    if ff[j] < 1e-12: continue
                    psi = np.zeros(s.N, complex); i = b[1]; psi[i[:, 0], i[:, 1], i[:, 2]] = c[:, j]
                    new += w * ff[j] * np.abs(np.fft.ifftn(psi) * nt) ** 2 / s.V
            new = np.mean([new.ravel()[p] for p in s.perm], 0).reshape(s.N); dv = s.V / nt
            # 총에너지: 새 밀도에서 이중 계산을 뺀 해리스-풀크너 꼴
            E = ((eps * f).sum(1) * s.w).sum() + TS - 0.5 * s.V * (np.abs(nG) ** 2 * np.where(s.G2 > 1e-9, 4 * np.pi / np.where(s.G2 > 1e-9, s.G2, 1), 0)).sum() \
                + ((ex - vx) * n).sum() * dv + s.ew
            res = np.abs(new - n).sum() * dv; s.log.append((E, res))
            if verbose: print(f'  {it+1:2d}회  E = {E*HA:.6f} eV   밀도의 어긋남 {res:.2e} 전자')
            if abs(E - Eold) < tol and res < 1e-4: break
            Eold = E
            # 앤더슨 섞기: 지난 밀도들을 섞어 다음 밀도를 짐작한다
            Xh.append(n.ravel()); Fh.append((new - n).ravel()); Xh, Fh = Xh[-6:], Fh[-6:]; m = len(Xh)
            M = np.array([[x @ y for y in Fh] for x in Fh]); M += 1e-12 * np.trace(M) * np.eye(m)
            al = np.linalg.solve(M, np.ones(m)); al /= al.sum()
            n = np.maximum(sum(a * (x + mix * y) for a, x, y in zip(al, Xh, Fh)).reshape(s.N), 1e-10)
        s.n, s.E, s.eps, s.f = new, E, eps, f
        return E

    def bands(s, k, nb=8):
        """정해진 밀도에서 아무 k 나 골라 에너지 준위를 구한다."""
        return np.linalg.eigvalsh(s.hamiltonian(s._basis(np.asarray(k, float)), s.vG))[:nb]


def birch(V, E):
    """버치 상태 방정식에 맞춘다. (평형 부피, 최저 에너지, 부피 탄성률)"""
    x = np.asarray(V) ** (-2 / 3); c = np.polyfit(x, E, 3); d = np.polyder(c); d2 = np.polyder(d)
    r = min((z.real for z in np.roots(d) if abs(z.imag) < 1e-9 and np.polyval(d2, z.real) > 0), key=lambda z: abs(z - x.mean()))
    V0 = r ** (-1.5)
    return V0, np.polyval(c, r), 4 / 9 * V0 ** (-7 / 3) * np.polyval(d2, r)


if __name__ == '__main__':
    a = 5.431 / BOHR
    c = Crystal(*diamond(a)); print('평면파', len(c.basis[0][0]), '개, k 점', len(c.k), '개')
    c.scf(verbose=True)
    v = c.bands([0, 0, 0]); line = [c.bands(np.array([x, 0, 0]) * 2 * np.pi / a) for x in np.linspace(0, 1, 21)]
    print('띠틈(간접):', round((min(l[4] for l in line) - v[3]) * HA, 3), 'eV   (실험 1.17)')
    aa = np.array([5.25, 5.32, 5.39, 5.46, 5.53]) / BOHR
    E = [Crystal(*diamond(x)).scf() for x in aa]
    V0, E0, B0 = birch(aa ** 3 / 4, E)
    print('격자상수:', round((4 * V0) ** (1 / 3) * BOHR, 3), '옹스트롬   (실험 5.431)')
    print('부피 탄성률:', round(B0 * GPA, 1), 'GPa   (실험 99)')
