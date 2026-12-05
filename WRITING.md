# 리서치 서가 — 집필 규칙

산업 하나를 책 한 권으로 정리한다. 이 파일은 사람과 Claude가 같이 쓰는 규칙이다. 새 장을 쓰거나 고치기 전에 읽는다.

사이트: https://loong-kid.github.io/industry-books/

## 1. 구조

```
src/data/books.ts                    책 목록, 부(part) 구성, 표지의 핵심 숫자 카드
src/content/books/<책>/<slug>.mdx    장 하나 = 파일 하나
src/components/                      본문에서 쓰는 상자·배지·퀴즈·연표
src/components/sims/                 계산기(시뮬레이터)
```

새 책 추가: `books.ts` 에 항목을 넣고 `src/content/books/<새 책 id>/` 폴더를 만든다.

## 2. 장의 틀

frontmatter:

```yaml
title: "장 제목"
part: p1                 # books.ts 의 parts[].id
order: 6                 # 장 번호. 부록은 101부터, label 로 A·B… 표시
question: "장을 여는 질문"
goals: ["이 장에서 배우는 것", "…"]
status: outline          # outline(골격) → draft(초고) → review(검토 중) → done(완성)
updated: 2026-12-06      # 마지막으로 손본 날
asOf: 2026-12-01         # 본문 숫자의 기준일 (숫자가 있으면 필수)
```

본문 순서:

1. 도입 — 질문에서 출발해 왜 이 장이 필요한지 2~3문단
2. 본문 절 (`##`) — 절 제목은 짧은 명사구나 질문
3. 상자들 — 해당 절 바로 뒤에
4. `<Box kind="summary">` 핵심 정리 — 번호 목록 5~7개
5. 확인 퀴즈 (선택) — `<Quiz>` 2~4개
6. 출처 — 각주 `[^1]` 로 달면 맨 아래에 자동으로 모인다

## 3. 숫자와 출처 규칙 (가장 중요)

- **숫자에는 반드시 출처와 기준일.** 각주로 단다. 예: `Willow는 105큐비트다.[^willow]` → `[^willow]: Google Quantum AI, Nature (2024-12-09). https://…`
- **근거 등급을 붙인다.** 성과·주장에는 `<Claim level="…" />`:
  - `peer` 동료심사 논문 · `preprint` 프리프린트 · `press` 회사 발표 · `official` 정부·표준 문서 · `disputed` 반박이 나온 주장
- 회사 발표만 있는 성과를 "달성했다"고 쓰지 않는다. "발표했다"고 쓴다.
- 확인하지 못한 것은 `<Box kind="check">` 에 넣고, 부록 D(확인할 것들)에도 한 줄 추가한다. 확인하면 둘 다 지운다.
- 원문을 직접 읽지 않은 숫자는 2차 출처라고 밝힌다.

## 4. 상자

| kind | 이름 | 쓰는 곳 |
|---|---|---|
| `qday` | Q-Day 계산서 | 책 전체 사례에 이 장이 보태는 칸 (양자컴퓨터 책) |
| `money` | 돈의 흐름 | 내용이 매출·비용·기업과 이어지는 지점 |
| `check` | 확인 필요 | 아직 검증하지 못한 주장·숫자 |
| `note` | 짚고 가기 | 흔한 오해, 보충 설명 |
| `summary` | 핵심 정리 | 장 끝 |

책마다 관통 사례를 하나 정한다. 양자컴퓨터 책은 "RSA-2048을 깨는 기계의 계산서"다.

## 5. 문체

- 평서문 "~다"체. 메모체("~임")는 쓰지 않는다.
- 용어는 처음 나올 때 `<Term en="Decoherence" tip="한 줄 풀이">결어긋남</Term>` 으로, 부록 용어집에도 추가.
- 비유는 쓰되, 비유가 틀리는 지점을 같이 적는다.
- 이모지 금지. 아이콘이 필요하면 SVG.
- 수식은 `$…$`(인라인), `$$…$$`(블록). MDX 안이라 중괄호가 든 수식이 깨지면 `\lbrace` 등으로 바꾼다.

## 6. 계산기

`src/components/sims/` 에 `.astro` 하나로 만든다(예: `QecOverhead.astro`). 형식: 제목 → 입력 슬라이더 → 출력 칸 → "해볼 것" 번호 목록 → 가정 문구("교육용 근사 모델: …"). 만든 뒤 `src/pages/[book]/[...slug].astro` 의 `components` 에 등록한다. 장마다 넣지 말고 숫자 감각이 필요한 곳에만 넣는다.

## 7. 배포

`main` 에 push하면 GitHub Actions가 빌드해 Pages에 올린다(1~2분). 로컬 확인은 `npm run dev`.
