"""진자 하나로 배우는 해석역학: 「해석역학」 책의 숫자를 다시 내는 코드.
길이 1 m, 추 1 kg, 60도에서 가만히 놓는다. numpy 하나로 돌아간다.
실행: python pendulum.py
"""
import numpy as np

g, L, m = 9.8, 1.0, 1.0
TH0 = np.radians(60)


def period(a, g=g, L=L):
    """정확한 주기. 타원적분을 산술기하평균으로 셈한다. a 는 진폭(라디안)."""
    x, y = 1.0, np.cos(a / 2)
    for _ in range(40):
        x, y = (x + y) / 2, np.sqrt(x * y)
    return 2 * np.pi * np.sqrt(L / g) / x


def energy(th, p):
    """해밀토니언. th 는 각도, p 는 각운동량."""
    return p ** 2 / (2 * m * L ** 2) + m * g * L * (1 - np.cos(th))


def euler(th, p, dt):
    """곧이곧대로 나아가기: 에너지가 새어 들어온다."""
    return th + dt * p / (m * L ** 2), p - dt * m * g * L * np.sin(th)


def leapfrog(th, p, dt):
    """운동량 반 걸음, 각도 한 걸음, 운동량 반 걸음. 위상공간의 넓이를 지킨다."""
    p = p - dt / 2 * m * g * L * np.sin(th)
    th = th + dt * p / (m * L ** 2)
    return th, p - dt / 2 * m * g * L * np.sin(th)


def run(step, th, p, dt, t):
    out = [(th, p)]
    for _ in range(int(round(t / dt))):
        th, p = step(th, p, dt); out.append((th, p))
    return np.array(out)


def double(y, L=L, m=m):
    """길이와 추가 같은 이중 진자. y = (각1, 각2, 각속도1, 각속도2)."""
    a, b, u, v = y; d = a - b; D = 2 - np.cos(d) ** 2
    du = (-2 * g / L * np.sin(a) + g / L * np.sin(b) * np.cos(d) - np.sin(d) * (v ** 2 + u ** 2 * np.cos(d))) / D
    dv = (2 * np.sin(d) * (u ** 2 + g / L * np.cos(a)) + np.sin(d) * v ** 2 * np.cos(d) ) / D
    return np.array([u, v, du, dv])


def rk4(f, y, dt):
    a = f(y); b = f(y + dt / 2 * a); c = f(y + dt / 2 * b); d = f(y + dt * c)
    return y + dt / 6 * (a + 2 * b + 2 * c + d)


if __name__ == '__main__':
    print('작은 각 주기', round(period(1e-6), 4), '초')
    for a in (10, 30, 60, 90, 120, 150, 179):
        T = period(np.radians(a)); print(f'  진폭 {a:3d}도: 주기 {T:.4f}초, 작은 각의 {T/period(1e-6):.4f}배')
    E = energy(TH0, 0); v = np.sqrt(2 * E / m)
    print('에너지', round(E, 3), 'J, 맨 아래 빠르기', round(v, 3), 'm/s, 맨 아래 장력', round(m * g + m * v ** 2 / L, 2), 'N')
    dt = 0.01; T = period(TH0)
    for f, n in ((euler, '오일러'), (leapfrog, '리프프로그')):
        r = run(f, TH0, 0.0, dt, 100 * T); e = energy(r[:, 0], r[:, 1])
        print(f'{n}: 100번 흔들린 뒤 에너지 {e[-1]:.3f} J, 가장 큰 어긋남 {abs(e / E - 1).max() * 100:.3f}%')
    r = run(leapfrog, TH0, 0.0, 1e-4, T); th, p = r[:, 0], r[:, 1]
    J = np.sum((p[1:] + p[:-1]) / 2 * np.diff(th)); Lg = p ** 2 / 2 / (m * L ** 2) - m * g * L * (1 - np.cos(th))
    print('작용 변수 J =', round(J, 4), 'J·s,  한 주기의 작용 S =', round(np.sum((Lg[1:] + Lg[:-1]) / 2) * 1e-4, 4), 'J·s,  J - E·T =', round(J - E * T, 4))
