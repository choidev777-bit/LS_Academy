import { CableHero } from "@/components/home/cable-hero"
import { HomeCtaSection } from "@/components/home/home-cta-section"
import { LsRoleSection } from "@/components/home/ls-role-section"
import { TrainingMethodSection } from "@/components/home/training-method-section"
import { SectionDivider } from "@/components/site/section-divider"

export default function HomePage() {
  return (
    <>
      <CableHero />
      <SectionDivider tone="brand" />
      <LsRoleSection />
      <SectionDivider />
      <TrainingMethodSection />
      <SectionDivider tone="brand" />
      <HomeCtaSection />
      <SectionDivider tone="footer" />
    </>
  )
}
