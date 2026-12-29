import { CableHero } from "@/components/home/cable-hero"
import { CampusParallaxSection } from "@/components/home/campus-parallax-section"
import { HomeSnapScroll } from "@/components/home/home-snap-scroll"
import { LsRoleSection } from "@/components/home/ls-role-section"
import { TrainingMethodSection } from "@/components/home/training-method-section"
import { JsonLd } from "@/components/seo/json-ld"
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo"
import { COMPANY_INFO } from "@/lib/site-data"

export const metadata = {
  ...pageMetadata(
    "/",
    "공식 홈페이지",
    "LS ACE Academy는 LS그룹이 주도하는 K-디지털 트레이닝 과정입니다. 제조 데이터 분석부터 AI 에이전트 개발까지 배우는 AI 실무교육의 커리큘럼과 모집 일정을 확인하세요."
  ),
  verification: {
    google: "k15vHNbiVWaiYp77KW-BBjQq3JS5wUou--V6YANtmCg",
    other: {
      "naver-site-verification": "a487fdc45c0956aaabb170b07132b723edd69783",
    },
  },
  keywords: [
    SITE_NAME,
    "LS 아카데미",
    "LS 에이스 아카데미",
    "LS AI 아카데미",
    "LS그룹 AI 교육",
    "AI 에이전트 교육",
    "AI 실무교육",
    "제조 AI 교육",
    "AI 국비지원 교육",
    "K-디지털 트레이닝",
  ],
}

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/assets/cloth.webp"
        media="(min-width: 700px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/assets/cable-mobile.webp"
        media="(max-width: 699px)"
        fetchPriority="high"
      />
      <JsonLd
        data={{
          "@type": "WebSite",
          name: SITE_NAME,
          alternateName: ["LS 아카데미", "LS 에이스 아카데미"],
          url: `${SITE_URL}/`,
          inLanguage: "ko-KR",
          publisher: { "@type": "Organization", name: COMPANY_INFO.name },
        }}
      />
      <HomeSnapScroll />
      <div id="home-hero">
        <CableHero />
      </div>
      <LsRoleSection />
      <CampusParallaxSection />
      <TrainingMethodSection />
    </>
  )
}
