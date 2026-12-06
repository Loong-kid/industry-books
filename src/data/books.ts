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
}

export const books: Book[] = [
  {
    id: 'quantum',
    title: '양자컴퓨터',
    subtitle: '큐비트 하나에서 Q-Day 계산서까지',
    lede:
      '양자컴퓨터는 무엇을 빠르게 하고 무엇을 빠르게 하지 못하는가. 원리에서 출발해 하드웨어 방식, 공급망, 응용, 기업과 국가 전략까지 한 줄로 이어 읽는다. 모든 숫자에는 출처와 기준일을 달고, 회사 발표와 검증된 결과를 구분한다.',
    status: '골격 완성 · 장별 집필 중',
    started: '2026-12-06',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '왜 다르게 계산하는가, 그리고 왜 그렇게 어려운가' },
      { id: 'p2', label: 'II', title: '하드웨어', blurb: '큐비트를 만드는 여러 방법과 성능을 읽는 법' },
      { id: 'p3', label: 'III', title: '공급망', blurb: '큐비트 바깥에서 돈이 벌리는 곳' },
      { id: 'p4', label: 'IV', title: '응용과 시장', blurb: '무엇에 쓰이고, 시장은 얼마나 큰가' },
      { id: 'p5', label: 'V', title: '기업 · 국가 · 투자', blurb: '누가 앞서 있고, 무엇을 보면 진짜 진전인가' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '수학 도구, 연표, 용어, 확인할 것들' },
    ],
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
