export interface Part {
  id: string;
  label: string;   // 'I', 'II' …
  title: string;
  blurb: string;
}

export interface KeyNumber {
  value: string;
  unit?: string;
  label: string;
  source: string;  // 짧은 출처
  asOf: string;    // 기준일
  level: 'peer' | 'preprint' | 'press' | 'official';
}

export interface Book {
  id: string;
  title: string;
  subtitle: string;
  lede: string;
  status: string;
  started: string;
  parts: Part[];
  keyNumbers: KeyNumber[];
  stackTitle: string;                                   // 표지 지도 제목
  stack: { layer: string; who: string; to: string }[];  // 위에서 아래로 쌓는 층, to = 장 slug
  thread: { title: string; text: string };              // 책을 꿰는 사례
}

export const books: Book[] = [
  {
    id: 'quantum',
    title: '양자컴퓨터',
    subtitle: '큐비트 하나에서 Q-Day 계산서까지',
    lede:
      '양자컴퓨터는 무엇을 빠르게 하고 무엇을 빠르게 하지 못하는가. 원리에서 출발해 하드웨어 방식, 공급망, 응용, 기업과 국가 전략까지 한 줄로 이어 읽는다. 모든 숫자에는 출처와 기준일을 달고, 회사 발표와 검증된 결과를 구분한다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-06',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '왜 다르게 계산하는가, 그리고 왜 그렇게 어려운가' },
      { id: 'p2', label: 'II', title: '하드웨어', blurb: '큐비트를 만드는 여러 방법과 성능을 읽는 법' },
      { id: 'p3', label: 'III', title: '공급망', blurb: '큐비트 바깥에서 돈이 벌리는 곳' },
      { id: 'p4', label: 'IV', title: '응용과 시장', blurb: '무엇에 쓰이고, 시장은 얼마나 큰가' },
      { id: 'p5', label: 'V', title: '기업 · 국가 · 투자', blurb: '누가 앞서 있고, 무엇을 보면 진짜 진전인가' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '수학 도구, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '응용', who: '화학·소재 시뮬레이션, 최적화, 금융, 암호 해독과 그 대비', to: 'applications' },
      { layer: '소프트웨어 · 클라우드', who: 'Qiskit, Cirq, CUDA-Q, AWS Braket, Azure Quantum', to: 'software' },
      { layer: '오류 정정 · 제어', who: '디코더, 마이크로파·레이저 제어 장비, 극저온 CMOS', to: 'control' },
      { layer: '큐비트 하드웨어', who: '초전도 · 이온트랩 · 중성원자 · 광자 · 스핀 · 위상', to: 'comparison' },
      { layer: '극저온 · 부품 · 소재', who: '희석냉동기, 헬륨-3, 레이저, 광학, 진공, 동위원소 실리콘', to: 'cryogenics' },
    ],
    thread: {
      title: 'Q-Day 계산서',
      text:
        '"RSA-2048 암호를 깨는 양자컴퓨터는 언제, 얼마에 만들어지나?" 이 질문 하나를 장마다 들고 다닌다. 큐비트의 원리에서 필요한 연산 수를, 오류 정정에서 물리 큐비트 수를, 하드웨어에서 칩과 냉동기 수를, 공급망에서 비용을, 정책에서 시점을 한 줄씩 채운다. 20장(암호)에서 계산서를 합산하고, 27장에서 투자 판단으로 옮긴다.',
    },
    keyNumbers: [
      {
        value: '105',
        unit: '큐비트',
        label: '구글 Willow 칩. 코드 거리를 늘릴수록 논리 오류가 줄어드는 "임계값 아래" 오류 정정을 처음 보였다.',
        source: 'Google Quantum AI, Nature',
        asOf: '2024-12',
        level: 'peer',
      },
      {
        value: '3',
        unit: '종',
        label: 'NIST가 확정한 첫 양자내성암호 표준(FIPS 203 · 204 · 205). 암호 교체 시장의 출발점.',
        source: 'NIST',
        asOf: '2024-08-13',
        level: 'official',
      },
      {
        value: '< 100만',
        unit: '큐비트',
        label: 'RSA-2048을 일주일 안에 인수분해하는 데 필요하다고 추정한 노이즈 큐비트 수. 2019년 추정치(2천만)에서 크게 줄었다. 2026년 구글은 비트코인 서명 같은 타원곡선 암호는 50만 미만 · 수 분으로 추정했다(20장).',
        source: 'C. Gidney, arXiv',
        asOf: '2025-05',
        level: 'preprint',
      },
      {
        value: '6',
        unit: '곳',
        label: '"2033년까지 계산 가치가 비용을 넘는 양자컴퓨터가 가능한가"를 검증하는 DARPA QBI 최종 단계에 오른 팀. 큐비트 방식이 모두 다르다.',
        source: 'DARPA',
        asOf: '2026-10-07',
        level: 'official',
      },
    ],
  },
  {
    id: 'crypto',
    title: '암호',
    subtitle: '카이사르의 치환표에서 양자 키 분배까지',
    lede:
      '암호는 어떻게 수학이 되었고, 오늘 인터넷에서 실제로 무엇을 지키며, 양자컴퓨터 앞에서 무엇이 바뀌는가. 손으로 하던 암호에서 출발해 RSA와 타원곡선의 원리, 브라우저 자물쇠 하나가 켜지는 과정, 양자내성암호와 양자 키 분배, 산업과 국가 정책까지 이어 읽는다. 양자컴퓨터 책과 서로 링크로 오간다.',
    status: '골격 완성 · 집필 전',
    started: '2026-12-06',
    parts: [
      { id: 'p1', label: 'I', title: '비밀의 역사', blurb: '손으로 숨기던 시절부터 컴퓨터가 암호를 바꾸기까지' },
      { id: 'p2', label: 'II', title: '공개키 혁명', blurb: '처음 만난 사람과 비밀을 나누는 수학' },
      { id: 'p3', label: 'III', title: '네트워크 속의 암호', blurb: '자물쇠 하나가 켜지는 0.1초를 패킷 단위로' },
      { id: 'p4', label: 'IV', title: '양자 시대', blurb: '무엇이 깨지고, 무엇으로 바꾸고, 양자로 무엇을 지키나' },
      { id: 'p5', label: 'V', title: '산업과 국가', blurb: '누가 돈을 벌고, 국가는 암호를 어떻게 다루나' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '수학 도구, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '암호가 쓰이는 곳',
    stack: [
      { layer: '웹 · 앱 통신', who: 'HTTPS, TLS 1.3, QUIC — 주소창의 자물쇠', to: 'tls13' },
      { layer: '신원과 신뢰', who: '인증서, 인증기관, 전자서명, 패스키', to: 'pki' },
      { layer: '메신저 · 터널', who: '시그널 프로토콜, VPN, Wi-Fi, SSH, DNS', to: 'messaging' },
      { layer: '기기 · 칩', who: 'SIM, 결제카드, 보안 칩, HSM, 부채널 공격', to: 'hardware' },
      { layer: '수학 부품', who: 'AES, SHA, RSA, 타원곡선, 그리고 다음 세대 ML-KEM · ML-DSA', to: 'rsa' },
    ],
    thread: {
      title: '자물쇠 해부도',
      text:
        '은행 사이트에 접속할 때 주소창에 켜지는 자물쇠 하나를 해부한다. 키 교환, 서버 인증, 인증서 체인, 데이터 암호, 무결성, 난수 여섯 칸이 장마다 한 칸씩 채워진다. 12장에서 패킷 순서대로 완성하고, 19장에서 칸마다 양자컴퓨터에 버티는지 표시하고, 21장에서 바뀐 2026년판을, 26장에서 2035년판을 그린다.',
    },
    keyNumbers: [
      {
        value: '1976',
        unit: '년',
        label: '디피와 헬먼이 "처음 만난 두 사람이 공개된 통신으로 비밀 키를 만드는 법"을 논문으로 처음 공개했다. 공개키 암호의 출발점.',
        source: 'W. Diffie · M. Hellman, IEEE Trans. Inf. Theory',
        asOf: '1976-11',
        level: 'peer',
      },
      {
        value: '829',
        unit: '비트',
        label: '공개적으로 인수분해된 가장 큰 RSA 수(RSA-250). 약 2,700 코어-년이 들었다. 지금 쓰는 2048비트와는 아직 거리가 멀다(9장).',
        source: 'F. Boudot 외, 발표문 · CRYPTO 2020',
        asOf: '2020-02-28',
        level: 'peer',
      },
      {
        value: '60% 이상',
        label: 'Cloudflare를 지나는 브라우저 트래픽 중 양자내성 키 교환을 쓰는 비중. 2024년 초에는 3% 미만이었다(21장).',
        source: 'Cloudflare Radar',
        asOf: '2026-02',
        level: 'press',
      },
      {
        value: '47',
        unit: '일',
        label: '2029년 3월부터 웹 인증서의 최대 유효기간. 2026년 200일, 2027년 100일로 단계적으로 줄어 갱신 자동화가 필수가 된다(13장).',
        source: 'CA/Browser Forum SC-081v3 (2차 출처)',
        asOf: '2025-04-11',
        level: 'official',
      },
    ],
  },
];

export const levelText: Record<KeyNumber['level'], string> = {
  peer: '동료심사 논문',
  preprint: '프리프린트',
  press: '회사 발표',
  official: '공식 문서',
};

export function getBook(id: string) {
  const b = books.find((x) => x.id === id);
  if (!b) throw new Error(`unknown book ${id}`);
  return b;
}
