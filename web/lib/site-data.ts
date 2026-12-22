export interface NavItem {
  label: string
  href: string
  summary: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: "커리큘럼", href: "/curriculum", summary: "교과 구성 · 편성 시간 · 1·2차 팀 프로젝트" },
  { label: "과정안내", href: "/program", summary: "일정 · 장소 · 수강방식 · 1기 지원 안내" },
  { label: "취업지원", href: "/career", summary: "서류·면접·포트폴리오 · 채용 연계 · 수료 후 상담" },
  { label: "교육혜택", href: "/benefits", summary: "LS 현직자 강의·특강 · 프로젝트 멘토링 · 커피챗" },
]

export const PARTICIPATING_ORGS = [
  {
    code: "01 · LEAD COMPANY",
    role: "선도기업",
    name: "㈜LS",
    description:
      "교육과정 설계와 운영을 총괄합니다. 계열사 현업부서가 프로젝트 과제를 제안하고, LS 현직자가 일부 강의와 프로젝트 지도에 참여합니다.",
  },
  {
    code: "02 · OPERATION SUPPORT",
    role: "운영지원기관",
    name: "대한상공회의소",
    description:
      "훈련 행정과 모집 안내를 지원하고, 취업지원 프로그램과 채용 연계를 돕습니다.",
  },
  {
    code: "03 · TRAINING PARTNER",
    role: "파트너기관",
    name: "한국데이터정보사회연구소(KIDIS)",
    description:
      "훈련생 안내, 교육장과 실습 장비 관리, 수업과 프로젝트 운영을 지원합니다.",
  },
] as const

export const TRAINING_METHODS = [
  {
    index: "01 · 입과 전 선수교육",
    title: "입과 전에 기초를 다집니다.",
    description:
      "합격자에게 개강 전 2주간 약 20시간의 선수교육을 제공할 계획입니다. Python 기초 문법, 기초 통계, 제조업 기본 용어를 학습합니다.",
    meta: "개강 전 2주 · 약 20시간 예정",
  },
  {
    index: "02 · 팀 프로젝트",
    title: "배운 기술을 팀 과제에 적용합니다.",
    description:
      "정규교과에서 만든 데이터 처리 파이프라인, AI 모델, 서비스 화면을 두 차례의 팀 프로젝트에 활용합니다.",
    meta: "1·2차 팀 프로젝트 176시간",
  },
  {
    index: "03 · 현직자 멘토링",
    title: "현직자 피드백을 받아 결과물을 개선합니다.",
    description:
      "제조 현장의 문제를 정의하고, 결과물을 시연한 뒤 성능과 업무 개선 효과를 검토합니다.",
    meta: "LS 계열사 현업 과제 · 현직자 지도",
  },
] as const

export const CORE_SUBJECTS = [
  {
    code: "01",
    hours: "4시간",
    track: "제조 도메인",
    title: "제조업의 이해",
    summary:
      "전선·전력기기·에너지·산업 자동화 등 제조업의 핵심 업무 흐름과 현장 데이터 구조를 이해합니다.",
  },
  {
    code: "02",
    hours: "80시간",
    track: "데이터 엔지니어링",
    title: "Python 기반 제조데이터 엔지니어링",
    summary:
      "Python과 SQL로 제조 데이터를 정제·처리하고, API 수집을 통해 재현 가능한 데이터 파이프라인을 구축합니다.",
  },
  {
    code: "03",
    hours: "88시간",
    track: "분석 · 모델링",
    title: "제조업 특화 모델링",
    summary:
      "공정·품질·설비 데이터를 분석해 불량을 예측하고, 센서 시계열과 제품 이미지로 이상 탐지·불량 검출을 실습합니다.",
  },
  {
    code: "04",
    hours: "88시간",
    track: "생성형 AI",
    title: "제조 특화 LLM·AI Agent 설계 및 구현",
    summary:
      "대규모 언어 모델(LLM)과 검색증강생성(RAG)으로 제조 문서 질의응답을 구현하고 AI 에이전트로 업무를 자동화합니다.",
  },
  {
    code: "05",
    hours: "24시간",
    track: "서비스 인터페이스",
    title: "AI 서비스 UI/UX 설계 및 구현",
    summary:
      "제조 현장 사용자와 업무 흐름을 분석해 대시보드와 화면을 설계하고 AI 모델·에이전트를 연동합니다.",
  },
  {
    code: "06",
    hours: "80시간",
    track: "AI 인프라 · 운영",
    title: "제조 특화 AI 인프라 구축 및 운영",
    summary:
      "제조 현장을 모사한 환경에 AI 서비스를 배포하고, 운영 모니터링과 권한 관리까지 실습합니다.",
  },
] as const

export const TRAINING_PIPELINE_STEPS = [
  {
    label: "입과 전 선수교육",
    meta: "개강 전 2주 · 약 20시간 예정",
  },
  {
    label: "정규교과 · 성수 캠퍼스",
    meta: "6개 핵심 과목 · 364시간",
  },
  {
    label: "팀 프로젝트 · LS미래원",
    meta: "1·2차 합숙형 · 176시간",
  },
  {
    label: "현직자 멘토링 · 취업 연계",
    meta: "코칭 16시간 · 수료 후 6개월 상담",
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
  capacity: "40명",
  startDate: "2027년 2월 23일 예정",
  period: "2027.02.23 ~ 2027.06.09 예정",
  totalHours: "560시간",
  campuses: "정규교과 서울 성수 캠퍼스 · 프로젝트 LS미래원(경기 안성)",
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
    hours: "380시간",
    venue: "서울 성수 · 스페이스에이드 KIDIS 강의장 예정",
    summary:
      "개인 실습용 노트북·모니터가 제공되는 오프라인 환경에서 6개 핵심 과목과 현직자 코칭을 전일제로 이수합니다.",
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
    hours: "180시간",
    venue: "경기 안성 · LS그룹 연수원",
    summary:
      "제조 현업 과제를 팀 단위로 설계·구현해 모사 환경에 배포하고, LS 현직자 피드백으로 완성도를 높입니다.",
    layers: {
      bg: "/assets/campus/miraewon-v2-bg.webp",
      mid: "/assets/campus/miraewon-v2-mid.webp",
      fg: "/assets/campus/miraewon-v2-fg.webp",
    },
    textTopClass: "top-[21%] sm:top-[23%]",
    alt: "경기 안성 LS미래원 현대식 연수원 캠퍼스 전경",
  },
] as const
