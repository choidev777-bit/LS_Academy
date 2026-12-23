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
      "교육과정 설계와 운영을 총괄합니다\n계열사 현업부서가 프로젝트 과제를 제안하고 LS 현직자가 일부 강의와 프로젝트 지도에 참여합니다",
  },
  {
    code: "02 · OPERATION SUPPORT",
    role: "운영지원기관",
    name: "대한상공회의소",
    description:
      "훈련 행정과 모집 안내를 지원하고 취업지원 프로그램과 채용 연계를 돕습니다",
  },
  {
    code: "03 · TRAINING PARTNER",
    role: "파트너기관",
    name: "한국데이터정보사회연구소(KIDIS)",
    description:
      "훈련생 안내·교육장과 실습 장비 관리·수업과 프로젝트 운영을 지원합니다",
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
    title: "제조 AI 서비스 개발 프로젝트(1차)",
    summary:
      "현장 사용자의 반복 업무를 분석해 LLM·RAG·Agent와\n서비스 UI를 연동한 업무 지원 AI를 구현·검증합니다",
  },
  {
    code: "2차",
    track: "전사적 AX 프로젝트",
    title: "제조 AI 서비스 개발 프로젝트(2차)",
    summary:
      "LS 현업 과제로 AI 모델·Agent·폐쇄망 sLLM을\n통합 배포하고 현업 지표 개선 효과를 검증합니다",
  },
] as const

export const CORE_SUBJECTS = [
  {
    code: "01",
    hours: "4시간",
    track: "제조 도메인",
    title: "제조업의 이해",
    summary:
      "전선·전력기기·에너지·산업 자동화 등 제조업의\n핵심 업무 흐름과 현장 데이터 구조를 이해합니다",
  },
  {
    code: "02",
    hours: "80시간",
    track: "데이터 엔지니어링",
    title: "Python 기반 제조데이터 엔지니어링",
    summary:
      "Python과 SQL로 제조 데이터를 정제·처리하고\nAPI 수집으로 재현 가능한 파이프라인을 구축합니다",
  },
  {
    code: "03",
    hours: "88시간",
    track: "분석 · 모델링",
    title: "제조업 특화 모델링",
    summary:
      "공정·품질·설비 데이터를 분석해 불량을 예측하고\n센서 시계열·제품 이미지로 이상 탐지를 실습합니다",
  },
  {
    code: "04",
    hours: "88시간",
    track: "생성형 AI",
    title: "LLM·AI Agent 설계 및 구현",
    summary:
      "프롬프트·컨텍스트·하네스 등 AI 엔지니어링을 익히고\nLLM·RAG 질의응답과 AI 에이전트 자동화를 구현합니다",
  },
  {
    code: "05",
    hours: "24시간",
    track: "서비스 인터페이스",
    title: "AI 서비스 UI/UX 설계 및 구현",
    summary:
      "제조 현장 사용자와 업무 흐름을 분석해 화면을 설계하고\n대시보드에 AI 모델과 에이전트를 연동합니다",
  },
  {
    code: "06",
    hours: "80시간",
    track: "AI 인프라 · 운영",
    title: "AI 인프라 구축 및 운영",
    summary:
      "제조 현장을 모사한 환경에 AI 서비스를 배포하고\n운영 모니터링과 권한 관리까지 실습합니다",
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
    meta: "코칭 16시간 · 공채 면접 특강",
  },
] as const

export const TRAINING_FEED_EVENTS = [
  "성수 캠퍼스 · Python·SQL 제조데이터 파이프라인 구축",
  "설비 센서 시계열 이상 탐지 · 불량 예측 모델 검증",
  "RAG 기반 작업표준·설비 매뉴얼 질의응답 구현",
  "LS미래원(안성) · 1차 직무 특화 AI 서비스 시연",
  "LS 현직자 멘토링 · 공정 개선 효과 및 성능 리뷰",
  "2차 제조산업 특화 AI 통합 솔루션 모사 환경 배포",
] as const

export const COHORT_SUMMARY = {
  cohort: "1기",
  recruitmentPeriod: "12/28 - 1/21",
  capacity: "40명",
  startDate: "2027년 2월 10일",
  period: "2027.02.10 ~ 2027.05.28",
  totalHours: "560시간",
  campuses: "정규교과 서울 성수 캠퍼스 · 프로젝트 LS미래원 (경기 안성)",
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
    displayWord: "성수 캠퍼스",
    title: "정규교과 집중 훈련",
    hours: "364시간",
    venue: "서울 성수 · 스페이스에이드 성수지점",
    summary:
      "개인 실습용 노트북·모니터가 제공되는 오프라인 환경에서\n6개 핵심 과목과 현직자 코칭을 전일제로 이수합니다",
    layers: {
      bg: "/assets/campus/seongsu-v3-bg.webp",
      fg: "/assets/campus/seongsu-v3-fg.webp",
    },
    textTopClass: "top-[19%] sm:top-[21%]",
    alt: "서울 성수 캠퍼스 강의장에서 여러 훈련생이 앉아 실습에 열중하는 모습",
  },
  {
    id: "miraewon",
    displayWord: "LS미래원",
    title: "합숙형 팀 프로젝트",
    hours: "176시간",
    venue: "경기 안성 · LS그룹 연수원",
    summary:
      "제조 현업 과제를 팀 단위로 설계·구현해 모사 환경에 배포하고\nLS 현직자 피드백으로 완성도를 높입니다",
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
    detail: "팀 프로젝트 176시간 · LS미래원 (경기 안성)",
    barClass: "bg-brand-deep",
    textClass: "text-white",
  },
  {
    id: "coaching",
    label: "코칭·멘토링",
    hours: 16,
    widthPercent: 2.9,
    detail: "코칭 및 멘토링 16시간 · 서울 성수 캠퍼스",
    barClass: "bg-chart-2",
    textClass: "text-white",
  },
] as const

export const CURRICULUM_REGULAR_SUBJECTS = [
  {
    code: "01",
    title: "제조업의 이해",
    summary:
      "전선·전력기기·에너지·산업 자동화 등 LS그룹의 주요 제조 사업을 중심으로 제조업의 밸류체인과 공정·품질·설비 데이터 구조를 이해하고 AI 기반 제조 전환(AX) 사례를 살펴봅니다",
    topics: [
      "LS그룹 및 주요 제조 산업 밸류체인 이해",
      "공정·품질·설비 현장 데이터 구조와 핵심 용어 이해",
      "AI 기반 제조업의 변화와 현업 AX 적용 사례",
    ],
  },
  {
    code: "02",
    title: "Python 기반 제조데이터 엔지니어링",
    summary:
      "Python 핵심 문법과 NumPy·Pandas·SQL을 바탕으로 분산된 제조 데이터를 수집·정제·연동하고 데이터 정합성 점검과 ETL 파이프라인 자동화까지 단계적으로 학습합니다",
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
    title: "제조업 특화 모델링",
    summary:
      "공정·품질·설비 데이터를 전처리해 통계·머신러닝 기반의 양품·불량 예측과 이상탐지를 수행합니다\n설비 센서 시계열 분석부터 사전학습 모델을 활용한 제품 불량검출과 성능평가까지 다룹니다",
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
      "LLM 원리와 API·Function Calling을 바탕으로 프롬프트·컨텍스트·하네스·루프·그래프 등 AI 에이전트 엔지니어링 전반을 학습합니다\nRAG 기반 제조 문서 질의응답부터 MCP 외부 도구 연동과 제조 업무 워크플로 자동화·에이전트 성능평가까지 실습합니다",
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
      "제조 현장 사용자의 업무 프로세스를 분석해 서비스 구조와 화면·대시보드를 설계합니다\n바이브코딩 기반으로 인터페이스를 구현하고 AI 모델·에이전트를 연동해 배포까지 진행합니다",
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
      "제조기업의 IT·OT망 구조와 GPU 서버 환경을 이해하고 폐쇄망 모사 환경에서 sLLM 설치와 사내 AI 서비스 연동을 실습합니다\n접근권한·보안 관리와 성능·비용·보안성 평가 및 모델 배포·운영 모니터링까지 다룹니다",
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
    title: "제조 AI 서비스 개발 프로젝트(1차)",
    summary:
      "현장 사용자의 반복 업무를 분석해\n직무 특화 AI 서비스를 구현·검증합니다",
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
    track: "LS 계열사 현업 과제",
    title: "제조 AI 서비스 개발 프로젝트(2차)",
    summary:
      "LS 계열사 현업 과제로 AI 서비스를 배포하고\n현업 지표 개선 효과를 최종 검증합니다",
    examples: [
      "설비 이상탐지·예지보전",
      "에너지 모니터링",
      "비전 AI 외관검사",
      "품질 보고 자동화",
    ],
    topics: [
      "LS 계열사 현업 과제 분석·문제 정의 및 시스템 설계",
      "제조 특화 AI 모델·서비스 통합 구현 및 검증",
      "모사 환경 배포·접근권한·보안 점검 및 현직자 최종 평가",
    ],
  },
] as const

export type RecruitmentStatus = "prep" | "open" | "closed" | "result"

export const CURRENT_RECRUITMENT_STATUS: RecruitmentStatus = "prep"

export const RECRUITMENT_LINKS = {
  /** 1기 지원서 Google Forms URL (링크 확정 시 여기에 입력) */
  applicationUrl: "",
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
  { label: "교육 기간", value: "2027.02.10 ~ 2027.05.28", mono: true },
  {
    label: "수업 시간 · 방식",
    value: "평일 09:00~18:00 · 전일제 오프라인 교육",
  },
  {
    label: "교육 장소",
    value:
      "정규교과·코칭 | 서울 성수 캠퍼스 (스페이스에이드 성수지점)\n팀 프로젝트 | LS미래원 (경기 안성)",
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
    category: "정규교과 · 코칭",
    name: "성수 캠퍼스",
    venue: "서울 성수 · 스페이스에이드 성수지점",
    rows: [
      { label: "정규교과", value: "364시간" },
      { label: "코칭·멘토링", value: "16시간" },
    ],
  },
  {
    id: "miraewon",
    category: "팀 프로젝트",
    name: "LS미래원",
    venue: "경기 안성 · LS그룹 연수원",
    rows: [
      { label: "1차 프로젝트", value: "88시간" },
      { label: "2차 프로젝트", value: "88시간" },
    ],
  },
] as const

export const PROGRAM_OPERATION_ITEMS = [
  {
    title: "K-디지털 트레이닝",
    description: "전일제 오프라인 교육\n총 560시간",
  },
  {
    title: "실습 환경",
    description: "훈련 기간 동안\n개인별 노트북과 모니터 제공",
  },
  {
    title: "예습 자료 제공",
    description: "Python 기초·기초 통계·제조업 용어\n개강 전 자율 학습용 자료 제공",
  },
] as const

export const SELECTION_STEPS = [
  { code: "01", title: "온라인 지원", meta: null },
  { code: "02", title: "서류 심사", meta: null },
  { code: "03", title: "기초역량 진단", meta: null },
  { code: "04", title: "비대면 면접", meta: null },
  { code: "05", title: "최종 선발", meta: null },
  { code: "06", title: "개강", meta: null },
] as const

export const BENEFIT_HIGHLIGHTS = [
  {
    category: "채용",
    title: "서류 가산점",
    description: "LS그룹사 지원 시\n서류 전형 가산점 부여",
  },
  {
    category: "최우수 장학금",
    title: "100만원",
    description: "최우수 수료생 대상\n장학금 100만원 수여",
  },
  {
    category: "훈련장학금",
    title: "매월 30만원",
    description: "훈련 기간 동안\n매월 30만원 장학금 지원",
  },
  {
    category: "생활",
    title: "LS미래원 숙식 제공",
    description: "팀 프로젝트 기간\nLS미래원 숙식 제공",
  },
] as const

export const POST_GRAD_SUPPORT_ITEMS = [
  {
    category: "공채 대비",
    title: "LS그룹 공채 면접 특강",
    description: "LS그룹 공채 시즌에 맞춰\n실전 대비 면접 특강을 진행합니다",
  },
  {
    category: "학습 공간",
    title: "스페이스에이드 성수지점 지속 사용",
    description:
      "수료 후에도 스페이스에이드 성수지점 교육장을\n취업 준비 공간으로 계속 사용할 수 있습니다",
  },
] as const

export const CAREER_PREP_ITEMS = [
  {
    code: "01",
    title: "자기소개서 · 이력서 코칭",
    description: "프로젝트 역할과 문제 해결을\n지원 직무에 맞춰 정리합니다",
  },
  {
    code: "02",
    title: "모의면접",
    description: "인성·직무 모의면접으로\n실전 답변 피드백을 받습니다",
  },
  {
    code: "03",
    title: "퍼스널컬러 · 헤어·메이크업",
    description: "면접 이미지 컨설팅으로\n자신 있는 첫인상을 만듭니다",
  },
  {
    code: "04",
    title: "현직자 멘토링",
    description: "희망 직무와 역량을 점검하고\n현직자에게 조언을 받습니다",
  },
] as const

export const BENEFITS_PROGRAMS = [
  {
    code: "01",
    title: "현직자 참여 강의",
    description:
      "LS 현직자가 일부 기술 교과에 참여해\n제조 현장의 사례와 업무 흐름을 다룹니다",
  },
  {
    code: "02",
    title: "원데이 커피챗",
    description: "LS 현직자와 직접 만나\n직무·커리어·취업 준비를 이야기합니다",
  },
  {
    code: "03",
    title: "현직자 특강",
    description: "제조업 AI 전환 사례와\n직무별 필요 역량을 듣습니다",
  },
  {
    code: "04",
    title: "팀 프로젝트 멘토링",
    description:
      "프로젝트 기획·중간 점검·현직자 평가 단계에서 현직자 피드백을 받습니다",
  },
] as const
