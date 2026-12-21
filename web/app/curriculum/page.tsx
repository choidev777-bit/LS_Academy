import type { Metadata } from "next"
import { PageStub } from "@/components/site/page-stub"

export const metadata: Metadata = {
  title: "커리큘럼",
  description:
    "LS ACE 아카데미 총 560시간 제조 AI 커리큘럼 및 1·2차 팀 프로젝트 안내",
}

export default function CurriculumPage() {
  return (
    <PageStub
      tag="CURRICULUM"
      title="제조 데이터 분석에서 AI 서비스 구현까지"
      description="총 560시간(정규교과 364시간, 팀 프로젝트 176시간, 코칭 및 멘토링 16시간, 발대식·수료식 4시간)의 5대 학습 영역과 두 차례의 팀 프로젝트를 안내합니다."
      plannedStage="2단계(핵심 정보 페이지)"
    />
  )
}
