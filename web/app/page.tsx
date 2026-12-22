import { CableHero } from "@/components/home/cable-hero"
import { CampusParallaxSection } from "@/components/home/campus-parallax-section"
import { HomeCtaSection } from "@/components/home/home-cta-section"
import { HomeSnapScroll } from "@/components/home/home-snap-scroll"
import { LsRoleSection } from "@/components/home/ls-role-section"
import { TrainingMethodSection } from "@/components/home/training-method-section"
import { SectionDivider } from "@/components/site/section-divider"

export default function HomePage() {
  return (
    <>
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
      <SectionDivider tone="brand" />
      <HomeCtaSection />
      <SectionDivider tone="footer" />
    </>
  )
}
