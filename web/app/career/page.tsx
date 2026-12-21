import type { Metadata } from "next"
import { PageStub } from "@/components/site/page-stub"

export const metadata: Metadata = {
  title: "취업지원",
  description:
    "LS ACE 아카데미 자기소개서·면접·포트폴리오 코칭, 채용 연계 및 수료 후 6개월 상담 안내",
}

export default function CareerPage() {
  return (
    <PageStub
      tag="CAREER"
      title="교육에서 만든 결과물을 지원 서류와 면접에서 설명할 수 있도록 돕습니다"
      description="자기소개서·이력서 코칭, 모의면접, 포트폴리오 정리와 채용 정보 안내, 수료 후 6개월 1:1 취업 상담 프로그램을 안내합니다."
      plannedStage="3단계(서브 안내 페이지)"
    />
  )
}
