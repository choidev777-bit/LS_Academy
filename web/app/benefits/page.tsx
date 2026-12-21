import type { Metadata } from "next"
import { PageStub } from "@/components/site/page-stub"

export const metadata: Metadata = {
  title: "교육혜택",
  description:
    "LS 현직자 참여 강의, 원데이 커피챗, 현직자 특강 및 팀 프로젝트 멘토링 안내",
}

export default function BenefitsPage() {
  return (
    <PageStub
      tag="BENEFITS"
      title="LS 현직자에게 배우고, 현업의 관점에서 프로젝트를 검토합니다"
      description="LS 현직자 참여 강의, 원데이 커피챗, 현직자 특강, 팀 프로젝트 멘토링 등 LS ACE 아카데미만의 현업 연계 혜택을 안내합니다."
      plannedStage="3단계(서브 안내 페이지)"
    />
  )
}
