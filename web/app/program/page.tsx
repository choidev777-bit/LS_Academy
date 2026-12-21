import type { Metadata } from "next"
import { PageStub } from "@/components/site/page-stub"

export const metadata: Metadata = {
  title: "과정안내",
  description:
    "LS ACE 아카데미 1기 모집 일정, 교육 장소(서울 성수 캠퍼스·LS미래원), 선발 절차 및 지원 안내",
}

export default function ProgramPage() {
  return (
    <PageStub
      tag="PROGRAM"
      title="LS ACE 아카데미 1기 과정안내"
      description="정규교과는 서울 성수 캠퍼스에서, 프로젝트는 LS미래원(경기 안성)에서 진행됩니다. 1기 모집 개요, 상태별 지원 안내, 선발 절차 6단계 및 FAQ를 안내합니다."
      plannedStage="2단계(핵심 정보 페이지)"
    />
  )
}
