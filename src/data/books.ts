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
  level: 'peer' | 'preprint' | 'press' | 'official' | 'reference';
}

export interface Book {
  id: string;
  shelf: string;     // 서가 첫 화면에서 묶는 칸 (예: '핵공학')
  z?: number;        // 원소 책이면 원자번호. 서가에서 이 순서로 놓는다
  sym?: string;      // 원소 기호
  sub?: string;      // 서가 칸 안의 소분류 (예: '희토류')
  title: string;
  subtitle: string;
  lede: string;
  status: string;
  started: string;
  parts: Part[];
  keyNumbersTitle?: string;
  keyNumbers: KeyNumber[];
  stackTitle: string;                                   // 표지 지도 제목
  stack: { layer: string; who: string; to: string }[];  // 위에서 아래로 쌓는 층, to = 장 slug
  thread: { title: string; text: string };              // 책을 꿰는 사례
}

export const books: Book[] = [
  {
    id: 'quantum',
    shelf: '양자와 암호',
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
    shelf: '양자와 암호',
    title: '암호',
    subtitle: '카이사르의 치환표에서 양자 키 분배까지',
    lede:
      '암호는 어떻게 수학이 되었고, 오늘 인터넷에서 실제로 무엇을 지키며, 양자컴퓨터 앞에서 무엇이 바뀌는가. 손으로 하던 암호에서 출발해 RSA와 타원곡선의 원리, 브라우저 자물쇠 하나가 켜지는 과정, 양자내성암호와 양자 키 분배, 산업과 국가 정책까지 이어 읽는다. 양자컴퓨터 책과 서로 링크로 오간다.',
    status: '전 장 초고 완성 · 다듬는 중',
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
  {
    id: 'nuclear',
    shelf: '핵공학',
    title: '원자력',
    subtitle: '원자핵 하나에서 원전 한 기 계산서까지',
    lede:
      '원자력은 왜 지는 산업에서 다시 가장 뜨거운 전력원이 되었나. 핵분열의 물리에서 출발해 가압경수로 한 바퀴, 노형과 SMR, 세 번의 사고와 규제, 우라늄에서 사용후핵연료까지의 연료 사슬, 건설비와 데이터센터 전력 계약, 수출 경쟁과 국가 전략까지 한 줄로 이어 읽는다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-07',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '원자핵 하나에서 전기 1kWh까지' },
      { id: 'p2', label: 'II', title: '노형', blurb: '물로 식히는 경수로부터 SMR과 핵융합까지' },
      { id: 'p3', label: 'III', title: '사고와 안전', blurb: '세 번의 사고가 바꾼 설계와 규제' },
      { id: 'p4', label: 'IV', title: '연료와 폐기물', blurb: '광산에서 지하 수백 미터까지' },
      { id: 'p5', label: 'V', title: '돈 · 산업 · 국가', blurb: '누가 짓고, 누가 사고, 무엇을 보면 되나' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '물리와 단위, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '수요처', who: '전력회사, 빅테크 데이터센터 장기 전력 계약', to: 'data-centers' },
      { layer: '운영 · 정비', who: '한수원, 컨스텔레이션, 수명 연장 · 재가동', to: 'life-extension' },
      { layer: '설계 · 건설', who: '웨스팅하우스, 한수원 · 한전기술, 로사톰, 중국핵공업', to: 'construction-cost' },
      { layer: '기기 · 부품', who: '압력용기 · 증기발생기 · 터빈, 두산에너빌리티, BWXT', to: 'supply-chain' },
      { layer: '연료', who: '채굴(카자톰프롬 · 카메코) → 변환 · 농축(유렌코 · 센트러스) → 성형', to: 'uranium-mining' },
      { layer: '후행', who: '사용후핵연료 저장 · 처분, 재처리, 해체', to: 'spent-fuel' },
    ],
    thread: {
      title: '원전 한 기 계산서',
      text:
        '"1.4GW급 원전 한 기를 지으면 몇 년, 얼마가 들고, 전기 1kWh는 얼마에 나오나?" 이 질문 하나를 장마다 들고 다닌다. 핵분열에서 연료량을, 가압경수로에서 열효율을, 규제에서 인허가 기간을, 연료 사슬에서 연료비와 후행 비용을 한 줄씩 채운다. 22장에서 kWh당 원가로 합산하고, 11장에서 SMR판을, 24장에서 데이터센터 계약과 비교한다.',
    },
    keyNumbers: [
      {
        value: '2,702',
        unit: 'TWh',
        label: '2025년 세계 원전 발전량. 2024년(2,667TWh)에 이어 2년 연속 최고 기록이고, 세계 전기의 약 9%다(1장).',
        source: 'World Nuclear Association, World Nuclear Outlook Report 2026',
        asOf: '2025',
        level: 'press',
      },
      {
        value: '400',
        unit: 'GW',
        label: '미국이 2050년까지 목표로 내건 원전 설비. 지금(약 100GW)의 네 배이고, 2030년까지 대형 원전 10기 착공도 목표로 했다(16 · 26장).',
        source: 'Executive Orders 14300 · 14302',
        asOf: '2025-05-23',
        level: 'official',
      },
      {
        value: '4,070억',
        unit: '코루나',
        label: '체코 두코바니 APR1000 2기 계약 규모(약 186억 달러). 바라카 이후 16년 만의 한국 원전 수출이다(26장).',
        source: 'World Nuclear News',
        asOf: '2025-06',
        level: 'press',
      },
      {
        value: '20',
        unit: '년',
        label: '마이크로소프트가 폐쇄된 스리마일 섬 1호기를 되살려 전기를 사기로 한 계약 기간. 재가동 목표는 2027년이다(23 · 24장).',
        source: 'Constellation · DOE LPO',
        asOf: '2026-06',
        level: 'press',
      },
    ],
  },
  {
    id: 'fusion',
    shelf: '핵공학',
    title: '핵융합',
    subtitle: '쿨롱 장벽에서 핵융합 발전소 계산서까지',
    lede:
      '"30년 뒤에 온다"던 핵융합은 지금 어디까지 왔나. 원자핵을 합치는 물리에서 출발해 플라스마를 가두는 방법들, 자석 · 벽 · 삼중수소 같은 발전소 공학, ITER와 국가 프로그램, 50여 개 민간 회사, 공급망과 전력 계약까지 한 줄로 이어 읽는다. 회사 발표와 검증된 결과를 구분하고, 원자력 책과 서로 링크로 오간다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-07',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '왜 1억 도인가, 그리고 무엇이 점화인가' },
      { id: 'p2', label: 'II', title: '가두는 방법', blurb: '자기장 도넛, 비틀린 도넛, 레이저, 그 밖의 길' },
      { id: 'p3', label: 'III', title: '발전소 공학', blurb: '플라스마 바깥에서 기다리는 진짜 난제들' },
      { id: 'p4', label: 'IV', title: '누가 만드나', blurb: 'ITER, 국가 프로그램, 민간 회사, 규제' },
      { id: 'p5', label: 'V', title: '돈 · 산업 · 전망', blurb: '공급망, 계산서 합산, 계약과 투자, 다음 20년' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '물리와 단위, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '구매자', who: '빅테크(구글 · 마이크로소프트) · 에너지 회사(에니)의 장기 전력 계약', to: 'deals-investment' },
      { layer: '민간 회사', who: 'CFS · 헬리온 · TAE · 제너럴 퓨전 · 퍼시픽 퓨전 등 50여 곳', to: 'private-companies' },
      { layer: '국가 · 국제 프로그램', who: 'ITER, 중국 BEST, 한국 KSTAR · 혁신 핵융합로, 영국 STEP, EU DEMO', to: 'national-programs' },
      { layer: '핵심 장치', who: '초전도 자석, 가열(자이로트론 · 중성입자빔), 디버터, 블랭킷', to: 'magnets' },
      { layer: '부품 · 소재', who: '고온 초전도 테이프, 텅스텐, 리튬-6, 베릴륨, 진공 · 극저온', to: 'supply-chain' },
    ],
    thread: {
      title: '핵융합 발전소 계산서',
      text:
        '"전력망에 순전력 500MW를 보내는 핵융합 발전소 한 기를 지으려면 무엇이 얼마나 필요하고, 전기 1kWh는 얼마에, 언제 나오나?" 이 질문 하나를 장마다 들고 다닌다. 반응에서 연료량을, 로슨 기준에서 플라스마 Q를, 자석에서 장치 크기를, 재료와 삼중수소에서 벽 수명과 연료 재고를, 재순환 전력에서 공학 Q를 한 줄씩 채운다. 25장에서 kWh당 원가로 합산하고 원자력 책의 원전 한 기 계산서와 나란히 놓는다.',
    },
    keyNumbers: [
      {
        value: '8.6',
        unit: 'MJ',
        label: 'NIF가 레이저 2.08MJ로 얻은 핵융합 에너지(표적 이득 4.13). 그러나 레이저를 쏘는 데 전력망에서 약 300MJ를 쓴다(11장).',
        source: 'Lawrence Livermore National Laboratory',
        asOf: '2025-04-07',
        level: 'official',
      },
      {
        value: '20',
        unit: '테슬라',
        label: '고온 초전도 테이프로 만든 대형 자석이 낸 자기장. 같은 출력의 토카막을 훨씬 작게 만들 수 있게 해 민간 핵융합 붐의 출발점이 되었다(13장).',
        source: 'Z. Hartwig 외, IEEE Trans. Appl. Supercond.',
        asOf: '2021-09-05',
        level: 'peer',
      },
      {
        value: '44.8억',
        unit: '달러',
        label: '2026년 7월까지 1년 동안 민간 핵융합 회사에 들어온 돈. 1년 전보다 69% 늘었고, 2021년 이후 누적은 142억 달러다(26장).',
        source: 'Fusion Industry Association, The Global Fusion Industry in 2026',
        asOf: '2026-07',
        level: 'press',
      },
      {
        value: '2039',
        unit: '년',
        label: 'ITER가 중수소-삼중수소 운전을 시작하는 새 목표 연도. 2016년 계획보다 10년 가까이 밀렸다(20장).',
        source: 'ITER Organization, 2024 기준 계획',
        asOf: '2024-07',
        level: 'official',
      },
    ],
  },
  {
    id: 'grid',
    shelf: '전력',
    title: '전력망',
    subtitle: '220볼트 콘센트에서 AI 데이터센터 접속 계산서까지',
    lede:
      '세상에서 가장 크고 복잡한 기계, 전력망은 왜 2020년대에 산업의 병목이 되었나. 전기가 저장되지 않는다는 원리에서 출발해 주파수와 송배전, 변압기와 HVDC, 재생에너지와 저장, 전력시장과 규제, 한국 · 미국 · 유럽 · 중국의 전력망, AI 데이터센터와 전력기기 슈퍼사이클까지 한 줄로 이어 읽는다. 원자력 · 핵융합 책이 "전력망에 전기를 보낸다"에서 끝난 자리에서 시작한다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-07',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '전기가 저장되지 않는 기계를 매초 맞추는 법' },
      { id: 'p2', label: 'II', title: '송배전 하드웨어', blurb: '철탑 · 변압기 · HVDC · 케이블 · 계량기, 그리고 정전' },
      { id: 'p3', label: 'III', title: '발전원과 유연성', blurb: '무엇으로 만들고, 어떻게 맞추나' },
      { id: 'p4', label: 'IV', title: '시장과 제도', blurb: '가격 · 규제 · 접속 대기열, 나라별 전력망' },
      { id: 'p5', label: 'V', title: '돈 · 산업 · 전망', blurb: '데이터센터, 기기 슈퍼사이클, 계산서 합산' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '물리와 단위, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '수요처', who: 'AI 데이터센터, 전기차 · 히트펌프 · 산업 전기화', to: 'data-centers' },
      { layer: '시장 · 운영', who: '계통 운영자(PJM · ERCOT · 전력거래소), 전력시장', to: 'markets' },
      { layer: '송전 · 배전', who: '한전, 미국 유틸리티 · 송전 사업자, 유럽 TSO, 중국 국가전망', to: 'transmission' },
      { layer: '전력기기', who: '변압기 · 케이블 · 개폐기 · HVDC: HD현대일렉트릭 · 효성중공업 · LS · 지멘스 에너지 · 히타치 에너지', to: 'equipment' },
      { layer: '발전 · 저장', who: '가스 · 원전 · 재생에너지 · 배터리 저장', to: 'generation-mix' },
    ],
    thread: {
      title: 'AI 데이터센터 접속 계산서',
      text:
        '"1GW AI 데이터센터를 전력망에 붙이려면 무엇이 얼마나 필요하고, 몇 년이 걸리고, 전기 1kWh는 얼마에 들어오나?" 이 질문 하나를 장마다 들고 다닌다. 수요 곡선에서 부하의 모양을, 주파수에서 1GW가 갑자기 빠질 때의 위험을, 송전 · 변압기에서 선로와 기기와 납기를, 발전원과 저장에서 24시간 전기를 대는 방법을, 시장과 접속 대기열에서 값과 기간을 한 줄씩 채운다. 26장에서 합산하고, 원자력 · 핵융합 책의 계산서와 연결한다.',
    },
    keyNumbers: [
      {
        value: '3.5% 이상',
        label: '2030년까지 세계 전력 수요의 연평균 증가율 전망. 전체 에너지 수요보다 훨씬 빠르다. IEA는 "전기의 시대"라고 불렀다(1장).',
        source: 'IEA, Electricity 2026',
        asOf: '2026-02',
        level: 'official',
      },
      {
        value: '950',
        unit: 'TWh',
        label: '2030년 세계 데이터센터 전력 소비 전망. 2025년 485TWh에서 두 배 가까이 늘어난다(24장).',
        source: 'IEA, Key Questions on Energy and AI',
        asOf: '2026-11',
        level: 'official',
      },
      {
        value: '128',
        unit: '주',
        label: '대형 전력용 변압기의 평균 납기(약 2.5년). 2019년 이후 값은 70~80% 올랐다(8 · 25장).',
        source: 'Wood Mackenzie 조사(2차 출처)',
        asOf: '2025 2분기',
        level: 'press',
      },
      {
        value: '325',
        unit: '달러/MW · 일',
        label: '미국 최대 전력시장 PJM의 2028/29년 용량 경매 가격. 세 번 연속 상한에 걸렸고, 상한이 없었다면 약 555달러였다(19장).',
        source: 'PJM, 2028/2029 BRA 결과',
        asOf: '2026-07-14',
        level: 'official',
      },
    ],
  },
  {
    id: 'ess',
    shelf: '전력',
    title: 'ESS',
    subtitle: '배터리 셀 하나에서 1GWh 저장소 계산서까지',
    lede:
      '전기를 담는 상자는 왜 2020년대 가장 빨리 크는 전력 산업이 되었나. 리튬 이온이 오가는 원리에서 출발해 양극재 전쟁과 수명 · 화재, 셀에서 컨테이너까지의 시스템, 차익 · 용량 · 보조 서비스로 돈을 버는 법, 미국 세제와 중국 견제, 중국 · 한국 배터리 회사와 시스템 통합 기업, 1GWh 저장소의 계산서까지 한 줄로 이어 읽는다. 전력망 책 15장(저장)에서 시작한 이야기를 산업으로 펼친다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-07',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '왜 저장인가, 그리고 배터리는 어떻게 전기를 담나' },
      { id: 'p2', label: 'II', title: '기술과 시스템', blurb: '셀에서 저장소까지, 4시간에서 계절까지' },
      { id: 'p3', label: 'III', title: '경제성', blurb: '얼마에 짓고 무엇으로 버나' },
      { id: 'p4', label: 'IV', title: '정책과 공급망', blurb: '미국 세제, 중국 견제, 누가 셀을 만드나' },
      { id: 'p5', label: 'V', title: '돈 · 산업 · 전망', blurb: '통합 기업, 계산서 합산, 투자, 다음 10년' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '물리와 단위, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '수요처', who: '전력망 운영자 · 발전사 · 유틸리티, 데이터센터, 가정 · 상업', to: 'why-storage' },
      { layer: '개발 · 운영', who: '프로젝트 개발사, 전력 거래 · 운영 소프트웨어', to: 'project-finance' },
      { layer: '시스템 통합', who: '테슬라 메가팩 · 플루언스 · 중국 통합 기업 · 한국 3사 시스템', to: 'integrators' },
      { layer: '셀', who: 'CATL · BYD · EVE · 하이시엄, LG에너지솔루션 · 삼성SDI · SK온', to: 'china-makers' },
      { layer: '소재 · 광물', who: '리튬 · 흑연 · 양극재(에코프로 · 엘앤에프) · 전해질 · 분리막', to: 'supply-chain' },
    ],
    thread: {
      title: '1GWh ESS 계산서',
      text:
        '"250MW × 4시간, 곧 1GWh짜리 배터리 저장소를 지으면 얼마가 들고, 무엇으로 돈을 벌고, 세액공제는 받을 수 있으며, 몇 %를 남기나?" 이 질문 하나를 장마다 들고 다닌다. 화학에서 셀 선택을, 수명에서 보강 비용을, 시스템에서 kWh당 원가를, 시장에서 수익을, 미국 세제와 중국 견제에서 공제 여부를 한 줄씩 채운다. 25장에서 미국판과 한국판으로 합산한다.',
    },
    keyNumbers: [
      {
        value: '112',
        unit: 'GW',
        label: '2025년 한 해 세계에 새로 깔린 배터리 저장 설비(307GWh). 1년 전보다 48% 늘었다(1장).',
        source: 'BloombergNEF',
        asOf: '2026-05',
        level: 'press',
      },
      {
        value: '70',
        unit: '달러/kWh',
        label: '2025년 정치형 저장용 배터리 팩의 평균 가격. 1년 새 45% 떨어져 처음으로 전기차용보다 싸졌다(13장).',
        source: 'BloombergNEF 배터리 가격 조사',
        asOf: '2025-12',
        level: 'press',
      },
      {
        value: '55%',
        label: '2026년 착공하는 미국 저장 설비가 세액공제를 받으려면 넘어야 하는 비(非)중국 공급망 비율. 2030년 75%로 오른다(20장).',
        source: '미국 OBBBA · IRS Notice 2026-15',
        asOf: '2026-02',
        level: 'official',
      },
      {
        value: '1,194',
        unit: 'MW',
        label: '한국 ESS 중앙계약시장 3차 입찰 규모(역대 최대). 삼성SDI 63%, SK온 37%(16 · 23장).',
        source: '보도(머니투데이 · 헤럴드경제)',
        asOf: '2026-11',
        level: 'press',
      },
    ],
  },
  {
    id: 'solar',
    shelf: '전력',
    title: '태양광',
    subtitle: '빛이 전기가 되는 원리에서 페로브스카이트 탠덤까지',
    lede:
      '태양광은 어떻게 인류 역사상 가장 싼 전기가 되었고, 다음 10년은 무엇이 바꾸나. 빛이 전자를 떼어 내는 원리와 효율의 한계에서 출발해 실리콘 셀의 진화, 그리고 페로브스카이트를 결정 구조 · 물리 · 소자 · 제조 · 안정성 · 납 · 탠덤 · 상용화까지 깊게 판다. 이어 모듈 0.1달러 시대의 가격과 균등화 원가, 계통의 벽, 중국의 과잉 공급과 미국의 관세 · 공제, 한국 산업, 100MW 태양광 단지의 계산서까지 한 줄로 이어 읽는다. 전력망 · ESS 책과 짝을 이룬다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-08',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '빛이 전기가 되는 원리, 효율의 한계, 실리콘 셀과 공급망' },
      { id: 'p2', label: 'II', title: '페로브스카이트', blurb: '결정 구조에서 탠덤과 양산까지 깊게' },
      { id: 'p3', label: 'III', title: '경제성과 계통', blurb: '가격, 균등화 원가, 설치 형태, 계통의 벽, 시장' },
      { id: 'p4', label: 'IV', title: '공급망과 정책', blurb: '중국의 과잉, 미국의 관세와 공제, 한국 산업, 숨은 병목' },
      { id: 'p5', label: 'V', title: '돈 · 산업 · 전망', blurb: '계산서 합산, 투자, 다음 10년' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '물리와 단위, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '수요처', who: '유틸리티 · 발전 사업자, 기업 전력 구매, 가정 · 상업 지붕', to: 'deployment' },
      { layer: '개발 · 시공', who: '프로젝트 개발사, EPC, 인버터 · 구조물', to: 'lcoe' },
      { layer: '모듈 · 셀', who: '론지 · 진코 · 트리나 · JA, 한화큐셀, 퍼스트솔라', to: 'silicon-cells' },
      { layer: '차세대', who: '페로브스카이트 · 탠덤: 옥스퍼드PV · GCL · 우트모라이트 · 한화큐셀', to: 'perovskite-industry' },
      { layer: '소재 · 장비', who: '폴리실리콘(통웨이 · GCL · OCI) · 웨이퍼 · 은 페이스트 · 유리 · 장비', to: 'value-chain' },
    ],
    thread: {
      title: '100MW 태양광 계산서',
      text:
        '"100MW 태양광 단지를 지으면 얼마가 들고, 1년에 얼마나 발전하며, MWh당 원가는 얼마인가? 그리고 같은 땅에 페로브스카이트 탠덤 모듈을 깔면 무엇이 달라지나?" 이 질문 하나를 장마다 들고 다닌다. 효율의 한계에서 모듈 출력을, 실리콘 · 페로브스카이트 장에서 효율과 수명을, 가격 장에서 설비비를, 계통 장에서 실제로 팔리는 전기의 값을, 정책 장에서 관세 · 공제를 한 줄씩 채운다. 25장에서 TOPCon 실리콘판과 탠덤판으로 합산한다.',
    },
    keyNumbers: [
      { value: '655', unit: 'GW', label: '2025년 한 해 세계에 새로 깔린 태양광(직류 기준 추정). 중국이 절반 넘게 차지했다(1장).', source: 'BloombergNEF', asOf: '2026-10', level: 'press' },
      { value: '0.1', unit: '달러/W', label: '2025~2026년 중국산 TOPCon 모듈 수출 가격 수준. 15년 사이 수십 분의 일로 떨어졌다(16장).', source: 'OPIS · BloombergNEF', asOf: '2026-08', level: 'press' },
      { value: '35.5%', label: '페로브스카이트-실리콘 탠덤 셀 세계 기록(론지, ESTI 인증). 실리콘 단일 셀의 이론 한계(약 29%)를 넘었다(14장).', source: '론지 발표 · pv magazine', asOf: '2026-07', level: 'press' },
      { value: '2028', unit: '년 말', label: '한화큐셀이 밝힌 페로브스카이트 탠덤 셀 · 모듈 양산 목표. 2026년 초 목표에서 미뤄졌다(15장).', source: '한화솔루션 발표 보도', asOf: '2026-10', level: 'press' },
    ],
  },
  {
    id: 'cathode',
    shelf: '배터리 소재',
    title: '양극재',
    subtitle: '코발트산리튬에서 인산철까지, 배터리의 성격을 정하는 가루',
    lede:
      '배터리 원가에서 가장 큰 재료이자, 배터리가 얼마나 멀리 가고 얼마나 오래 버티고 얼마나 안전한지를 정하는 검은 가루. 양극에서 리튬이 드나드는 원리에서 출발해 층상 · 올리빈 · 스피넬 구조, 하이니켈과 인산철의 계보, 전구체 공침과 소성 공장, 금속값에 묶인 가격 구조, 400만 톤 LFP를 쏟아내는 중국과 하이니켈에 걸었던 한국, 미국 세제와 중국 수출 통제, 다음 후보(LMFP · LMR · 나트륨)까지 한 줄로 이어 읽는다. ESS 책 4장(양극재 전쟁)을 산업 전체로 펼친다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '양극에서 무슨 일이 일어나나, 그리고 어떻게 여기까지 왔나' },
      { id: 'p2', label: 'II', title: '화학의 계보', blurb: '층상 · 하이니켈 · 인산철, 그리고 다음 후보들' },
      { id: 'p3', label: 'III', title: '만드는 법과 값', blurb: '전구체 · 소성 · 원가 · 재활용' },
      { id: 'p4', label: 'IV', title: '양극재 전쟁', blurb: 'LFP 대 삼원계, 중국 · 한국 · 서방, 통제와 금속' },
      { id: 'p5', label: 'V', title: '돈과 전망', blurb: '회사 읽는 법, 계산서 합산, 2030년' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '수요처', who: '전기차 · ESS 셀 회사(CATL · BYD · LG에너지솔루션 · 삼성SDI · SK온 · 파나소닉)', to: 'lfp-vs-ternary' },
      { layer: '양극재', who: '후난위넝 · 완룬 · 룽바이 · 에코프로비엠 · 엘앤에프 · 포스코퓨처엠 · LG화학 · 유미코어', to: 'china' },
      { layer: '전구체', who: '중웨이(CNGR) · GEM · 화유코발트, 에코프로머티리얼즈 · 포스코퓨처엠', to: 'precursor' },
      { layer: '리튬 · 금속', who: '리튬 정제(중국 · 칠레 · 호주), 니켈(인도네시아), 코발트(콩고), 인산철', to: 'metals' },
      { layer: '재활용', who: '블랙매스 · 습식 제련, 브룬프 · GEM · 성일하이텍', to: 'recycling' },
    ],
    thread: {
      title: '75kWh 팩 양극재 계산서',
      text:
        '"전기차 한 대의 75kWh 배터리 팩에는 양극재가 몇 kg 들어가고, 그 안에 리튬 · 니켈 · 코발트는 얼마이며, 값은 얼마이고, 어느 나라를 거쳐 오나?" 이 질문 하나를 장마다 들고 다닌다. 하이니켈(NCM811)과 인산철(LFP) 두 팩을 나란히 놓고, 원리에서 kg을, 화학식에서 금속 무게를, 공장에서 공정을, 가격에서 원을, 통제에서 출신지를 한 줄씩 채운다. 20장에서 합산한다.',
    },
    keyNumbers: [
      {
        value: '약 500',
        unit: '만 톤',
        label: '2025년 중국의 양극재 출하량. 그중 LFP가 77~79%(약 390만 톤)다. 1년 전보다 약 50% 늘었다(13 · 14장).',
        source: 'GGII · 중국 업계 집계',
        asOf: '2026-01',
        level: 'press',
      },
      {
        value: '114',
        unit: '만 톤',
        label: '2025년 세계 1위 LFP 양극재 회사 후난위넝 한 곳의 출하량. 세계 LFP의 약 28%다(14장).',
        source: 'SNE리서치 · 후난위넝 상장 서류',
        asOf: '2026',
        level: 'press',
      },
      {
        value: '9%',
        label: '2026년 1~8월 세계 전기차 배터리 양극재에서 한국 회사가 차지한 몫. LFP는 65%를 넘었다(15장).',
        source: 'SNE리서치(아시아경제 보도)',
        asOf: '2026-10',
        level: 'press',
      },
    ],
  },
  {
    id: 'gas',
    shelf: '에너지 자원',
    title: '천연가스',
    subtitle: '메탄 한 분자에서 LNG 한 척 계산서까지',
    lede:
      '천연가스는 왜 가장 정치적인 연료가 되었나. 메탄과 단위에서 출발해 셰일 혁명, 가스 발전, 파이프라인과 저장, 영하 162도의 액화와 LNG선, 헨리허브 · TTF · JKM 가격과 계약, 2022년 유럽 위기와 2026년 호르무즈 충격, 러시아의 방향 전환, 한국가스공사의 미수금까지 한 줄로 이어 읽는다. 전력망 책 16장(가스 발전)에서 시작한 이야기를 연료의 쪽에서 펼친다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-08',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '메탄, 단위, 셰일, 쓰임, 가스 발전' },
      { id: 'p2', label: 'II', title: '공급과 운송', blurb: '생산에서 파이프라인 · 저장 · 액화 · LNG선 · 재기화까지' },
      { id: 'p3', label: 'III', title: '가격과 시장', blurb: '세 개의 가격, 계약, 두 번의 위기, 공급 물결' },
      { id: 'p4', label: 'IV', title: '지정학과 한국', blurb: '러시아의 방향 전환, 한국의 가스, 메탄과 기후' },
      { id: 'p5', label: 'V', title: '돈 · 산업 · 전망', blurb: '계산서 합산, 투자, 다음 10년' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '수요처', who: '발전사 · 데이터센터, 산업 · 화학, 도시가스 · 난방, 수입국 공기업(가스공사 · JERA)', to: 'uses' },
      { layer: '재기화 · 유통', who: 'LNG 터미널 · FSRU, 도시가스, 트레이더', to: 'regas' },
      { layer: 'LNG 운송', who: 'LNG선 선주 · 조선(한국 3사) · 화물창(GTT)', to: 'lng-ships' },
      { layer: '액화', who: '셰니에르 · 벤처글로벌 · 카타르에너지 · 셸', to: 'liquefaction' },
      { layer: '생산 · 미드스트림', who: 'EQT · 익스팬드(옛 CHK), 킨더모건 · 원옥, 압축기(AROC)', to: 'us-upstream' },
    ],
    thread: {
      title: 'LNG 한 척 계산서',
      text:
        '"미국 루이지애나에서 출발한 LNG선 한 척(17만 4천m³)이 한국 통영에 닿기까지, MMBtu당 얼마가 들고, 그 배 한 척의 가스는 얼마에 팔리나?" 이 질문 하나를 장마다 들고 다닌다. 헨리허브 가격에서 출발해 액화비, 뱃삯과 운하, 증발 손실, 재기화비를 한 줄씩 더하고, 아시아(JKM) · 유럽(TTF) 가격과 비교한다. 20장에서 평시(2025)와 호르무즈 충격(2026)으로 합산한다.',
    },
    keyNumbers: [
      { value: '3.53', unit: '달러/MMBtu', label: '2025년 미국 헨리허브 평균 가격. 같은 해 아시아 · 유럽 가격의 3분의 1 안팎이다(12장).', source: '미국 에너지정보청(EIA)', asOf: '2026-08', level: 'official' },
      { value: '15.1', unit: 'Bcf/일', label: '2025년 미국 LNG 수출. 세계 최초로 한 해 1억 톤을 넘겼고 세계 LNG 교역의 약 26%다(9장).', source: 'EIA · LSEG', asOf: '2026', level: 'official' },
      { value: '17%', label: '2026년 3월 공격으로 멈춘 카타르 LNG 수출 능력. 복구는 2029년 중반 예정이다(15장).', source: '카타르에너지 발표 보도', asOf: '2026-12', level: 'press' },
      { value: '14.6', unit: '조 원', label: '2026년 3분기 한국가스공사 미수금. 민수용 요금은 2024년 8월 이후 동결(18장).', source: '가스공사 · 보도', asOf: '2026-11', level: 'press' },
    ],
  },
  {
    id: 'pnp',
    shelf: '수학',
    title: 'P 대 NP',
    subtitle: '스도쿠 한 판에서 백만 달러 질문까지',
    lede:
      '답을 확인하기 쉬운 문제는 모두 풀기도 쉬운가. 컴퓨터 과학에서 가장 유명한 이 질문을 수식 없이도 따라갈 수 있게 풀어 쓴다. 알고리즘의 시간과 튜링 기계에서 출발해 P와 NP, 쿡-레빈 정리와 환원, 스도쿠 · 지뢰찾기 · 외판원 문제가 모인 NP-완전 동물원, 현실의 SAT 풀이기, 증명을 가로막는 세 장벽, 암호 · 양자컴퓨터 · AI와의 관계, 그리고 P = NP라면 바뀔 세계까지 한 줄로 이어 읽는다. 양자컴퓨터 · 암호 책과 짝을 이룬다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-08',
    parts: [
      { id: 'p1', label: 'I', title: '무엇을 묻나', blurb: '알고리즘의 시간, 튜링 기계, P와 NP' },
      { id: 'p2', label: 'II', title: 'NP-완전', blurb: 'SAT, 환원, 문제 동물원, 현실의 풀이기, 근사' },
      { id: 'p3', label: 'III', title: '왜 어려운가', blurb: '세 장벽, 복잡도 계층, 증명 시도, 전문가의 내기' },
      { id: 'p4', label: 'IV', title: '세상에 주는 의미', blurb: '암호, 양자, P = NP라면, 다음 질문들' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '기호와 정의, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '복잡도 지도',
    stack: [
      { layer: '풀 수 없음', who: '정지 문제 등 결정 불가능한 문제', to: 'turing' },
      { layer: '아주 어려움', who: 'PSPACE · EXP: 일반화 체스 · 바둑', to: 'beyond' },
      { layer: 'NP-완전', who: 'SAT · 외판원 · 스도쿠 · 지뢰찾기 · 그래프 색칠', to: 'np-complete-zoo' },
      { layer: 'NP', who: '답을 주면 빨리 확인할 수 있는 문제 전체', to: 'np-class' },
      { layer: 'P', who: '정렬 · 최단 경로 · 소수 판정 · 선형 계획', to: 'p-class' },
    ],
    thread: {
      title: '2¹⁰⁰의 계산서',
      text:
        '"변수 100개짜리 논리식(또는 숫자 100개의 부분합) 문제 하나를 풀려면 얼마나 걸리나?" 이 질문 하나를 장마다 들고 다닌다. 모든 경우를 다 해 보는 무차별 대입, 똑똑한 알고리즘, 현실의 SAT 풀이기, 양자컴퓨터, 그리고 P = NP라면의 답을 한 줄씩 채운다. 17장에서 합산한다.',
    },
    keyNumbers: [
      { value: '100만', unit: '달러', label: '클레이 수학연구소가 2000년 내건 P 대 NP 문제의 상금. 일곱 밀레니엄 문제 중 하나로, 2026년 말까지 풀리지 않았다(1장).', source: '클레이 수학연구소', asOf: '2026-12', level: 'official' },
      { value: '1971', unit: '년', label: '스티븐 쿡이 SAT가 NP-완전임을 증명한 해. P 대 NP 질문이 정식으로 태어났다(6장).', source: 'Cook (1971), STOC', asOf: '1971', level: 'peer' },
      { value: '88%', label: '2019년 이론 컴퓨터 과학자 설문에서 P ≠ NP라고 답한 비율(14장).', source: 'Gasarch (2019) 설문', asOf: '2019', level: 'peer' },
      { value: '4.27', label: '무작위 3-SAT 문제가 "거의 다 풀림"에서 "거의 다 안 풀림"으로 바뀌는 절과 변수의 비율. 가장 어려운 문제가 이 근처에 모인다(9장).', source: '무작위 3-SAT 상전이 연구', asOf: '—', level: 'peer' },
    ],
  },
  {
    id: 'linalg',
    shelf: '수학',
    title: '선형대수학',
    subtitle: '화살표 하나에서 AI의 행렬 곱까지',
    lede:
      '선형대수학은 왜 현대 기술의 공용어가 되었나. 화살표(벡터)와 그 덧셈에서 출발해, 행렬을 "공간을 휘는 변환"으로 보고, 행렬식 · 역행렬 · 계수 · 고유값 · 특잇값 분해를 그림과 계산기로 따라간다. 이어 컴퓨터 그래픽, 구글 페이지랭크, 최소제곱 회귀, AI 언어 모델, 양자역학, GPU와 행렬 계산 산업까지 한 줄로 이어 읽는다. 공식은 부록 A에 모으고, 본문은 직관을 먼저 쌓는다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-08',
    parts: [
      { id: 'p1', label: 'I', title: '벡터와 공간', blurb: '화살표, 내적, 일차결합, 기저와 차원' },
      { id: 'p2', label: 'II', title: '행렬은 변환이다', blurb: '변환, 곱, 행렬식, 역행렬과 연립방정식, 계수' },
      { id: 'p3', label: 'III', title: '고유값과 분해', blurb: '고유벡터, 대각화, 대칭 행렬, SVD, 최소제곱' },
      { id: 'p4', label: 'IV', title: '세상의 선형대수', blurb: '그래픽, 페이지랭크, AI, 양자, 행렬 계산 산업' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '공식 모음, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '개념 지도',
    stack: [
      { layer: '응용', who: '그래픽 · 페이지랭크 · AI · 양자 · 회귀', to: 'machine-learning' },
      { layer: '분해', who: '고유값 분해 · 특잇값 분해(SVD) · QR · 최소제곱', to: 'svd' },
      { layer: '변환', who: '행렬 · 행렬 곱 · 행렬식 · 역행렬 · 계수', to: 'matrices-as-maps' },
      { layer: '공간', who: '벡터 · 내적 · 일차결합 · 기저 · 차원', to: 'vectors' },
      { layer: '계산', who: 'BLAS · GPU · 행렬 곱 지수 ω · 수치 안정성', to: 'computing' },
    ],
    thread: {
      title: 'AI 단어 하나의 계산서',
      text:
        '"AI 언어 모델이 단어(토큰) 하나를 만들 때 컴퓨터 안에서는 무슨 계산이 일어나고, 몇 번의 곱셈이 필요하며, 왜 GPU가 필요한가?" 이 질문 하나를 장마다 들고 다닌다. 단어를 벡터로(2장), 의미의 비교를 내적으로(3장), 층 하나를 행렬 곱으로(6 · 7장), 압축을 저계수 분해로(14장) 한 칸씩 채운다. 18장에서 합산하고 20장에서 하드웨어로 잇는다.',
    },
    keyNumbers: [
      { value: '2×N', unit: '연산/토큰', label: '매개변수 N개짜리 언어 모델이 토큰 하나를 만들 때 드는 곱셈 · 덧셈 수의 어림값. 거의 전부 행렬 곱이다(18장).', source: '스케일링 법칙 문헌(Kaplan 등, 2020)', asOf: '2020', level: 'peer' },
      { value: '2.371', label: 'n×n 행렬 곱셈에 필요한 시간 n^ω의 지수 ω의 현재 최선 상한. 단순한 방법은 3, 이론적 하한은 2다(20장).', source: 'Alman 등(2024)', asOf: '2024', level: 'peer' },
      { value: '250억', unit: '달러', label: '구글 페이지랭크를 두고 수학자들이 붙인 별명 "250억 달러짜리 고유벡터"(17장).', source: 'Bryan · Leise(2006), SIAM Review', asOf: '2006', level: 'peer' },
      { value: '10¹⁸', unit: '연산/초', label: '최신 슈퍼컴퓨터 순위(TOP500)는 거대한 연립방정식을 푸는 속도(LINPACK)로 매긴다. 상위 기계는 1엑사플롭스(초당 10¹⁸)를 넘는다(20장).', source: 'TOP500', asOf: '2025', level: 'official' },
    ],
  },
  {
    id: 'compound',
    shelf: '반도체',
    title: '화합물 반도체',
    subtitle: '실리콘이 못 하는 일에서 실리콘 대 화합물 계산서까지',
    lede:
      '반도체 산업의 대부분은 실리콘이다. 그런데 빛을 내는 일, 수십 기가헤르츠로 전파를 키우는 일, 수백 볼트를 적은 손실로 끊고 잇는 일은 실리콘이 잘 못한다. 그 빈자리를 갈륨비소(GaAs) · 인화인듐(InP) · 질화갈륨(GaN) · 탄화규소(SiC)가 채운다. 밴드갭과 결정 성장에서 출발해 청색 LED와 마이크로 LED, AI 데이터센터의 광 트랜시버 레이저, 스마트폰과 레이더의 RF 증폭기, 전기차와 데이터센터의 전력 소자, 울프스피드의 파산과 중국의 갈륨까지 한 줄로 이어 읽는다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-08',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '밴드갭, 재료, 결정 성장, 에피택시' },
      { id: 'p2', label: 'II', title: '빛', blurb: 'LED, 마이크로 LED, 레이저, 광 트랜시버, 실리콘 포토닉스' },
      { id: 'p3', label: 'III', title: '전파', blurb: 'HEMT, 스마트폰 프런트엔드, 기지국과 레이더' },
      { id: 'p4', label: 'IV', title: '전력', blurb: '스위치의 손실, SiC와 전기차, GaN 전원, 다음 재료' },
      { id: 'p5', label: 'V', title: '공급망 · 돈 · 전망', blurb: '갈륨과 중국, 공급망 지도, 한국, 계산서 합산, 투자' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '물리와 단위, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '수요처', who: 'AI 데이터센터 · 전기차 · 스마트폰 · 기지국 · 방산 레이더 · 조명 · AR', to: 'overview' },
      { layer: '모듈 · 시스템', who: '광 트랜시버(이노라이트 · 코히런트), RF 모듈(스카이웍스 · 코보), 인버터 · 전원', to: 'transceivers' },
      { layer: '소자(칩)', who: '레이저(루멘텀 · 코히런트), GaAs PA, GaN HEMT(RFHIC · 스미토모), SiC MOSFET(ST · 인피니언 · 온세미)', to: 'supply-chain' },
      { layer: '에피 · 장비', who: 'MOCVD(엑시트론 · 비코), 에피 웨이퍼(IQE), 파운드리(WIN · AWSC)', to: 'epitaxy' },
      { layer: '기판 · 원료', who: 'SiC 기판(울프스피드 · SICC · 티엔커허다), GaAs · InP 기판(스미토모 · AXT), 갈륨 · 인듐(중국)', to: 'substrates' },
    ],
    thread: {
      title: '실리콘 대 화합물 계산서',
      text:
        '"화합물 칩은 실리콘보다 몇 배 비싼데, 누가 왜 그 값을 내나?" 이 질문 하나를 장마다 들고 다닌다. 쓰임새마다 화합물이 더 받는 값(웃돈)과 그 대가로 시스템이 아끼는 값(이득)을 한 줄씩 적는다. 실리콘이 아예 못 하는 일(레이저 · 청색 빛)은 "대체 불가", 할 수는 있지만 손해인 일(전기차 인버터 · 충전기 · 기지국)은 "웃돈 대 이득"으로 계산한다. 22장에서 합산해 화합물 반도체가 실리콘을 이기는 경계선과 그 시장 크기를 그린다.',
    },
    keyNumbers: [
      { value: '98%', label: '세계 1차 갈륨 생산 중 중국 몫. GaAs · GaN의 원료가 한 나라에 몰려 있다(19장).', source: '미국 지질조사국(USGS) 광물 요약', asOf: '2025', level: 'official' },
      { value: '110억', unit: '달러', label: '2031년 전력용 SiC 소자 시장 전망(연 20% 성장). 800볼트 전기차가 가장 큰 몫이다(15장).', source: '욜 그룹(Yole) Power SiC 2026 보도', asOf: '2026', level: 'press' },
      { value: '20억', unit: '달러 × 2', label: '2026년 3월 엔비디아가 루멘텀과 코히런트에 각각 투자한 금액. 인화인듐 레이저 생산 능력을 먼저 확보하려는 것이다(9장).', source: '엔비디아 발표 보도', asOf: '2026-03', level: 'press' },
      { value: '2025-09-29', label: 'SiC 기판 1위 울프스피드가 파산 보호(챕터 11) 절차를 마치고 나온 날. 부채를 대부분 출자 전환했다(16장).', source: '울프스피드 10-K', asOf: '2026-08', level: 'official' },
    ],
  },
  {
    id: 'circuit',
    shelf: '반도체',
    title: '회로 설계',
    subtitle: '옴의 법칙에서 전력반도체와 칩 한 장까지',
    lede:
      '전기를 원하는 모양으로 흐르게 만드는 일. 전압 · 전류 · 저항과 커패시터 · 인덕터에서 출발해 다이오드와 트랜지스터, 증폭기와 디지털 논리, 회로도에서 기판까지 기본기를 쌓고, 스위칭 전원과 전력반도체 소자(실리콘 · SiC · GaN)를 설계하는 법, 손실과 열, 게이트 구동을 본 다음, 수십억 개 트랜지스터를 담는 칩을 RTL에서 테이프아웃까지 만드는 흐름과 칩 한 장의 값, EDA 3사와 설계 산업까지 한 줄로 이어 읽는다. 화합물 반도체 책 4부(전력)와 짝을 이룬다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '기초 회로', blurb: '전압 · 전류에서 증폭기 · 디지털 논리 · 기판까지' },
      { id: 'p2', label: 'II', title: '전력 전자', blurb: '스위칭 전원, 전력반도체 소자와 그 설계, 손실과 구동, 응용' },
      { id: 'p3', label: 'III', title: '칩 설계', blurb: 'RTL에서 테이프아웃까지, 아날로그 칩, 칩 한 장의 값' },
      { id: 'p4', label: 'IV', title: '산업과 전망', blurb: 'EDA와 IP, 설계 회사와 공장, 계산서 합산과 다음 10년' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '완제품', who: '스마트폰 · 충전기 · 전기차 인버터 · 서버 전원 · 데이터센터', to: 'power-apps' },
      { layer: '칩 설계', who: '팹리스(엔비디아 · 퀄컴 · 브로드컴 · 미디어텍), 전원 칩(TI · ADI · 파워인테그레이션스 · 나비타스)', to: 'industry' },
      { layer: '전력반도체', who: '인피니언 · 온세미 · ST · 미쓰비시전기 · 로옴, GaN(이노사이언스 · EPC)', to: 'power-devices' },
      { layer: 'EDA · IP', who: '시높시스 · 케이던스 · 지멘스 EDA, Arm · 시높시스 IP', to: 'eda' },
      { layer: '제조', who: '파운드리(TSMC · 삼성 · DB하이텍), IDM 자체 공장, 패키지 · 테스트', to: 'chip-cost' },
    ],
    thread: {
      title: '65W 충전기 계산서',
      text:
        '"벽의 220V 교류를 노트북이 먹는 20V 3.25A 직류로 바꾸는 손바닥만 한 USB-C 충전기 하나에는 어떤 회로가 들어 있고, 70W 남짓한 입력 가운데 몇 W가 어디서 열로 사라지며, 그 안의 칩은 어떻게 설계되어 얼마에 만들어지나?" 이 질문 하나를 장마다 들고 다닌다. 기초 장에서 전압 · 전류와 부품 값을, 전력 장에서 GaN 스위치와 변압기, 손실의 내역을, 칩 장에서 제어 칩의 설계 흐름과 다이 값을 한 줄씩 채운다. 20장에서 합산한다.',
    },
    keyNumbers: [
      { value: '약 550분의 1', label: '같은 650V를 견디는 소자에서 SiC 드리프트층의 저항을 실리콘과 비교한 이론값. 층은 10분의 1로 얇고 도핑은 약 100배 짙게 할 수 있다(9 · 10장).', source: '발리가, 전력반도체 소자 교과서의 식으로 계산', asOf: '2026-12', level: 'peer' },
      { value: '14%', label: '2024년 조사에서 첫 실리콘(첫 테이프아웃)에 고칠 것 없이 성공한 칩 프로젝트의 비율. 20여 년 조사에서 가장 낮다(14장).', source: '윌슨 리서치 그룹 · 지멘스 EDA 기능 검증 조사', asOf: '2024', level: 'press' },
      { value: '350억', unit: '달러', label: '시높시스가 앤시스를 사들인 값. 2025년 7월 완료로 칩 설계와 물리 시뮬레이션이 한 회사로 묶였다(18장).', source: '시높시스 발표', asOf: '2025-07', level: 'official' },
      { value: '800', unit: 'V', label: '엔비디아가 2027년 AI 서버 랙부터 쓰겠다고 발표한 데이터센터 직류 배전 전압. 전력반도체와 전원 설계의 판을 바꾼다(12장).', source: '엔비디아 발표', asOf: '2025-05', level: 'official' },
    ],
  },
  {
    id: 'mining',
    shelf: '광물과 금속',
    title: '광산에서 금속까지',
    subtitle: '돌 1톤에서 금속 1톤까지, 모든 광물 책의 바탕',
    lede:
      '구리 · 철 · 알루미늄 · 리튬 · 희토류는 모두 같은 길을 지난다. 지각에 흩어진 원소가 어떤 우연으로 한곳에 모여 광상이 되고, 누군가 그것을 찾아 숫자로 증명하고, 파내고 부수고 골라 정광을 만들고, 불이나 물과 전기로 금속을 뽑아낸다. 그 사이에 원가 곡선과 18년의 리드타임, 거래소 가격과 제련 수수료, 자원민족주의와 중국의 정련 장악이 끼어든다. 이 책은 광물별 책들이 기대는 공통 바탕이다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-08',
    parts: [
      { id: 'p1', label: 'I', title: '원리', blurb: '원소는 어디에, 왜 모이나' },
      { id: 'p2', label: 'II', title: '찾고 캐기', blurb: '탐사, 매장량, 품위, 노천과 갱내' },
      { id: 'p3', label: 'III', title: '금속으로 만들기', blurb: '분쇄 · 선광, 건식 제련, 습식 제련, 그 대가' },
      { id: 'p4', label: 'IV', title: '원가와 가격', blurb: '원가 곡선, 투자와 시차, 거래소, 사이클, 계산서' },
      { id: 'p5', label: 'V', title: '판', blurb: '기업, 자원민족주의와 중국, 정책과 한국, 다음 10년' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 물성, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '산업 지도',
    stack: [
      { layer: '수요처', who: '전선 · 전력망, 건설, 자동차 · 배터리, 전자, 철강', to: 'pricing' },
      { layer: '제련 · 정련', who: '중국 제련소(전체 구리 정련의 절반), 고려아연 · LS MnM, 오루비스, 알루미늄 제련', to: 'smelting' },
      { layer: '선광', who: '분쇄 · 부유선광 · 침출, 정광 · 광미', to: 'processing' },
      { layer: '채굴', who: 'BHP · 리오틴토 · 코델코 · 프리포트 · 글렌코어 · 서던코퍼 · 쯔진', to: 'open-pit' },
      { layer: '탐사 · 개발', who: '주니어 광산사, 시추, 자원 · 매장량 보고서', to: 'exploration' },
    ],
    thread: {
      title: '에스콘디다의 1년 계산서',
      text:
        '"세계 최대 구리 광산인 칠레 에스콘디다는 1년에 구리 약 130만 톤을 낸다. 그러려면 돌을 몇 톤 파고, 몇 톤을 부수고, 전기와 물을 얼마나 쓰고, 1파운드에 얼마가 들며, 그 구리는 얼마에 팔리나?" 이 질문 하나를 장마다 들고 다닌다. 광상 장에서 이 광산이 왜 거기 있는지, 품위 장에서 1%라는 숫자의 뜻을, 채굴 · 선광 · 제련 장에서 각 단계의 물량과 손실을, 원가 장에서 1파운드의 원가를 한 줄씩 채운다. 18장에서 합산한다.',
    },
    keyNumbers: [
      { value: '2,300', unit: '만 톤', label: '2025년 세계 광산 구리 생산. 칠레가 23%, 콩고민주공화국이 14%, 페루가 12%(1장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '26', unit: '억 톤', label: '2025년 세계 철광석 생산(정광 기준). 금속 광석 중 단연 가장 많이 캐는 돌이다(1장).', source: 'USGS MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '17.9', unit: '년', label: '2020~2023년 가동한 광산의 발견부터 생산까지 평균 기간. 15년 전보다 5년 길어졌다(15장).', source: 'S&P Global Market Intelligence', asOf: '2024-04', level: 'press' },
      { value: '70%', label: '핵심광물 20종 중 19종에서 정련 1위인 중국의 평균 점유율(20장).', source: '국제에너지기구(IEA) 핵심광물 전망 2025', asOf: '2025-05', level: 'official' },
    ],
  },
  {
    id: 'copper',
    shelf: '광물과 금속',
    z: 29,
    sym: 'Cu',
    title: '구리',
    subtitle: '전기가 지나가는 금속, 1만 년과 다음 10년',
    lede:
      '구리는 은 다음으로 전기를 잘 통하면서 무게당 값은 은의 백분의 일쯤이다. 그래서 발전소에서 콘센트까지, 전기차 모터에서 AI 데이터센터의 버스바까지 전기가 지나가는 길은 거의 다 구리다. 이 책은 닥터 코퍼라는 별명과 어원, 청동, 색과 녹 이야기에서 출발해, 원소의 성질에서 광산과 제련소, 고철과 반제품, 수요와 대체, 가격과 관세까지 구리 한 가지를 끝까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」에 맡기고, 여기서는 구리에만 있는 이야기를 쓴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-09',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 금속', blurb: '왜 전기를 잘 통하나, 어떤 모양으로 팔리나, 1만 년의 역사' },
      { id: 'p2', label: 'II', title: '광산', blurb: '어디서 나나, 큰 광산들, 공급은 왜 자주 막히나' },
      { id: 'p3', label: 'III', title: '제련 · 고철 · 반제품', blurb: '제련 수수료 0달러, 중국의 정련, 고철, 전선 · 동박과 한국' },
      { id: 'p4', label: 'IV', title: '수요', blurb: '어디에 쓰이나, 전기화, 알루미늄 대체, 닥터 코퍼' },
      { id: 'p5', label: 'V', title: '가격과 장부', blurb: '거래소와 관세, 가격의 역사, 2035년 장부, 지켜볼 숫자' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '구리의 길',
    stack: [
      { layer: '최종 수요', who: '건물 배선 · 전력망 · 가전 · 냉방 · 자동차 · 데이터센터', to: 'demand-map' },
      { layer: '반제품', who: '선재 · 전선(LS전선 · 대한전선), 동박(SK넥실리스 · 롯데에너지머티리얼즈 · 솔루스), 신동(풍산)', to: 'semis' },
      { layer: '제련 · 정련', who: '중국(세계 정련의 48%), 일본, LS MnM 온산, 오루비스, 아다니', to: 'refining' },
      { layer: '정광 · 고철', who: '정광 무역(TC/RC), 고철(구리 공급의 3분의 1 남짓)', to: 'concentrate' },
      { layer: '광산', who: '칠레 · 콩고민주공화국 · 페루 · 중국, BHP · 코델코 · 프리포트 · 쯔진', to: 'countries' },
    ],
    thread: {
      title: '2035년 구리 장부',
      text:
        '"2035년에 세상은 구리를 얼마나 쓰고, 광산과 고철은 얼마나 내놓을 수 있나? 모자란다면 얼마나, 그리고 그 차이는 무엇으로 메워지나?" 이 질문 하나를 장마다 들고 다닌다. 광산 장에서 지금 생산과 감소율을, 제련 · 고철 장에서 2차 공급을, 수요 장에서 전기차 · 재생 에너지 · 데이터센터가 보태는 양을, 대체 장에서 알루미늄이 빼 가는 양을 한 줄씩 채운다. 18장에서 합산하고, 계산기로 직접 가정을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '2,300', unit: '만 톤', label: '2025년 세계 광산 구리 생산(금속 함량). 칠레 23%, 콩고민주공화국 14%, 페루 12%(5장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '48%', label: '2025년 세계 정련 구리 2,900만 톤 중 중국 몫. 광산 몫은 8%에 그친다(9장).', source: 'USGS MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '4.74', unit: '배', label: '2026년 10월 구리 값 ÷ 알루미늄 값(월평균). 1992년 이후 가장 높다(14장).', source: 'IMF 1차 상품 가격(FRED 경유), 이 책의 계산', asOf: '2026-10', level: 'official' },
      { value: '25%', label: '현재 정책대로 갈 때 2035년 광산 구리 공급이 수요에 못 미치는 비율. 1년 전 전망은 30%였다(18장).', source: '국제에너지기구(IEA) 핵심광물 전망 2026', asOf: '2026', level: 'official' },
    ],
  },
  {
    id: 'aluminum',
    shelf: '광물과 금속',
    z: 13,
    sym: 'Al',
    title: '알루미늄',
    subtitle: '고체가 된 전기, 은보다 비쌌던 금속에서 캔까지',
    lede:
      '알루미늄은 지각에 가장 흔한 금속이지만, 산소와 너무 단단히 붙어 있어 전기로만 떼어 낼 수 있다. 1톤을 만드는 데 보크사이트 4톤과 전기 약 14MWh가 든다. 그래서 알루미늄은 "고체가 된 전기"이고, 제련소는 싼 전기를 따라 아이슬란드 · 걸프 · 중국 윈난으로 옮겨 다녔다. 이 책은 이름 논쟁과 산화 피막 · 루비 · 초원자 같은 원소의 화학에서 출발해, 보크사이트와 알루미나, 전해조와 전기, 중국의 생산 상한과 2026년 걸프 공습, 탄소와 재활용, 수요와 가격까지 알루미늄 하나를 끝까지 따라간다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-09',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 금속', blurb: '왜 가볍고 녹슬지 않나, 어떤 모양으로 팔리나, 은보다 비쌌던 시절' },
      { id: 'p2', label: 'II', title: '보크사이트와 알루미나', blurb: '열대의 풍화가 만든 광석, 기니, 바이어 공정과 붉은 진흙' },
      { id: 'p3', label: 'III', title: '고체가 된 전기', blurb: '전해조의 물리, 전기를 따라가는 제련소, 중국의 상한, 걸프 공습, 탄소, 재활용' },
      { id: 'p4', label: 'IV', title: '수요', blurb: '어디에 쓰이나, 자동차, 전선 · 태양광 · 배터리박, 캔' },
      { id: 'p5', label: 'V', title: '시장과 계산서', blurb: 'LME와 지역 프리미엄, 가격의 35년, 1톤 계산서, 한국' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '알루미늄의 길',
    stack: [
      { layer: '최종 수요', who: '자동차 · 건물 · 캔 · 전선 · 태양광 프레임 · 배터리박', to: 'demand-map' },
      { layer: '반제품', who: '판 · 박(압연), 압출재, 주물 · 다이캐스팅. 노벨리스 코리아 · 조일알미늄 · 삼아알미늄', to: 'forms' },
      { layer: '제련(전기분해)', who: '중국(세계의 61%), 걸프, 인도, 러시아, 캐나다. 1톤에 전기 약 14MWh', to: 'hall-heroult' },
      { layer: '알루미나 정제', who: '중국(세계의 62%), 호주, 브라질. 바이어 공정과 붉은 진흙', to: 'bayer' },
      { layer: '보크사이트', who: '기니 · 호주 · 중국 · 브라질. 기니 수출의 80% 남짓이 중국으로', to: 'bauxite' },
    ],
    thread: {
      title: '알루미늄 1톤 계산서',
      text:
        '"알루미늄 1톤을 어디서 만들면 얼마가 들고, 탄소는 얼마나 나오고, 어디에 팔 때 얼마를 받나?" 이 질문 하나를 장마다 들고 다닌다. 보크사이트 장에서 광석 4톤을, 바이어 장에서 알루미나 2톤과 붉은 진흙을, 전해조 장에서 전기 14MWh와 탄소 양극을, 전기 장에서 지역별 전기값을, 탄소 장에서 배출과 국경 탄소세를, 시장 장에서 지역 프리미엄과 관세를 한 줄씩 채운다. 20장에서 합산하고, 계산기로 직접 지역과 가정을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '7,400', unit: '만 톤', label: '2025년 세계 1차 알루미늄(제련) 생산. 중국이 4,500만 톤으로 61%(1장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '14', unit: 'MWh', label: '알루미늄 1톤을 전기분해하는 데 드는 전기(교류 기준, 세계 평균 어림). 이론 최소의 약 2배(8장).', source: '국제알루미늄협회(IAI) 통계(Statista 경유), 이 책의 계산', asOf: '2021', level: 'official' },
      { value: '75%', label: '2026년 3월 28일 이란 공습으로 멈춘 EGA 알타윌라 제련소의 12월 1일 복구율. 완전 복구는 2027년 1분기 목표(11장).', source: 'EGA 발표(The National 보도)', asOf: '2026-12-01', level: 'press' },
      { value: '5%', label: '알루미늄 제품을 재활용할 때 드는 에너지. 1차 생산의 20분의 1 수준까지 내려간다(13장).', source: '국제알루미늄협회(IAI) 재활용 안내서', asOf: '2026', level: 'official' },
    ],
  },
  {
    id: 'gold',
    shelf: '광물과 금속',
    z: 79,
    sym: 'Au',
    title: '금',
    subtitle: '녹슬지 않는 돈, 3,300톤의 광산과 22만 톤의 장부',
    lede:
      '금은 한 해에 3,300톤쯤 캐내지만, 인류가 지금까지 캐낸 금 22만 톤은 거의 다 아직 어딘가에 남아 있다. 녹슬지 않고, 흔하지 않고, 누구나 알아보기 때문이다. 그래서 금값은 광산의 비용보다 "남아 있는 금을 누가 사고파느냐"로 움직인다. 2026년 1월 금은 온스당 5,500달러를 넘었다가 11월까지 30% 넘게 떨어졌다. 이 책은 돌 1,000톤에 금 1g, 상대론이 만든 노란색, 뉴몬트와 바릭, 수단의 금, 티어 1 광산 같은 이야기에서 출발해, 원소에서 광산과 정련, 지상의 금과 중앙은행, 가격과 한국의 금까지 금 한 가지를 끝까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-09',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 돈', blurb: '왜 노랗고 녹슬지 않나, 단위와 순도, 5천 년의 화폐' },
      { id: 'p2', label: 'II', title: '광산', blurb: '어디에 있나, 나라와 회사, 청화법, 영세 채굴, 1온스의 비용' },
      { id: 'p3', label: 'III', title: '지상의 금', blurb: '22만 톤의 재고, 장신구 · 기술 · 재활용' },
      { id: 'p4', label: 'IV', title: '돈으로서의 금', blurb: '중앙은행, 투자 수요, 가격을 움직이는 것, 가격의 역사, 2026년의 정점과 하락' },
      { id: 'p5', label: 'V', title: '한국과 장부', blurb: '한국의 금, 금 한 돈 계산서, 지켜볼 숫자' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '금의 길',
    stack: [
      { layer: '보유', who: '장신구 44% · 골드바와 코인 · ETF 23% · 중앙은행 18%(지상 재고 22만 톤)', to: 'above-ground' },
      { layer: '거래', who: '런던(LBMA) 장외 · 뉴욕 COMEX 선물 · 상하이 금거래소 · KRX 금시장', to: 'investment' },
      { layer: '정련', who: '스위스 정련소 · 고려아연 · LS MnM, 재활용 금(한 해 1,400톤)', to: 'processing' },
      { layer: '광산', who: '중국 · 러시아 · 호주 · 캐나다 · 미국, 뉴몬트 · 아그니코 이글 · 바릭, 영세 채굴 20%', to: 'countries' },
    ],
    thread: {
      title: '금 한 돈 계산서',
      text:
        '"순금 한 돈(3.75g)은 어디서 와서, 캐는 데 얼마가 들고, 왜 지금 값이 붙어 있나?" 이 질문 하나를 장마다 들고 다닌다. 단위 장에서 한 돈을 트로이 온스로 바꾸고, 광상 · 제련 장에서 그 금이 들어 있던 광석과 이산화탄소를, 비용 장에서 캐는 데 드는 돈을, 가격 장에서 국제 시세를, 한국 장에서 부가가치세와 김치 프리미엄을 한 줄씩 채운다. 19장에서 합산하고, 계산기로 직접 가정을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '3,300', unit: '톤', label: '2025년 세계 광산 금 생산. 중국 · 러시아 · 호주 · 캐나다 · 미국 순이며 다섯 나라가 41%(6장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '약 22만', unit: '톤', label: '인류가 지금까지 캐내 지상에 남아 있는 금(2025년 말 219,891톤). 장신구 44%, 바 · 코인 · ETF 23%, 중앙은행 18%(11장).', source: '세계금협회(WGC) · Metals Focus', asOf: '2025-12', level: 'press' },
      { value: '27%', label: '2025년 말 세계 중앙은행 준비자산 가운데 금의 몫. 미국 국채(22%)를 처음 앞질렀다. 주로 금값 상승 때문이다(13장).', source: '유럽중앙은행(ECB) 국제 유로 보고서', asOf: '2026-06', level: 'official' },
      { value: '−32%', label: '2026년 1월 28일 장중 사상 최고(약 5,590달러/온스)에서 12월 초(약 3,780달러)까지의 하락 폭(17장).', source: '시장 시세(CBS · BullionVault), 이 책의 계산', asOf: '2026-12', level: 'press' },
    ],
  },
  {
    id: 'titanium',
    shelf: '광물과 금속',
    z: 22,
    sym: 'Ti',
    title: '티타늄',
    subtitle: '흔한데 비싼 금속, 흰 가루 980만 톤과 금속 37만 톤',
    lede:
      '티타늄은 지각에서 아홉 번째로 흔한 원소인데, 금속 1kg은 강철의 수십 배 값이다. 산소와 너무 잘 붙어 떼어 내기가 어렵기 때문이다. 그래서 해마다 캐는 티타늄 광물(이산화티타늄 기준 약 980만 톤)은 대부분 금속이 아니라 페인트 · 플라스틱 · 종이를 하얗게 만드는 흰 가루가 되고, 금속(스펀지)은 37만 톤뿐이다. 그 37만 톤의 70%를 중국이 만든다. 이 책은 타이탄이라는 이름과 α · β상, 아나타스와 루틸, 광촉매, 금빛 질화티타늄, 혈액이 붙지 않는 표면 같은 이야기에서 출발해, 광석과 안료, 크롤법과 진공 용해, 비행기 한 대를 깎아 내는 과정, 중국 · 러시아 · 미국의 공급망과 한국의 티타늄까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-09',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 금속', blurb: '이름과 성질, α와 β, 금속이 되기까지 120년' },
      { id: 'p2', label: 'II', title: '광석에서 흰 가루까지', blurb: '일메나이트와 루틸, 나라, 슬래그와 합성 루틸, 안료, 광촉매' },
      { id: 'p3', label: 'III', title: '금속의 길', blurb: '크롤법, 진공 용해, 단조와 깎기, 스크랩' },
      { id: 'p4', label: 'IV', title: '쓰는 곳과 공급망', blurb: '비행기, 바다 · 몸 · 손목, 중국 · 러시아 · 미국, 가격' },
      { id: 'p5', label: 'V', title: '한국과 장부', blurb: '한국의 티타늄, 787 한 대 계산서, 지켜볼 숫자' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '티타늄의 길',
    stack: [
      { layer: '부품', who: '항공기 기체 · 엔진, 화학 설비, 임플란트, 시계 · 휴대폰(살 무게의 대부분은 깎여 나간다)', to: 'aerospace' },
      { layer: '금속', who: '크롤법 스펀지 37만 톤(중국 70% · 일본 · 러시아 · 카자흐스탄 · 사우디), 진공 용해', to: 'kroll' },
      { layer: '안료', who: '이산화티타늄 흰 가루, 설비 990만 톤 가운데 중국 600만 톤, 반덤핑 관세의 파도', to: 'pigment' },
      { layer: '광석', who: '일메나이트 · 루틸 980만 톤(이산화티타늄 기준), 중국 · 모잠비크 · 남아공 · 호주', to: 'minerals' },
    ],
    thread: {
      title: '787 한 대의 티타늄 계산서',
      text:
        '"보잉 787 한 대에 들어간 티타늄 약 17.6톤은 어디서 와서, 얼마나 깎여 나가고, 전기와 돈은 얼마나 들었나?" 이 질문 하나를 장마다 들고 다닌다. 성질 장에서 같은 부품을 강철 · 알루미늄으로 만들면 무게가 어떻게 되는지, 광석 장에서 필요한 일메나이트를, 크롤법 장에서 스펀지와 전기를, 깎기 장에서 사는 양과 나는 양의 비율을, 가격 장에서 돈을 한 줄씩 채운다. 19장에서 합산하고, 계산기로 직접 가정을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '980만', unit: '톤', label: '2025년 세계 티타늄 광물 생산(이산화티타늄 기준). 일메나이트 940만 톤 · 루틸 45만 톤. 대부분이 흰 안료가 된다(1 · 6장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '37만', unit: '톤', label: '2025년 세계 티타늄 스펀지(금속) 생산. 중국이 26만 톤으로 70%, 미국은 0(10 · 16장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '15%', label: '보잉 787 빈 무게 가운데 티타늄의 몫. 탄소 복합재와 붙여 써도 부식이 생기지 않는 금속이라서다(14장).', source: '로이터 · 보잉 보도', asOf: '2026-12', level: 'press' },
      { value: '10~20 : 1', label: '전통 공정으로 항공기 티타늄 부품을 만들 때 사는 양과 실제로 나는 양의 비(buy-to-fly). 나머지는 칩이 된다(12장).', source: '노스롭 그러먼 추정(Design News)', asOf: '2026-12', level: 'press' },
    ],
  },
  {
    id: 'cobalt',
    shelf: '광물과 금속',
    z: 27,
    sym: 'Co',
    title: '코발트',
    subtitle: '구리와 니켈의 부산물, 31만 톤과 쿼터 9만 6,600톤',
    lede:
      '코발트는 거의 혼자 캐지 않는다. 콩고의 구리 광산과 인도네시아의 니켈 공장에서 덤으로 나온다. 그런데 2025년 세계 광산 생산 31만 톤의 73%가 콩고 한 나라에서 나왔고, 그 콩고가 2025년 2월 수출을 막았다가 쿼터로 묶고, 2026년 11월 30일 다시 막았다. 정련의 79%는 중국이 한다. 이 책은 집도깨비라는 이름, 울트라마린을 대신한 파랑, 퀴리 온도가 높은 자석 같은 이야기에서 출발해, 광상과 부산물의 경제학, 콩고의 대형 광산과 손으로 캐는 광산, 인도네시아의 HPAL, 양극재 속 코발트와 LFP의 도전, 초합금 · 자석, 가격과 지정학, 한국의 배터리 공급망까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」, 구리 쪽 이야기는 「구리」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-10',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 파랑', blurb: '집도깨비의 금속, 코발트 블루, 자석, 역사' },
      { id: 'p2', label: 'II', title: '광산과 부산물', blurb: '광상과 심해 단괴, 부산물의 경제학, 콩고, 손으로 캐는 광산, 인도네시아' },
      { id: 'p3', label: 'III', title: '정련과 배터리', blurb: '수산화물에서 황산염까지, 양극재, LFP와 코발트 줄이기, 초합금 · 자석, 재활용' },
      { id: 'p4', label: 'IV', title: '시장과 지정학', blurb: '가격과 수출 금지, 중국의 정련, 미국 · 유럽 · 콩고의 거래' },
      { id: 'p5', label: 'V', title: '한국과 장부', blurb: '한국의 코발트, 배터리 한 팩 계산서, 지켜볼 숫자' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '코발트의 길',
    stack: [
      { layer: '배터리 · 합금', who: '휴대폰 LCO, 전기차 NCM · NCA 양극재, 초합금 · 초경 · 사마륨-코발트 자석', to: 'cathode' },
      { layer: '정련', who: '황산코발트 · 사산화삼코발트 · 금속 24만 톤, 중국 79% · 핀란드 · 인도네시아', to: 'refining' },
      { layer: '광산', who: '콩고 구리-코발트 광산(CMOC · 글렌코어 · ERG, 손으로 캐는 광산), 인도네시아 니켈 HPAL', to: 'congo' },
      { layer: '광상', who: '퇴적형 구리 광상, 니켈 라테라이트, 마그마 황화물, 그리고 심해 단괴', to: 'deposits' },
    ],
    thread: {
      title: '배터리 한 팩의 코발트 계산서',
      text:
        '"전기차 배터리 한 팩(75kWh)에 코발트는 몇 kg 들어 있고, 그 코발트는 어디서 왔으며, 함께 캔 구리와 돈은 얼마인가?" 이 질문 하나를 장마다 들고 다닌다. 양극재 장에서 화학 조성별 코발트 양을, 콩고 · 인도네시아 장에서 그 코발트가 나온 광산과 함께 나온 구리 · 니켈을, 정련 장에서 수산화물 · 황산염의 무게를, 가격 장에서 돈을 한 줄씩 채운다. LFP였다면 0이다. 19장에서 합산하고, 계산기로 직접 가정을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '31만', unit: '톤', label: '2025년 세계 코발트 광산 생산(코발트 함량). 콩고(킨샤사) 23만 톤으로 73%, 인도네시아 4만 4천 톤(1 · 7장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '9만 6,600', unit: '톤', label: '콩고의 2026 · 2027년 연간 코발트 수출 상한(배정 8만 7천 + 전략 9,600). 2026년 11월 30일부터 다시 전면 중단(7 · 15장).', source: '미국 지질조사국 · 코발트 협회 · ARECOMS', asOf: '2026-12', level: 'official' },
      { value: '79%', label: '2025년 세계 정련 코발트 24만 톤 가운데 중국의 몫(10 · 16장).', source: '코발트 협회 Cobalt Market Report 2025', asOf: '2026-05', level: 'press' },
      { value: '39%', label: '2025년 코발트 수요 27만 6천 톤 가운데 전기차의 몫. 휴대폰 · 노트북 등 휴대 기기 93kt가 뒤를 잇는다(11장).', source: '코발트 협회 Cobalt Market Report 2025', asOf: '2026-05', level: 'press' },
    ],
  },
  {
    id: 'chromium',
    shelf: '광물과 금속',
    z: 24,
    sym: 'Cr',
    title: '크로뮴',
    subtitle: '녹슬지 않는 강철의 10.5%, 5,100만 톤과 남아공의 전기 요금',
    lede:
      '스테인리스강은 크로뮴이 10.5%를 넘는 순간 녹슬지 않는 강철이 된다. 그래서 크로뮴 광석의 거의 전부가 페로크롬이라는 합금철이 되어 스테인리스로 간다. 2025년 세계 크로마이트 광석 생산 5,100만 톤의 절반 가까이를 남아프리카공화국이 캐지만, 그 광석을 녹이던 남아공 제련소는 전기 요금에 밀려 줄줄이 문을 닫았고, 광석은 중국으로 가서 녹는다. 이 책은 색을 뜻하는 이름, 3d 오비탈의 홀전자, 3가와 6가의 독성, 굳기 · 반사율 · 반강자성, 5중 결합, 304 · 316 스테인리스, 부동태 피막 같은 이야기에서 출발해, 광상과 남아공 · 카자흐스탄 · 튀르키예 · 짐바브웨 · 핀란드의 광산, 페로크롬 제련의 전기 경제학, 스테인리스 · 도금 · 6가 크롬 규제, 가격과 중국, 한국의 스테인리스 공급망까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-10',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 색', blurb: '색을 뜻하는 이름, 홀전자 여섯 개, 루비와 크롬 옐로, 역사' },
      { id: 'p2', label: 'II', title: '광석과 합금철', blurb: '크로마이트 광상, 남아공, 그 밖의 생산국, 페로크롬 제련, 금속 크롬과 크롬 화학' },
      { id: 'p3', label: 'III', title: '스테인리스와 쓰임', blurb: '부동태 피막과 강종, 크롬 도금, 그 밖의 쓰임, 3가와 6가' },
      { id: 'p4', label: 'IV', title: '시장과 지정학', blurb: '가격, 중국, 자원국의 수출 통제, 스크랩과 대체' },
      { id: 'p5', label: 'V', title: '한국과 장부', blurb: '한국의 크로뮴, 스테인리스 1톤 계산서, 지켜볼 숫자' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '크로뮴의 길',
    stack: [
      { layer: '스테인리스 · 도금 · 화학', who: '스테인리스 6,420만 톤(중국 64%), 초합금, 크롬 도금, 무두질 · 안료 · 내화물', to: 'stainless' },
      { layer: '페로크롬', who: '전기로에서 광석을 녹인 합금철, 중국 · 카자흐스탄 · 남아공 · 인도 · 핀란드', to: 'ferrochrome' },
      { layer: '광산', who: '남아공 부시벨트(전용 광산 · 백금 광산 부산물), 카자흐스탄 돈스코이, 튀르키예, 인도, 짐바브웨 그레이트 다이크', to: 'south-africa' },
      { layer: '광상', who: '층상 관입암의 크로마이트 층, 오피올라이트의 포드형 광체', to: 'deposits' },
    ],
    thread: {
      title: '스테인리스 1톤의 크로뮴 계산서',
      text:
        '"304 스테인리스 1톤에 크로뮴은 몇 kg 들어 있고, 그 크로뮴을 얻으려면 광석 몇 톤과 전기 몇 MWh가 들며, 돈은 얼마인가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 무게를, 페로크롬 장에서 합금철과 전기를, 남아공 장에서 광석과 전기 요금을, 가격 장에서 돈을, 스크랩 장에서 재활용이 덜어 주는 몫을 한 줄씩 채운다. 19장에서 합산하고, 계산기로 직접 가정을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '5,100만', unit: '톤', label: '2025년 세계 크로마이트 광석 생산(광석 무게). 남아공 2,300만 톤, 튀르키예 900만 톤, 카자흐스탄 700만 톤(1 · 6장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '10.5%', label: '강철이 스테인리스가 되는 크로뮴 함량의 하한. 표면에 몇 나노미터의 산화크롬 피막이 생긴다(10장).', source: '세계 스테인리스 협회 · 교과서', asOf: '2026', level: 'press' },
      { value: '6,420만', unit: '톤', label: '2025년 세계 스테인리스 조강 생산. 중국이 약 64%(10 · 15장).', source: '세계 스테인리스 협회(worldstainless)', asOf: '2026-03', level: 'press' },
      { value: '62', unit: '센트/kWh', label: '2026년 6월부터 남아공 에스콤이 두 페로크롬 회사에 주는 할인 전기 요금(랜드 센트). 2025년 말 135센트였다(8장).', source: 'Argus · Eskom', asOf: '2026-06', level: 'press' },
    ],
  },
  {
    id: 'phosphorus',
    shelf: '광물과 금속',
    z: 15,
    sym: 'P',
    title: '인',
    subtitle: '대체재 없는 비료의 원소, 2억 5,000만 톤과 LFP 배터리',
    lede:
      '인은 DNA와 뼈와 ATP의 원소다. 그래서 농사에는 대체재가 없고, 세계 인광석의 대부분은 비료가 된다. 2025년 세계는 인광석 2억 5,000만 톤을 캤고, 매장량 730억 톤의 3분의 2가 모로코에 있다. 그런데 요즘은 리튬인산철(LFP) 배터리가 같은 인을 찾는다. 이 책은 소변에서 찾은 원소, 차가운 불, 질소와 다른 15족, 인회석과 BPL, 중국의 저품위 광석, LFP 1GWh에 드는 인광석, 질소와 인의 비료 불균형, 고갈 걱정 같은 이야기에서 출발해, 광상과 모로코 · 중국 · 미국 · 러시아의 광산, 황산과 인산석고의 습식 공정, 전기로의 황린, 비료와 배터리와 반도체, 부영양화, 가격과 중국의 수출 통제, 피크 인 논쟁, 하수 속 인의 회수, 한국의 비료 원료까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-10',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 생명', blurb: '빛을 가져오는 자, 백린과 흑린, 소변에서 비료까지, DNA와 뼈' },
      { id: 'p2', label: 'II', title: '광석과 가공', blurb: '인회석 광상, 모로코, 그 밖의 생산국, 황산 습식 공정, 전기로의 황린' },
      { id: 'p3', label: 'III', title: '쓰임', blurb: '비료, LFP 배터리, 반도체 · 식품 · 산업, 부영양화' },
      { id: 'p4', label: 'IV', title: '시장과 지정학', blurb: '가격, 중국의 수출 통제, 피크 인 논쟁, 회수와 순환' },
      { id: 'p5', label: 'V', title: '한국과 장부', blurb: '한국의 인, 배터리 한 팩과 밥상 1년 계산서, 지켜볼 숫자' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '인의 길',
    stack: [
      { layer: '쓰임', who: '비료(인산이암모늄 · 인산일암모늄 · 중과석), 사료, LFP 배터리, 반도체용 인산, 제초제 · 난연제', to: 'fertilizer' },
      { layer: '인산 · 황린', who: '황산으로 녹이는 습식 인산(인산석고 부산), 전기로의 황린(중국 80%대)', to: 'acid' },
      { layer: '광산', who: '모로코 OCP, 중국 윈난 · 구이저우 · 후베이, 미국 플로리다, 러시아 콜라, 요르단 · 사우디', to: 'morocco' },
      { layer: '광상', who: '바다 밑에 쌓인 퇴적 인회암(대부분), 화성암 인회석(러시아 · 브라질 · 핀란드)', to: 'deposits' },
    ],
    thread: {
      title: '배터리 한 팩과 밥상 1년의 인 계산서',
      text:
        '"60kWh LFP 배터리 한 팩에 인은 몇 kg 들고, 그 인을 얻으려면 인광석 몇 kg을 캐야 하며, 그것은 한 사람의 밥상 몇 년 치 인과 같은가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 무게를, 생명 장에서 사람 몸과 밥상의 인을, 광상 장에서 품위를, 인산 장에서 황산과 인산석고를, LFP 장에서 배터리의 인을, 가격 장에서 돈을 한 줄씩 채운다. 19장에서 합산하고, 계산기로 직접 가정을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '2억 5,000만', unit: '톤', label: '2025년 세계 인광석 생산(상품 광석). 중국 1억 1,000만 톤, 모로코 3,600만 톤, 미국 2,000만 톤, 러시아 1,400만 톤(1 · 7장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '730억', unit: '톤', label: '세계 인광석 매장량. 그중 모로코가 500억 톤(약 68%). 자원은 3,000억 톤 이상(6 · 16장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '4,780만', unit: '톤', label: '2025년 세계 비료 속 인(오산화인 기준) 소비. 2029년 5,150만 톤 전망. 농업에는 인의 대체재가 없다(10장).', source: '미국 지질조사국(USGS) MCS 2026', asOf: '2026-02', level: 'official' },
      { value: '803', unit: '달러/톤', label: '2026년 10월 인산이암모늄(DAP) 값. 2025년 평균 685달러. 호르무즈 해협 차질로 황 · 암모니아 값이 뛰었다(14장).', source: '세계은행 Pink Sheet', asOf: '2026-11', level: 'official' },
    ],
  },
  {
    id: 'uranium',
    shelf: '광물과 금속',
    z: 92,
    sym: 'U',
    title: '우라늄',
    subtitle: '땅속 2.7ppm에서 원전 연료까지, 세 나라의 광산과 네 회사의 원심분리기',
    lede:
      '우라늄은 금속으로 팔리지 않는다. 노란 가루(정광)로 캐서, 기체로 바꾸고, U-235를 0.7%에서 4~5%로 농축해, 세라믹 펠릿으로 구워 연료가 된다. 2025년 세계 광산 생산의 70% 넘게가 카자흐스탄 · 캐나다 · 나미비아에서 나왔고, 세계 농축 능력의 40% 넘게를 러시아가 쥐고 있다. 이 책은 재수 없는 광물 피치블렌드, 퀴리와 라듐, 신콜로브웨와 맨해튼 프로젝트, 캐나다의 초고품위 광산과 카자흐스탄, 옐로케이크와 원심분리기, 니제르 쿠데타와 프랑스, 중국의 광산 사재기, U-235와 U-238 같은 이야기에서 출발해, 광상과 광산, 정련 · 변환 · 농축, 2차 공급, 가격과 계약, 수요 전망과 지정학, 한국의 연료 조달까지 따라간다. 원자로 물리와 연료 성형, 사용후핵연료는 「원자력」에, 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-10',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 폭탄', blurb: '92번 원소, 피치블렌드에서 방사능까지, 신콜로브웨와 맨해튼' },
      { id: 'p2', label: 'II', title: '광상과 광산', blurb: '광상 유형, 애서배스카의 초고품위, 카자흐스탄의 현장 용출, 나미비아 · 니제르, 정련과 옐로케이크' },
      { id: 'p3', label: 'III', title: '연료가 되기까지', blurb: '변환, 농축과 SWU, HALEU, 2차 공급' },
      { id: 'p4', label: 'IV', title: '시장과 지정학', blurb: '가격의 역사, 계약과 재고, 수요 전망, 러시아 · 니제르 · 중국' },
      { id: 'p5', label: 'V', title: '한국과 장부', blurb: '한국의 연료 조달, 연료 집합체 한 다발 계산서, 지켜볼 숫자' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '우라늄의 길',
    stack: [
      { layer: '농축 · 성형', who: '러시아 테넥스 · 유렌코 · 중국 CNNC · 오라노의 원심분리기, 한전원자력연료의 집합체', to: 'enrichment' },
      { layer: '변환', who: '정광을 기체 UF6로. 카메코(포트호프) · 컨버다인(메트로폴리스) · 오라노 · 로사톰 · CNNC', to: 'conversion' },
      { layer: '광산 · 정련', who: '카자톰프롬(현장 용출) · 카메코(시가레이크 · 맥아더리버) · 나미비아 후사브 · 뢰싱, 옐로케이크', to: 'kazakhstan' },
      { layer: '광상', who: '캐나다 애서배스카 부정합형(품위 수 %~20%), 카자흐 사암형, 호주 올림픽댐 각력암, 나미비아 관입형(0.03%대)', to: 'deposits' },
    ],
    thread: {
      title: '연료 집합체 한 다발의 우라늄 계산서',
      text:
        '"가압경수로 연료 집합체 한 다발(우라늄 약 460kg, 농축도 4.5%)을 만들려면 천연 우라늄 몇 톤, 광석 몇 톤, 농축 일 몇 SWU, 돈 얼마가 들고, 그 한 다발은 전기를 얼마나 만드나?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 동위원소를, 광상 장에서 품위를, 정련 장에서 옐로케이크를, 변환 · 농축 장에서 기체와 SWU를, 가격 장에서 돈을 한 줄씩 채운다. 19장에서 합산하고, 계산기로 광산과 가정을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '39%', unit: '', label: '2025년 세계 우라늄 광산 생산 중 카자흐스탄 몫. 캐나다 20%, 나미비아 13%로 세 나라가 70%를 넘는다(1 · 7장).', source: '세계원자력협회(WNA)', asOf: '2026-12', level: 'press' },
      { value: '810만', unit: 'tU', label: 'kg당 260달러 이하로 캘 수 있는 세계 확인 자원(2025-01-01 기준). 2024년 생산 6만 1,924tU(16장).', source: 'OECD 원자력기구 · IAEA 레드북 2026', asOf: '2026-09', level: 'official' },
      { value: '98.5', unit: '달러/lb', label: '2026년 11월 말 장기 계약 가격(현물 89.78달러). 명목으로는 집계 이래 최고지만 실질로는 2007년이 더 높다(14장).', source: '카메코(UxC · 트레이드테크 평균)', asOf: '2026-11', level: 'press' },
      { value: '약 43%', unit: '', label: '세계 농축 능력 중 러시아 테넥스 몫(약 2,700만 SWU). 유렌코 27%, 중국 CNNC 17%, 오라노 12%(11장).', source: '센트러스 투자자의 날 자료', asOf: '2026-12', level: 'press' },
    ],
  },
  {
    id: 'neodymium',
    shelf: '광물과 금속',
    z: 60,
    sym: 'Nd',
    sub: '희토류',
    title: '네오디뮴',
    subtitle: '희토류 열일곱 쌍둥이 중 하나가 전기 모터의 심장이 되기까지, 분리 공장과 자석 공장의 지도',
    lede:
      '희토류 시장의 돈은 대부분 자석에서 나오고, 그 자석의 주원료가 네오디뮴이다. 네오디뮴-철-붕소 자석은 전기차 구동 모터 · 풍력 발전기 · 로봇 · 드론 · 스마트폰 스피커를 돌린다. 네오디뮴은 땅속에 구리의 3분의 2만큼 흔하지만, 성질이 거의 같은 희토류 형제들과 섞여 나와 이웃 원소를 가르는 데 수십~수백 단의 용매 추출이 든다. 그 분리 공장과 자석 공장이 중국에 몰려 있다. 이 책은 희토류 열일곱 원소의 화학과 4f 전자의 자성, 1983년 자석의 발명, 바이윈오보 · 마운틴 패스 · 마운트 웰드 · 남중국과 미얀마의 점토, 분리 · 금속 · 소결 자석의 공정, 열과 디스프로슘, 수요와 대체 기술, 가격의 역사, 중국의 수출 통제, 한국의 처지까지 따라간다. 디스프로슘 · 터븀 같은 중희토류는 다음 책에서 깊게 다루고, 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-10',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 자석', blurb: '희토류 열일곱 원소, 디디뮴에서 네오디뮴으로, 4f 전자와 자성, 1983년의 두 발명' },
      { id: 'p2', label: 'II', title: '광상과 광산', blurb: '광상 유형과 원소 분포, 바이윈오보, 마운틴 패스, 마운트 웰드, 이온 흡착 점토와 미얀마' },
      { id: 'p3', label: 'III', title: '분리와 금속', blurb: '정광을 녹이기, 수백 단의 용매 추출, 균형 문제, 산화물에서 금속으로' },
      { id: 'p4', label: 'IV', title: '자석과 수요', blurb: '소결 자석 공정, 열과 디스프로슘, 어디에 쓰나, 희토류를 피하는 법' },
      { id: 'p5', label: 'V', title: '시장 · 지정학 · 한국', blurb: '가격의 역사, 중국의 수출 통제, 한국의 공급망, 모터 하나의 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '네오디뮴의 길',
    stack: [
      { layer: '자석', who: '소결 자석의 약 90%가 중국(진리융츠 · 닝보윈성 등), 일본 신에쓰 · 프로테리얼, 독일 VAC, 미국 MP 머티리얼즈', to: 'sintering' },
      { layer: '금속 · 합금', who: '산화물 → 불화물 → 용융염 전해로 NdPr 금속, 스트립 캐스팅 합금', to: 'metal' },
      { layer: '분리', who: '용매 추출 수십~수백 단. 2025년 세계 정제의 약 85%가 중국, 말레이시아 라이나스 · 미국 MP가 뒤를 잇는다', to: 'separation' },
      { layer: '광산', who: '중국 바이윈오보(철광 부산물), 미국 마운틴 패스, 호주 마운트 웰드, 남중국 · 미얀마 이온 흡착 점토', to: 'deposits' },
    ],
    thread: {
      title: '전기차 모터 하나의 네오디뮴 계산서',
      text:
        '"출력 150kW 전기차 구동 모터 하나의 자석에는 네오디뮴 · 프라세오디뮴 · 디스프로슘이 얼마나 들고, 그것을 얻으려면 광석을 몇 kg 캐서 몇 단의 분리를 거치며, 원료값은 얼마이고 어디서 사느냐에 따라 얼마나 달라지나?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 무게 비를, 광상 장에서 광석 속 NdPr 비율을, 분리 장에서 단수를, 자석 장에서 디스프로슘을, 가격 · 통제 장에서 돈을 한 줄씩 채운다. 22장에서 합산하고, 계산기로 광산과 등급을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '약 70%', unit: '', label: '2025년 세계 희토류 광산 생산 39만 t(산화물 기준) 중 중국 27만 t. 미국 5.1만 t, 미얀마 2.2만 t(1 · 6장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-02', level: 'official' },
      { value: '85%', unit: '', label: '2025년 세계 희토류 정제(분리) 중 최대 공급국(중국) 몫. 2023년 90% 넘게에서 조금 내려왔다. 소결 자석은 2024년 94%(12 · 15장).', source: '국제에너지기구(IEA) 핵심광물 전망 2026', asOf: '2026-04', level: 'official' },
      { value: '110', unit: '달러/kg', label: '미국 국방부가 2025년 7월 MP 머티리얼즈에 약속한 NdPr 산화물 10년 하한 가격. 2026년 11월 말 중국 값 환산은 약 111달러(8 · 19장).', source: 'MP 머티리얼즈 · 보도', asOf: '2026-11', level: 'press' },
      { value: '15배+', unit: '', label: '2026년 11월 말 산화디스프로슘 값, 로테르담 보세 3,400~4,200달러/kg 대 중국 안 약 220달러/kg. 수출 허가제가 만든 두 개의 값(16 · 20장).', source: 'SMM(상하이유색금속망)', asOf: '2026-11', level: 'press' },
    ],
  },
  {
    id: 'molybdenum',
    shelf: '광물과 금속',
    z: 42,
    sym: 'Mo',
    title: '몰리브데넘',
    subtitle: '구리 광산의 덤으로 나와 강철을 단단하게 만드는 금속, 광산에서 반도체 배선까지',
    lede:
      '몰리브데넘은 이름부터 착각에서 나왔다. 그리스어로 "납"을 뜻하는 이름을 받았고, 흑연과도 오래 헷갈렸다. 지금은 쓰임의 4분의 3 이상이 강철에 들어가 고온 강도와 담금질성, 스테인리스의 공식 부식 저항을 만든다. 정유 공장의 탈황 촉매, 윤활제, 그리고 텅스텐을 대신하는 3D 낸드의 배선까지 쓰임이 넓어지고 있다. 공급의 절반 가까이는 구리 광산의 부산물이라, 몰리브데넘 값이 올라도 생산이 쉽게 늘지 않는다. 이 책은 원소의 성질과 이름의 역사, 1차대전과 클라이맥스 광산, 반암 광상과 구리 부산물, 중국의 광산, 선광 · 배소 · 페로몰리브데넘, 강철 · 스테인리스 · 초합금 · 촉매 · 반도체의 쓰임, 가격의 역사, 2025년 중국 수출 통제, 한국의 처지까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」에, 구리 광산 자체는 「구리」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-10',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '42번 원소의 성질, 납과 흑연과의 혼동, 1차대전과 강철' },
      { id: 'p2', label: 'II', title: '광상과 광산', blurb: '반암 광상, 클라이맥스와 헨더슨, 구리 광산의 덤, 중국의 광산' },
      { id: 'p3', label: 'III', title: '선광과 가공', blurb: '구리와 몰리브데넘을 가르는 부유 선광, 배소와 레늄, 페로몰리브데넘과 화학 제품' },
      { id: 'p4', label: 'IV', title: '쓰임', blurb: '강철, 스테인리스, 공구강 · 초합금, 촉매와 윤활, 반도체 배선' },
      { id: 'p5', label: 'V', title: '시장 · 지정학 · 한국', blurb: '가격의 역사, 수출 통제와 공급 위험, 한국의 공급망, 구리 광산 하루의 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '몰리브데넘의 길',
    stack: [
      { layer: '쓰임', who: '강철 · 스테인리스 · 주철 · 공구강이 4분의 3 이상, 나머지는 촉매 · 윤활제 · 초합금 · 반도체 배선', to: 'steel' },
      { layer: '페로몰리브데넘 · 화학 제품', who: '산화몰리브데넘을 철과 함께 환원한 페로몰리브데넘, 몰리브데넘산 암모늄, 금속 분말', to: 'ferromoly' },
      { layer: '배소', who: '이황화몰리브데넘 정광을 구워 산화몰리브데넘(몰리브데넘 57% 안팎)으로. 굴뚝 가스에서 레늄을 거둔다', to: 'roasting' },
      { layer: '광산', who: '2025년 26만 t. 중국(1차 광산 · 부산물), 칠레 · 페루 · 멕시코(구리 부산물), 미국(콜로라도 1차 광산 + 구리 부산물)', to: 'deposits' },
    ],
    thread: {
      title: '구리 광산 하루의 몰리브데넘 계산서',
      text:
        '"하루 15만 t의 광석을 처리하는 반암 구리 광산에서 몰리브데넘은 몇 t 나오고, 그것이 정광 · 산화물 · 페로몰리브데넘을 거쳐 강철 몇 t이 되며, 광산 매출에서는 얼마를 차지하나?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 무게 비를, 광상 장에서 품위를, 선광 장에서 회수율을, 배소 장에서 산화물과 황을, 쓰임 장에서 강철 톤수를, 가격 장에서 돈을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 품위와 값을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '26만', unit: 't', label: '2025년 세계 몰리브데넘 광산 생산(몰리브데넘 함량). 중국 9만 7,000t(37%), 칠레 4만 2,000t, 미국 4만t, 페루 3만 9,000t(1 · 8장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-02', level: 'official' },
      { value: '약 47%', unit: '', label: '2025년 세계 생산 중 구리 부산물로만 생산하는 나라들(중국 · 미국 밖)의 몫. 몰리브데넘 값이 올라도 공급이 쉽게 늘지 않는 이유(7장).', source: 'USGS 광물 요약 2026에서 계산', asOf: '2026-02', level: 'official' },
      { value: '51', unit: '달러/kg', label: '2025년 미국 산화몰리브데넘 평균 값(몰리브데넘 함량 기준). 2005년 70달러, 2016년 14달러를 오갔다(17장).', source: 'USGS 광물 요약 2026(아거스)', asOf: '2026-02', level: 'official' },
      { value: '약 33', unit: '달러/lb', label: '2026년 10월 말 부산 · 톈진 산화몰리브데넘(57%) 시세. 2025년 평균(약 23달러/lb)보다 40% 넘게 높다(17장).', source: 'SMM(상하이유색금속망)', asOf: '2026-10', level: 'press' },
    ],
  },
  {
    id: 'tungsten',
    shelf: '광물과 금속',
    z: 74,
    sym: 'W',
    title: '텅스텐',
    subtitle: '가장 높은 녹는점과 금만큼 무거운 금속, 상동 광산에서 초경 공구 · 탄약 · 반도체까지',
    lede:
      '텅스텐은 모든 금속 가운데 녹는점이 가장 높고(3,422°C), 금과 거의 같은 무게를 가진 금속이다. 이름은 스웨덴어 "무거운 돌"에서, 원소 기호 W는 독일 광부들이 주석을 갉아먹는다고 미워한 "늑대의 거품(볼프람)"에서 왔다. 지금은 쓰임의 약 3분의 2가 탄화텅스텐 초경합금이 되어 금속을 깎고 바위를 뚫는다. 나머지는 고속도강과 초합금, 필라멘트 · X선 표적 · 핵융합로 벽, 철갑탄 심, 반도체 배선과 화학 제품이다. 세계 광산 생산의 약 79%가 중국이고, 중국은 2025년 2월 APT · 산화텅스텐 · 탄화텅스텐을 수출 통제 목록에 올렸다. 한국에는 한때 세계 최대급이던 상동 광산이 있다. 1950년대 한국 수출의 절반을 벌었고, 포항제철 설립 자본의 4분의 1을 낸 대한중석의 광산이 2026년 다시 돌기 시작했다. 이 책은 원소와 이름, 필라멘트 · 공구 · 전쟁의 역사, 회중석과 철망가니즈중석 광상, 중국의 쿼터와 중국 밖 광산, 상동, 정광 · APT · 분말 · 탄화텅스텐 · 재활용, 초경합금 · 강철 · 금속 제품 · 탄약과 반도체, 가격의 역사, 수출 통제, 한국의 처지까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」에, 고속도강에서 텅스텐을 대신한 몰리브데넘은 「몰리브데넘」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-10',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '74번 원소의 성질, 무거운 돌과 늑대의 거품, 필라멘트 · 공구 · 전쟁' },
      { id: 'p2', label: 'II', title: '광상과 광산', blurb: '회중석과 철망가니즈중석, 중국의 쿼터, 중국 밖의 광산, 상동' },
      { id: 'p3', label: 'III', title: '선광과 가공', blurb: '정광, APT, 금속 분말과 탄화텅스텐, 고철 재활용' },
      { id: 'p4', label: 'IV', title: '쓰임', blurb: '초경합금, 강철 · 초합금, 금속 제품, 탄약 · 반도체 · 화학' },
      { id: 'p5', label: 'V', title: '시장 · 지정학 · 한국', blurb: '가격의 역사, 수출 통제, 한국의 텅스텐, 상동 광산 하루의 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '텅스텐의 길',
    stack: [
      { layer: '쓰임', who: '탄화텅스텐 제품 65%, 강철 · 초합금 14%, 금속 제품 12%, 화학 · 기타 9%(국제텅스텐산업협회)', to: 'carbide' },
      { layer: '분말 · 탄화텅스텐', who: '산화텅스텐을 수소로 환원한 금속 분말, 탄소와 구운 탄화텅스텐(WC), 페로텅스텐', to: 'powder' },
      { layer: 'APT', who: '정광을 녹여 정제한 파라텅스텐산 암모늄(WO₃ 88.5%). 거의 모든 텅스텐 제품의 출발점', to: 'apt' },
      { layer: '광산', who: '2025년 8만 5천 t. 중국 6만 7천 t(79%), 베트남 · 북한 · 러시아 · 카자흐스탄 · 볼리비아 · 르완다, 2026년 한국 상동 재가동', to: 'deposits' },
    ],
    thread: {
      title: '상동 광산 하루의 텅스텐 계산서',
      text:
        '"하루 약 1,750t의 광석을 처리하는 상동 광산 1단계에서 텅스텐은 몇 t 나오고, 그것이 정광 · APT · 분말 · 탄화텅스텐을 거쳐 초경 공구 몇 t이 되며, 값으로는 얼마인가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 무게 비를, 광상 장에서 품위를, 선광 장에서 회수율을, 가공 장에서 APT와 탄화텅스텐을, 쓰임 장에서 공구와 강철의 양을, 가격 장에서 돈을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 품위와 값을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '8만 5천', unit: 't', label: '2025년 세계 텅스텐 광산 생산(텅스텐 함량). 중국 6만 7천 t(79%), 베트남 3천 t, 북한 2천 t, 러시아 2천 t(1 · 6장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-02', level: 'official' },
      { value: '65%', unit: '', label: '세계 텅스텐 1차 쓰임 가운데 탄화텅스텐 제품의 몫. 강철 · 초합금 14%, 금속 제품 12%, 화학 · 기타 9%(13장).', source: '국제텅스텐산업협회(ITIA)', asOf: '2026-12', level: 'official' },
      { value: '380', unit: '달러/mtu', label: '2025년 로테르담 텅스텐 정광 평균 값(WO₃ 10kg당). 연초 266달러에서 연말 551달러로 올랐다(17장).', source: 'USGS 광물 요약 2026(아거스)', asOf: '2026-02', level: 'official' },
      { value: '약 3,075', unit: '달러/mtu', label: '2026년 2분기 유럽 APT 평균. 1년 전(453달러)의 여섯 배가 넘는다. 중국 내수 값의 약 세 배(17 · 18장).', source: '알몬티 2026년 2분기 실적(메탈 불리틴 인용)', asOf: '2026-08', level: 'press' },
    ],
  },
  {
    id: 'cerium',
    shelf: '광물과 금속',
    z: 58,
    sym: 'Ce',
    sub: '희토류',
    title: '세륨',
    subtitle: '가장 흔한 희토류, 라이터 돌과 가스등에서 유리 · 반도체 연마와 배기가스 촉매까지',
    lede:
      '세륨은 희토류 17개 원소 가운데 가장 흔하다. 지각에 약 68ppm, 구리와 비슷하게 들어 있다. 희토류 광석에서 나오는 산화물의 절반 가까이가 세륨이고, 희토류 가운데 유일하게 물속에서 +4가로 안정해 가장 쉽게 갈라낼 수 있다. 쓰임은 산화세륨(세리아)이 대부분이다. 유리와 반도체 웨이퍼를 닦는 연마제, 자동차 배기가스 촉매의 "산소 창고", 유리의 색을 빼는 첨가제가 큰 몫이고, 라이터 돌(페로세륨), 백색 LED의 노란 형광체, 철강 · 알루미늄 합금에도 들어간다. 그러나 시장은 늘 남는다. 자석용 네오디뮴 · 프라세오디뮴을 캐면 그 세 배 무게의 세륨이 따라 나오기 때문이다. 2025년 산화세륨은 kg당 1.71달러로 NdPr 산화물의 40분의 1이었다. 이 책은 원소와 이름, 가스등 맨틀과 라이터 돌의 역사, 광석과 분리, 균형 문제, 연마 · CMP · 촉매 · 빛 · 금속 · 자석 · 화학의 쓰임, 가격의 역사, 중국의 통제와 중국 밖의 세륨, 한국의 처지까지 따라간다. 희토류 공통의 분리 · 자석 · 통제 이야기는 「네오디뮴」에, 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-10',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '58번 원소의 두 얼굴(+3 · +4), 케레스의 이름, 가스등 맨틀과 라이터 돌' },
      { id: 'p2', label: 'II', title: '광석과 분리', blurb: '바스트네사이트와 모나자이트, 누가 캐나, +4가의 지름길, 균형 문제' },
      { id: 'p3', label: 'III', title: '쓰임 I: 닦고 거르기', blurb: '유리 연마, 반도체 CMP, 배기가스 촉매의 산소 창고' },
      { id: 'p4', label: 'IV', title: '쓰임 II: 빛 · 금속 · 자석 · 화학', blurb: '가스등에서 백색 LED까지, 미시메탈과 페로세륨, 세륨 자석, 산화제와 나노세리아' },
      { id: 'p5', label: 'V', title: '시장 · 지정학 · 한국', blurb: '가격의 역사, 통제 목록 밖의 세륨, 중국 밖의 세륨, 한국의 세륨, 광석 1톤의 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '세륨의 길',
    stack: [
      { layer: '쓰임', who: '유리 · 반도체 연마, 배기가스 촉매, 유리 탈색 · 첨가, 페로세륨 · 합금, 자석(세계 산화세륨 소비의 약 18%, 2023년 추정), LED 형광체', to: 'polishing' },
      { layer: '산화세륨', who: '세리아(CeO₂). 굽거나 산화제로 +4가로 만들어 다른 희토류와 가른다. 세륨 제품 대부분의 출발점', to: 'oxidation' },
      { layer: '혼합 희토류', who: '바스트네사이트 · 모나자이트 정광. 희토류 산화물의 약 절반이 세륨, 4분의 1이 란타넘', to: 'deposits' },
      { layer: '광산', who: '2025년 희토류 39만 t(산화물). 중국 27만 t, 미국 5만 1천 t, 호주 2만 9천 t, 미얀마 2만 2천 t', to: 'supply' },
    ],
    thread: {
      title: '광석 1톤의 세륨 계산서',
      text:
        '"마운틴 패스 광석 1톤에서 세륨은 몇 kg 나오고, 그것이 연마 · 촉매 · 유리 · 금속 · 자석 어디로 가며, 같은 광석의 NdPr과 비교해 값은 얼마인가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 무게 비를, 광석 장에서 분포를, 분리 장에서 회수를, 균형 장에서 NdPr과의 값 차이를, 쓰임 장에서 갈래를, 가격 장에서 돈을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 광산과 값을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '68', unit: 'ppm', label: '지각 속 세륨 존재비. 희토류 가운데 가장 많고 구리와 비슷하다. 납(13ppm) · 주석(2.1ppm)보다 많다(2장).', source: '위키백과 "Cerium"(그린우드 · 언쇼 인용)', asOf: '2026-12', level: 'peer' },
      { value: '1.71', unit: '달러/kg', label: '2025년 산화세륨(99.5% 이상) 평균 값. 같은 해 NdPr 산화물은 69달러였다. 2010년 말에는 60~62달러였다(16장).', source: '미국 지질조사국(USGS) 광물 요약 2026 · 2015', asOf: '2026-02', level: 'official' },
      { value: '약 3', unit: '배', label: '마운틴 패스 광석에서 NdPr 대비 세륨의 무게. 세륨 48.8%, NdPr 15.9%. 자석 원료를 캘수록 세륨이 남는다(8 · 20장).', source: '광석별 원소 분포표(인덱스 문디)로 한 이 책의 계산', asOf: '2026-12', level: 'press' },
      { value: '18%', unit: '', label: '세계 산화세륨 소비 가운데 자석으로 간 몫(2023년 추정). 2017년 5%에서 늘었다. 남는 세륨을 쓰라는 중국 정부 방침 때문이다(14장).', source: '아다마스 인텔리전스(2024-10)', asOf: '2024-10', level: 'press' },
    ],
  },
  {
    id: 'lithium',
    shelf: '광물과 금속',
    z: 3,
    sym: 'Li',
    title: '리튬',
    subtitle: '가장 가벼운 금속, 소금 사막과 돌산에서 배터리 양극재까지',
    lede:
      '리튬은 원자 번호 3번, 가장 가벼운 금속이다. 물에 뜨고 칼로 썰리며, 전자 하나를 쉽게 내놓는다. 그 성질 때문에 오늘날 캐는 리튬의 88%가 배터리로 간다. 2015년에는 35%였다. 세계 생산은 같은 10년 동안 3만 2,500톤에서 29만 톤으로 아홉 배가 되었다. 리튬은 두 곳에서 나온다. 칠레 · 아르헨티나 · 볼리비아의 소금 사막 밑 염수를 햇볕에 1년 넘게 말리거나, 호주 · 중국 · 짐바브웨의 스포듀민 돌을 캐서 굽고 산에 녹인다. 그 끝에서 탄산리튬과 수산화리튬이 나오고, 다시 양극재가 된다. 값은 크게 흔들렸다. 중국 배터리급 탄산리튬은 2022년 11월 톤당 60만 위안에 이르렀다가 2026년 12월 8만 7천 위안이다. 이 책은 원소의 성질과 발견, 염호 · 경암 · 점토 광상과 증발 · 배소 · 직접 추출, 탄산과 수산화, 배터리 속 리튬의 양, 유리 · 그리스 · 약 · 핵의 쓰임, 나라별 공급과 가격의 역사, 중국의 정련과 자원 민족주의, 미국 · 호주의 재편, 나트륨 전지와 재활용, 한국의 처지까지 따라간다. 배터리 셀과 ESS 시장 자체는 「ESS」에, 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-10',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '가장 가벼운 금속, 빅뱅이 만든 세 원소 가운데 하나, 돌에서 나온 알칼리' },
      { id: 'p2', label: 'II', title: '광상과 추출', blurb: '염호 · 경암 · 점토, 증발 연못, 스포듀민 배소, 직접 추출(DLE), 탄산과 수산화' },
      { id: 'p3', label: 'III', title: '쓰임', blurb: '리튬이온 전지의 원리, 1kWh 속 리튬, 유리 · 그리스 · 약 · 핵, 88%가 배터리' },
      { id: 'p4', label: 'IV', title: '시장과 지정학', blurb: '나라별 공급, 60만 위안에서 8만 위안까지, 중국의 정련, 자원 민족주의, 미국 · 호주의 재편' },
      { id: 'p5', label: 'V', title: '대안과 한국', blurb: '나트륨 전지와 재활용, 한국의 리튬, 탄산리튬 1톤의 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '리튬의 길',
    stack: [
      { layer: '쓰임', who: '배터리 88%, 세라믹 · 유리 4%, 윤활 그리스 2%, 공기 정화 · 연속 주조 · 의약 각 1%(2025년, 세계)', to: 'battery' },
      { layer: '리튬 화합물', who: '탄산리튬(LFP용)과 수산화리튬(고니켈 양극재용). 리튬 1톤 = 탄산리튬 환산(LCE) 5.32톤', to: 'chemicals' },
      { layer: '염수 · 정광', who: '소금 사막 염수(아타카마 리튬 2,700ppm)와 스포듀민 정광(산화리튬 6%, SC6)', to: 'deposits' },
      { layer: '광산', who: '2025년 29만 t(리튬, 미국 제외). 호주 9만 2천 t, 중국 6만 2천 t, 칠레 5만 6천 t, 짐바브웨 2만 8천 t, 아르헨티나 2만 3천 t', to: 'supply' },
    ],
    thread: {
      title: '탄산리튬 1톤 계산서',
      text:
        '"배터리급 탄산리튬 1톤을 만들려면 염수나 돌을 얼마나 캐야 하고, 그것으로 배터리를 몇 kWh 만들며, 값은 얼마이고, 어느 나라를 거쳐 오는가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1톤 속 리튬의 무게를, 광상 장에서 염수와 돌의 양을, 화합물 장에서 수산화리튬으로 바꾼 무게를, 배터리 장에서 kWh를, 가격 장에서 돈을, 지정학 장에서 길을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 광석과 전지 종류를 바꿔 본다.',
    },
    keyNumbers: [
      { value: '29만', unit: 't', label: '2025년 세계 리튬 광산 생산(리튬 함량, 미국 제외). 2015년 3만 2,500톤의 약 9배다. 탄산리튬으로 치면 약 154만 톤이다(13장).', source: '미국 지질조사국(USGS) 광물 요약 2026 · 2016', asOf: '2026-02', level: 'official' },
      { value: '88%', unit: '', label: '세계 리튬 쓰임 가운데 배터리의 몫(2025년 추정). 2015년 35%, 2020년 71%였다(12장).', source: '미국 지질조사국 광물 요약 2026 · 2021 · 2016', asOf: '2026-02', level: 'official' },
      { value: '60만 → 8.7만', unit: '위안/t', label: '중국 배터리급 탄산리튬 현물. 2022년 11월 최고 약 60만 위안, 2026년 5월 약 20만 위안, 2026년 12월 9일 8만 7,050위안(14장).', source: '차이신(2022-11) · 미스틸 · SMM(2026)', asOf: '2026-12', level: 'press' },
      { value: '457', unit: 'g', label: 'LFP 배터리 1kWh에 드는 탄산리튬 환산량(이론 계산). 리튬 자체로는 86g이다. 실제 셀은 여유분만큼 더 든다(10장).', source: '화학식과 용량 가정(160mAh/g · 3.2V)으로 한 이 책의 계산', asOf: '2026-12', level: 'peer' },
    ],
  },
  {
    id: 'nickel',
    shelf: '광물과 금속',
    z: 28,
    sym: 'Ni',
    title: '니켈',
    subtitle: '열대의 붉은 흙에서 스테인리스와 배터리까지',
    lede:
      '니켈은 원자 번호 28번, 녹슬지 않고 자석에 붙는 은빛 금속이다. 쓰임의 3분의 2는 스테인리스다. 흔한 304 스테인리스에는 크로뮴 18%와 함께 니켈 8%가 들어간다. 배터리는 15%로 작지만 가장 빨리 커 온 몫이다. 2025년 세계 광산은 니켈 390만 톤을 캤고, 그 가운데 260만 톤이 인도네시아에서 나왔다. 2020년 광석 수출을 막은 인도네시아는 중국 자본을 끌어들여 술라웨시의 붉은 흙을 전기로에서 니켈선철로, 고압 산침출로 배터리 원료로 바꿨다. 값싼 니켈이 쏟아지자 호주와 뉴칼레도니아의 광산이 멈췄고, LME 니켈은 2025년 연평균 톤당 1만 5천 달러로 떨어졌다. 2022년 3월 8일 하루 동안 10만 달러를 넘었다가 거래가 취소된 그 금속이다. 이 책은 원소의 성질과 발견, 황화물과 라테라이트 광상, 매트 제련 · 전기로 · 고압 산침출 · 정련, 스테인리스 · 초합금 · 배터리의 쓰임, 나라별 공급과 인도네시아, 가격과 2022년 LME 사태, 서방 광산의 퇴각, 재활용과 바다 밑 단괴, 한국의 처지까지 따라간다. 스테인리스의 크로뮴은 「크로뮴」에, 양극재 속 코발트는 「코발트」에, 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-11',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '강자성의 은빛 금속, 구리 도깨비라는 이름, 운석과 서드베리' },
      { id: 'p2', label: 'II', title: '광상과 제련', blurb: '라테라이트와 황화물, 매트 제련, 전기로와 니켈선철, 고압 산침출과 MHP, 1급과 2급' },
      { id: 'p3', label: 'III', title: '쓰임', blurb: '스테인리스의 8%, 초합금 · 도금, 고니켈 양극재와 1kWh 속 니켈, 쓰임의 지도' },
      { id: 'p4', label: 'IV', title: '시장과 지정학', blurb: '390만 톤의 지도, 인도네시아와 중국 자본, 5만 달러에서 1만 5천 달러, LME가 거래를 지운 날, 서방의 퇴각' },
      { id: 'p5', label: 'V', title: '대안과 한국', blurb: '스크랩 · 바다 밑 단괴 · 니켈 없는 전지, 한국의 니켈, 니켈 1톤의 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '니켈의 길',
    stack: [
      { layer: '쓰임', who: '스테인리스 64%, 배터리 15%, 비철 합금 9%, 도금 5%, 기타 7%(2024년, 세계 1차 니켈)', to: 'demand' },
      { layer: '중간재 · 금속', who: '니켈선철(NPI, 니켈 4~13%) · 페로니켈(약 20%) · 매트(70~75%) · MHP · 황산니켈 · 1급 니켈(99.8% 이상)', to: 'refining' },
      { layer: '광석', who: '라테라이트(산화물, 육상 자원의 54%)와 마그마 황화물(35%). 바다 밑 단괴는 니켈 1.25~1.5%', to: 'deposits' },
      { layer: '광산', who: '2025년 390만 t(니켈 함량). 인도네시아 260만 t, 필리핀 27만 t, 러시아 20만 t, 캐나다 · 뉴칼레도니아 각 14만 t, 중국 12만 t', to: 'supply' },
    ],
    thread: {
      title: '니켈 1톤 계산서',
      text:
        '"니켈 1톤을 얻으려면 붉은 흙을 몇 톤 파야 하고, 그것은 스테인리스 몇 톤 또는 배터리 몇 kWh가 되며, 값은 얼마이고, 어느 나라를 거쳐 오는가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1톤의 부피를, 광상 · 제련 장에서 파야 할 흙과 중간재의 무게를, 쓰임 장에서 스테인리스와 kWh를, 가격 장에서 돈을, 지정학 장에서 길을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 광석과 전지 종류를 바꿔 본다.',
    },
    keyNumbers: [
      { value: '390만', unit: 't', label: '2025년 세계 니켈 광산 생산(니켈 함량). 인도네시아가 260만 톤, 약 67%다(13 · 14장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-02', level: 'official' },
      { value: '64% · 15%', unit: '', label: '2024년 세계 1차 니켈 쓰임 가운데 스테인리스와 배터리의 몫(12장).', source: '캐나다 천연자원부, Nickel facts', asOf: '2025', level: 'official' },
      { value: '10만 → 1.5만', unit: '달러/t', label: 'LME 니켈. 2022년 3월 8일 장중 10만 1,365달러(뒤에 거래 취소), 2026년 12월 10일 약 1만 5,310달러(15 · 16장).', source: 'S&P 글로벌(2022-03) · 트레이딩 이코노믹스(2026-12)', asOf: '2026-12', level: 'press' },
      { value: '0.65', unit: 'kg', label: 'NCM811 배터리 1kWh 양극재에 드는 니켈(이론 계산). 니켈 1톤이면 약 1.5MWh다(11장).', source: '화학식과 용량 가정(200mAh/g · 3.7V)으로 한 이 책의 계산', asOf: '2026-12', level: 'peer' },
    ],
  },
  {
    id: 'silver',
    shelf: '광물과 금속',
    z: 47,
    sym: 'Ag',
    title: '은',
    subtitle: '은본위의 돈에서 태양전지의 선까지',
    lede:
      '은은 원자 번호 47번, 모든 금속 가운데 전기와 열을 가장 잘 통하고 빛을 가장 잘 되비추는 금속이다. 2025년 세계 광산은 은 2만 6천 톤을 캤다. 그 대부분은 은 광산이 아니라 납 · 아연 · 구리 · 금 광산에서 덤으로 나왔고, 멕시코 · 페루 · 중국 세 나라가 절반을 넘게 캤다. 3천 년 가까이 은은 돈이었다. 아테네의 라우리온, 로마의 스페인 광산, 볼리비아 포토시의 산이 화폐를 찍어 냈다. 19세기 말 나라들이 금본위로 넘어가면서 은은 돈의 자리를 잃었다. 지금 쓰임의 절반 남짓은 산업이다. 전기 · 전자의 접점과 페이스트, 태양전지의 전극, 산화에틸렌 촉매가 은을 쓰고, 막대와 동전이 그다음으로 큰 몫을 가져간다. 값은 1980년 헌트 형제의 매점과 2011년 49달러를 지나 2026년 1월 121달러를 찍었고, 11월에는 월평균 47달러로 내려왔다. 이 책은 원소의 성질, 돈이었던 역사, 부산물 광상과 정련, 나라와 회사, 재활용, 산업 · 태양광 · 장신구 · 투자의 쓰임, 가격과 1980년 · 2026년의 소동, 그리고 한 해 약 2천 톤을 뽑는 고려아연 온산 제련소까지 따라간다. 금과 겹치는 이야기(귀금속 단위, 중앙은행, 2026년 금값)는 「금」에, 태양전지 자체는 「태양광」에, 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-11',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 돈', blurb: '가장 잘 통하는 금속, 라우리온 · 로마 · 포토시, 은본위와 그 끝' },
      { id: 'p2', label: 'II', title: '광상과 공급', blurb: '부산물 금속, 회취법에서 양극 슬라임까지, 2만 6천 톤의 지도, 회사들, 재활용' },
      { id: 'p3', label: 'III', title: '쓰임', blurb: '쓰임의 지도, 전기 · 전자, 태양전지의 mg/W, 사진과 촉매, 장신구와 의료' },
      { id: 'p4', label: 'IV', title: '시장', blurb: '막대 · 동전 · ETP, 은값 55년, 1980년 은의 목요일, 2025~2026년의 부족과 붕괴' },
      { id: 'p5', label: 'V', title: '한국과 계산서', blurb: '고려아연 온산의 은, 은 1톤의 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '은의 길',
    stack: [
      { layer: '쓰임', who: '2025년 세계 수요 11억 3천만 온스(약 3만 5천 t). 산업 6억 5,740만 온스(58%, 그 안에 태양광 1억 8,660만 온스), 나머지는 동전 · 막대 · 장신구 · 은식기', to: 'demand' },
      { layer: '금속', who: '정은(99.9% 이상) 막대 · 그래뉼, 스털링(92.5%), 질산은 · 페이스트 · 분말', to: 'refining' },
      { layer: '정련', who: '납 · 아연 · 구리 제련의 부산물(양극 슬라임 · 파크스법)을 질산 전해로 99.9% 이상', to: 'refining' },
      { layer: '광산', who: '2025년 2만 6천 t. 멕시코 6,300 t, 페루 3,600 t, 중국 3,400 t, 볼리비아 1,500 t, 칠레 1,400 t, 폴란드 1,300 t. 대부분 납 · 아연 · 구리 · 금 광산의 부산물', to: 'supply' },
    ],
    thread: {
      title: '은 1톤 계산서',
      text:
        '"은 1톤은 어느 나라에서 돌을 몇 톤 깨서 나오고, 동전 · 장신구 · 태양전지 몇 MW가 되며, 값은 얼마이고, 누가 쥐고 있는가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1톤의 부피와 온스를, 역사 장에서 그것이 몇 닢의 돈이었는지를, 광상 · 공급 장에서 깨야 할 돌과 출신을, 쓰임 장에서 전선 · 태양전지 · 장신구를, 시장 장에서 돈을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 광석과 태양전지 종류를 바꿔 본다.',
    },
    keyNumbers: [
      { value: '2만 6천', unit: 't', label: '2025년 세계 은 광산 생산. 멕시코 6,300톤, 페루 3,600톤, 중국 3,400톤(7장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-01', level: 'official' },
      { value: '58%', unit: '', label: '2025년 세계 은 수요 11억 3천만 온스 가운데 산업용 6억 5,740만 온스의 몫. 태양광은 1억 8,660만 온스(10 · 12장).', source: '실버 인스티튜트 World Silver Survey 2026 · pv magazine', asOf: '2026-04', level: 'press' },
      { value: '121 → 47', unit: '달러/온스', label: '2026년 1월 29일 사상 최고 121달러 남짓, 2026년 11월 월평균 47.4달러(16 · 18장).', source: '실버 인스티튜트(2026-04) · 세계은행 Pink Sheet(2026-12)', asOf: '2026-12', level: 'press' },
      { value: '약 77', unit: 'MW', label: '은 1톤으로 만드는 TOPCon 태양전지(와트당 약 13mg 가정). PERC 10mg이면 100MW, 이종접합 22mg이면 45MW(12장).', source: 'Solar Power World(2026-03)의 셀별 은 사용량으로 한 이 책의 계산', asOf: '2026-12', level: 'press' },
    ],
  },
  {
    id: 'zinc',
    shelf: '광물과 금속',
    z: 30,
    sym: 'Zn',
    title: '아연',
    subtitle: '녹슬지 않게 대신 녹는 금속',
    lede:
      '아연은 원자 번호 30번, 철 · 알루미늄 · 구리 다음으로 많이 쓰는 금속이다. 2025년 세계 광산은 아연 1,300만 톤을 캤고, 중국이 그 가운데 410만 톤을 캤다. 쓰임의 60% 남짓은 강철을 아연으로 덮는 도금이다. 아연이 철보다 먼저 녹아 철을 지키는 성질 덕분이다. 놋쇠, 다이캐스팅 합금, 산화아연, 비료와 영양제, 전지가 나머지를 나눈다. 아연은 419°C에 녹고 907°C에 끓어서, 쇠처럼 녹여 뽑으면 김으로 날아가 버린다. 그래서 인도 자와르의 증류로, 1738년 브리스톨의 챔피언 특허, 1915년의 황산 전해를 거쳐서야 대량으로 만들 수 있었다. 아연 정광에는 카드뮴 · 게르마늄 · 인듐 · 갈륨 · 은이 섞여 있어, 아연 제련소는 핵심 광물의 공장이기도 하다. 2026년에는 정광이 모자라 제련 수수료가 음수로 내려갔고, 한 해 전 27만 톤의 남는 양이 예상되던 시장이 부족으로 돌아섰다. 이 책은 원소의 성질과 역사, 광상 · 정광 · 제련 · 부산물, 나라와 회사, 재활용, 도금 · 합금 · 화학 · 전지의 쓰임, 가격과 수수료의 시장, 그리고 세계 최대급 아연 제련 회사 고려아연과 그 경영권 분쟁, 미국 테네시 제련소까지 따라간다. 광업의 공통 원리와 구리 제련 수수료는 「광산에서 금속까지」에, 아연 제련에서 나오는 은은 「은」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-11',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '낮게 끓는 금속, 놋쇠에서 자와르 · 챔피언 · 도금까지' },
      { id: 'p2', label: 'II', title: '광상에서 금속까지', blurb: '섬아연석과 세 광상, 정광과 수수료, 배소 · 침출 · 전해, 부산물, 1,300만 톤의 지도, 회사들, 재활용' },
      { id: 'p3', label: 'III', title: '쓰임', blurb: '쓰임의 지도, 도금, 놋쇠와 다이캐스팅, 산화아연 · 영양 · 비료, 전지' },
      { id: 'p4', label: 'IV', title: '시장', blurb: '아연값 55년, 런던금속거래소와 재고, 2026년 음수 수수료와 뒤집힌 전망' },
      { id: 'p5', label: 'V', title: '한국과 계산서', blurb: '고려아연 · 영풍, 경영권 분쟁, 테네시 제련소, 아연 1톤의 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '아연의 길',
    stack: [
      { layer: '쓰임', who: '세계 아연의 60% 남짓은 도금, 17%는 다이캐스팅, 9%는 놋쇠, 나머지는 산화아연 · 화학 · 전지 · 판재(국제아연협회, 2017)', to: 'demand' },
      { layer: '금속', who: '특급 아연(SHG, 99.995%) 괴. 2026년 세계 정련 생산 예상 1,393만 t, 수요 1,402만 t', to: 'lme' },
      { layer: '제련', who: '정광을 굽고(배소) 황산에 녹여(침출) 전기로 뽑는다(전해 채취). 황산 · 카드뮴 · 게르마늄 · 인듐 · 은이 함께 나온다', to: 'smelting' },
      { layer: '광산', who: '2025년 1,300만 t. 중국 410만 t, 페루 150만 t, 호주 110만 t, 인도 87만 t, 멕시코 78만 t, 미국 67만 t. 섬아연석(ZnS) 정광 아연 약 50%', to: 'supply' },
    ],
    thread: {
      title: '아연 1톤 계산서',
      text:
        '"아연 1톤은 어느 나라에서 돌을 몇 톤 깨고 정광 몇 톤을 녹여 나오며, 강철 몇 톤을 덮고, 값은 얼마이고 그 값을 광산 · 제련소 · 누가 나눠 갖는가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1톤의 부피를, 광상 · 정광 · 제련 장에서 깨야 할 돌과 정광과 전기를, 쓰임 장에서 도금 강판과 놋쇠를, 시장 장에서 값과 수수료를 한 줄씩 채운다. 20장에서 합산하고, 계산기로 수수료와 도금 두께를 바꿔 본다.',
    },
    keyNumbers: [
      { value: '1,300만', unit: 't', label: '2025년 세계 아연 광산 생산. 중국 410만 톤, 페루 150만 톤, 호주 110만 톤(8장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-01', level: 'official' },
      { value: '60%', unit: '남짓', label: '세계 아연 가운데 강철 도금에 쓰는 몫. 다이캐스팅 17%, 놋쇠 9%(11 · 12장).', source: '국제아연협회(IZA) 「Zinc: A Sustainable Material」(2017)', asOf: '2017-05', level: 'press' },
      { value: '274 → 85 → −150', unit: '달러/정광 톤', label: '아연 정광 제련 수수료. 2023년 기준값, 2026년 기준값, 2026년 10월 중국 현물(음수, 5 · 18장).', source: 'Fastmarkets(2024-04 · 2026-03 · 2026-10)', asOf: '2026-10', level: 'press' },
      { value: '27만 잉여 → 8.8만 부족', unit: 't', label: '국제연납아연연구그룹이 2025년 10월에 내다본 2026년 정련 아연 잉여와 1년 뒤 2026년 10월에 고쳐 잡은 부족(18장).', source: 'ILZSG 보도자료(2025-10-13 · 2026-10-19)', asOf: '2026-10', level: 'official' },
    ],
  },
  {
    id: 'lead',
    shelf: '광물과 금속',
    z: 82,
    sym: 'Pb',
    title: '납',
    subtitle: '배터리를 돌고 도는 무거운 금속',
    lede:
      '납은 원자 번호 82번, 붕괴하지 않는 원소 가운데 가장 무거운 원소이고, 우라늄과 토륨이 붕괴하다 마지막에 멈추는 자리다. 2025년 세계 광산은 납 450만 톤을 캤고, 중국이 그 가운데 190만 톤을 캤다. 그런데 정련 납은 한 해 1,300만 톤 남짓 나온다. 나머지는 다 쓴 배터리에서 되살린 납이다. 세계 납의 86.6%가 납축전지로 가고, 미국은 배터리 납의 99%를 되살린다. 납은 은과 함께 나와 7천 년 전부터 녹였고, 로마는 한 해 8만 톤을 녹여 그린란드 얼음에 자국을 남겼다. 1921년부터 휘발유에 넣은 납은 20세기 내내 사람들의 피에 쌓였고, 한국은 1993년, 세계는 2021년에야 유연 휘발유를 끊었다. 지금도 아이 3명 가운데 1명꼴로 피 속 납이 기준을 넘는다는 추정이 있다. 2026년에는 은값이 오르자 은이 섞인 납 정광의 제련 수수료가 정광 1톤에 −300달러 아래까지 내려갔지만, 정련 납은 남아돌아 납값은 2009년 뒤로 실질 가장 낮은 수준에 머물렀다. 이 책은 원소의 성질과 역사, 광상 · 정광 · 제련 · 재활용, 납축전지와 차폐 같은 쓰임, 몸속의 납과 휘발유 · 수도관 · 탄환의 규제, 가격과 수수료의 시장, 그리고 세계 4위 정련 납 생산국 한국까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」에, 납과 함께 나오는 아연과 은은 「아연」 · 「은」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '가장 무거운 안정 원소, 은을 따라 캔 7천 년, 지구의 나이를 잰 납' },
      { id: 'p2', label: 'II', title: '광상에서 금속까지', blurb: '방연석과 광상, 은이 값을 정하는 정광, 제련, 450만 톤의 지도, 되살리는 납' },
      { id: 'p3', label: 'III', title: '쓰임', blurb: '쓰임의 지도, 납축전지, 차폐 · 무게 · 전선 · 탄환' },
      { id: 'p4', label: 'IV', title: '독', blurb: '몸속의 납, 유연 휘발유 100년, 수도관 · 페인트 · 탄환의 규제' },
      { id: 'p5', label: 'V', title: '시장 · 한국 · 계산서', blurb: '납값 55년, 2026년의 납 시장, 한국의 납, 납의 앞날, 납 1톤 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '납의 길',
    stack: [
      { layer: '쓰임', who: '세계 정련 납의 86.6%는 납축전지, 6.7%는 판 · 관 같은 압연 · 압출품, 4.8%는 화합물, 탄환과 기타 합금 · 땜납이 각 1%(국제연납아연연구그룹 추정)', to: 'demand' },
      { layer: '금속', who: '정련 납 2026년 예상 1,388만 t, 수요 1,379만 t. 중국 정련 542.5만 t(2025, 40%), 한국 78.4만 t으로 4위', to: 'market-2026' },
      { layer: '제련 · 재생', who: '광석 납은 소결 · 용광로나 직접 제련으로 뽑고, 아연 · 칼슘으로 은 · 비스무트를 걷어 낸다. 폐배터리 납이 정련 납의 3분의 2쯤이다', to: 'recycling' },
      { layer: '광산', who: '2025년 450만 t. 중국 190만 t, 호주 48만 t, 페루 29만 t, 미국 28만 t, 러시아 26만 t. 방연석(PbS) 정광 납 50~60%, 대개 아연 · 은과 함께 나온다', to: 'supply' },
    ],
    thread: {
      title: '납 1톤 계산서',
      text:
        '"납 1톤은 어디서 돌 몇 톤을 깨고 정광 몇 톤을 녹여 나오며, 또는 폐배터리 몇 개에서 되살아나며, 배터리 몇 개가 되고, 값은 얼마이고 그 값을 광산 · 제련소 · 누가 나눠 갖는가? 그리고 그 1톤이 사람 몸으로 새지 않으려면 무엇이 필요한가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1톤의 부피를, 광상 · 정광 · 제련 · 재생 장에서 돌과 정광과 배터리를, 쓰임 장에서 배터리와 차폐를, 독 장에서 새어 나가는 양을, 시장 장에서 값과 수수료를 한 줄씩 채운다. 20장에서 합산하고, 계산기로 은 함량과 수수료, 배터리 수를 바꿔 본다.',
    },
    keyNumbers: [
      { value: '450만', unit: 't', label: '2025년 세계 납 광산 생산. 중국 190만 톤, 호주 48만 톤. 정련 납은 1,300만 톤 남짓이고 나머지는 되살린 납이다(8 · 9장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-01', level: 'official' },
      { value: '86.6%', unit: '', label: '세계 정련 납 가운데 납축전지에 쓰는 몫(10 · 11장).', source: '국제연납아연연구그룹(ILZSG) 「세계 납 팩트북 2026」', asOf: '2026', level: 'official' },
      { value: '−185 → −305', unit: '달러/정광 톤', label: '중국 도착 납 정광 현물 제련 수수료(범위 가운데 값). 2026년 1월 은 적은 정광, 10월 은 많은 정광. 음수는 제련소가 웃돈을 얹어 산다는 뜻이다(6 · 17장).', source: 'Fastmarkets(2026-03 · 2026-11)', asOf: '2026-10', level: 'press' },
      { value: '1,837', unit: '달러/톤', label: '2026년 11월 납 월평균. 실질로 2009년 2월 뒤로 가장 낮다. 같은 해 정련 납은 9만 톤 남을 것으로 내다봤다(16 · 17장).', source: '세계은행 Pink Sheet · ILZSG 보도자료(2026-10-19)', asOf: '2026-11', level: 'official' },
    ],
  },
  {
    id: 'tin',
    shelf: '광물과 금속',
    z: 50,
    sym: 'Sn',
    title: '주석',
    subtitle: '청동에서 칩의 땜납까지',
    lede:
      '주석은 원자 번호 50번, 안정 동위원소가 10개로 모든 원소 가운데 가장 많다. 지각에 2ppm밖에 없는 드문 금속이지만, 구리에 섞어 청동을 만들면서 5천 년 전 청동기 시대를 열었다. 콘월과 방카, 말라야와 볼리비아가 차례로 세계의 주석 광산이었고, 생산국과 소비국이 함께 값을 붙잡으려던 국제주석위원회는 1985년 10월 빚 9억 파운드를 남기고 무너졌다. 지금 세계 주석의 절반쯤은 전자 기판의 땜납이 되고, 나머지는 화학 약품, 통조림 깡통의 도금, 납축전지, 청동으로 간다. 2025년 세계 광산은 주석 29만 톤을 캤는데, 중국 · 인도네시아 · 페루 · 브라질 · 콩고가 4분의 3을 캤다. 2022년 4만 7천 톤을 캐던 미얀마는 와주의 채굴 중단으로 2025년 1만 2천 톤으로 줄었고, 인도네시아는 허가와 수출을 죄었으며, 콩고의 비시 광산 하나가 세계의 6%쯤을 캔다. 2026년 8월 주석 월평균은 톤당 5만 5천 달러를 넘어 명목 사상 최고를 찍었다. 이 책은 원소와 청동, 주석 제국의 역사, 광상 · 제련 · 공급의 지도와 미얀마 · 인도네시아 · 콩고, 땜납 · 도금 · 화학, 1985년의 붕괴와 값의 55년, 2026년의 시장, 그리고 광산 없이 주석을 사서 쓰는 한국까지 따라간다. 광업의 공통 원리는 「광산에서 금속까지」에, 주석과 함께 청동을 이루는 구리는 「구리」에, 땜납에서 주석과 짝이던 납은 「납」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '안정 동위원소 10개의 원소, 청동기 시대, 콘월에서 볼리비아까지의 주석 제국' },
      { id: 'p2', label: 'II', title: '광상에서 금속까지', blurb: '석석과 사광, 제련, 29만 톤의 지도, 미얀마 · 인도네시아 · 콩고, 되살리는 주석' },
      { id: 'p3', label: 'III', title: '쓰임', blurb: '쓰임의 지도, 땜납, 도금 · 화학 · 유리' },
      { id: 'p4', label: 'IV', title: '시장', blurb: '1985년 국제주석위원회의 붕괴, 주석값 55년, 2026년의 주석 시장' },
      { id: 'p5', label: 'V', title: '한국 · 앞날 · 계산서', blurb: '광산 없는 한국의 주석, 주석의 앞날, 주석 1톤 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '주석의 길',
    stack: [
      { layer: '쓰임', who: '땜납 50%, 화학 약품 16%쯤, 도금 강판 12%, 납축전지 7%, 구리 합금 7%, 기타 8%(2022년, 국제주석협회 조사)', to: 'demand' },
      { layer: '금속', who: '2022년 세계 제련 주석 34만 9천 t. 윈난주석 7만 7천 t, 민수르 3만 3천 t, 티마 2만 t, 말레이시아제련 1만 9천 t', to: 'smelting' },
      { layer: '광산', who: '2025년 29만 t. 중국 7만 1천 t, 인도네시아 6만 1천 t, 페루 3만 3천 t, 브라질 2만 8천 t, 콩고 2만 7천 t, 미얀마 1만 2천 t', to: 'supply' },
      { layer: '광물', who: '석석(SnO₂, 주석 78.8%). 대개 화강암에서 생겨 강과 바다 밑 모래에 쌓인다. 사광은 주석이 0.015%까지 낮다', to: 'deposits' },
    ],
    thread: {
      title: '주석 1톤 계산서',
      text:
        '"주석 1톤은 어디서 모래 몇 톤을 걸러 석석 몇 톤을 녹여 나오며, 청동 몇 톤, 땜납 몇 톤, 깡통 몇 개가 되고, 값은 얼마이며, 그 1톤이 끊기면 누가 먼저 아픈가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1톤의 원자와 부피를, 역사 장에서 청동과 옛 광산의 시간을, 광상 · 제련 · 공급 장에서 모래와 석석과 나라를, 쓰임 장에서 땜납과 깡통을, 시장 장에서 값과 모자람을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 땜납 조성과 공급 충격을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '29만', unit: 't', label: '2025년 세계 주석 광산 생산. 중국 7만 1천 톤, 인도네시아 6만 1천 톤, 페루 3만 3천 톤(7장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-01', level: 'official' },
      { value: '4.7만 → 1.2만', unit: 't', label: '미얀마 주석 광산 생산, 2022년과 2025년. 2023년 8월 와주의 채굴 중단 뒤 줄었다(8장).', source: 'USGS 광물 연보 2022 · 광물 요약 2026', asOf: '2026-01', level: 'official' },
      { value: '50%', unit: '', label: '2022년 세계 주석 쓰임 가운데 땜납의 몫(12 · 13장).', source: '국제주석협회(ITA) 조사, USGS 광물 연보 2022 인용', asOf: '2022', level: 'official' },
      { value: '55,385', unit: '달러/톤', label: '2026년 8월 주석 월평균. 명목 사상 최고지만 실질로는 1978년 10월 정점의 4분의 3쯤이다. 11월은 44,151달러(16장).', source: '세계은행 Pink Sheet · 미국 CPI', asOf: '2026-11', level: 'official' },
    ],
  },
  {
    id: 'antimony',
    shelf: '광물과 금속',
    z: 51,
    sym: 'Sb',
    title: '안티모니',
    subtitle: '불을 끄고 탄약을 단단하게 하는 반금속',
    lede:
      '안티모니는 원자 번호 51번, 금속도 비금속도 아닌 반금속이다. 지각에 0.2ppm밖에 없지만, 5천 년 전 이집트 사람들은 그 광석인 휘안석을 갈아 눈 화장(콜)을 했고, 중세 연금술사와 의사들은 약과 독으로 썼다. 지금 안티모니는 삼산화안티모니가 되어 플라스틱과 천에 들어가는 난연제의 짝으로, 납에 섞여 배터리 극판과 탄환을 단단하게 하는 합금으로, 태양광 유리와 PET 병과 적외선 센서로 간다. 2025년 세계 광산은 11만 톤을 캤는데, 중국 · 러시아 · 타지키스탄이 그 85%쯤을 캤고, 금속과 산화물의 제련과 수출은 중국이 쥐어 왔다. 중국이 2024년 8월 수출 허가제를 도입하고 12월 미국으로의 수출을 막자, 2025년 미국 연평균 값은 파운드당 25달러로 1년 전의 두 배를 넘었고, 1970년의 실질 최고를 55년 만에 넘었다. 2026년에는 동남아 제련과 서방의 새 광산이 늘며 유럽 값이 최고의 3분의 1 아래로 떨어졌다. 이 책은 원소와 역사, 휘안석에서 금속까지의 길과 나라별 지도, 난연제 · 납 합금 · 탄약 · 유리, 독성과 규제, 중국의 수출 통제와 값의 78년, 그리고 국내에서 유일하게 안티모니를 만드는 고려아연까지 따라간다. 안티모니와 짝을 이루는 납은 「납」에, 광업의 공통 원리는 「광산에서 금속까지」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '반금속 원소, 콜과 연금술과 약, 중국 안티모니의 세기' },
      { id: 'p2', label: 'II', title: '광상에서 금속까지', blurb: '휘안석과 광상, 제련, 11만 톤의 지도, 러시아 · 타지키스탄, 서방의 새 광산, 배터리에서 되살리는 안티모니' },
      { id: 'p3', label: 'III', title: '쓰임', blurb: '쓰임의 지도, 난연제, 납 합금과 탄약, 유리 · 태양광 · 반도체' },
      { id: 'p4', label: 'IV', title: '독 · 통제 · 시장', blurb: '독성과 규제, 중국의 수출 통제, 안티모니값 78년, 2026년 시장' },
      { id: 'p5', label: 'V', title: '한국 · 계산서', blurb: '고려아연과 한국의 안티모니, 안티모니 1톤 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '안티모니의 길',
    stack: [
      { layer: '쓰임', who: '세계 2017년 난연제 48%, 납축전지 33%, 플라스틱 8%(위키백과). 미국 2025년 금속 제품(난연제 포함) 49%, 안티모니 납 · 탄약 40%, 비금속 제품 11%', to: 'demand' },
      { layer: '금속', who: '중국이 금속 · 산화물 생산과 수출의 선두. 태국 칸차나부리 제련소 연 8천 t(2025년 가동), 미국 몬태나 1차 제련소 1곳, 한국 고려아연', to: 'smelting' },
      { layer: '광산', who: '2025년 11만 t. 중국 4만 t, 러시아 3만 2천 t, 타지키스탄 2만 2천 t, 볼리비아 5천 t, 미얀마 4,500 t, 튀르키예 3천 t', to: 'supply' },
      { layer: '광물', who: '휘안석(Sb₂S₃, 안티모니 71.7%). 지각에 0.2ppm. 대개 석영-휘안석 맥이나 금-안티모니 광상에서 나온다', to: 'deposits' },
    ],
    thread: {
      title: '안티모니 1톤 계산서',
      text:
        '"안티모니 1톤은 광석 몇 톤을 깨고 휘안석 몇 톤을 녹여 나오며, 난연제 몇 톤, 배터리 몇 개, 탄환 몇 발이 되고, 값은 얼마이며, 그 1톤이 끊기면 누가 먼저 아픈가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1톤의 원자와 부피를, 역사 장에서 콜과 약을, 광상 · 제련 · 공급 장에서 광석과 휘안석과 나라를, 쓰임 장에서 난연제와 납 합금을, 통제와 시장 장에서 값과 모자람을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 광석 품위와 공급 충격을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '11만', unit: 't', label: '2025년 세계 안티모니 광산 생산. 중국 4만 톤, 러시아 3만 2천 톤, 타지키스탄 2만 2천 톤(7장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-02', level: 'official' },
      { value: '25', unit: '달러/파운드', label: '2025년 미국 안티모니 금속 연평균. 2024년(10.24달러)의 두 배를 넘었고, 실질로 1970년 최고를 55년 만에 넘었다(17장).', source: 'USGS 광물 요약 2026 · 역사 통계, 미국 CPI', asOf: '2026-02', level: 'official' },
      { value: '59,750 → 17,600', unit: '달러/톤', label: '유럽 로테르담 안티모니 금속, 2025년 6월 최고와 2026년 11월 4일(1만 7,200~1만 8,000달러의 가운데)(18장).', source: '패스트마켓', asOf: '2026-11', level: 'press' },
      { value: '4,376', unit: 't', label: '고려아연의 2025년 안티모니 예상 판매량. 국내에서 유일하게 안티모니를 만든다(19장).', source: 'CEO스코어데일리 보도', asOf: '2025-10', level: 'press' },
    ],
  },
  {
    id: 'silicon',
    shelf: '광물과 금속',
    z: 14,
    sym: 'Si',
    title: '규소',
    subtitle: '모래에서 칩까지, 가장 흔하고 가장 순수한 원소',
    lede:
      '규소(실리콘)는 원자 번호 14번, 지각 무게의 4분의 1이 넘는 흔한 원소다. 그런데 산소와 너무 단단히 붙어 있어서, 석영을 전기로에 넣고 탄소로 산소를 떼어 내야 비로소 금속 규소가 된다. 2025년 세계는 규소 함량으로 약 960만 톤을 만들었고, 그 절반 남짓은 철강에 넣는 페로실리콘, 나머지는 알루미늄 합금 · 실리콘(silicone) 화학 · 폴리실리콘으로 가는 금속 규소였다. 폴리실리콘은 금속 규소를 기체로 바꿔 증류한 뒤 다시 굳혀 아홉 개의 9(99.9999999%) 넘게 순도를 올린 것이고, 이것을 단결정으로 키워 얇게 썬 웨이퍼가 태양광 셀과 반도체 칩의 바탕이 된다. 이 길의 거의 모든 칸을 중국이 쥐고 있다. 규소 생산의 약 80%, 폴리실리콘의 94%가 중국에서 나오고, 그 상당 부분이 석탄 전기가 싼 신장에 몰려 강제노동 논란과 미국의 수입 금지로 이어졌다. 2024~2026년에는 과잉으로 중국 폴리실리콘값이 원가 아래로 떨어졌고, 미국은 2026년 12월 폴리실리콘 kg당 21달러의 최저 수입가를 매겼다. 이 책은 원소와 역사, 석영 · 전기로 · 페로실리콘, 알루미늄 합금과 실리콘 화학, 폴리실리콘 · 단결정 · 웨이퍼, 신장과 무역과 값, 그리고 OCI · SK실트론 · 한화큐셀로 이어지는 한국의 규소까지 따라간다. 셀과 모듈은 「태양광」에, 칩과 화합물 반도체는 「화합물 반도체」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '4족 반도체 원소, 부싯돌에서 실리콘 밸리까지' },
      { id: 'p2', label: 'II', title: '석영에서 금속까지', blurb: '석영과 고순도 석영, 전기로, 페로실리콘과 철강, 960만 톤의 지도' },
      { id: 'p3', label: 'III', title: '합금 · 화학 · 새 쓰임', blurb: '알루미늄 합금, 실리콘(silicone) 화학, 배터리 음극과 그 밖의 새 쓰임' },
      { id: 'p4', label: 'IV', title: '아홉 개의 9', blurb: '폴리실리콘, 중국의 과잉, 단결정, 태양광 웨이퍼, 반도체 웨이퍼' },
      { id: 'p5', label: 'V', title: '지정학 · 값 · 한국', blurb: '신장과 강제노동, 무역 장벽, 규소값 27년, 한국의 규소, 규소 1톤 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '규소의 길',
    stack: [
      { layer: '칩 · 패널', who: '반도체 웨이퍼 2025년 129억 7,300만 제곱인치(신에츠 · 섬코 · 글로벌웨이퍼스 · 실트로닉 · SK실트론), 태양광 웨이퍼는 거의 다 중국', to: 'chip-wafer' },
      { layer: '폴리실리콘', who: '2024년 중국이 생산의 94%. 퉁웨이 · GCL · 다초 · 신터가 세계의 65%. 중국 밖은 바커 · 헴록 · OCI 말레이시아', to: 'polysilicon' },
      { layer: '금속 규소 · 페로실리콘', who: '2025년 규소 함량 960만 톤, 중국 약 78%. 중국 금속 규소의 65%가 신장(2026년 상반기)', to: 'supply' },
      { layer: '석영', who: '규석 · 규사는 흔하다. 도가니용 고순도 석영은 미국 노스캐롤라이나 스프루스 파인에 몰려 있다', to: 'quartz' },
    ],
    thread: {
      title: '규소 1톤 계산서',
      text:
        '"금속 규소 1톤은 석영 몇 톤과 전기 몇 MWh를 먹고 CO₂ 몇 톤을 내며, 철강 · 알루미늄 · 실리콘 · 태양광 · 칩 가운데 어디로 가면 무엇이 몇 개 되고, 값은 얼마로 불어나는가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1톤의 원자와 부피를, 석영 · 전기로 장에서 원료와 전기와 탄소를, 합금 · 화학 장에서 알루미늄 바퀴와 실리콘 고무를, 폴리실리콘 · 웨이퍼 장에서 와트와 웨이퍼 장수를, 무역과 값 장에서 값의 사다리를 한 줄씩 채운다. 20장에서 합산하고, 계산기로 전기와 원단위를 바꿔 본다.',
    },
    keyNumbers: [
      { value: '960만', unit: 't', label: '2025년 세계 규소 생산(규소 함량). 페로실리콘 500만 톤, 금속 규소 460만 톤, 중국이 약 78%(7장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-02', level: 'official' },
      { value: '94.2', unit: '%', label: '2024년 세계 폴리실리콘 생산 가운데 중국의 몫. 2005년에는 0.2%였다(11장).', source: '중국 비철금속공업협회(SMM 보도)', asOf: '2025-07', level: 'press' },
      { value: '43 → 21', unit: '위안/kg · 달러/kg', label: '2026년 12월 중국 n형 폴리실리콘값(약 5.7달러)과 같은 달 시행된 미국 최저 수입가(12 · 17장).', source: '중국 비철금속공업협회 실리콘 분회(PV Tech) · 232조 포고문(Wiley)', asOf: '2026-12', level: 'press' },
      { value: '12,973', unit: '백만 제곱인치', label: '2025년 세계 반도체 실리콘 웨이퍼 출하 면적(5.8% 증가). 매출은 114억 달러로 1.2% 줄었다(15장).', source: 'SEMI', asOf: '2026-02', level: 'official' },
    ],
  },
  {
    id: 'iron',
    shelf: '광물과 금속',
    z: 26,
    sym: 'Fe',
    title: '철',
    subtitle: '별의 끝에서 고로까지, 문명의 무게를 지는 금속',
    lede:
      '철은 원자 번호 26번, 별 속 핵융합이 에너지를 내며 만들 수 있는 끝자리에 있는 원소이고, 무게로 지구에서 가장 흔한 원소다. 인류는 한 해 철광석 약 26억 톤을 캐고, 그것을 고로에서 석탄으로 녹여 선철 약 13억 톤을 만들고, 고철과 합쳐 조강 약 18억 5천만 톤을 만든다. 금속 생산량의 90% 넘게가 철이다. 값싸고 단단하고 자석에 붙어 다시 모으기 쉬운 이 금속이 건물 · 다리 · 자동차 · 배 · 기계의 뼈대가 됐다. 대가는 탄소다. 철강은 세계 CO₂ 배출의 7~9%를 차지하고, 강철 1톤을 고로로 만들면 CO₂가 평균 2.34톤 나온다. 2025년 세계 조강의 52%를 만든 중국은 내수가 꺾이자 사상 최대인 1억 1,900만 톤을 수출했고, 미국은 50% 관세로, 유럽은 쿼터 절반 축소와 탄소국경조정으로 문을 닫았다. 같은 열연 강판이 2026년 12월 중국에서는 톤당 3,200위안 안팎, 미국에서는 톤당 1,500달러 안팎이었다. 이 책은 원소와 역사, 호상철광층에서 펠릿까지의 광석, 고로 · 전로 · 전기로 · 고철, 강의 종류와 쓰임, 탄소와 수소환원, 중국 · 무역 · 철광석값, 그리고 포스코 · 현대제철로 이어지는 한국의 철까지 따라간다. 광산 일반은 「광산에서 금속까지」에, 스테인리스는 「크로뮴」에 맡긴다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '별이 만든 마지막 원소, 운철에서 베서머까지' },
      { id: 'p2', label: 'II', title: '광석', blurb: '호상철광층, 선광 · 소결 · 펠릿, 26억 톤의 지도, 시만두' },
      { id: 'p3', label: 'III', title: '철에서 강으로', blurb: '고로, 전로와 전기로, 고철, 강의 종류, 쓰임' },
      { id: 'p4', label: 'IV', title: '탄소와 시장', blurb: '철강의 탄소, 수소환원, 중국, 무역 장벽, 철광석값 65년' },
      { id: 'p5', label: 'V', title: '마진 · 한국 · 장부', blurb: '철강사의 스프레드, 한국의 철, 철 1톤 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '철의 길',
    stack: [
      { layer: '강재 · 쓰임', who: '2025년 세계 강재 소비 17억 1,800만 톤. 건설 52% · 기계 16% · 자동차 12%. 한국은 1인당 844kg으로 손꼽히게 많다', to: 'uses' },
      { layer: '조강', who: '2025년 18억 4,900만 톤. 중국 52%, 인도 · 미국 · 일본 · 러시아 · 한국 순. 고로-전로 69%, 전기로 30%', to: 'steelmaking' },
      { layer: '선철 · DRI · 고철', who: '선철 12억 7,100만 톤(중국 66%), 직접환원철 1억 5,300만 톤(인도 · 이란), 고철 재활용 연 6억 5천만 톤 안팎', to: 'blast-furnace' },
      { layer: '철광석', who: '2025년 26억 톤. 호주 9억 8천만 · 브라질 4억 2천만 · 인도 3억 1천만 · 중국 2억 9천만 톤. 해상 교역의 4분의 3이 중국행', to: 'supply' },
    ],
    thread: {
      title: '철 1톤 계산서',
      text:
        '"강철 1톤은 철광석 몇 톤과 석탄 몇 톤을 먹고 CO₂ 몇 톤을 내며, 어느 나라 광산에서 와서 건물 · 자동차 · 기계 가운데 어디로 가고, 값은 얼마이며, 수소나 고철로 바꾸면 무엇이 달라지는가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1톤의 원자와 부피를, 광석 장에서 적철석과 품위를, 고로 · 전기로 장에서 석탄 · 전기 · 탄소를, 쓰임 장에서 자동차와 건물을, 시장 장에서 광석값과 강판값을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 공정과 전력 탄소를 바꿔 본다.',
    },
    keyNumbers: [
      { value: '18억 4,900만', unit: 't', label: '2025년 세계 조강 생산(2% 감소). 중국 9억 6,080만 톤(52%), 인도 1억 6,490만 톤, 한국 6,220만 톤(6위)(1 · 15장).', source: '세계철강협회(worldsteel), World Steel in Figures 2026', asOf: '2026-06', level: 'official' },
      { value: '26억', unit: 't', label: '2025년 세계 철광석 생산(사용 가능한 광석, 철 함량 16억 톤). 호주 9억 8천만 톤(6장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-02', level: 'official' },
      { value: '90.6', unit: '달러/톤', label: '2026년 11월 철광석(62%, 중국 도착) 월평균. 2011년 2월 187.2달러의 절반 아래(17장).', source: '세계은행 원자재 가격(Pink Sheet)', asOf: '2026-12', level: 'official' },
      { value: '2.34 / 0.69', unit: 't CO₂/t', label: '조강 1톤당 CO₂. 고로-전로 2.34톤, 고철 전기로 0.69톤, 세계 평균 1.92톤(2024년)(13장).', source: '세계철강협회 지속가능성 지표', asOf: '2026-06', level: 'official' },
    ],
  },
  {
    id: 'beryllium',
    shelf: '광물과 금속',
    z: 4,
    sym: 'Be',
    title: '베릴륨',
    subtitle: '한 해 430톤, 가장 가볍고 가장 단단하고 가장 위험한 금속',
    lede:
      '베릴륨은 원자 번호 4번, 물보다 1.85배 무거울 뿐인데 강성은 강철보다 35% 큰 금속이다. 세계가 한 해 캐는 베릴륨은 430톤으로 구리(2,300만 톤)의 5만 분의 1 남짓이고, 그 절반 넘게가 미국 유타의 화산재 지층 한 곳에서 나온다. 구리에 2%만 섞으면 구리보다 여섯 배 강한 스프링 합금이 되어 스마트폰 · 자동차 커넥터에 들어가고, 순수한 금속은 제임스웹 우주망원경의 거울 18장과 X선관의 창, 입자 가속기의 빔 파이프가 된다. 중성자를 되튕기고 불려서 원자로와 핵무기에도 쓰인다. 대가는 독성이다. 가루를 들이마신 사람 가운데 일부는 고칠 수 없는 만성 베릴륨 폐질환에 걸려, 미국은 2017년 작업장 노출 기준을 공기 1m³당 2.0μg에서 0.2μg으로 열 배 낮췄다. 시장은 사실상 미국 머티리온 한 회사와 카자흐스탄 울바, 중국 몇 곳이 나눈다. 미국 수입 단가로 본 구리-베릴륨 모합금 값은 2022년 베릴륨 1kg당 660달러에서 2025년 1,600달러로 뛰었다. 미국 · 유럽은 베릴륨을 핵심 광물로 지정했지만 한국의 핵심광물 33종에는 없다. 이 책은 원소와 역사, 녹주석과 베르트랑다이트, 수산화베릴륨에서 금속까지, 합금 · 금속 · 산화물 · 원자력의 쓰임, 독성과 재활용, 값과 지정학, 그리고 한국까지 따라간다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '원소와 역사', blurb: '우주선이 쪼개 만든 원소, 단맛의 흙에서 중성자의 발견까지' },
      { id: 'p2', label: 'II', title: '광석과 정련', blurb: '녹주석과 베르트랑다이트, 스포 마운틴, 수산화베릴륨에서 금속까지, 430톤의 지도' },
      { id: 'p3', label: 'III', title: '쓰임', blurb: '구리-베릴륨 합금, 순수 금속과 거울, 산화베릴륨, 원자력, 쓰임의 몫' },
      { id: 'p4', label: 'IV', title: '독성과 시장', blurb: '만성 베릴륨 폐질환, 재활용, 값 24년, 머티리온, 지정학' },
      { id: 'p5', label: 'V', title: '대체 · 한국 · 장부', blurb: '대체재와 수요, 한국의 베릴륨, 베릴륨 1kg 계산서' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '단위와 환산, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '베릴륨의 길',
    stack: [
      { layer: '쓰임', who: '미국 2025년 매출 기준 소비자 전자 29% · 항공우주 · 방산 24% · 산업 부품 17% · 자동차 전자 9% · 에너지 8%', to: 'uses' },
      { layer: '제품', who: '구리-베릴륨 합금(베릴륨 0.5~3%)이 가장 흔하고, 순수 금속 · 복합재는 방산 · 과학용, 산화베릴륨은 방열 세라믹', to: 'becu' },
      { layer: '수산화베릴륨 · 금속', who: '미국 유타(델타) · 오하이오(엘모어), 카자흐스탄 울바, 중국 몇 곳. 러시아는 2026년 8월 부랴티야에서 새 광산 가동', to: 'refining' },
      { layer: '광석', who: '2025년 세계 430톤(베릴륨 함량). 미국 230 · 브라질 80 · 중국 77 · 나이지리아 40톤. 유타 스포 마운틴의 베르트랑다이트가 주력', to: 'ore' },
    ],
    thread: {
      title: '베릴륨 1kg 계산서',
      text:
        '"베릴륨 1kg은 광석 몇 kg에서 나오고, 무엇이 되며, 값은 얼마이고, 그것을 다루는 사람은 얼마나 깨끗한 공기를 마셔야 하는가?" 이 질문 하나를 장마다 들고 다닌다. 원소 장에서 1kg의 원자와 부피를, 광석 장에서 베르트랑다이트와 녹주석 무게를, 쓰임 장에서 합금 · 거울 · X선 창의 몫을, 독성 장에서 노출 기준과 공기의 부피를, 시장 장에서 값을 한 줄씩 채운다. 20장에서 합산하고, 계산기로 광석 품위 · 회수율 · 합금 비율 · 값을 바꿔 본다.',
    },
    keyNumbers: [
      { value: '430', unit: 't', label: '2025년 세계 베릴륨 광산 생산(베릴륨 함량). 미국 230톤(53%), 브라질 80톤, 중국 77톤, 나이지리아 40톤(7장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-02', level: 'official' },
      { value: '1,600', unit: '달러/kg', label: '2025년 미국 수입 구리-베릴륨 모합금 단가(베릴륨 1kg당 추정). 2022년 660달러의 2.4배(15장).', source: '미국 지질조사국(USGS) 광물 요약 2026', asOf: '2026-02', level: 'official' },
      { value: '0.2', unit: 'μg/m³', label: '미국 작업장 8시간 평균 노출 기준(2017년 최종 규칙). 이전 2.0μg/m³의 10분의 1(13장).', source: '미국 산업안전보건청(OSHA) 최종 규칙', asOf: '2017-01', level: 'official' },
      { value: '287', unit: 'GPa', label: '베릴륨의 영률(강성). 강철보다 약 35% 크고, 밀도는 물의 1.85배(2장).', source: '위키백과 Beryllium', asOf: '2026-12', level: 'peer' },
    ],
  },
  {
    id: 'drone',
    shelf: '드론',
    title: '드론',
    subtitle: '하늘을 나는 스마트폰에서 전쟁의 소모품까지',
    lede:
      '드론은 스마트폰 부품(배터리 · 센서 · 카메라 · 칩)에 프로펠러를 단 기계다. 그래서 값이 싸고, 많이 만들 수 있고, 잃어도 아깝지 않다. 이 성질 하나가 촬영 · 농업 · 배송을 바꾸고, 우크라이나에서는 전쟁의 모양까지 바꿨다. 이 책은 드론이 어떻게 뜨는지(물리 · 배터리 · 비행 제어 · 통신)에서 시작해, 세계 민간 드론의 70%를 만드는 DJI와 부품의 중국 의존, 규제와 배송 · 농업, 우크라이나의 FPV와 러시아의 샤헤드, 대드론과 자율 · 군집, 미국과 한국의 드론 정책과 기업까지 따라간다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-09',
    parts: [
      { id: 'p1', label: 'I', title: '나는 원리', blurb: '왜 뜨나, 배터리, 두뇌, 통신과 전자전, 눈과 짐' },
      { id: 'p2', label: 'II', title: '산업과 공급망', blurb: 'DJI, 부품의 중국 의존, 드론 한 대의 부품표' },
      { id: 'p3', label: 'III', title: '민간의 하늘', blurb: '규제, 배송, 농업과 점검, 사람을 태우는 드론' },
      { id: 'p4', label: 'IV', title: '전쟁의 하늘', blurb: '우크라이나 FPV, 샤헤드, 대형 무인기, 대드론, 자율과 군집' },
      { id: 'p5', label: 'V', title: '돈과 나라', blurb: '미국의 드론 정책과 기업, 한국, 계산서 합산과 다음 10년' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '물리와 단위, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '드론의 층',
    stack: [
      { layer: '임무', who: '촬영 · 농업 방제 · 점검 · 배송 · 정찰 · 타격 · 요격', to: 'overview' },
      { layer: '운용 · 규제', who: '조종사, 비가시권(BVLOS) 승인, 원격 식별, 전자전 환경', to: 'regulation' },
      { layer: '완성 기체', who: 'DJI(민간 약 70%), 우크라이나 수백 개 업체, 안두릴 · 에어로바이론먼트 · 스카이디오', to: 'dji' },
      { layer: '부품', who: '모터 · 변속기(ESC) · 비행 제어기 · 배터리 · 카메라 · 무선 · 희토류 자석', to: 'supply-chain' },
      { layer: '물리', who: '로터가 공기를 아래로 미는 힘, 배터리 에너지 밀도, 체공 시간', to: 'flight-physics' },
    ],
    thread: {
      title: '드론 한 대 계산서',
      text:
        '"우크라이나 전선의 5인치 FPV 드론 한 대는 얼마이고, 얼마나 날고, 무엇과 맞바꾸나?" 이 질문 하나를 장마다 들고 다닌다. 물리 장에서 무게와 체공 시간을, 배터리 장에서 에너지를, 부품 장에서 부품값과 중국 몫을, 통신 장에서 전파 방해와 광섬유를, 전쟁 장에서 맞바꾸는 표적의 값을, 대드론 장에서 막는 쪽의 비용을 한 줄씩 채운다. 22장에서 FPV · 샤헤드형 · 요격 드론 · 배송 드론의 계산서를 나란히 놓고 합산한다.',
    },
    keyNumbers: [
      { value: '약 70%', label: '2025년 세계 민간(소비자) 드론 시장에서 DJI의 몫으로 가장 흔히 인용되는 추정. 미국은 2025년 12월 새 외국산 드론 승인을 막았다(8장).', source: '업계 추정(CKGSB 등), 미국 FCC', asOf: '2025-12', level: 'press' },
      { value: '300만', unit: '대', label: '2025년 우크라이나군이 받은 FPV 드론(국방부 발표). 2026년 목표는 700만 대 이상(15장).', source: '우크라이나 국방부 · 국가안보국방위원회', asOf: '2026', level: 'official' },
      { value: '약 3,000', unit: '달러', label: '샤헤드형 드론(최대 약 5만 달러)을 잡는 우크라이나 요격 드론의 평균 값. 요격 미사일은 2만~3만 달러 이상(18장).', source: '우크라이나 국방부 자문관(Military Times · Euromaidan 보도)', asOf: '2026', level: 'press' },
      { value: '200만', unit: '건', label: '2026년 11월까지 미국 월마트의 누적 드론 배송. 5월 100만 건에서 반년 만에 두 배(12장).', source: '월마트 · 집라인 발표', asOf: '2026-11', level: 'press' },
    ],
  },
  {
    id: 'galois',
    shelf: '수학',
    title: '군과 체',
    subtitle: '대칭의 대수에서 5차 방정식의 불가능성까지',
    lede:
      '정삼각형을 돌리고 뒤집는 여섯 가지 방법, 시계의 덧셈, 루빅스 큐브, 15퍼즐은 모두 "군"이라는 하나의 구조다. 더하기 · 빼기 · 곱하기 · 나누기가 되는 수의 세계는 "체"다. 이 책은 대칭에서 군을, 수 체계에서 환과 체를 만들고, 두 이론이 만나는 갈루아 이론으로 "5차 방정식에는 왜 근의 공식이 없나"라는 200년 된 질문에 답한다. 그 과정에서 AES 암호의 유한체, 큐알 코드의 오류 정정, 자와 컴퍼스로 할 수 없는 작도, 결정과 소립자의 대칭을 만난다. 공식은 부록 A에 모으고, 본문은 예와 계산기로 직관을 먼저 쌓는다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-09',
    parts: [
      { id: 'p1', label: 'I', title: '대칭과 군', blurb: '대칭에서 군으로, 군의 예, 라그랑주 정리, 순열과 15퍼즐, 준동형과 몫군' },
      { id: 'p2', label: 'II', title: '군의 구조', blurb: '군의 작용과 세기, 아벨 군, 단순군과 분류, 가해군' },
      { id: 'p3', label: 'III', title: '환과 체', blurb: '환과 아이디얼, 체와 확대, 기약 다항식, 유한체, 작도' },
      { id: 'p4', label: 'IV', title: '갈루아 이론', blurb: '갈루아 군, 기본 정리, 5차 방정식' },
      { id: 'p5', label: 'V', title: '세상의 군과 체', blurb: '암호 · 부호 · 물리 · 화학, 역사와 형식 증명' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '공식 모음, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '개념 지도',
    stack: [
      { layer: '응용', who: 'AES · 타원곡선 · 리드-솔로몬 · 결정 · 표준모형 · 루빅스 큐브', to: 'applications' },
      { layer: '갈루아 이론', who: '갈루아 군 · 기본 정리 · 근호 가해성', to: 'fundamental-theorem' },
      { layer: '체', who: '체의 확대 · 차수 · 기약 다항식 · 유한체 · 작도', to: 'fields' },
      { layer: '군의 구조', who: '작용 · 실로 · 단순군 · 가해군 · 분류 정리', to: 'simple-groups' },
      { layer: '군', who: '대칭 · 공리 · 부분군 · 라그랑주 · 순열 · 몫군', to: 'symmetry' },
    ],
    thread: {
      title: '5차 방정식 계산서',
      text:
        '"x⁵ − x − 1 = 0의 근은 약 1.1673이다. 그런데 이 근을 사칙연산과 거듭제곱근만으로 나타내는 공식은 왜 없는가?" 이 질문 하나를 장마다 들고 다닌다. 근 다섯 개를 섞는 방법 120가지(3장), 그중 짝순열 60가지(5장), 더는 쪼개지지 않는 단순군 A₅(9장), 쪼개기 사슬이 끝나지 않는 S₅(10장), 이 다항식이 유리수에서 기약이라는 것(13장), 그 갈루아 군이 정확히 S₅라는 것(16장)을 한 칸씩 채운다. 18장에서 합산해 증명을 완성한다.',
    },
    keyNumbers: [
      { value: '120', label: '근 다섯 개를 섞는 방법의 수 5! = 대칭군 S₅의 크기. x⁵ − x − 1의 갈루아 군이 바로 S₅다(16장).', source: '이 책의 계산(표준 교과서 결과)', asOf: '1832', level: 'peer' },
      { value: '60', label: '가장 작은 비가환 단순군 A₅의 크기. 정이십면체의 회전 대칭과 같다. 이것이 5차 방정식의 벽이다(9장).', source: '표준 교과서 결과', asOf: '1832', level: 'peer' },
      { value: '약 8×10⁵³', label: '가장 큰 산발 단순군 "괴물군"의 크기. 유한 단순군 분류는 수백 편, 수만 쪽의 논문으로 완성되었다(9장).', source: '유한 단순군 분류', asOf: '2004', level: 'peer' },
      { value: '256', label: 'AES 암호가 한 바이트를 다루는 유한체 GF(2⁸)의 원소 수. 큐알 코드의 오류 정정도 같은 체를 쓴다(14장).', source: '미국 NIST FIPS 197', asOf: '2001', level: 'official' },
    ],
  },
  {
    id: 'sets',
    shelf: '수학',
    title: '집합론',
    subtitle: '무한을 세는 법에서 증명할 수 없는 질문까지',
    lede:
      '자연수와 짝수는 어느 쪽이 많을까? 실수는 자연수보다 많을까? 19세기 말 칸토어는 "일대일로 짝짓기"라는 단순한 도구로 무한에도 크기가 있고, 그 크기가 끝없이 커진다는 것을 보였다. 그 뒤 역설이 터졌고, 수학자들은 아홉 줄의 공리(ZFC) 위에 수학 전체를 다시 세웠다. 그리고 그 공리로는 "실수의 개수"라는 질문에 답할 수 없다는 것이 증명되었다. 이 책은 집합의 언어에서 출발해 무한의 크기, 공리 체계, 선택 공리와 바나흐-타르스키 역설, 괴델과 코언의 독립성 정리, 그리고 컴퓨터 과학의 정지 문제와 형식 증명까지 간다. 공식과 기호는 부록 A에 모으고, 본문은 예와 계산기로 직관을 먼저 쌓는다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-09',
    parts: [
      { id: 'p1', label: 'I', title: '집합의 언어', blurb: '집합과 연산, 관계와 함수, 러셀의 역설' },
      { id: 'p2', label: 'II', title: '무한을 세다', blurb: '가산 무한, 대각선 논법, 칸토어 정리, 기수의 산술' },
      { id: 'p3', label: 'III', title: '공리 위의 수학', blurb: 'ZFC, 집합으로 수 만들기, 순서수, 선택 공리, 바나흐-타르스키' },
      { id: 'p4', label: 'IV', title: '증명할 수 없는 것', blurb: '불완전성 정리, 연속체 가설, 강제법, 큰 기수' },
      { id: 'p5', label: 'V', title: '세상의 집합론', blurb: '컴퓨터 과학 · 확률 · 데이터베이스, 역사와 형식 증명' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '기호와 공리 모음, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '개념 지도',
    stack: [
      { layer: '응용', who: '정지 문제 · 바쁜 비버 · 측도와 확률 · 관계형 데이터베이스 · 형식 증명', to: 'applications' },
      { layer: '독립성', who: '불완전성 정리 · 연속체 가설 · 강제법 · 큰 기수', to: 'continuum' },
      { layer: '공리', who: 'ZFC · 순서수 · 선택 공리 · 바나흐-타르스키', to: 'zfc' },
      { layer: '무한의 크기', who: '가산 · 대각선 논법 · 칸토어 정리 · 기수', to: 'diagonal' },
      { layer: '언어', who: '집합 · 관계 · 함수 · 역설', to: 'sets' },
    ],
    thread: {
      title: '연속체 계산서',
      text:
        '"실수는 몇 개인가?" 이 질문 하나를 장마다 들고 다닌다. 자연수 · 정수 · 유리수는 모두 같은 크기 ℵ₀(6장), 실수는 그보다 많다(7장), 실수의 개수는 자연수의 부분집합 개수 2^ℵ₀와 같다(9장), ℵ₀ 바로 다음 무한 ℵ₁은 순서수로 만든다(12장)는 것을 한 칸씩 채운다. 그리고 "2^ℵ₀ = ℵ₁인가"라는 연속체 가설이 ZFC로는 반증할 수도(16장) 증명할 수도(17장) 없다는 데 이른다. 18장에서 지금의 논쟁을 정리한다.',
    },
    keyNumbers: [
      { value: '9', label: '현대 수학 대부분이 기대는 ZFC 공리의 개수(그중 둘은 무한히 많은 공리를 한 줄로 묶은 공리꼴). 숫자 · 함수 · 공간이 모두 이 위에서 집합으로 만들어진다(10장).', source: '표준 교과서(Jech, Set Theory)', asOf: '1922', level: 'peer' },
      { value: '1963', label: '코언이 강제법으로 연속체 가설이 ZFC에서 증명될 수 없음을 보인 해. 괴델(1938)과 합쳐 독립성이 완성되었다. 논리학 업적으로 받은 유일한 필즈상(1966)이다(17장).', source: 'Cohen, PNAS 1963', asOf: '1963', level: 'peer' },
      { value: '5', label: '공 하나를 잘라 같은 크기의 공 두 개로 다시 짜 맞추는 데 필요한 최소 조각 수(바나흐-타르스키 역설, 선택 공리 필요)(14장).', source: 'Robinson, Fundamenta Mathematicae 1947', asOf: '1947', level: 'peer' },
      { value: '643', label: '상태가 643개인 튜링 기계부터는 그 기계가 멈추는지를 ZFC로 결정할 수 없다는 것이 알려졌다. "바쁜 비버" 값의 독립성 상한이다(19장).', source: 'bbchallenge 위키 · Aaronson 블로그(동료심사 전)', asOf: '2024-07', level: 'preprint' },
    ],
  },
  {
    id: 'holotomo',
    shelf: '바이오',
    title: '홀로토모그래피',
    subtitle: '렌즈 한 알에서 살아 있는 세포의 3D 굴절률 지도까지',
    lede:
      '살아 있는 세포는 거의 투명하다. 그래서 400년 동안 현미경의 역사는 "보이지 않는 것을 어떻게 보이게 하나"의 역사였다. 렌즈를 깎고, 수차를 잡고, 회절 한계를 계산하고, 위상을 명암으로 바꾸고, 형광으로 분자를 칠하고, 핀홀로 초점면만 골라냈다. 홀로토모그래피는 그 끝에서 다른 길을 택한다. 빛이 세포를 지나며 늦어진 정도(위상)를 여러 각도에서 재고, CT처럼 역산해 세포 안의 굴절률을 3차원 지도로 만든다. 염색도, 표지도 없이. 이 책은 렌즈의 역사에서 출발해 위상차 · 형광 · 공초점 현미경을 지나 홀로그래피와 단층 촬영의 수학, 굴절률이 말해 주는 것과 말해 주지 못하는 것, 오가노이드 · 체외수정 · 세포치료제 · 반도체 검사라는 응용, 그리고 이 기술을 상용화한 한국 회사 토모큐브와 현미경 산업까지 따라간다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-09',
    parts: [
      { id: 'p1', label: 'I', title: '보는 기계의 400년', blurb: '렌즈의 탄생, 수차와의 싸움, 아베의 회절 한계' },
      { id: 'p2', label: 'II', title: '투명한 것을 보는 법', blurb: '위상, 위상차, DIC, 형광, 공초점, 초해상' },
      { id: 'p3', label: 'III', title: '홀로그램에서 단층 지도로', blurb: '홀로그래피, 정량 위상, CT, 굴절률 3D 지도, AI' },
      { id: 'p4', label: 'IV', title: '쓰임', blurb: '살아 있는 세포, 오가노이드, 병원과 공장' },
      { id: 'p5', label: 'V', title: '산업과 돈', blurb: '현미경 산업, 토모큐브, 경쟁자, 계산서 합산' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '광학 수식, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '보는 기술의 층',
    stack: [
      { layer: '쓰임', who: '세포 생물학 · 오가노이드 · 체외수정 · 세포치료제 품질 검사 · 반도체 유리기판 검사', to: 'organoids' },
      { layer: '해석', who: '굴절률 → 단백질 농도 · 건조 질량, AI 가상 염색 · 분할', to: 'ri-biology' },
      { layer: '재구성', who: '회절 단층 촬영(울프 1969), 조명 각도 스캔, 빠진 원뿔 보정', to: 'diffraction-tomography' },
      { layer: '측정', who: '홀로그래피 · 정량 위상, 레이저 · LED, DMD', to: 'holography' },
      { layer: '광학', who: '렌즈 · 대물렌즈 NA · 회절 한계, 자이스 · 니콘 · 에비던트 · 라이카', to: 'abbe' },
    ],
    thread: {
      title: '살아 있는 세포 계산서',
      text:
        '"살아 있는 세포 하나를 죽이지 않고, 칠하지 않고, 3차원으로, 숫자로 보려면 무엇을 내줘야 하나?" 이 질문 하나를 장마다 들고 다닌다. 방법마다 무엇을 대비로 삼는지(흡수 · 위상 · 형광 · 굴절률), 얼마나 작은 것까지 보는지(해상도), 얼마나 깊이 보는지, 표지가 필요한지, 빛을 얼마나 쬐는지(세포가 몇 시간 버티는지), 숫자로 읽히는지를 한 줄씩 채운다. 맨눈과 레이우엔훅에서 시작해 위상차 · 형광 · 공초점 · 초해상을 거쳐 홀로토모그래피까지 23장에서 한 표로 합산하고, 각 방법이 무엇을 포기하고 무엇을 얻었는지 비교한다.',
    },
    keyNumbers: [
      { value: '0.19', unit: 'mL/g', label: '단백질 농도가 1g/mL 오를 때 굴절률이 오르는 정도(굴절률 증분). 굴절률 지도가 곧 단백질 농도 · 건조 질량 지도가 되는 이유다(12 · 15장).', source: 'Barer, Nature 1953 외', asOf: '1953', level: 'peer' },
      { value: '1969', label: '에밀 울프가 홀로그램 데이터로 반투명한 물체의 3차원 구조를 되찾는 이론(회절 단층 촬영)을 낸 해. 세포에서 실험으로 보인 것은 2000년대다(14장).', source: 'Wolf, Optics Communications 1969', asOf: '1969', level: 'peer' },
      { value: '113', unit: '억원', label: '토모큐브의 2025년 매출(전년 대비 +90%), 매출총이익률 65.8%, 해외 비중 75.9%. 2025년 4분기에 처음 분기 영업 흑자(21장).', source: '토모큐브 2026년 주주서한', asOf: '2026-03', level: 'press' },
      { value: '약 120', unit: '억 달러', label: '2025년 세계 현미경 시장(전자현미경 포함) 추정. 정의에 따라 약 88억~120억 달러(20장).', source: 'Grand View Research · MarketsandMarkets', asOf: '2025', level: 'press' },
    ],
  },
  {
    id: 'christianity',
    shelf: '종교',
    title: '그리스도교의 역사와 분파',
    subtitle: '예수의 첫 공동체에서 가톨릭·정교회·개신교와 한국 교회까지',
    lede:
      '한국에서 기독교와 천주교를 따로 부를 때, 두 말은 각각 무엇을 가리키나. 예수 운동과 로마 제국의 공의회에서 시작해 동방 교회들의 분화, 로마와 콘스탄티노폴리스의 결별, 유럽의 종교개혁을 시간순으로 따라간다. 마지막에는 가톨릭, 정교회, 개신교의 권위와 예배를 비교하고, 각 전통이 한국에 들어온 길을 살핀다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '공통의 뿌리', blurb: '그리스도교의 큰 지도, 예수 운동, 로마 제국과 신경' },
      { id: 'p2', label: 'II', title: '동방과 서방의 갈림길', blurb: '에페소와 칼케돈, 동서 교회의 분열, 오늘의 정교회' },
      { id: 'p3', label: 'III', title: '서방의 종교개혁', blurb: '중세 교회에서 루터교·개혁교회·장로교·재세례파·성공회로' },
      { id: 'p4', label: 'IV', title: '개혁 이후와 세계 교회', blurb: '가톨릭 개혁, 침례교·복음주의·오순절, 세계 선교와 일치 운동' },
      { id: 'p5', label: 'V', title: '한국과 오늘의 교회', blurb: '조선 천주교, 번역과 개신교 선교, 가톨릭·정교회·개신교 비교' },
      { id: 'ap', label: '부록', title: '찾아보기', blurb: '분파 비교표, 역사 연표, 용어집, 확인할 것들' },
    ],
    keyNumbersTitle: '역사를 가른 네 해',
    keyNumbers: [
      { value: '325년', label: '니케아 공의회가 성부와 성자의 관계를 논의했다.', source: '가톨릭·정교회 니케아 기념 공동 선언', asOf: '2025-11', level: 'official' },
      { value: '1054년', label: '로마 사절단과 콘스탄티노폴리스 측의 파문이 오랜 동서 분열의 상징이 됐다.', source: '가톨릭·정교회 공동 선언', asOf: '1965-12', level: 'official' },
      { value: '1534년', label: '잉글랜드 수장령이 왕과 로마의 교회 관할 문제를 법으로 정리했다.', source: '영국 의회 수장령 사료', asOf: '1534', level: 'official' },
      { value: '1784년', label: '이승훈이 베이징에서 세례를 받은 뒤 조선에서 초기 천주교 공동체가 형성됐다.', source: '한국학중앙연구원 한국민족문화대백과사전', asOf: '2026-12', level: 'official' },
    ],
    stackTitle: '분파를 역순으로 따라가기',
    stack: [
      { layer: '한국', who: '조선 천주교와 개항기 개신교, 서로 다른 전래의 길', to: 'korea-catholic' },
      { layer: '개혁 이후', who: '가톨릭 개혁, 침례교, 복음주의, 오순절 운동', to: 'protestant-diversity' },
      { layer: '서방 종교개혁', who: '루터교·개혁교회·장로교·재세례파·성공회', to: 'luther' },
      { layer: '동서의 분열', who: '로마의 가톨릭과 비잔티움 전통의 정교회', to: 'east-west' },
      { layer: '고대의 동방 교회들', who: '아시리아 동방교회와 오리엔트 정교회가 형성된 배경', to: 'ancient-eastern-churches' },
      { layer: '공통의 뿌리', who: '유대 사회의 예수 운동과 초기 교회', to: 'origins' },
    ],
    thread: {
      title: '누가 함께 성찬에 참여할 수 있는가',
      text:
        '초기 공동체에서 누가 같은 식탁에 앉을 수 있는지 묻고, 공의회에서 무엇을 공동의 신앙으로 고백했는지 살핀다. 동서 분열과 종교개혁을 지나며 성찬을 집례하는 이의 권한, 빵과 포도주의 의미, 참여 기준이 어떻게 달라졌는지 따라간다. 마지막 장에서 권위·세례·성찬을 같은 표에 놓고 비교한다.',
    },
  },
  {
    id: 'islam',
    shelf: '종교',
    title: '이슬람교의 역사',
    subtitle: '메카의 첫 공동체에서 여러 대륙의 무슬림 사회까지',
    lede:
      '무함마드가 메카에서 선포한 신앙은 어떻게 인도네시아의 항구와 말리의 학문 도시에서도 뿌리내렸나. 히즈라와 꾸란, 초기 승계와 수니파·시아파·이바디파의 형성, 칼리파 왕조와 오스만·사파비·무굴의 통치, 식민 시대와 국민국가를 차례로 살핀다. 바그다드의 신학 논쟁, 알안달루스의 오랜 변화, 벵골의 농업 개척이 종교의 확산과 맞물린 과정, 오스만 해체를 각각 한 장으로 읽는다. 마지막에는 오늘의 종파·법학파·수피 전통을 비교하고, 한국의 무슬림 공동체가 형성된 길을 돌아본다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-12',
    parts: [
      { id: 'p1', label: 'I', title: '아라비아의 첫 공동체', blurb: '큰 지도, 무함마드의 선포, 히즈라와 꾸란' },
      { id: 'p2', label: 'II', title: '초기 칼리파와 이슬람의 제도', blurb: '승계와 카르발라, 우마이야·아바스, 법학과 미흐나' },
      { id: 'p3', label: 'III', title: '여러 중심과 확산의 길', blurb: '코르도바·카이로·바그다드, 알안달루스, 아프리카 교역과 인도양, 벵골' },
      { id: 'p4', label: 'IV', title: '제국에서 국민국가로', blurb: '오스만·사파비·무굴, 식민 압력과 개혁, 탄지마트에서 칼리파제 폐지까지' },
      { id: 'p5', label: 'V', title: '오늘의 이슬람을 읽는 법', blurb: '수니파·시아파·이바디파, 한국의 무슬림, 권위와 신앙의 비교' },
      { id: 'ap', label: '부록', title: '찾아보기', blurb: '분파와 법학파 비교표, 연표, 용어집, 확인할 것들' },
    ],
    keyNumbersTitle: '이슬람사의 주요 분기점',
    keyNumbers: [
      { value: '622년', label: '무함마드와 초기 무슬림이 메디나로 옮긴 히즈라. 이슬람력은 그해를 기원으로 삼았다.', source: 'OpenStax 세계사', asOf: '2026-12', level: 'reference' },
      { value: '680년', label: '카르발라에서 무함마드의 외손자 후사인이 죽었다. 시아파 신앙의 중요한 기억이 됐다.', source: 'OpenStax 세계사 · Encyclopaedia Iranica', asOf: '2026-12', level: 'reference' },
      { value: '1258년', label: '몽골군이 바그다드를 함락하고 바그다드의 아바스 칼리파 정권이 무너졌다.', source: '메트로폴리탄 미술관 아바스 왕조 해설', asOf: '2026-12', level: 'reference' },
      { value: '1924년', label: '튀르키예 대국민의회가 오스만 칼리파제를 폐지했다.', source: '튀르키예 대국민의회 기록', asOf: '1924-03', level: 'official' },
    ],
    stackTitle: '역사의 흐름',
    stack: [
      { layer: '메카·메디나', who: '무함마드의 선포, 히즈라, 새 공동체와 꾸란의 전승', to: 'medina-and-quran' },
      { layer: '승계와 분파', who: '초기 칼리파, 알리 가문의 권위, 카르발라와 시아파', to: 'succession' },
      { layer: '여러 통치 중심', who: '다마스쿠스와 바그다드를 지나 코르도바·카이로로', to: 'regional-centers' },
      { layer: '교역과 확산', who: '중앙아시아의 도시와 인도양의 항구, 수마트라와 말라카', to: 'asia' },
      { layer: '제국과 국민국가', who: '오스만·사파비·무굴과 식민 통치 이후의 여러 국가', to: 'modern-states' },
      { layer: '오늘의 무슬림', who: '종파와 법학파, 수피 전통, 공동체별 차이', to: 'comparison' },
    ],
    thread: {
      title: '누가 이끌고, 누가 해석하는가',
      text:
        '메디나에서 누가 공동체의 약속을 정했는지부터 묻는다. 무함마드 이후에는 칼리파와 이맘의 권위, 아바스 이후에는 술탄과 학자의 관계를 살핀다. 교역로와 항구에서는 상인과 지역 공동체의 역할이 더해진다. 마지막 장에서 통치·신앙 해석·공동체의 실천을 같은 질문 아래 비교한다.',
    },
  },
  {
    id: 'carbon',
    shelf: '광물과 금속',
    z: 6,
    sym: 'C',
    title: '탄소(C)',
    subtitle: '흑연과 다이아몬드, 광석 한 톤에서 두 산업까지',
    lede:
      '원자번호 6번인 탄소는 층으로 배열되면 흑연, 사방으로 연결되면 다이아몬드가 된다. 흑연 광산은 플레이크를 지키면서 탄소를 뽑고, 음극재 공장은 그 가루의 모양과 순도, 표면을 다듬는다. 다이아몬드 광산은 맨틀에서 올라온 결정을 부수지 않고 건져 크기와 품질에 따라 나눈다. 같은 원소에서 출발해도 천연 흑연과 인조흑연, 공업용 입자와 보석용 원석은 각기 다른 제품과 시장이다. 원광 1톤을 두 경로에 놓고 채굴부터 판매까지 따라간다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-13',
    parts: [
      { id: 'p1', label: 'I', title: '하나의 원소, 두 결정', blurb: '탄소의 원자 배열과 흑연·다이아몬드의 성질' },
      { id: 'p2', label: 'II', title: '지질과 탐사', blurb: '변성암 속 흑연과 맨틀의 다이아몬드, 시추와 벌크 샘플' },
      { id: 'p3', label: 'III', title: '채굴·선광·합성', blurb: '플레이크를 지키는 선광과 원석 회수, 정제·흑연화·HPHT·CVD' },
      { id: 'p4', label: 'IV', title: '제품과 용도', blurb: '배터리 음극, 전기로 전극, 공업용 공구와 보석 감정' },
      { id: 'p5', label: 'V', title: '시장과 공급망', blurb: '세계 통계·한국·환경과 재활용, 원광 1톤의 계산서' },
      { id: 'ap', label: '부록', title: '찾아보기', blurb: '광물·소재 용어, 연표, 통계의 분모, 확인할 것들' },
    ],
    keyNumbersTitle: '두 광물 시장을 읽는 숫자',
    keyNumbers: [
      { value: '약 180만', unit: '톤', label: '세계 천연 흑연 광산 생산량 추정. 인조흑연과 음극재 가공량은 별개다.', source: 'USGS 광물통계 2026년판', asOf: '2025', level: 'official' },
      { value: '약 94', unit: '%', label: '배터리급 흑연 공급에서 중국의 비중. 광산 점유율과 분모가 다르다.', source: 'IEA 핵심광물 전망 2026년판', asOf: '2025', level: 'official' },
      { value: '약 9,882만', unit: 'ct', label: '세계 천연 다이아몬드 원석 생산 신고량. 보석으로 연마하기 전의 값이다.', source: '킴벌리 프로세스 세계 연간 통계', asOf: '2025', level: 'official' },
      { value: '150억 초과', unit: 'ct', label: '세계 합성 공업용 다이아몬드 제조량의 추정치. 입자와 분말 등을 포함한다.', source: 'USGS 광물통계 2026년판', asOf: '2025', level: 'official' },
    ],
    stackTitle: '두 공급망 지도',
    stack: [
      { layer: '결정 구조', who: '층상 흑연과 입체 격자의 다이아몬드', to: 'element' },
      { layer: '흑연 광석', who: '변성암과 세맥, 플레이크를 살리는 선광', to: 'graphite-mining' },
      { layer: '다이아몬드 광석', who: '맨틀과 킴벌라이트, 체와 밀도·X선 선별', to: 'diamond-mining' },
      { layer: '흑연 제품', who: '구형화·정제와 인조흑연, 음극재와 전기로 전극', to: 'battery-anodes' },
      { layer: '다이아몬드 제품', who: 'HPHT·CVD, 절삭 입자와 방열판, 보석 연마', to: 'industrial-diamond' },
      { layer: '제품과 공급망 비교', who: '같은 원광 1톤에서 상품이 되는 양과 단위', to: 'ledger' },
    ],
    thread: {
      title: '원광 1톤의 계산서',
      text:
        '설명용으로 흑연 원광 1톤과 다이아몬드 원광 1톤을 놓는다. 흑연은 탄소 품위와 선광·구형화·정제 수율을 기록하고, 다이아몬드는 캐럿 품위와 공장 회수·보석 후보·연마 수율을 기록한다. 마지막 장에서 수율을 바꿔 비교하고, 광산에서 판매 가치로 넘어갈 때 필요한 자료를 살핀다.',
    },
  },
  {
    id: 'neuroscience',
    shelf: '의학과 생명과학',
    title: '신경과학',
    subtitle: '뉴런의 전압에서 기억과 수면, 뇌의 노화까지',
    lede: '처음에는 주스를 받았을 때 반응하던 뉴런이 왜 나중에는 주문 알림에 먼저 반응할까. 하루 뒤에도 그 가게가 생각나고 수십 년 뒤에도 그날을 기억하려면 무엇이 남아야 할까. 세포에서 시작해 행동과 질병, 뇌를 읽는 기술로 이어지는 실험을 따라간다.',
    status: '전 장 초고 완성 · 다듬는 중',
    started: '2026-12-13',
    parts: [
      { id: 'p1', label: 'I', title: '뉴런의 전기', blurb: '뇌 지도에서 출발해 가지돌기, 막전위, 발화와 소포 방출까지' },
      { id: 'p2', label: 'II', title: '신경화학과 감각', blurb: '수용체와 역행 신호, 소리와 빛, 미각과 통증' },
      { id: 'p3', label: 'III', title: '움직임과 선택', blurb: '기저핵과 소뇌, 보상예측오차, 습관, 자율신경과 마취' },
      { id: 'p4', label: 'IV', title: '기억의 회로와 분자', blurb: 'H.M.과 해마에서 장기강화, 장기저하, 단백질 교체까지' },
      { id: 'p5', label: 'V', title: '회상과 수면, 의식', blurb: '기억의 갱신, 생체시계의 온도 보상, 기면증과 뇌파' },
      { id: 'p6', label: 'VI', title: '뇌를 읽고 기능을 지키는 일', blurb: '꿈과 발화 해독, 신경 보철, 노화와 치매, 연결도와 기억 보존' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '수용체 대조표, 실험 연표, 용어와 열린 질문' },
    ],
    keyNumbersTitle: '실험에서 나온 네 숫자',
    keyNumbers: [
      { value: '24.18', unit: '시간', label: '조명을 엄격히 통제해 추정한 사람의 평균 내인성 주기', source: 'Czeisler 외, Science', asOf: '1999-06', level: 'peer' },
      { value: '60 / 241', unit: '명', label: '지시에 행동 반응이 없던 집단에서 과제 관련 뇌 반응을 보인 참여자', source: 'Bodien 외, NEJM', asOf: '2024-08', level: 'peer' },
      { value: '10.2', unit: '초', label: '촉각을 돌려준 로봇 팔 과제의 수행 시간 중앙값. 비교 조건은 20.9초였다.', source: 'Flesher 외, Science', asOf: '2021-05', level: 'peer' },
      { value: '139,255', unit: '개', label: '성체 암컷 초파리 한 개체의 뇌 연결도에서 재구성한 뉴런 수', source: 'Dorkenwald 외, Nature', asOf: '2024-10', level: 'peer' },
    ],
    stackTitle: '질문으로 찾아 읽기',
    stack: [
      { layer: '막전위', who: '몇 개의 이온이 움직여야 전압이 달라질까', to: 'voltage' },
      { layer: '도파민', who: '나오지 않은 주스에도 왜 뉴런이 반응할까', to: 'reward' },
      { layer: '기억', who: '단백질이 바뀌는데 기억은 어떻게 남을까', to: 'persistence' },
      { layer: '수면', who: '왜 온도가 올라가도 생체시계는 하루에 가까울까', to: 'clock' },
      { layer: '신경 보철', who: '로봇 손에 촉각을 돌려주면 무엇이 달라질까', to: 'implants' },
      { layer: '노화', who: '치매 치료제의 효과를 어떻게 비교해야 할까', to: 'alzheimers' },
      { layer: '기억 보존', who: '신경 연결도를 복사하면 경험도 따라올까', to: 'connectome' },
    ],
    thread: {
      title: '종소리와 주스 한 모금',
      text: '카페의 주문 알림을 듣고 손을 뻗어 컵을 쥔다. 뜻밖의 신맛을 배우고, 다음 날 같은 소리에 어제를 떠올린다. 이 장면에서 듣기, 기대하기, 움직이기, 기억하기가 따로 달라지는 경우를 찾아 각 기능에 필요한 회로를 좁혀 간다.',
    },
  },
  {
    id: 'longevity',
    shelf: '불로장생',
    title: '불로장생',
    subtitle: '늙지 않고 죽지 않으려는 모든 갈래의 지도',
    lede:
      '사람의 사망 위험은 어른이 된 뒤 8년마다 두 배가 된다. 이 규칙 하나가 지난 200년 동안 기대수명이 두 배로 늘어도 최고 기록은 122세에서 멈춘 이유를 설명한다. 병을 하나씩 고치는 의학은 곡선을 오른쪽으로 밀 뿐, 곡선의 기울기를 바꾸지 못한다. 불로장생을 노리는 사람들은 그 기울기 자체를 겨눈다. 열량 제한과 라파마이신으로 노화를 늦추고, 노화세포를 지우고, 야마나카 인자로 세포의 나이를 되돌리고, 낡은 장기를 돼지 신장과 티타늄 심장으로 바꾸고, 그래도 안 되면 몸을 얼리거나 뇌를 지도로 옮기려 한다. 이 책은 그 갈래들을 한 장의 지도로 그리고, 갈래마다 어디까지 증거가 있고 누가 돈을 걸었는지 따라간다. 세포 재프로그래밍 · 텔로미어 · 사이보그 · 노화 방지 약물은 이 책 뒤에 따로 깊게 판다.',
    status: '전 장 초고 · 다듬는 중',
    started: '2026-12-13',
    parts: [
      { id: 'p1', label: 'I', title: '노화라는 문제', blurb: '수명의 숫자, 노화의 12가지 특징, 왜 늙는가' },
      { id: 'p2', label: 'II', title: '늦추기', blurb: '열량 제한과 대사, 장수 약물, 노화세포' },
      { id: 'p3', label: 'III', title: '되돌리기와 갈아 끼우기', blurb: '세포 재프로그래밍, 텔로미어, 젊은 피, 장기 교체, 유전자' },
      { id: 'p4', label: 'IV', title: '몸을 넘어서', blurb: '사이보그, 냉동 보존, 마음 업로딩' },
      { id: 'p5', label: 'V', title: '재고, 증명하고, 돈을 걸다', blurb: '노화 시계, 규제와 임상, 기업, 지금 할 수 있는 것, 한국' },
      { id: 'ap', label: '부록', title: '연구 장부', blurb: '수명 수학, 연표, 용어, 확인할 것들' },
    ],
    stackTitle: '불로장생의 갈래',
    stack: [
      { layer: '몸을 넘어서', who: '인공 장기 · 뇌-컴퓨터 접속, 냉동 보존(알코어), 커넥톰 · 마음 업로딩(넥톰)', to: 'cyborg' },
      { layer: '갈아 끼우기', who: '줄기세포 · 오가노이드, 돼지 신장 이종이식, 완전 인공 심장', to: 'replacement' },
      { layer: '되돌리기', who: '부분 재프로그래밍(알토스 · 레트로 · 뉴리밋 · 라이프 바이오), 텔로미어, 젊은 피', to: 'reprogramming' },
      { layer: '늦추기', who: '열량 제한 · mTOR · AMPK, 라파마이신 · 메트포르민, 세놀리틱스', to: 'drugs' },
      { layer: '재기', who: '노화 시계 · 사망률 곡선 · 임상 지표, 규제(FDA · ICD-11)', to: 'clocks' },
    ],
    thread: {
      title: '서른 살의 남은 해',
      text:
        '"지금 서른 살인 사람은 몇 년을 더 살고, 각 갈래가 성공하면 그 숫자가 어떻게 바뀌나?" 이 질문 하나를 장마다 들고 다닌다. 어른의 사망 위험이 8년마다 두 배가 되는 곰페르츠-메이컴 모형을 한국의 2024년 기대수명(83.7년)에 맞춰 놓고, 장마다 손잡이 하나를 돌린다. 암을 없애면 몇 년, 노화 속도를 2.5% 늦추면 몇 년, 예순에 생물학적 나이를 10년 되돌리면 몇 년, 서른에 노화를 완전히 멈추면 몇 년인지. 21장에서 모든 손잡이를 한 표로 모은다.',
    },
    keyNumbers: [
      { value: '8', unit: '년', label: '어른의 사망 위험이 두 배가 되는 간격(곰페르츠 법칙). 서른 살의 한 해 사망 위험은 약 0.07%, 여든 살은 약 3.3%다(2장, 이 책의 모형).', source: '위키백과 「Gompertz–Makeham law of mortality」', asOf: '2026', level: 'peer' },
      { value: '122', unit: '세', label: '검증된 최고 수명(잔 칼망, 1875~1997). 기대수명이 오르는 동안에도 이 기록은 30년 가까이 깨지지 않았다(2장).', source: '위키백과 「Jeanne Calment」', asOf: '2026', level: 'peer' },
      { value: '83.7', unit: '년', label: '2024년 한국 출생아의 기대수명(역대 최고). 유병 기간을 뺀 건강수명은 그보다 약 17~18년 짧다(1 · 20장).', source: '국가데이터처 2024년 생명표', asOf: '2025-12', level: 'official' },
      { value: '2026', label: '부분 재프로그래밍이 처음 사람에게 들어간 해. 라이프 바이오사이언스가 6월 녹내장 · 시신경병증 환자에게 ER-100을 투여했다(8장).', source: '회사 발표 · Longevity.Technology', asOf: '2026-06', level: 'press' },
    ],
  },
];

export const levelText: Record<KeyNumber['level'], string> = {
  peer: '동료심사 논문',
  preprint: '프리프린트',
  press: '회사 발표',
  official: '공식 문서',
  reference: '기관 해설',
};

export function getBook(id: string) {
  const b = books.find((x) => x.id === id);
  if (!b) throw new Error(`unknown book ${id}`);
  return b;
}
