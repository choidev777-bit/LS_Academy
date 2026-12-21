---
name: LS ACE Academy Design System
brand: LS ACE 아카데미 (LS그룹 K-디지털 트레이닝)
version: 1.0.0
base_template: ./hero-variant
shadcn_style: nova
shadcn_base: base
default_mode: dark
supports_light_mode: true
colors:
  dark:
    canvas: "#010101"
    hero_canvas: "#000000"
    surface_1: "#0B0C10"
    surface_2: "#121318"
    surface_3: "#1A1B21"
    ink: "#FFFFFF"
    ink_secondary: "#9FC7FF"
    ink_muted: "#A6A9B2"
    ink_subtle: "#6C6F78"
    primary: "#2C4CFD"
    primary_deep: "#0B43A2"
    primary_soft: "#6F8BFF"
    border_hairline: "rgba(255, 255, 255, 0.10)"
    border_surface: "#1F2027"
    success: "#00D294"
    warning: "#E3A044"
    destructive: "#D47D67"
  light:
    canvas: "#FFFFFF"
    surface_1: "#F6F9FF"
    surface_2: "#F0F5FC"
    surface_3: "#EAF2FF"
    ink: "#101F41"
    ink_secondary: "#405579"
    ink_muted: "#546582"
    primary: "#194CC1"
    primary_cta: "#2C4CFD"
    border_hairline: "#D8E1F0"
    border_strong: "#BCCBE1"
    success: "#2151C6"
    warning: "#D76842"
    destructive: "#AC4025"
typography:
  display: '"Inter Tight", "Pretendard Variable", Pretendard, system-ui, sans-serif'
  body: '"Pretendard Variable", Pretendard, "Inter Tight", "Geist", system-ui, sans-serif'
  mono: '"Geist Mono", "JetBrains Mono", ui-monospace, monospace'
rounded:
  xs: "3px"
  sm: "4px"
  md: "5px"
  lg: "10px"
  xl: "16px"
  2xl: "24px"
  pill: "9999px"
layout:
  max_width: "1710px"
  rail: { mobile: "16px", tablet: "24px", desktop: "48px" }
  pad: { mobile: "20px", tablet: "32px", desktop: "40px" }
  nav_height: { mobile: "52px", desktop: "60px", compact_mobile: "44px", compact_desktop: "48px" }
  nav_collapse_breakpoint: "1280px"
---

# LS ACE 아카데미 디자인 시스템 (`DESIGN.md`)

> **목적**: LS그룹이 주도하는 K-디지털 트레이닝(KDT) 과정 **LS ACE 아카데미** 공식 웹사이트의 시각 언어, 토큰, 레이아웃, 컴포넌트 규격 및 페이지별 템플릿 매핑 기준을 정의합니다.
>
> **기반 자산**:
> - 디자인 템플릿: [`hero-variant`](./hero-variant) (Swarm AI 기반 반응형 히어로 + 아키텍처 레일 그리드 + 다크/라이트 듀얼 테마)
> - 페이지·콘텐츠 기준: [`docs/LS_ACE_아카데미_웹사이트_페이지별_구성_및_문구.md`](./docs/LS_ACE_아카데미_웹사이트_페이지별_구성_및_문구.md)
> - UI 컴포넌트 프레임워크: **shadcn/ui** (`--base base --preset nova` 기준, [`.agents/skills/shadcn/SKILL.md`](./.agents/skills/shadcn/SKILL.md) 준수)

---

## 1. 브랜드 디자인 원칙 (Brand & Design Direction)

LS ACE 아카데미는 **전선·전력·에너지·소재·산업 자동화**를 이끄는 LS그룹의 제조 현장 데이터와 **생성형 AI·데이터 엔지니어링**을 결합하는 실무 교육 브랜드입니다.

1. **Industrial Precision × Electric Intelligence**:
   - `hero-variant`의 **꼬인 전선(Cable)이 AI 신경망 노드로 펼쳐지는 3D 입자 히어로**는 LS그룹의 산업 인프라(전선·전력)와 AI 전환(AX)을 상징하는 핵심 비주얼로 **홈 화면 최상단에 원형 그대로 유지**합니다.
2. **Architectural Rail & Hairline Grid**:
   - 과도한 드롭 섀도우 대신 좌우 수직 레일(`.rails`), `1px` 헤어라인 경계선, 48px 사선 해칭 구분선(`.gutter`)으로 정밀한 엔지니어링 도면 같은 구조를 유지합니다.
3. **Dual-Mode Clarity (Dark Default + Light Support)**:
   - 기본값은 몰입감 있는 **Deep Obsidian Dark (`#010101`)**이며, 행정 안내·긴 표·문서 가독성을 위해 템플릿에 내장된 **Cobalt Paper Light (`#FFFFFF` / `#101F41`)** 토글을 전 페이지에서 동일하게 지원합니다.
4. **Trust & Transparency for KDT Applicants**:
   - 국비지원(KDT) 지원자가 가장 민감하게 확인하는 **교육 장소(성수/안성 LS미래원), 모집 상태, 선발 절차, 확정 전 안내 사항**은 시각적 위계가 명확한 Callout(`Alert`)과 상태 배지(`Badge`)로 구분합니다.

---

## 2. 컬러 시스템 (Color Tokens)

### 2.1 브랜드 및 시맨틱 팔레트

| 역할 (Role) | Dark Mode (Default) | Light Mode (`data-mode="light"`) | shadcn CSS 변수 | 주요 용도 |
| --- | --- | --- | --- | --- |
| **Page Canvas** | `#010101` (Hero `#000000`) | `#FFFFFF` | `--background` | 페이지 기본 배경 |
| **Surface Elevated 1** | `#0B0C10` | `#F6F9FF` | `--card` | 기본 카드, 테이블 헤더, 구분 영역 |
| **Surface Elevated 2** | `#121318` | `#F0F5FC` | `--muted` | 대시보드 프레임, 차트·코드 패널, 소프트 밴드 |
| **Surface Interactive** | `#1A1B21` | `#EAF2FF` | `--accent` | 호버 배경, 활성 탭, 하이라이트 콜아웃 |
| **Primary Ink** | `#FFFFFF` | `#101F41` (`--night-ink`) | `--foreground` | 헤드라인, 주요 본문, 강조 수치 |
| **Secondary Ink** | `#9FC7FF` | `#405579` (`--copy`) | `--secondary-foreground` | 히어로/섹션 리드 카피, 서브 헤딩 |
| **Muted Ink** | `#A6A9B2` / `rgba(255,255,255,0.60)` | `#546582` (`--secondary-copy`) | `--muted-foreground` | 카드 설명문, 메타 정보, 푸터 링크 |
| **Subtle Ink** | `#6C6F78` / `rgba(255,255,255,0.40)` | `#7A8CA8` | `--subtle-foreground` | 캡션, 비활성 텍스트, 플레이스홀더 |
| **Brand Primary (CTA)** | `#2C4CFD` | `#2C4CFD` (텍스트/링크 `#194CC1`) | `--primary` | 메인 CTA 버튼, 활성 네비게이션/인디케이터 |
| **Brand Deep Blue** | `#0B43A2` | `#194CC1` | `--brand-deep` | 섹션 태그 배지, 히어로 하단 그라데이션, 공지 태그 |
| **Brand Glow / Index** | `#6F8BFF` | `#194CC1` | `--brand-soft` | 넘버링 인덱스(`01 ·`), 연결 도트, 포커스 보조 |
| **Hairline Border** | `rgba(255, 255, 255, 0.10)` | `#D8E1F0` (`--line-light`) | `--border` | 레일선, 섹션 경계, 그리드 `gap-px` 구분선 |
| **Surface Border** | `#1F2027` | `#C5D4EC` | `--input` | 카드 외곽선, 입력 필드, 테마 토글 버튼 |
| **Focus Ring** | `#7299FF` | `#194CC1` | `--ring` | 키보드 포커스 아웃라인 (`2px solid`, `offset 3px`) |
| **Status: Open / Live** | `#00D294` | `#2151C6` | `--status-open` | 접수 중 상태, 정상 운영 인디케이터 |
| **Status: Notice / Prep** | `#E3A044` | `#D76842` | `--status-notice` | 필수 공지(장소 안내), 모집 준비 중 안내 |
| **Status: Closed / Error** | `#D47D67` (bg `#2A110B`) | `#AC4025` (bg `#FFECE8`) | `--destructive` | 접수 마감, 필수 입력 오류 |

### 2.2 차트 및 데이터 시각화 팔레트 (커리큘럼 560시간·프로젝트 비중용)

| 토큰 | Dark Mode | Light Mode | 커리큘럼 영역 매핑 예시 |
| --- | --- | --- | --- |
| `--chart-1` | `#2C4CFD` | `#194CC1` | 생성형 AI와 서비스 운영 (168h) / 메인 시리즈 |
| `--chart-2` | `#6F8BFF` | `#4668EF` | 제조 AI 팀 프로젝트 (176h) |
| `--chart-3` | `#9FC7FF` | `#87A9FF` | 제조 데이터 분석과 모델링 (88h) |
| `--chart-4` | `#0B43A2` | `#AAC7FF` | 제조업과 데이터 분석 기초 (84h) |
| `--chart-5` | `#00D294` | `#2151C6` | AI 서비스 UI/UX (24h) · 코칭/멘토링 (16h) |

### 2.3 shadcn/ui `globals.css` 토큰 매핑 규칙

- 템플릿의 기본 모드가 다크이므로, 앱 루트에서 다크를 기본(`:root` 또는 `.dark`)으로 두고 라이트 모드는 `html[data-mode="light"]`와 연동합니다.
- 색상은 **HEX / rgba 원형 값을 유지**하여 `hero-variant`의 WebGL 캔버스 그라데이션(`#0B43A2`)과 이질감이 생기지 않도록 합니다.
- Tailwind v4 `@theme inline` 블록에 모든 커스텀 토큰(`--color-brand-deep`, `--color-brand-soft`, `--color-status-open`, `--color-status-notice`)을 등록합니다.

---

## 3. 타이포그래피 (Typography)

### 3.1 폰트 패밀리 전략 (한·영 하이브리드)

`hero-variant`의 영문 디스플레이(`Inter Tight`)와 테크니컬 모노(`Geist Mono`) 정체성을 유지하면서, 한국어 KDT 본문 가독성을 확보하기 위해 **Pretendard Variable**을 결합합니다.

| 역할 | Font Stack | 적용 대상 |
| --- | --- | --- |
| **Display / Heading (`--font-display`)** | `"Inter Tight", "Pretendard Variable", Pretendard, system-ui, sans-serif` | 히어로 H1, 섹션 H2, 카드 H3, 브랜드 워드마크 |
| **Body / UI (`--font-sans`)** | `"Pretendard Variable", Pretendard, "Inter Tight", "Geist", system-ui, sans-serif` | 본문 문단, 표, 리스트, 버튼, 폼 입력 |
| **Mono / Technical (`--font-mono`)** | `"Geist Mono", ui-monospace, SFMono-Regular, monospace` | 섹션 태그 배지, 단계 번호(`01`~`06`), 훈련 시간(`560H`), 기수·일정 코드 |

> **한국어 조판 규칙**:
> - 한글 헤딩·본문에는 `word-break: keep-all`을 기본 적용하여 어절 중간 줄바꿈을 방지합니다.
> - 숫자·시간·일정(`560시간`, `09:00~18:00`, `2027.02.23`)에는 `font-variant-numeric: tabular-nums`를 적용합니다.

### 3.2 타입 스케일 (`type-*` 유틸리티)

Tailwind `cn()` 충돌을 방지하기 위해 `--text-*` 대신 `@utility type-*`로 정의합니다.

| 토큰 | 크기 (Desktop → Mobile) | 굵기 (Weight) | 행간 (Line Height) | 자간 (Tracking) | 용도 |
| --- | --- | --- | --- | --- | --- |
| `type-hero` | `clamp(38px, 4.5vw, 64px)` (템플릿 68/48/40px 기준, 한글 최적화) | `500` (Medium) | `1.12` | `-0.025em` | 홈 히어로 H1 |
| `type-h1` | `clamp(32px, 3.6vw, 52px)` | `500` | `1.12` | `-0.025em` | 서브페이지 상단 타이틀 |
| `type-h2` | `clamp(28px, 3vw, 44px)` | `500` | `1.15` | `-0.02em` | 주요 섹션 헤딩 (`About`, `Platform`, `Curriculum`) |
| `type-h3` | `22px ~ 24px` | `500` ~ `600` | `1.28` | `-0.015em` | 카드 제목, 프로젝트명, 서브 섹션 제목 |
| `type-lead` | `16px ~ 18px` | `400` | `1.6` | `-0.01em` | 히어로/섹션 리드 문단 (`#9FC7FF` / `#405579`) |
| `type-body` | `15px ~ 16px` | `400` | `1.65` | `-0.005em` | 일반 본문, 커리큘럼 설명, FAQ 답변 |
| `type-body-sm` | `14px` | `400` ~ `500` | `1.55` | `-0.005em` | 카드 보조 설명, 테이블 셀, 내비게이션 링크 |
| `type-mono-tag` | `12px ~ 13px` | `500` | `1.0` | `0.02em` (영문 `uppercase`) | 섹션 배지(`CURRICULUM`, `01 ·`), 공지 태그(`1기 모집`) |
| `type-caption` | `12px` | `400` | `1.45` | `0em` | 게시 전 확인 안내, 주석, 푸터 법인 정보 |

---

## 4. 레이아웃 & 반응형 그리드 (Layout & Responsive System)

`hero-variant`의 **아키텍처 레일 시스템**을 전 페이지에 동일하게 유지합니다.

### 4.1 브레이크포인트 및 레이아웃 변수

| 구간 | 뷰포트 폭 | `--rail` (외곽 레일) | `--pad` (내부 여백) | `--edge` (`rail + pad`) | `--nav-h` (기본 / Compact) |
| --- | --- | --- | --- | --- | --- |
| **Mobile** | `< 640px` | `16px` | `20px` | `36px` | `52px` / `44px` |
| **Tablet** | `640px ~ 1023px` | `24px` | `32px` | `56px` | `52px` / `44px` |
| **Desktop** | `>= 1024px` | `48px` | `40px` | `88px` | `60px` / `48px` |
| **Nav Collapse** | `< 1280px` | 상단 중앙 메뉴·우측 CTA 숨김 → 햄버거(`#mobile-menu`) 드로어 전환 | | | |

- **최대 컨테이너 폭**: `max-width: 1710px`, 중앙 정렬(`margin-inline: auto`).
- **수직 레일선 (`.rails`)**: `top: var(--nav-h)`부터 페이지 하단까지 `width: calc(min(100%, 1710px) - 2 * var(--rail))` 양옆에 `1px solid var(--border)` 고정 배치.
- **섹션 구분자 (`Divider`)**: 주요 섹션 사이에 `40px` 높이 컨테이너 + `35px` 사선 해칭(`.gutter`, `assets/patterns/gutter.svg`) + 상단 `1px` 헤어라인 배치.
- **Hairline Grid 패턴**: 카드 간 `gap-px bg-border` + 내부 셀 `bg-background`로 깔끔한 격자선 구현 (3열/2열 반응형).

### 4.2 홈 상단 히어로 반응형 유지 규격 (필수)

`hero-variant/hero.css`와 `index.html`, `cloth.js`의 반응형 구조를 그대로 계승합니다.

- **높이**: `min-height: 100svh`, 하단 정렬(`.frame { display: flex; align-items: end; }`).
- **상단 여백**: `padding: clamp(225px, 48vw, 290px) var(--pad) 48px` (`<= 1024px`에서 `padding-bottom: 40px`) — 상단 3D 입자 케이블 비주얼이 겹치지 않고 온전히 보이도록 보장.
- **캔버스 폴백**: WebGL 미지원 또는 로딩 전 정지 이미지 폴백 유지
  - Dark: `assets/cloth.webp` (Desktop) / `assets/cable-mobile.webp` (`< 700px`)
  - Light: `assets/cable-light.webp` (Desktop) / `assets/cable-light-mobile.webp` (`< 700px`) + `filter: url("#daylight")`
- **콘텐츠 블록 (`.content`)**: 최대 폭 `760px` (`<= 1024px` `512px`, `<= 640px` `100%`), `gap: 16px`
  1. **공지 배지 (`.announcement`)**: 예) `[1기 모집]` + `LS ACE 아카데미 1기 훈련생 모집 안내` + 화살표 → `/program`
  2. **H1 + 서브카피**: "제조업의 AI 전환을 현장에서 이끌 실무 인재를 양성합니다" + 과정 목적 요약
  3. **CTA 버튼 그룹 (`.actions`)**: Primary(`커리큘럼 보기` → `/curriculum`) + Secondary(`과정안내 보기` → `/program`)

---

## 5. 형태, 고도, 모션 (Shapes, Elevation & Motion)

### 5.1 라디우스 스케일 (Radius)

`hero-variant`의 날카롭고 정교한 기하학(`5px` 버튼/배지 중심)을 shadcn `nova` 스타일에 핀(Pin)합니다.

| 단계 | 값 | shadcn Tailwind 매핑 | 적용 대상 |
| --- | --- | --- | --- |
| `xs` | `3px` | `--radius-xs` | 공지 내부 태그(`.tag`) |
| `sm` | `4px` | `--radius-sm` | 섹션 상단 모노 배지(`bg-[#0b43a2]`) |
| `md` | `5px` | `--radius-md` / `--radius-lg` | Primary/Secondary CTA 버튼(`.cta`), 공지 배지, 인풋 |
| `lg` | `10px` | `--radius-xl` | 내부 카드, 네비게이션 아이템, 테마 토글(`6px~10px`) |
| `xl` | `16px` | `--radius-2xl` | 다이얼로그, 모달, 주요 콘텐츠 패널 |
| `2xl` | `24px` | `--radius-3xl` | 대형 쇼케이스/대시보드 프레임 |
| `pill` | `9999px` | `--radius-4xl` | 상태 배지(모집 중/마감), 필터 칩, 기술 태그 |

### 5.2 고도 및 보더 (Elevation)

- **기본 원칙**: Flat + `1px` Hairline. 일반 카드에는 드롭 섀도우를 쓰지 않습니다.
- **예외 (메탈릭 베젤 CTA 버튼 `.cta` / `.button05`)**:
  - `1.5px` 메탈릭 그라데이션 보더 + 상단 `inset 0 1px rgba(255,255,255,0.35)` + 하단 블루 글로우(`0 0.7em 1.5em -0.7em #1F35B1`)
- **오버레이 (`Popover`, `Dialog`, `Sheet`, 모바일 메뉴)**:
  - Dark: `0 0 0 1px #1F2027, 0 12px 32px rgba(0,0,0,0.45)`
  - Light: `0 0 0 1px #D8E1F0, 0 14px 20px rgba(20,48,94,0.08)`

### 5.3 모션 및 접근성

- **Easing**: Smooth Detent `cubic-bezier(0.32, 0.72, 0, 1)` (네비게이션 Compact 전환 `350ms`, 버튼 호버 텍스트/도트 쉐브론 슬라이드 `450ms`).
- **Press Feedback**: `.cta:active { transform: scale(0.955); }`
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)`에서 모든 트랜지션·키프레임 및 WebGL 자동 회전을 비활성화합니다.
- **Focus**: 키보드 탐색 시 `outline: 2px solid var(--ring); outline-offset: 3px;`를 항상 보장합니다.

---

## 6. 컴포넌트 규격 및 `hero-variant` + `shadcn/ui` 매핑

### 6.1 `hero-variant` 컴포넌트 선별 활용 전략

예시 템플릿 하단 컴포넌트 중 **LS ACE 아카데미 목적에 부합하는 것만 선별**하고, 보안 SaaS 전용 컴포넌트는 제외하거나 교육 도메인에 맞게 재구성합니다.

| `hero-variant` 컴포넌트 | 채택 여부 | LS ACE 아카데미 활용 목적 | 적용 페이지 |
| --- | --- | --- | --- |
| **Hero (`hero.css` + `cloth.js`)** | **필수 유지** | 전선→AI 신경망 비주얼 + 반응형 히어로 + 공지 배지 + 듀얼 CTA | 홈 (`/`) |
| **Navigation (`Navigation.jsx`)** | **채택 (수정)** | 고정 헤더, 스크롤 Compact 축소, 다크/라이트 토글, `1280px` 모바일 메뉴. 링크 4개(`커리큘럼`, `과정안내`, `취업지원`, `교육혜택`) + 우측 CTA(`1기 과정안내` / `지원하기`)로 단순화 | 전체 공통 |
| **Divider (`.gutter`)** | **채택** | 섹션 간 아키텍처 구분선 (`40px`, 사선 해칭 패턴) | 전체 공통 |
| **About 섹션 (2단 + 3열 Hairline Grid + `Globe` / `PipelineCard`)** | **채택 (재해석)** | LS의 역할(선도기업 ㈜LS / 대한상공회의소 / KIDIS 3열 그리드) + 제조 AI 교육 흐름 시각화 | 홈 (`/`) |
| **Platform 벤토 그리드 (`FeatureCard`)** | **채택** | 교육 방식 3대 원칙, 주요 과목 6개, 취업지원 3대 영역, 교육혜택 4대 프로그램 | 홈 (`/`), 취업지원 (`/career`), 교육혜택 (`/benefits`) |
| **Charts / Usage (`Charts.js`, `Usage.js`)** | **부분 채택 (재해석)** | 총 560시간 편성 비율(정규 364h · 프로젝트 176h · 멘토링 16h · 행사 4h) 및 5대 영역별 시간 시각화 | 커리큘럼 (`/curriculum`) |
| **Guardrails (좌측 스텝 + 우측 상세 패널)** | **채택 (재해석)** | 5대 학습 영역별 상세 교과 내용·실습 산출물 인터랙티브 탐색 (코드뷰 대신 커리큘럼 모듈/실습 스택 카드) | 커리큘럼 (`/curriculum`) |
| **Pricing (비교 카드 그리드)** | **채택 (재해석)** | 1차 팀 프로젝트(직무 특화 AI 서비스) vs 2차 팀 프로젝트(제조산업 특화 AI 통합 솔루션) 비교 카드 | 커리큘럼 (`/curriculum`) |
| **FAQ (`FAQ.js` — 카테고리 필터 + 검색 + 아코디언)** | **채택** | 지원 자격, 국민내일배움카드, 성수/안성 교육장, 합숙·이동, 선수교육 Q&A | 과정안내 (`/program`) |
| **GetStarted (`cta-dome` 하단 배너)** | **채택** | 페이지 하단 전환 배너 (1기 지원하기 / 과정안내 보기 / 현직자 프로그램 보기) | 홈 (`/`), 커리큘럼 (`/curriculum`), 과정안내 (`/program`) |
| **Footer (`Page.jsx`)** | **채택 (수정)** | 참여 3개 기관 표기(㈜LS · 대한상공회의소 · KIDIS), 운영자 법인 정보, 대형 `LS ACE` 워드마크 | 전체 공통 |
| **Customers (로고 탭 + 지표/인용)** | **보류 (확장용)** | 1기 수료 후 실제 후기 확보 시 `/reviews`(수강후기) 페이지에 즉시 투입 | 추후 `/reviews` |
| **AttackSurface (보안 대시보드 Mockup)** | **미채택** | 사이버보안 취약점 대시보드 전용이므로 제외 (불필요한 도메인 혼선 방지) | — |
| **Integrations (24개 보안 툴 그리드)** | **선택적 재해석** | 필요 시 주요 기술 스택(Python, SQL, PyTorch, LangChain, RAG, FastAPI, Docker 등) 배지 그리드로 경량 재활용 | 커리큘럼 (`/curriculum`) |

### 6.2 shadcn/ui 추가 컴포넌트 규격 및 레시피

템플릿에 없는 **과정안내 표, 필수 공지 콜아웃, 모집 상태 배지, 선발 절차 스텝, 문의 시트/다이얼로그** 등은 `shadcn/ui`(`nova` 스타일)로 일관되게 구축합니다.

| UI 패턴 | shadcn/ui 컴포넌트 | 커스터마이징 / 사용 규격 |
| --- | --- | --- |
| **Primary / Secondary CTA** | `Button` (`default`, `secondary`, `outline`, `ghost`) | 히어로·핵심 전환은 템플릿 `.cta`(메탈릭 베젤 + 도트 쉐브론) 사용; 일반 페이지 내부 액션은 `Button` (`rounded-[5px]`, `h-10` 기본, 아이콘은 `data-icon="inline-start|end"`). |
| **필수 공지 (교육 장소)** | `Alert` (`AlertTitle`, `AlertDescription`) | **과정안내 상단 및 "1기 지원하기" 버튼 바로 위 필수 배치**. 좌측 `2px` 강조 보더 + `--status-notice` 아이콘. "정규교과는 **서울 성수 캠퍼스**, 프로젝트는 **LS미래원(경기 안성)**" 강조. |
| **모집 상태 배지** | `Badge` (`default`, `secondary`, `outline`, `destructive`) | `rounded-full` 또는 `rounded-[4px]` + `font-mono`. 상태별 4종: `모집 준비 중`(secondary), `1기 접수 중`(emerald dot + primary), `접수 마감`(destructive), `최종 합격 안내`(brand-deep). |
| **과정 개요 스펙 표** | `Table` (`TableBody`, `TableRow`, `TableCell`) | 13개 과정 개요 항목(과정명, 정원, 개강일, 교육 기간, 시간, 장소, 숙박, 장비, 교육비, 선수교육). 데스크톱 2열 Key-Value, 모바일 스택형 전환. |
| **커리큘럼 영역 탭** | `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`) | 5대 학습 영역 또는 1차/2차 프로젝트 전환용. `TabsTrigger`는 반드시 `TabsList` 내부에 배치. |
| **콘텐츠 카드** | `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) | `rounded-[10px]`, `border-border`, `bg-card`, `shadow-none`. 모든 하위 슬롯 구조 준수. |
| **선발 절차 아코디언 / FAQ** | `Accordion` (`AccordionItem`, `AccordionTrigger`, `AccordionContent`) | 6단계 선발 절차 상세 및 FAQ 항목. `1px` 하단 헤어라인 구분. |
| **모바일 메뉴 / 문의 모달** | `Sheet`, `Dialog` | 접근성을 위해 `SheetTitle` / `DialogTitle` 필수 포함(시각적 숨김 시 `sr-only`). |
| **구분선** | `Separator` | `<hr>` 대신 `Separator` 사용. 섹션 단위는 템플릿 `Divider`(`.gutter`) 사용. |

### 6.3 모집 상태별 UI 상태 머신 (과정안내 `/program`)

`docs/LS_ACE_아카데미_웹사이트_페이지별_구성_및_문구.md`의 3.2절 요구사항을 반영한 4가지 상태 규격입니다.

| 상태 | 상태 `Badge` | 본문 안내 | 주요 CTA 버튼 |
| --- | --- | --- | --- |
| **1. 공고 게시 전** | `모집 준비 중` (Neutral) | "1기 모집 공고를 준비 중입니다. 접수 일정과 지원 방법은 모집 공고에서 안내합니다." | 비활성(`disabled`) 또는 `모집·지원 문의` |
| **2. 접수 중** | `● 1기 접수 중` (Open/Live) | 확정 접수 기간 + **필수 공지(성수/LS미래원) `Alert`를 버튼 바로 위에 배치** | `1기 지원하기 ↗` (Google Forms 외부 링크) |
| **3. 접수 마감** | `접수 마감` (Destructive/Muted) | "1기 지원 접수가 마감되었습니다. 이후 전형 일정은 모집 공고에 따라 안내합니다." | 버튼 비활성 또는 `모집·지원 문의` |
| **4. 최종 선발 이후** | `최종 합격 안내` (Brand Deep) | 합격 확인 방법, 선수교육, 입과 일정 안내 | `최종 합격 안내 보기 ↗` (공식 공지 링크) |

---

## 7. 페이지별 컴포넌트 구성 청사진 (Page Blueprint)

| 페이지 | 경로 | 상단 영역 | 본문 섹션 구성 (위 → 아래) | 하단 CTA |
| --- | --- | --- | --- | --- |
| **홈** | `/` | **Hero** (`cloth.js` 3D 케이블 + 공지 배지 + H1 + 듀얼 CTA) | 1. **과정 목적 & LS의 역할** (`About` 2단 + 참여 3개 기관 3열 Hairline Grid)<br>2. **교육 방식 3대 원칙** (`FeatureCard` 3열)<br>3. **주요 과목 6개** (`FeatureCard` 3×2 벤토 그리드 + `Badge`) | `GetStarted` (`커리큘럼 보기` / `과정안내 보기`) |
| **커리큘럼** | `/curriculum` | **Subpage Hero** (모노 태그 `CURRICULUM` + H1 + 총 560시간 요약) | 1. **560시간 편성 구조** (수치 카드 4열 + 시간 비중 바 차트)<br>2. **5대 학습 영역** (`Guardrails` 패턴 또는 `Tabs` + `Card`)<br>3. **두 차례의 팀 프로젝트** (`Pricing` 패턴 2열 비교 카드 + 예시 주제 `Badge`) | `GetStarted` (`1기 과정안내 보기`) |
| **과정안내** | `/program` | **Subpage Hero** (모노 태그 `PROGRAM` + "LS ACE 아카데미 1기" + 모집 상태 `Badge`) | 1. **필수 공지 `Alert`** (성수 캠퍼스 + LS미래원)<br>2. **과정 개요 13개 항목** (`Table` / Key-Value Grid + 후속 기수 안내)<br>3. **모집 및 지원 영역** (상태별 카드 + 필수 공지 `Alert` + `1기 지원하기` 버튼)<br>4. **지원 대상 및 선발 절차 6단계** (3×2 Hairline Step Grid)<br>5. **FAQ & 모집·지원 문의** (`FAQ` 아코디언 + 문의 CTA) | 문의 채널 연결 배너 |
| **취업지원** | `/career` | **Subpage Hero** (모노 태그 `CAREER` + H1) | 1. **서류·면접·포트폴리오 3대 지원** (`FeatureCard` 3열)<br>2. **채용 연계 및 우수 훈련생 우대** (강조 `Card` + 확인 예정 안내)<br>3. **수료 후 6개월 상담·교류** (2단 하이라이트 카드) | `GetStarted` (`LS 현직자 프로그램 보기` → `/benefits`) |
| **교육혜택** | `/benefits` | **Subpage Hero** (모노 태그 `BENEFITS` + H1) | 1. **LS 현직자 프로그램 4대 혜택** (`FeatureCard` 2×2 벤토 그리드: 현직자 참여 강의 · 원데이 커피챗 · 현직자 특강 · 팀 프로젝트 멘토링)<br>2. **현업 연계 포인트 요약** (3열 Hairline Grid) | `GetStarted` (`1기 과정안내 보기` → `/program`) |

---

## 8. 디자인 시스템 준수 규칙 (Do's & Don'ts)

### Do's
- **시맨틱 토큰 전용**: `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border` 등 시맨틱 토큰을 사용하여 다크/라이트 모드가 자동으로 전환되게 합니다.
- **shadcn/ui Critical Rules 준수**:
  - 간격은 `space-y-*` / `space-x-*` 대신 `flex flex-col gap-*` 사용.
  - 정사각형 크기는 `w-10 h-10` 대신 `size-10` 사용.
  - 조건부 클래스는 `cn()` 사용, 오버레이(`Dialog`, `Sheet`)에 임의 `z-index` 지정 금지.
  - 버튼 내 아이콘은 크기 클래스(`size-4`) 대신 `data-icon="inline-start"` / `data-icon="inline-end"` 사용.
- **필수 공지 가시성**: 과정안내의 **교육 장소 필수 공지(성수 + LS미래원)**는 반드시 지원 버튼 바로 위에 `Alert`로 노출합니다.
- **한글 가독성**: 모든 한글 문단에 `word-break: keep-all`을 적용하고, 행간은 `1.55 ~ 1.65`로 확보합니다.

### Don'ts
- **홈 상단 히어로 훼손 금지**: `hero-variant`의 WebGL 케이블 캔버스, 하단 정렬 `.frame`, 반응형 `--rail`/`--pad` 구조를 임의의 일반 배너로 교체하지 않습니다.
- **하드코딩 색상 금지**: 컴포넌트 내부에 `bg-blue-500`, `text-gray-400` 같은 Raw Tailwind 색상을 직접 쓰지 않습니다(다크/라이트 전환 깨짐).
- **미확정 정보 임의 기입 금지**: 교육비, 자비부담금, 훈련장려금, 상세 주소, Google Forms URL, 가산점 적용 계열사 등 문서상 **게시 전 확인** 항목은 확정 전까지 임의 숫자를 넣지 않고 안내 문구/플레이스홀더 규칙을 따릅니다.
- **과도한 그림자·둥근 모서리 금지**: `rounded-3xl` 이상의 과한 둥근 카드나 무거운 `shadow-xl`을 일반 카드에 남용하지 않습니다(아키텍처 헤어라인 톤 유지).

---

## 9. 게시 전 확인 및 미확정 자산 (Known Gaps)

실제 웹사이트 구현 및 배포 전 아래 항목을 공식 자료로 교체해야 합니다.

1. **브랜드 자산**: LS ACE 아카데미 공식 로고(SVG, Dark/Light 대응) 및 파비콘 — 현재 `hero-variant`의 `swarm-ai-logomark.svg`를 대체할 파일 필요.
2. **외부 링크**: 1기 공식 Google Forms 지원서 URL(`{{APPLICATION_GOOGLE_FORM_URL}}`), 공식 합격 안내 공지 URL, 공식 문의 채널(전화/이메일/카카오톡).
3. **법적·행정 정보**: 푸터 하단 게시 담당 법인명, 주소, 대표자명, 사업자등록번호, 저작권 표기.
4. **확정 일정·조건**: 1기 접수 시작/마감 일시, 서울 성수 캠퍼스·LS미래원 상세 주소 및 지도 링크, 합숙·식사·교통 지원 조건, 교육비·자비부담금·훈련장려금 조건, 우수 훈련생 우대(상위 20% 서류 가산점 등) 내부 승인 범위.
5. **추후 확장 페이지**: 1기 수료 후 `/reviews`(수강후기) 추가 시 `hero-variant`의 `Customers` 컴포넌트 및 상단 내비게이션 항목 1개 확장.
