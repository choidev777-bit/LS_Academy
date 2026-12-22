import { CableHero } from "@/components/home/cable-hero"
import { CampusParallaxSection } from "@/components/home/campus-parallax-section"
import { HomeSnapScroll } from "@/components/home/home-snap-scroll"
import { LsRoleSection } from "@/components/home/ls-role-section"
import { TrainingMethodSection } from "@/components/home/training-method-section"
import { SectionDivider } from "@/components/site/section-divider"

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
      <HomeSnapScroll />
      <div id="home-hero">
        <CableHero />
      </div>
      <SectionDivider tone="brand" />
      <LsRoleSection />
      <SectionDivider />
      <CampusParallaxSection />
      <SectionDivider />
      <TrainingMethodSection />
      <SectionDivider tone="footer" />
    </>
  )
}
