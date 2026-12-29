export interface NavItem {
  label: string
  href: string
  summary: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: "커리큘럼", href: "/curriculum", summary: "정규교과 6개 과목 · 1·2차 팀 프로젝트" },
  { label: "과정안내", href: "/program", summary: "일정 · 장소 · 수강방식 · 1기 지원 안내" },
  { label: "교육혜택", href: "/benefits", summary: "장학·채용 혜택 · LS 현직자 교육 · 취업 멘토링" },
]

export const PARTICIPATING_ORGS = [
  {
    code: "01 · LEAD COMPANY",
    role: "선도기업",
    name: "㈜LS",
    description:
      "교육과정의 기획·설계·운영 및 평가를 총괄하며\n현업 과제 발굴과 현직자 강의·멘토링을 통해 현장 중심 교육을 주도합니다",
  },
  {
    code: "02 · OPERATION SUPPORT",
    role: "운영지원기관",
    name: "대한상공회의소",
    description:
      "훈련사업 관련 행정과 교육생 모집을 지원하고\n취업지원 프로그램을 운영합니다",
  },
  {
    code: "03 · TRAINING PARTNER",
    role: "파트너기관",
    name: "한국데이터정보사회연구소(KIDIS)",
    description:
      "교육생 안내 및 관리와 교육환경 조성을 맡고\n수업과 프로젝트 진행 등 교육과정 운영 실무를 지원합니다",
  },
] as const

export const TRAINING_METHODS = [
  {
    step: "01",
    label: "예습 자료 제공",
    title: "개강 전에 기초를 다집니다",
    description:
      "합격자에게 개강 전 2주간 자율 학습용 예습 자료를 제공합니다\nPython 기초 문법·기초 통계·제조업 기본 용어를 미리 익힐 수 있습니다",
    meta: "개강 전 2주 · 자율 예습 자료",
  },
  {
    step: "02",
    label: "팀 프로젝트",
    title: "배운 기술을 팀 과제에 적용합니다",
    description:
      "정규교과에서 만든 데이터 처리 파이프라인·AI 모델·서비스 화면을 두 차례의 팀 프로젝트에 활용합니다",
    meta: "직무 특화 · 산업 통합 2단계 프로젝트",
  },
  {
    step: "03",
    label: "현직자 멘토링",
    title: "현직자 피드백을 받아 결과물을 개선합니다",
    description:
      "제조 현장의 문제를 정의하고 결과물을 시연한 뒤 성능과 업무 개선 효과를 검토합니다",
    meta: "LS 계열사 현업 과제 · 현직자 지도",
  },
] as const

export const ROADMAP_PROJECTS = [
  {
    code: "1차",
    track: "직무 단위 AX 프로젝트",
    title: "직무 특화 AI 서비스 개발 프로젝트",
    summary:
      "현업의 업무 프로세스와 개선 요구사항을 분석하고\n직무별 업무 효율을 높이는 AI 서비스를 설계·구현·검증합니다",
  },
  {
    code: "2차",
    track: "전사적 AX 프로젝트",
    title: "제조 AI 서비스 개발 프로젝트(2차)",
    summary:
      "LS계열사의 현업 과제를 기반으로 AI 서비스를 개발·배포하고\n현업 지표를 기준으로 업무 개선 효과를 확인합니다",
  },
] as const

export const CORE_SUBJECTS = [
  {
    code: "01",
    hours: "4시간",
    track: "도메인 이해",
    title: "LS그룹 사업과 현업의 이해",
    summary:
      "LS그룹의 주요 사업과 업무 프로세스를 이해하고\n기업의 AI 전환 사례를 학습합니다",
  },
  {
    code: "02",
    hours: "80시간",
    track: "데이터 엔지니어링",
    title: "Python 기반 데이터 엔지니어링",
    summary:
      "Python과 SQL을 활용해 데이터를 수집·가공·분석하고\n데이터 파이프라인을 구축합니다",
  },
  {
    code: "03",
    hours: "88시간",
    track: "분석 · 모델링",
    title: "실무 중심 모델링",
    summary:
      "머신러닝과 딥러닝을 기반으로 산업 데이터 분석 및 예측 모델을 구축하고 센서·이미지 기반 이상 탐지를 실습합니다",
  },
  {
    code: "04",
    hours: "88시간",
    track: "생성형 AI",
    title: "LLM·AI Agent 설계 및 구현",
    summary:
      "LLM, RAG, MCP와 Agent 엔지니어링 기술을 학습하고, 기업의 업무 자동화를 위한 AI Agent 서비스를 개발합니다",
  },
  {
    code: "05",
    hours: "80시간",
    track: "AI 인프라 · 운영",
    title: "AI 인프라 구축 및 운영",
    summary:
      "AI 서비스 배포 환경을 구축하고\n운영 모니터링 및 권한 관리 등 실무 기술을 익힙니다",
  },
  {
    code: "06",
    hours: "24시간",
    track: "서비스 인터페이스",
    title: "AI 서비스 UI/UX 설계 및 구현",
    summary:
      "사용자 중심의 화면을 설계하고\nAI 모델과 AI Agent를 연동한 서비스를 완성합니다",
  },
] as const

export const TRAINING_PIPELINE_STEPS = [
  {
    label: "예습 자료 제공",
    meta: "개강 전 2주 · 자율 학습 자료",
  },
  {
    label: "정규교과 · 서울 성수 캠퍼스",
    meta: "6개 핵심 과목 · 364시간",
  },
  {
    label: "팀 프로젝트 · LS미래원",
    meta: "1·2차 합숙형 · 176시간",
  },
  {
    label: "현직자 멘토링 · 취업 지원",
    meta: "취업 코칭 16시간 · 공채 면접 특강",
  },
] as const

export const TRAINING_FEED_EVENTS = [
  "서울 성수 캠퍼스 · Python·SQL 제조데이터 파이프라인 구축",
  "설비 센서 시계열 이상 탐지 · 불량 예측 모델 검증",
  "RAG 기반 작업표준·설비 매뉴얼 질의응답 구현",
  "LS미래원(안성) · 1차 직무 특화 AI 서비스 시연",
  "LS 현직자 멘토링 · 공정 개선 효과 및 성능 리뷰",
  "2차 제조산업 특화 AI 통합 솔루션 모사 환경 배포",
] as const

export const COHORT_SUMMARY = {
  cohort: "1기",
  recruitmentPeriod: "12/30 - 1/21",
  capacity: "40명",
  startDate: "2027년 2월 11일",
  period: "2027.02.11 ~ 2027.05.28",
  totalHours: "560시간",
  campuses:
    "정규교과 서울 성수 캠퍼스(스페이스에이드 성수지점) · 프로젝트 경기 안성 캠퍼스 LS미래원(LS그룹 연수원)",
} as const

export interface CampusSceneData {
  id: "seongsu" | "miraewon"
  displayWord: string
  title: string
  hours: string
  venue: string
  summary: string
  layers: {
    bg: string
    mid?: string
    fg: string
  }
  textTopClass: string
  alt: string
}

export const CAMPUS_SCENES: readonly CampusSceneData[] = [
  {
    id: "seongsu",
    displayWord: "서울 성수 캠퍼스",
    title: "AI 실무 집중 교육",
    hours: "364시간",
    venue: "스페이스에이드 성수지점",
    summary:
      "6개 핵심 과목으로 AI 서비스 개발의 전 과정을 배웁니다\n개인 노트북·모니터와 취업 코칭을 제공합니다",
    layers: {
      bg: "/assets/campus/seongsu-v3-bg.webp",
      fg: "/assets/campus/seongsu-v3-fg.webp",
    },
    textTopClass: "top-[19%] sm:top-[21%]",
    alt: "서울 성수 캠퍼스 강의장에서 여러 훈련생이 앉아 실습에 열중하는 모습",
  },
  {
    id: "miraewon",
    displayWord: "경기 안성 캠퍼스",
    title: "합숙형 팀 프로젝트",
    hours: "176시간",
    venue: "LS미래원(LS그룹 연수원)",
    summary:
      "LS그룹의 현업 과제를 기반으로 AI 서비스를 구현하고\n현직자 멘토링과 평가를 통해 실무 역량을 키웁니다",
    layers: {
      bg: "/assets/campus/miraewon-v2-bg.webp",
      mid: "/assets/campus/miraewon-v2-mid.webp",
      fg: "/assets/campus/miraewon-v2-fg.webp",
    },
    textTopClass: "top-[21%] sm:top-[23%]",
    alt: "경기 안성 LS미래원 현대식 연수원 캠퍼스 전경",
  },
] as const

export interface CurriculumBreakdownItem {
  id: "regular" | "project" | "coaching"
  label: string
  hours: number
  widthPercent: number
  detail: string
  barClass: string
  textClass: string
}

export const CURRICULUM_BREAKDOWN: readonly CurriculumBreakdownItem[] = [
  {
    id: "regular",
    label: "정규교과",
    hours: 364,
    widthPercent: 65.5,
    detail: "정규교과 364시간 · 서울 성수 캠퍼스",
    barClass: "bg-chart-1",
    textClass: "text-white",
  },
  {
    id: "project",
    label: "팀 프로젝트",
    hours: 176,
    widthPercent: 31.6,
    detail: "팀 프로젝트 176시간 · LS미래원(경기 안성)",
    barClass: "bg-brand-deep",
    textClass: "text-white",
  },
  {
    id: "coaching",
    label: "취업 코칭",
    hours: 16,
    widthPercent: 2.9,
    detail: "취업 코칭 16시간 · 서울 성수 캠퍼스",
    barClass: "bg-chart-2",
    textClass: "text-white",
  },
] as const

export const CURRICULUM_REGULAR_SUBJECTS = [
  {
    code: "01",
    title: "제조업의 이해",
    summary:
      "전선·전력기기·에너지 등 LS그룹의 주요 사업을 중심으로\n제조산업의 밸류체인과 현장 데이터의 특성을 이해하고\nAI 기반 제조 혁신과 디지털 전환의 흐름을 학습합니다",
    topics: [
      "LS그룹 및 주요 제조 산업 밸류체인 이해",
      "공정·품질·설비 현장 데이터 구조와 핵심 용어 이해",
      "AI 기반 제조업의 변화와 현업 AX 적용 사례",
    ],
  },
  {
    code: "02",
    title: "Python 기반 제조 데이터 엔지니어링",
    summary:
      "Python과 SQL을 활용해 제조 데이터를 수집·정제·분석하고\n데이터 정합성 검증부터 ETL 파이프라인 구축 및 자동화까지\n데이터 엔지니어링 전반의 실무 기술을 익힙니다",
    topics: [
      "Python 핵심 문법 및 객체지향 프로그래밍 (예습 자료 연계 압축 운영)",
      "NumPy·Pandas 기반 제조 데이터 처리 및 탐색적 분석",
      "SQL 쿼리 작성 및 Python-DB 연동",
      "API 기반 데이터 수집 및 데이터 정합성 관리",
      "ETL 데이터 파이프라인 구축 및 자동화",
    ],
  },
  {
    code: "03",
    title: "제조 특화 모델링",
    summary:
      "공정·품질·설비 데이터를 활용한 머신러닝 기반 불량 예측부터\n설비 센서 데이터 이상 탐지와 제품 이미지 불량 검출까지\n제조산업에 특화된 AI 모델링 기술을 학습합니다",
    topics: [
      "공정·품질·설비 데이터 전처리·품질 점검 및 통계 기반 이상탐지",
      "머신러닝 기반 양품·불량 예측 및 이상탐지 모델링",
      "시계열 및 설비 센서 데이터 분석",
      "사전학습 모델을 활용한 제품 이미지 불량검출 실습",
      "모델 성능평가 및 분석 결과 정리",
    ],
  },
  {
    code: "04",
    title: "제조 특화 LLM·AI Agent 설계 및 구현",
    summary:
      "LLM의 핵심 원리와 프롬프트·컨텍스트·에이전트 엔지니어링을 이해하고\nRAG 기반 제조 문서 질의응답부터 MCP 기반 업무 자동화까지\n제조 현장에 적용할 수 있는 AI Agent를 직접 구현합니다",
    topics: [
      "LLM 이해 및 API·Function Calling 연동",
      "AI 에이전트 엔지니어링 (프롬프트·컨텍스트·하네스·루프·그래프 엔지니어링)",
      "RAG 기반 제조 문서(작업표준·설비 매뉴얼) 질의응답 구현",
      "AI Agent 설계 및 MCP 기반 외부 도구 연동",
      "제조 업무 워크플로 자동화 및 에이전트 성능평가·통합 실습",
    ],
  },
  {
    code: "05",
    title: "AI 서비스 UI/UX 설계 및 구현",
    summary:
      "제조 현장 사용자의 요구사항과 업무 프로세스를 분석하고\n바이브코딩을 활용한 웹 화면·대시보드 제작부터 AI 모델·Agent 연동까지\n사용자 중심의 AI 서비스를 완성합니다",
    topics: [
      "제조 현장 사용자 및 업무 프로세스 분석",
      "서비스 기획 및 화면·대시보드 UI/UX 설계",
      "바이브코딩 기반 웹 화면 및 대시보드 구현",
      "AI 모델·Agent 연동 및 서비스 배포",
    ],
  },
  {
    code: "06",
    title: "제조 특화 AI 인프라 구축 및 운영",
    summary:
      "제조기업의 IT·OT망 구조와 AI 인프라 환경을 이해하고\n폐쇄망 모사 환경에서의 sLLM 구축부터 보안 관리 및 운영 모니터링까지\n현장에 필요한 AI 인프라 구축·운영 역량을 갖춥니다",
    topics: [
      "제조기업 AI 인프라 및 IT·OT망 구조 이해",
      "GPU 서버 활용·sLLM 설치 및 폐쇄망 모사 환경 사내 AI 서비스 연결",
      "사용자·Agent 접근권한 설정 및 데이터 보안 관리",
      "AI 서비스 성능·비용·보안성 비교 평가",
      "이상탐지·불량검출 모델 배포·운영 모니터링 및 통합 운영 실습",
    ],
  },
] as const

export const CURRICULUM_TEAM_PROJECTS = [
  {
    order: "1차",
    track: "직무 특화 AX",
    title: "제조 AI 서비스 개발 프로젝트",
    summary:
      "현장 사용자의 반복 업무와 개선 요구사항을 분석해\n직무 특화 AI 서비스를 직접 구현하고 검증합니다",
    examples: [
      "제조 문서·보고서 자동화",
      "생산 데이터 대시보드",
      "작업표준·설비 매뉴얼 질의응답",
    ],
    topics: [
      "현업 직무 분석·문제 정의 및 서비스 기획",
      "데이터 수집·정제 파이프라인 및 AI 핵심 기능 구현",
      "사용자 UI/UX 연동·성능·보안 점검 및 현직자 피드백 반영",
    ],
  },
  {
    order: "2차",
    track: "LS계열사 현업 과제",
    title: "제조 AI 서비스 개발 프로젝트",
    summary:
      "LS계열사의 현업 과제를 기반으로 AI 서비스를 개발·배포하고\n현업 지표를 기준으로 업무 개선 효과를 확인합니다",
    examples: [
      "설비 이상탐지·예지보전",
      "에너지 모니터링",
      "비전 AI 외관검사",
      "품질 보고 자동화",
    ],
    topics: [
      "LS계열사 현업 과제 분석·문제 정의 및 시스템 설계",
      "제조 특화 AI 모델·서비스 통합 구현 및 검증",
      "모사 환경 배포·접근권한·보안 점검 및 현직자 최종 평가",
    ],
  },
] as const

export type RecruitmentStatus = "prep" | "open" | "closed" | "result"

export const CURRENT_RECRUITMENT_STATUS: RecruitmentStatus = "open"

export const RECRUITMENT_LINKS = {
  /** 1기 지원서 Google Forms URL */
  applicationUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfinoWtjNPKZ1T0Porl64NH2DvtxRfCGY52Y6P2KNNoZfN52A/viewform?usp=header",
  resultNoticeUrl: "",
  inquiryUrl: "",
} as const

export const RECRUITMENT_STATES: Record<
  RecruitmentStatus,
  {
    badgeLabel: string
    badgeVariant: "secondary" | "open" | "destructive" | "brand"
    summary: string
    ctaLabel: string
  }
> = {
  prep: {
    badgeLabel: "모집 준비 중",
    badgeVariant: "secondary",
    summary:
      "1기 모집 공고를 준비 중입니다\n접수 일정과 지원 방법은 공식 모집 공고에서 안내합니다",
    ctaLabel: "1기 모집 공고 준비 중",
  },
  open: {
    badgeLabel: "1기 접수 중",
    badgeVariant: "open",
    summary: "LS ACE Academy 첫 훈련생 40명을 모집합니다",
    ctaLabel: "1기 지원하기",
  },
  closed: {
    badgeLabel: "접수 마감",
    badgeVariant: "destructive",
    summary:
      "1기 지원 접수가 마감되었습니다\n이후 전형 일정은 모집 공고에 따라 안내합니다",
    ctaLabel: "1기 접수 마감",
  },
  result: {
    badgeLabel: "최종 합격 안내",
    badgeVariant: "brand",
    summary: "1기 최종 합격 확인 방법과 예습 자료·개강 일정을 안내합니다",
    ctaLabel: "최종 합격 안내 보기",
  },
}

export const PROGRAM_SPECS = [
  { label: "교육 과정명", value: "LS ACE Academy (K-디지털 트레이닝)" },
  { label: "기수 · 정원", value: "1기 · 40명", mono: true },
  { label: "교육 기간", value: "2027.02.11 ~ 2027.05.28", mono: true },
  {
    label: "수업 시간 · 방식",
    value: "평일 09:00~18:00 · 전일제 오프라인 교육",
  },
  {
    label: "교육 장소",
    value:
      "정규교과·취업 코칭 | 서울 성수 캠퍼스(스페이스에이드 성수지점)\n팀 프로젝트 | 경기 안성 캠퍼스 LS미래원(LS그룹 연수원)",
  },
  {
    label: "실습 환경",
    value: "훈련 기간 동안 개인별 노트북과 모니터 제공",
  },
  {
    label: "예습 자료 제공",
    value: "Python 기초·기초 통계·제조업 용어\n개강 전 자율 학습용 자료 제공",
  },
] as const

export const PROGRAM_CAMPUSES = [
  {
    id: "seongsu",
    category: "정규교과 · 취업 코칭",
    name: "서울 성수 캠퍼스",
    venue: "스페이스에이드 성수지점",
    rows: [
      { label: "정규교과", value: "364시간" },
      { label: "취업 코칭", value: "16시간" },
    ],
  },
  {
    id: "miraewon",
    category: "팀 프로젝트",
    name: "경기 안성 캠퍼스",
    venue: "LS미래원(LS그룹 연수원)",
    rows: [
      { label: "1차 프로젝트", value: "88시간" },
      { label: "2차 프로젝트", value: "88시간" },
    ],
  },
] as const

export const PROGRAM_ELIGIBILITY_ITEMS = [
  "국민내일배움카드 보유자 또는 발급 가능자",
  "K-디지털 트레이닝 참여 요건 충족자",
  "전일제 오프라인 교육 참여 가능자",
] as const

export const PROGRAM_OPERATION_ITEMS = [
  {
    title: "K-디지털 트레이닝",
    description: "전일제 오프라인 교육\n총 560시간",
  },
  {
    title: "실습 환경",
    description: "훈련 기간 동안\n개인별 노트북·모니터 제공",
  },
  {
    title: "예습 자료 제공",
    description: "Python·통계·제조업 기초\n개강 전 자율 학습 자료 제공",
  },
] as const

export interface SelectionStep {
  code: string
  title: string
  /** KST 기준 해당 단계 시작일 (YYYY-MM-DD). 미정이면 null */
  startDate: string | null
  meta: string | null
}

export const SELECTION_STEPS: readonly SelectionStep[] = [
  { code: "01", title: "온라인 지원", startDate: "2026-12-30", meta: null },
  { code: "02", title: "서류 심사", startDate: null, meta: null },
  { code: "03", title: "기초역량 진단", startDate: null, meta: null },
  { code: "04", title: "비대면 면접", startDate: null, meta: null },
  { code: "05", title: "최종 선발", startDate: null, meta: null },
  { code: "06", title: "개강", startDate: "2027-02-11", meta: null },
] as const

export const BENEFIT_FEATURED_RECRUITMENT = {
  category: "채용",
  title: "서류 전형 가산점",
  subtitle: "우수 훈련생 대상, LS그룹 5개 계열사 지원 시 적용",
  companies: [
    "LS전선",
    "LS ELECTRIC",
    "LS MnM",
    "LS엠트론",
    "LS ITC",
  ] as const,
  note: "※ 1기 기준이며 대상 기업 및 가산점 혜택은 기수별로 상이할 수 있습니다",
} as const

export const BENEFIT_HIGHLIGHTS = [
  {
    category: "최우수 장학금",
    title: "100만 원",
    description: "최우수 수료생 대상",
  },
  {
    category: "훈련장학금",
    title: "매월 최대 30만 원",
    description: "지급 요건 충족 시 훈련 기간 동안 지원",
  },
  {
    category: "생활",
    title: "숙식 제공",
    description: "팀 프로젝트 기간\n경기 안성 캠퍼스(LS미래원) 내 숙식 지원",
  },
] as const

export const POST_GRAD_SUPPORT_ITEMS = [
  {
    category: "공채 대비",
    title: "LS그룹 공채 면접 특강",
    description:
      "LS그룹 공채 일정에 맞춘 면접 특강을 통해\n채용 전형에 대한 이해와 실전 면접 역량을 높입니다",
  },
  {
    category: "학습 공간 지원",
    title: "스페이스에이드 성수지점 이용 지원",
    description:
      "수료 후에도 스페이스에이드 성수지점을\n자율 학습 및 취업 준비 공간으로 활용할 수 있습니다",
  },
] as const

export const CAREER_PREP_ITEMS = [
  {
    code: "01",
    title: "자기소개서·이력서 코칭",
    description:
      "교육과정에서 쌓은 기술 역량과 프로젝트 경험을 바탕으로\n지원 직무에 적합한 자기소개서와 이력서를 완성합니다",
  },
  {
    code: "02",
    title: "실전 모의 면접",
    description:
      "인성·직무 모의 면접을 통해 실전 대응력을 높이고\n답변 내용과 전달 방식에 대한 맞춤형 피드백을 받습니다",
  },
  {
    code: "03",
    title: "퍼스널 컬러·헤어·메이크업",
    description:
      "개인별 퍼스널 컬러 진단과 헤어·메이크업 컨설팅을 통해\n자신에게 어울리는 전문적인 면접 이미지를 완성합니다",
  },
  {
    code: "04",
    title: "현직자 취업 멘토링",
    description:
      "희망 직무에 필요한 역량과 취업 준비 현황을 점검하고\n현직자의 실무 경험을 바탕으로 맞춤형 취업 전략을 수립합니다",
  },
] as const

export const BENEFITS_PROGRAMS = [
  {
    code: "01",
    title: "현직자 참여 강의",
    description:
      "LS그룹 현직자가 정규 기술 교과에 직접 참여해\n기업의 AI 활용 사례와 실무 노하우를 공유합니다",
  },
  {
    code: "02",
    title: "원데이 커피챗",
    description:
      "LS그룹 현직자와 직접 만나\n직무 탐색·커리어 설계·취업 준비에 대한 실질적인 조언을 얻습니다",
  },
  {
    code: "03",
    title: "현직자 특강",
    description:
      "LS그룹의 AI 전환 사례와 산업별 AI 활용 동향을 살펴보고\n기업에서 요구하는 직무별 핵심 역량을 이해합니다",
  },
  {
    code: "04",
    title: "팀 프로젝트 멘토링",
    description:
      "프로젝트 기획부터 최종 평가까지\nLS그룹 현직자의 실무 경험과 강사진의 전문성을 바탕으로\n단계별 멘토링과 피드백을 제공합니다",
  },
] as const
