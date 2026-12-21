import { createRoot } from "react-dom/client";
import tools from "./tools.json";
import { Navigation } from "./Navigation.jsx";
import { useMode } from "./theme";
import { GlobeUI } from "./components/Globe.js";
import { LiveDeploymentUI } from "./components/LiveDeployment.js";
import { ChartsUI } from "./components/Charts.js";
import { FeatureCardUI } from "./components/FeatureCard.js";
import { IntegrationsUI } from "./components/Integrations.js";
import { GuardrailsUI } from "./components/Guardrails.js";
import { CustomersUI } from "./components/Customers.js";
import { UsageUI } from "./components/Usage.js";
import { FAQUI } from "./components/FAQ.js";
import { GetStartedUI } from "./components/GetStarted.js";
import { ScrollHandoffUI } from "./components/ScrollHandoff.js";
import { PriorityMeterUI } from "./components/PriorityMeter.js";
import { CoverageUI } from "./components/Coverage.js";
import { AttackGraphUI } from "./components/AttackGraph.js";

const { default: Globe } = GlobeUI;
const { PipelineCard, EventStreamCard } = LiveDeploymentUI;
const { ThreatActivityChart, IncidentsChart, AttackSurfaceChart } = ChartsUI;
const { default: FeatureCard } = FeatureCardUI;
const { Integrations: ToolGrid } = IntegrationsUI;
const { default: Policy } = GuardrailsUI;
const { default: Customers } = CustomersUI;
const { UsageGraphic } = UsageUI;
const { default: FAQ } = FAQUI;
const { default: GetStarted } = GetStartedUI;
const { ScrollHandoff } = ScrollHandoffUI;
const { PriorityMeter } = PriorityMeterUI;
const { ConnectorCoverageGauge } = CoverageUI;
const { AttackGraphCard } = AttackGraphUI;

function About() {
  return (
    <section
      id={"about"}
      className="relative bg-[#010101] px-[var(--edge)] py-24 text-white antialiased lg:py-32"
    >
      <div
        aria-hidden={true}
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[linear-gradient(to_bottom,#0b43a2_0%,rgba(11,67,162,0.55)_35%,rgba(11,67,162,0.18)_70%,rgba(11,67,162,0)_100%)] sm:h-72 lg:h-96"
      />
      <div
        aria-hidden={true}
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10"
      />
      <div className="relative mx-auto grid max-w-[calc(1710px-2*var(--edge))] items-center gap-16 lg:grid-cols-2 lg:gap-12">
        <div className="flex max-w-[620px] flex-col items-start gap-6">
          <span className="rounded-[4px] bg-[#0b43a2] px-2 py-1 font-['Geist_Mono',monospace] text-sm uppercase leading-none">
            About Swarm
          </span>
          <h2 className="font-['Inter_Tight',sans-serif] text-4xl leading-[1.1] tracking-[-0.02em] sm:text-5xl">
            Security that moves as fast as the threats it stops
          </h2>
          <div className="flex flex-col gap-4 font-['Inter_Tight',sans-serif] text-base leading-relaxed text-[#9fc7ff]">
            <p>
              {
                "AI has changed the attack surface. Adversaries now use models to write malware, impersonate staff and probe systems at machine speed — faster than any human team can respond."
              }
            </p>
            <p>
              {
                "Swarm deploys a coordinated network of autonomous defence agents across your network, cloud, endpoints and AI stack. Each one guards its own corner of the organisation and shares what it learns with the rest, so a threat spotted once is blocked everywhere."
              }
            </p>
          </div>
          <ul className="mt-4 grid w-full gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            <li className="flex flex-col gap-2 bg-[#010101] p-4">
              <span className="font-['Geist_Mono',monospace] text-sm uppercase text-white">
                Detect
              </span>
              <span className="font-['Inter_Tight',sans-serif] text-sm leading-snug text-white/60">
                {
                  "Spot AI-generated phishing, deepfake impersonation and model abuse the moment they appear."
                }
              </span>
            </li>
            <li className="flex flex-col gap-2 bg-[#010101] p-4">
              <span className="font-['Geist_Mono',monospace] text-sm uppercase text-white">
                Contain
              </span>
              <span className="font-['Inter_Tight',sans-serif] text-sm leading-snug text-white/60">
                {
                  "Isolate compromised accounts, endpoints and agents automatically, before an attack can spread."
                }
              </span>
            </li>
            <li className="flex flex-col gap-2 bg-[#010101] p-4">
              <span className="font-['Geist_Mono',monospace] text-sm uppercase text-white">
                Neutralise
              </span>
              <span className="font-['Inter_Tight',sans-serif] text-sm leading-snug text-white/60">
                {
                  "Shut the threat down and harden every system against it, so it never lands twice."
                }
              </span>
            </li>
          </ul>
        </div>
        <div className="relative mx-auto flex w-full max-w-[640px] flex-col gap-4">
          <div className="aspect-square w-full">
            <Globe
              net={"#0b43a2"}
              shimmer={{
                color: "#2C4CFD",
                angle: 90,
                speed: 9,
                style: "sweep",
                width: 10,
              }}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <div className="lg:absolute lg:left-0 lg:top-[6%]">
            <PipelineCard />
          </div>
          <div className="lg:absolute lg:right-0 lg:bottom-[6%]">
            <EventStreamCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function Platform() {
  return (
    <section
      id={"platform"}
      className="border-t border-white/10 bg-[#010101] text-white antialiased"
    >
      <div>
        <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-px bg-white/10 md:grid-cols-2 xl:grid-cols-3">
            <div className="flex min-w-0 flex-col justify-between gap-12 bg-[#010101] px-[var(--pad)] py-12 md:col-span-2 xl:py-16">
              <span className="self-start rounded-[4px] bg-[#0b43a2] px-2 py-1 font-['Geist_Mono',monospace] text-sm uppercase leading-none">
                Platform
              </span>
              <div className="flex flex-col gap-6">
                <h2 className="font-['Inter_Tight',sans-serif] max-w-[820px] text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl xl:text-6xl">
                  {
                    "One platform for every layer of AI risk, from first signal to full containment"
                  }
                </h2>
                <p className="font-['Inter_Tight',sans-serif] max-w-[620px] text-base leading-relaxed text-[#9fc7ff] sm:text-lg">
                  {
                    "Detection, response and model protection that work together as a single, self-coordinating system, so a threat stopped once is stopped everywhere."
                  }
                </p>
              </div>
            </div>
            <figure className="flex min-w-0 flex-col items-center justify-center bg-[#010101] px-5 py-12 sm:px-8 ">
              <span className="rounded-full border border-[#2C4CFD]/40 bg-[#2C4CFD]/15 px-5 py-2 font-['Inter_Tight',sans-serif] text-base leading-none text-[#9fc7ff]">
                Detect
              </span>
              <span aria-hidden={true} className="flex flex-col items-center">
                <span className="size-1.5 -translate-y-px rounded-full bg-[#6f8bff]" />
                <span className="h-8 w-px bg-white/25" />
              </span>
              <div className="w-full max-w-[520px]">
                <ThreatActivityChart />
              </div>
              <figcaption className="mt-6 max-w-[340px] text-center font-['Inter_Tight',sans-serif] text-sm leading-relaxed text-white/50">
                {
                  "Each square is an equal share of events: threats blocked in blue, alerts reviewed and cleared in grey."
                }
              </figcaption>
            </figure>
            <figure className="flex min-w-0 flex-col items-center justify-center bg-[#010101] px-5 py-12 sm:px-8 xl:row-span-2">
              <span className="rounded-full border border-[#2C4CFD]/40 bg-[#2C4CFD]/15 px-5 py-2 font-['Inter_Tight',sans-serif] text-base leading-none text-[#9fc7ff]">
                Contain
              </span>
              <span aria-hidden={true} className="flex flex-col items-center">
                <span className="size-1.5 -translate-y-px rounded-full bg-[#6f8bff]" />
                <span className="h-8 w-px bg-white/25" />
              </span>
              <div className="w-full max-w-[520px]">
                <IncidentsChart />
              </div>
              <figcaption className="mt-6 max-w-[340px] text-center font-['Inter_Tight',sans-serif] text-sm leading-relaxed text-white/50">
                {
                  "Incidents contained automatically, AI-driven attacks stacked under conventional ones."
                }
              </figcaption>
            </figure>
            <FeatureCard className="flex min-w-0 flex-col justify-end gap-3 bg-[#010101] px-[var(--pad)] py-8 sm:py-10">
              <span className="font-['Geist_Mono',monospace] text-xs uppercase text-[#6f8bff]">
                01 · Autonomous agents
              </span>
              <h3 className="font-['Inter_Tight',sans-serif] text-2xl leading-tight tracking-[-0.01em]">
                A swarm that defends itself
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-sm leading-relaxed text-white/60">
                {
                  "Defence agents across network, cloud, endpoints and AI stack, sharing what they learn instantly."
                }
              </p>
            </FeatureCard>
            <FeatureCard className="flex min-w-0 flex-col justify-end gap-3 bg-[#010101] px-[var(--pad)] py-8 sm:py-10">
              <span className="font-['Geist_Mono',monospace] text-xs uppercase text-[#6f8bff]">
                02 · AI threat detection
              </span>
              <h3 className="font-['Inter_Tight',sans-serif] text-2xl leading-tight tracking-[-0.01em]">
                Catch attacks humans can't
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-sm leading-relaxed text-white/60">
                {
                  "Models that spot deepfakes, AI-written phishing and prompt injection as they happen."
                }
              </p>
            </FeatureCard>
            <FeatureCard className="flex min-w-0 flex-col justify-end gap-3 bg-[#010101] px-[var(--pad)] py-8 sm:py-10">
              <span className="font-['Geist_Mono',monospace] text-xs uppercase text-[#6f8bff]">
                03 · Real-time containment
              </span>
              <h3 className="font-['Inter_Tight',sans-serif] text-2xl leading-tight tracking-[-0.01em]">
                Respond in milliseconds
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-sm leading-relaxed text-white/60">
                {
                  "Compromised accounts, devices and agents isolated automatically, before an attack spreads."
                }
              </p>
            </FeatureCard>
            <FeatureCard className="flex min-w-0 flex-col justify-end gap-3 bg-[#010101] px-[var(--pad)] py-8 sm:py-10">
              <span className="font-['Geist_Mono',monospace] text-xs uppercase text-[#6f8bff]">
                {"04 · Model & agent security"}
              </span>
              <h3 className="font-['Inter_Tight',sans-serif] text-2xl leading-tight tracking-[-0.01em]">
                Protect the AI you run
              </h3>
              <p className="font-['Inter_Tight',sans-serif] text-sm leading-relaxed text-white/60">
                {
                  "An inline firewall that blocks injection and data leaks on every prompt and response."
                }
              </p>
            </FeatureCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function AttackSurface() {
  return (
    <section
      id={"attack-surface"}
      className="border-t border-white/10 bg-[#010101] text-white antialiased"
    >
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
          <div className="flex flex-col items-center gap-6 px-[var(--pad)] pt-12 pb-12 text-center lg:pt-16 lg:pb-16">
            <span className="rounded-[4px] bg-[#0b43a2] px-2 py-1 font-['Geist_Mono',monospace] text-sm uppercase leading-none">
              Attack surface
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] max-w-[820px] text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl">
              Your whole attack surface, ranked by what to fix first
            </h2>
            <p className="font-['Inter_Tight',sans-serif] max-w-[560px] text-base leading-relaxed text-[#9fc7ff] sm:text-lg">
              {
                "Swarm maps every asset, identity and AI model it protects, shows where coverage is missing, and puts the riskiest gaps at the top of the list."
              }
            </p>
          </div>
        </div>
      </div>
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-[1710px] px-[calc(var(--rail)+2px)] py-px">
          <div
            role={"img"}
            aria-label={
              "Illustration: the Swarm attack surface view, with a breakdown of assets and identities, priority actions and connector coverage"
            }
            className="flex h-[1490px] rounded-[24px] bg-[#121318] p-1.5 sm:h-[1380px] lg:h-[895px] font-['Inter_Tight',sans-serif]"
          >
            <aside className="hidden w-[265px] shrink-0 flex-col items-start gap-0.5 overflow-hidden pt-4 pr-3.5 pb-4 pl-4 xl:flex font-['Inter_Tight',sans-serif]">
              <div className="flex items-center gap-2.5 self-stretch px-0.5 pb-[18px]">
                <div
                  className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-transparent"
                  style={{
                    background:
                      "linear-gradient(in oklab, color-mix(in oklab, #2c4cfd, #fff 18%), color-mix(in oklab, #2c4cfd, #000 24%)) padding-box, linear-gradient(in oklab 160deg, #fff 0%, #b7b9c1 26%, #f7f7f9 48%, #9a9ca5 72%, #e3e4e8 100%) border-box",
                    boxShadow:
                      "inset 0 1px 0 rgb(255 255 255 / 0.35), inset 0 -1px 0 rgb(0 0 0 / 0.18), 0 1px 2px rgb(0 0 0 / 0.12), 0 0.7em 1.5em -0.7em color-mix(in srgb, #2c4cfd 70%, #000)",
                  }}
                >
                  <img
                    src={"assets/brand/swarm-ai-logomark.svg"}
                    alt={""}
                    width={20}
                    height={20}
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="text-base leading-[19px] font-semibold text-white">
                    Swarm
                  </span>
                  <span className="truncate text-sm leading-[17px] text-[#6c6f78]">
                    Meridian Holdings
                  </span>
                </div>
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#6c6f78]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M6.00449 12.5V12M18.0045 12.5V12M12.0045 12.5V12M7.00449 12.5C7.00449 11.9477 6.55677 11.5 6.00449 11.5C5.4522 11.5 5.00449 11.9477 5.00449 12.5C5.00449 13.0523 5.4522 13.5 6.00449 13.5C6.55677 13.5 7.00449 13.0523 7.00449 12.5ZM19.0045 12.5C19.0045 11.9477 18.5568 11.5 18.0045 11.5C17.4522 11.5 17.0045 11.9477 17.0045 12.5C17.0045 13.0523 17.4522 13.5 18.0045 13.5C18.5568 13.5 19.0045 13.0523 19.0045 12.5ZM13.0045 12.5C13.0045 11.9477 12.5568 11.5 12.0045 11.5C11.4522 11.5 11.0045 11.9477 11.0045 12.5C11.0045 13.0523 11.4522 13.5 12.0045 13.5C12.5568 13.5 13.0045 13.0523 13.0045 12.5Z"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
              </div>
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M3 11.9896V14.5C3 17.7998 3 19.4497 4.02513 20.4749C5.05025 21.5 6.70017 21.5 10 21.5H14C17.2998 21.5 18.9497 21.5 19.9749 20.4749C21 19.4497 21 17.7998 21 14.5V11.9896C21 10.3083 21 9.46773 20.6441 8.74005C20.2882 8.01237 19.6247 7.49628 18.2976 6.46411L16.2976 4.90855C14.2331 3.30285 13.2009 2.5 12 2.5C10.7991 2.5 9.76689 3.30285 7.70242 4.90855L5.70241 6.46411C4.37533 7.49628 3.71179 8.01237 3.3559 8.74005C3 9.46773 3 10.3083 3 11.9896Z"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  Overview
                </span>
                {null}
                {null}
              </div>
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M16.5962 16.5962C14.0578 19.1346 9.94221 19.1346 7.40381 16.5962C4.8654 14.0578 4.8654 9.94221 7.40381 7.40381C8.92815 5.87946 11.0212 5.27051 13 5.57693"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M12 12L16.9497 7.05025C17.9829 6.01707 18.4995 5.50048 18.3867 4.75173C18.2739 4.00298 17.7382 3.7198 16.6667 3.15343C15.2736 2.41699 13.6855 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 10.5778 21.7031 9.22492 21.1679 8"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  Threat monitor
                </span>
                {null}
                {null}
              </div>
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M3.01309 4.99084C2.89323 6.05084 3.55249 8.42285 6.48923 8.42285"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M17.5951 8.38081C18.8357 8.57881 21.1132 7.49881 20.9957 5.00281"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M20.9928 20.9989C21.0528 19.9429 20.1777 17.5549 17.599 17.4229"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M6.45163 17.4708C5.65013 17.2308 3.01306 18.3348 3.01306 20.9988"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M9.3299 6.11884C9.35388 5.09884 9.84533 2.99884 12.0029 2.99884C13.9208 2.99884 14.5861 4.61884 14.676 6.11884M6.26131 9.41884C6.38118 8.63884 7.29216 6.81484 9.36586 6.63484C11.4635 6.55564 14.3403 6.58684 14.8797 6.67084C15.5869 6.73377 17.2951 7.43884 17.7506 9.41884C17.9124 10.4388 17.8285 11.8788 17.8524 12.7188C17.8165 13.5588 17.9207 15.2623 17.7565 16.1388C17.6367 17.0988 16.9894 18.4668 16.1024 19.3068C14.7838 20.7228 11.1639 22.2108 8.03534 19.4508C6.41713 17.8908 6.30925 16.3788 6.18939 15.7788C6.15725 15.4571 6.15875 13.8763 6.16541 12.3588C6.14144 11.046 6.17235 9.78063 6.26131 9.41884Z"
                    }
                    stroke={"currentColor"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={"M3.01306 12.8988H5.9498"}
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={"M20.9929 12.8988L18.1161 12.8988"}
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={"M12.0033 16.4988L12.0033 20.2788"}
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  Vulnerabilities
                </span>
                <span data-charts={true} className="contents">
                  <span className="flex shrink-0 items-center rounded-full bg-error-50 px-2.5 py-1 text-error-500">
                    <span className="typo-label-01-medium hug-w">24</span>
                  </span>
                </span>
                {null}
              </div>
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M12 2C14.5009 2 16.8165 2.55382 18.7088 3.49534C19.6368 3.95706 20.1008 4.18791 20.5504 4.91378C21 5.63966 21 6.34249 21 7.74814L21 11.2371C21 16.9205 16.4576 20.0804 13.8269 21.4338C13.0933 21.8113 12.7265 22 12 22C11.2735 22 10.9067 21.8113 10.173 21.4338C7.54236 20.0804 3 16.9205 3 11.2371V7.74814C3 6.34248 3 5.63965 3.4496 4.91378C3.89919 4.18792 4.36318 3.95706 5.29116 3.49534C7.1835 2.55382 9.4991 2 12 2Z"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M12 9.125V11M12 11V12.875M12 11H10.5M12 11H13.5M15 11L13.6987 10.5662C13.1015 10.3672 12.6328 9.89853 12.4338 9.30132L12 8L11.5662 9.30132C11.3672 9.89853 10.8985 10.3672 10.3013 10.5662L9 11L10.3013 11.4338C10.8985 11.6328 11.3672 12.1015 11.5662 12.6987L12 14L12.4338 12.6987C12.6328 12.1015 13.1015 11.6328 13.6987 11.4338L15 11Z"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  AI pentests
                </span>
                {null}
                {null}
              </div>
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M5.22576 11.3294L12.224 2.34651C12.7713 1.64397 13.7972 2.08124 13.7972 3.01707V9.96994C13.7972 10.5305 14.1995 10.985 14.6958 10.985H18.0996C18.8729 10.985 19.2851 12.0149 18.7742 12.6706L11.776 21.6535C11.2287 22.356 10.2028 21.9188 10.2028 20.9829V14.0301C10.2028 13.4695 9.80048 13.015 9.3042 13.015H5.90035C5.12711 13.015 4.71494 11.9851 5.22576 11.3294Z"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  Incidents
                </span>
                <span data-charts={true} className="contents">
                  <span className="flex shrink-0 items-center rounded-full bg-error-50 px-2.5 py-1 text-error-500">
                    <span className="typo-label-01-medium hug-w">3</span>
                  </span>
                </span>
                {null}
              </div>
              <div className="flex h-[30px] items-center gap-1 self-stretch rounded-[10px] bg-[#2C4CFD] px-2 py-1.5 shadow-[0_1.4px_1px_rgb(0_0_0/0.06),0_0_1px_rgb(0_0_0/0.25),0_6px_20px_-8px_#2C4CFD]">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-white"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M21 21H10C6.70017 21 5.05025 21 4.02513 19.9749C3 18.9497 3 17.2998 3 14V3"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M5 20C5.43938 16.8438 7.67642 8.7643 10.4282 8.7643C12.3301 8.7643 12.8226 12.6353 14.6864 12.6353C17.8931 12.6353 17.4282 4 21 4"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="flex-1 text-sm leading-[17px] font-semibold text-white">
                  Attack surface
                </span>
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-white/80"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
              </div>
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M3.74416 16.1113L8.66248 12.5982C9.18807 12.2228 9.5 11.6167 9.5 10.9708V7.5C9.5 4.73858 11.7386 2.5 14.5 2.5H18L14.9811 6.81268C14.7029 7.2102 14.7501 7.75013 15.0932 8.09325L15.9068 8.90675C16.2499 9.24987 16.7898 9.29714 17.1873 9.01888L21.5 6V9.5C21.5 12.2614 19.2614 14.5 16.5 14.5H13.0292C12.3833 14.5 11.7772 14.8119 11.4018 15.3375L7.88869 20.2558C7.33099 21.0366 6.43055 21.5 5.47105 21.5C3.83018 21.5 2.5 20.1698 2.5 18.529C2.5 17.5695 2.96338 16.669 3.74416 16.1113Z"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  Fix requests
                </span>
                <span data-charts={true} className="contents">
                  <span className="flex shrink-0 items-center rounded-full bg-error-50 px-2.5 py-1 text-error-500">
                    <span className="typo-label-01-medium hug-w">7</span>
                  </span>
                </span>
                {null}
              </div>
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <circle
                    cx={"12"}
                    cy={"12"}
                    r={"10"}
                    stroke={"currentColor"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M8 12C8 18 12 22 12 22C12 22 16 18 16 12C16 6 12 2 12 2C12 2 8 6 8 12Z"
                    }
                    stroke={"currentColor"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={"M21 15H3"}
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={"M21 9H3"}
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  Assets
                </span>
                {null}
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#6c6f78]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
              </div>
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <circle
                    cx={"18"}
                    cy={"5"}
                    r={"3"}
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                  <circle
                    cx={"6"}
                    cy={"19"}
                    r={"3"}
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M12 5H8.5C6.567 5 5 6.567 5 8.5C5 10.433 6.567 12 8.5 12H15.5C17.433 12 19 13.567 19 15.5C19 17.433 17.433 19 15.5 19H12"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  Attack paths
                </span>
                <span data-charts={true} className="contents">
                  <span className="flex shrink-0 items-center rounded-full bg-error-50 px-2.5 py-1 text-error-500">
                    <span className="typo-label-01-medium hug-w">5</span>
                  </span>
                </span>
                {null}
              </div>
              <div
                aria-hidden={true}
                className="mx-2.5 my-2 h-px self-stretch bg-[#1f2027]"
              />
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <path
                    d={
                      "M3.95631 10.5829L3.03254 9.07084C2.74505 8.60024 2.7389 8.00978 3.01652 7.5333L3.63533 6.47124C3.90953 6.00064 4.41721 5.71571 4.96162 5.7269L6.69131 5.76245C6.92616 5.76728 7.15379 5.68727 7.34333 5.54846C7.79531 5.21745 8.28334 4.93276 8.80042 4.70139C9.01191 4.60675 9.19222 4.45165 9.30469 4.24903L10.1203 2.77965C10.3847 2.30328 10.8865 2.00781 11.4312 2.00781H12.6937C13.2384 2.00781 13.7403 2.30329 14.0047 2.77966L14.8202 4.24902C14.9327 4.45165 15.113 4.60675 15.3245 4.70139C15.8416 4.93274 16.3296 5.2174 16.7815 5.54838C16.9711 5.68718 17.1987 5.76718 17.4336 5.76235L19.1634 5.72676C19.7078 5.71557 20.2155 6.00049 20.4897 6.47111L21.1085 7.53314C21.3862 8.00963 21.38 8.60009 21.0925 9.07068L20.1687 10.5828C20.0481 10.7803 20.002 11.0134 20.0235 11.2439C20.0707 11.7486 20.0707 12.267 20.0235 12.7717C20.002 13.0022 20.0481 13.2353 20.1687 13.4329L21.0924 14.9448C21.3799 15.4154 21.3861 16.0058 21.1084 16.4823L20.4896 17.5444C20.2154 18.015 19.7077 18.2999 19.1633 18.2887L17.4338 18.2531C17.1989 18.2483 16.9713 18.3283 16.7817 18.4671C16.3297 18.7982 15.8416 19.0829 15.3245 19.3142C15.113 19.4089 14.9327 19.564 14.8202 19.7666L14.0047 21.236C13.7403 21.7123 13.2384 22.0078 12.6937 22.0078H11.4312C10.8866 22.0078 10.3847 21.7123 10.1203 21.236L9.30468 19.7665C9.19222 19.5639 9.01191 19.4088 8.80042 19.3142C8.28329 19.0828 7.79519 18.798 7.34316 18.467C7.15362 18.3282 6.92597 18.2482 6.69111 18.253L4.96175 18.2886C4.41733 18.2998 3.90963 18.0148 3.63543 17.5442L3.01663 16.4822C2.739 16.0057 2.74515 15.4152 3.03264 14.9446L3.95631 13.4327C4.07699 13.2351 4.12309 13.002 4.10154 12.7715C4.05437 12.267 4.05438 11.7486 4.10154 11.244C4.12308 11.0135 4.07699 10.7805 3.95631 10.5829Z"
                    }
                    stroke={"currentColor"}
                    strokeWidth={1.75}
                  />
                  <circle
                    cx={"12.0625"}
                    cy={"12.0078"}
                    r={"3.5"}
                    stroke={"currentColor"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  Settings
                </span>
                {null}
                {null}
              </div>
              <div className="flex items-center gap-2.5 self-stretch rounded-[10px] px-2.5 py-2">
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={16}
                  height={16}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  color={"currentColor"}
                  className="size-4 shrink-0 text-[#a6a9b2]"
                  strokeWidth={1.75}
                  stroke={"currentColor"}
                  aria-hidden={true}
                >
                  <circle
                    cx={"12"}
                    cy={"12"}
                    r={"10"}
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M9.5 9.5C9.5 8.11929 10.6193 7 12 7C13.3807 7 14.5 8.11929 14.5 9.5C14.5 10.3569 14.0689 11.1131 13.4117 11.5636C12.7283 12.0319 12 12.6716 12 13.5"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                  <path
                    d={
                      "M12.125 16.75H12M12.25 16.75C12.25 16.8881 12.1381 17 12 17C11.8619 17 11.75 16.8881 11.75 16.75C11.75 16.6119 11.8619 16.5 12 16.5C12.1381 16.5 12.25 16.6119 12.25 16.75Z"
                    }
                    stroke={"currentColor"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    strokeWidth={1.75}
                  />
                </svg>
                <span className="min-w-0 flex-1 text-sm leading-[17px] font-medium text-[#a6a9b2]">
                  Docs
                </span>
                {null}
                {null}
              </div>
              <div className="min-h-0 flex-1" />
              <div className="flex flex-col gap-2.5 self-stretch rounded-[14px] bg-[#0b0c10] p-[15px] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]">
                <div className="flex items-center">
                  <span className="flex-1 text-sm leading-[17px] font-semibold text-white">
                    Agents
                  </span>
                  <span className="text-xs leading-[15px] font-medium text-[#6c6f78]">
                    3 live
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="size-1.5 shrink-0 rounded-full"
                    style={{ background: "#15a150" }}
                  />
                  <span className="min-w-0 flex-1 text-xs leading-[15px] font-medium text-[#a6a9b2]">
                    Triage
                  </span>
                  <span className="flex items-center gap-1.5 text-xs leading-[15px] font-semibold text-white">
                    {false}
                    Ready
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="size-1.5 shrink-0 rounded-full"
                    style={{ background: "#2f7bf5" }}
                  />
                  <span className="min-w-0 flex-1 text-xs leading-[15px] font-medium text-[#a6a9b2]">
                    Threat hunt
                  </span>
                  <span className="flex items-center gap-1.5 text-xs leading-[15px] font-semibold text-white">
                    <span
                      aria-hidden={true}
                      className="size-2.5 shrink-0 rounded-full border-[1.5px] border-current/20 motion-safe:animate-spin"
                      style={{ borderTopColor: "#2f7bf5" }}
                    />
                    Scanning
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="size-1.5 shrink-0 rounded-full"
                    style={{ background: "#f08a3c" }}
                  />
                  <span className="min-w-0 flex-1 text-xs leading-[15px] font-medium text-[#a6a9b2]">
                    Remediation
                  </span>
                  <span className="flex items-center gap-1.5 text-xs leading-[15px] font-semibold text-[#f08a3c]">
                    {false}
                    Approval
                  </span>
                </div>
              </div>
              <div className="size-2.5 shrink-0" />
              <div className="flex flex-col gap-2.5 self-stretch rounded-[14px] bg-[#0b0c10] p-[15px] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]">
                <div className="flex items-center gap-2">
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#2C4CFD] shadow-[inset_0_4px_7px_rgb(255_255_255/0.35)]">
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      width={14}
                      height={14}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      color={"currentColor"}
                      className="size-3.5 text-white"
                      strokeWidth={1.75}
                      stroke={"currentColor"}
                      aria-hidden={true}
                    >
                      <path
                        d={"M8 7L16 7"}
                        stroke={"currentColor"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        strokeWidth={1.75}
                      />
                      <path
                        d={"M8 11L12 11"}
                        stroke={"currentColor"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        strokeWidth={1.75}
                      />
                      <path
                        d={
                          "M13 21.5V21C13 18.1716 13 16.7574 13.8787 15.8787C14.7574 15 16.1716 15 19 15H19.5M20 13.3431V10C20 6.22876 20 4.34315 18.8284 3.17157C17.6569 2 15.7712 2 12 2C8.22877 2 6.34315 2 5.17157 3.17157C4 4.34314 4 6.22876 4 10L4 14.5442C4 17.7892 4 19.4117 4.88607 20.5107C5.06508 20.7327 5.26731 20.9349 5.48933 21.1139C6.58831 22 8.21082 22 11.4558 22C12.1614 22 12.5141 22 12.8372 21.886C12.9044 21.8623 12.9702 21.835 13.0345 21.8043C13.3436 21.6564 13.593 21.407 14.0919 20.9081L18.8284 16.1716C19.4065 15.5935 19.6955 15.3045 19.8478 14.9369C20 14.5694 20 14.1606 20 13.3431Z"
                        }
                        stroke={"currentColor"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        strokeWidth={1.75}
                      />
                    </svg>
                  </div>
                  <span className="text-sm leading-[17px] font-semibold text-white">
                    Weekly risk report
                  </span>
                </div>
                <p className="text-xs leading-[15px] text-[#a6a9b2]">
                  {
                    "Your Nov 30 – Dec 6 report for Meridian Holdings is ready to share."
                  }
                </p>
                <div className="flex items-center justify-center gap-1.5 rounded-[10px] bg-[#1a1b21] p-2 shadow-[inset_0_0.5px_0.5px_rgb(255_255_255/0.14)]">
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={14}
                    height={14}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    color={"currentColor"}
                    className="size-3.5 text-white"
                    strokeWidth={1.75}
                    stroke={"currentColor"}
                    aria-hidden={true}
                  >
                    <path
                      d={
                        "M2.99969 17.0002C2.99969 17.9302 2.99969 18.3952 3.10192 18.7767C3.37932 19.8119 4.18796 20.6206 5.22324 20.898C5.60474 21.0002 6.06972 21.0002 6.99969 21.0002L16.9997 21.0002C17.9297 21.0002 18.3947 21.0002 18.7762 20.898C19.8114 20.6206 20.6201 19.8119 20.8975 18.7767C20.9997 18.3952 20.9997 17.9302 20.9997 17.0002"
                      }
                      stroke={"currentColor"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      strokeWidth={1.75}
                    />
                    <path
                      d={
                        "M16.4998 11.5002C16.4998 11.5002 13.1856 16.0002 11.9997 16.0002C10.8139 16.0002 7.49976 11.5002 7.49976 11.5002M11.9997 15.0002V3.00016"
                      }
                      stroke={"currentColor"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      strokeWidth={1.75}
                    />
                  </svg>
                  <span className="text-xs leading-[15px] font-semibold text-white">
                    Download PDF
                  </span>
                </div>
              </div>
            </aside>
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-[18px] bg-[#0b0c10] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]">
              <div className="flex min-h-[53px] shrink-0 items-center gap-3 border-b border-[#1f2027] px-5 py-2 sm:px-7">
                <span className="text-sm text-white">Command centre</span>
                <span className="flex items-center gap-1 text-sm text-[#6c6f78]">
                  Meridian Holdings
                  <svg
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={1.5}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className="size-4"
                    aria-hidden={true}
                  >
                    <path
                      d={
                        "M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"
                      }
                    />
                  </svg>
                </span>
                <div className="ml-auto hidden shrink-0 items-center gap-3 sm:flex">
                  <div className="hidden h-9 w-[163px] items-center gap-2 rounded-[10px] pr-2 pl-3 lg:flex bg-[#121318] shadow-[inset_0_0_0_1px_#1f2027,0_2px_4px_rgb(0_0_0/0.2)]">
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      width={16}
                      height={16}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      color={"currentColor"}
                      className="shrink-0 text-[#a6a9b2]"
                      strokeWidth={1.75}
                      stroke={"currentColor"}
                      aria-hidden={true}
                    >
                      <path
                        d={"M17 17L21 21"}
                        stroke={"currentColor"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        strokeWidth={1.75}
                      />
                      <path
                        d={
                          "M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z"
                        }
                        stroke={"currentColor"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        strokeWidth={1.75}
                      />
                    </svg>
                    <span className="flex-1 text-sm leading-none text-[#6c6f78]">
                      Search
                    </span>
                    <kbd className="flex h-5 items-center gap-px rounded-md bg-[#0b0c10] px-[5px] font-[inherit] text-xs leading-none text-[#6c6f78] shadow-[inset_0_0_0_1px_#1f2027]">
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={12}
                        height={12}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        color={"currentColor"}
                        className=""
                        strokeWidth={2}
                        stroke={"currentColor"}
                        aria-hidden={true}
                      >
                        <path
                          d={"M15 9V15H9V9H15Z"}
                          stroke={"currentColor"}
                          strokeLinejoin={"round"}
                          strokeWidth={2}
                        />
                        <path
                          d={
                            "M15 15H18C19.6569 15 21 16.3431 21 18C21 19.6569 19.6569 21 18 21C16.3431 21 15 19.6569 15 18V15Z"
                          }
                          stroke={"currentColor"}
                          strokeLinejoin={"round"}
                          strokeWidth={2}
                        />
                        <path
                          d={
                            "M9 15.002H6C4.34315 15.002 3 16.3451 3 18.002C3 19.6588 4.34315 21.002 6 21.002C7.65685 21.002 9 19.6588 9 18.002V15.002Z"
                          }
                          stroke={"currentColor"}
                          strokeLinejoin={"round"}
                          strokeWidth={2}
                        />
                        <path
                          d={
                            "M15 9L15 6C15 4.34315 16.3431 3 18 3C19.6569 3 21 4.34315 21 6C21 7.65685 19.6569 9 18 9H15Z"
                          }
                          stroke={"currentColor"}
                          strokeLinejoin={"round"}
                          strokeWidth={2}
                        />
                        <path
                          d={
                            "M9 9V6C9 4.34315 7.65685 3 6 3C4.34315 3 3 4.34315 3 6C3 7.65685 4.34315 9 6 9H9Z"
                          }
                          stroke={"currentColor"}
                          strokeLinejoin={"round"}
                          strokeWidth={2}
                        />
                      </svg>
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={10}
                        height={10}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        color={"currentColor"}
                        className=""
                        strokeWidth={2}
                        stroke={"currentColor"}
                        aria-hidden={true}
                      >
                        <path
                          d={"M12 4V20M20 12H4"}
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={2}
                        />
                      </svg>
                      K
                    </kbd>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 items-center gap-[5px] rounded-full pr-1 pl-2.5 bg-[#121318] shadow-[inset_0_0_0_1px_#1f2027,0_2px_4px_rgb(0_0_0/0.2)]">
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={18}
                        height={18}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        color={"currentColor"}
                        className="text-[#a6a9b2]"
                        strokeWidth={1.75}
                        stroke={"currentColor"}
                        aria-hidden={true}
                      >
                        <path
                          d={"M4 5L20 5"}
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={1.75}
                        />
                        <path
                          d={"M4 12L20 12"}
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={1.75}
                        />
                        <path
                          d={"M4 19L20 19"}
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={1.75}
                        />
                      </svg>
                      <span className="flex size-7 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2C4CFD,#0b43a2)] text-[11px] leading-none font-semibold text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]">
                        AM
                      </span>
                    </div>
                    <div className="flex size-9 items-center justify-center rounded-full bg-[#121318] shadow-[inset_0_0_0_1px_#1f2027,0_2px_4px_rgb(0_0_0/0.2)]">
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={16}
                        height={16}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        color={"currentColor"}
                        className="text-[#a6a9b2]"
                        strokeWidth={1.75}
                        stroke={"currentColor"}
                        aria-hidden={true}
                      >
                        <path
                          d={
                            "M15.5 18C15.5 19.933 13.933 21.5 12 21.5C10.067 21.5 8.5 19.933 8.5 18"
                          }
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={1.75}
                        />
                        <path
                          d={
                            "M19.2311 18H4.76887C3.79195 18 3 17.208 3 16.2311C3 15.762 3.18636 15.3121 3.51809 14.9803L4.12132 14.3771C4.68393 13.8145 5 13.0514 5 12.2558V9.5C5 5.63401 8.13401 2.5 12 2.5C15.866 2.5 19 5.634 19 9.5V12.2558C19 13.0514 19.3161 13.8145 19.8787 14.3771L20.4819 14.9803C20.8136 15.3121 21 15.762 21 16.2311C21 17.208 20.208 18 19.2311 18Z"
                          }
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={1.75}
                        />
                      </svg>
                    </div>
                    <div className="flex size-9 items-center justify-center rounded-full bg-[#2C4CFD] shadow-[inset_0_4px_7px_rgb(255_255_255/0.35)]">
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={20}
                        height={20}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        color={"currentColor"}
                        className="text-white"
                        strokeWidth={1.8}
                        stroke={"currentColor"}
                        aria-hidden={true}
                      >
                        <path
                          d={"M12 4V20M20 12H4"}
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={1.8}
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <ScrollHandoff className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4 sm:p-7 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/15 hover:[&::-webkit-scrollbar-thumb]:bg-white/25 [&::-webkit-scrollbar-track]:my-2 [&::-webkit-scrollbar-track]:bg-transparent supports-[-moz-appearance:none]:[scrollbar-color:rgb(255_255_255/0.15)_transparent] supports-[-moz-appearance:none]:[scrollbar-width:thin]">
                <span className="text-lg leading-none text-white sm:text-xl">
                  Attack surface
                </span>
                <div className="flex flex-col p-0.5 rounded-2xl bg-[#121318] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]">
                  <div className="flex min-h-[52px] items-center justify-between gap-4 py-2 pl-3.5 pr-2">
                    <span className="truncate text-sm font-semibold leading-none text-white">
                      Your attack surface
                    </span>
                    <span className="hidden shrink-0 items-center gap-1.5 px-1.5 py-2 text-xs leading-none text-white/85 sm:inline-flex">
                      Query your attack surface
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={14}
                        height={14}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        color={"currentColor"}
                        className=""
                      >
                        <path
                          d={"M16.5 7.5L6 18"}
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeWidth={"1.5"}
                        />
                        <path
                          d={
                            "M8 6.18791C8 6.18791 16.0479 5.50949 17.2692 6.73079C18.4906 7.95209 17.812 16 17.812 16"
                          }
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={"1.5"}
                        />
                      </svg>
                    </span>
                  </div>
                  <div className="flex flex-col gap-5 p-4 sm:p-5 rounded-[14px] bg-[#0b0c10] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]">
                    <AttackSurfaceChart />
                  </div>
                </div>
                <div className="flex flex-col p-0.5 rounded-2xl bg-[#121318] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]">
                  <div className="flex min-h-[52px] items-center justify-between gap-4 py-2 pl-3.5 pr-2">
                    <span className="truncate text-sm font-semibold leading-none text-white">
                      Priority actions
                    </span>
                    <span className="hidden shrink-0 items-center gap-1.5 px-1.5 py-2 text-xs leading-none text-white/85 sm:inline-flex">
                      View all
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={14}
                        height={14}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        color={"currentColor"}
                        className=""
                      >
                        <path
                          d={"M16.5 7.5L6 18"}
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeWidth={"1.5"}
                        />
                        <path
                          d={
                            "M8 6.18791C8 6.18791 16.0479 5.50949 17.2692 6.73079C18.4906 7.95209 17.812 16 17.812 16"
                          }
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={"1.5"}
                        />
                      </svg>
                    </span>
                  </div>
                  <div className="flex flex-col overflow-hidden rounded-[14px] bg-[#0b0c10] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]">
                    <div className="grid gap-px bg-[#1f2027] lg:grid-cols-3">
                      <div className="flex flex-col gap-6 p-4 sm:p-5 bg-[#0b0c10]">
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-[#2C4CFD] shadow-[inset_0_4px_7px_rgb(255_255_255/0.35)] supports-[corner-shape:squircle]:rounded-full supports-[corner-shape:squircle]:[corner-shape:squircle] text-white">
                            <svg
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={1.5}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              className="size-[18px]"
                              aria-hidden={true}
                            >
                              <path
                                d={
                                  "M14 22H16M14 22C13.1716 22 12.5 21.3284 12.5 20.5V18L12 18M14 22H10M10 22H8M10 22C10.8284 22 11.5 21.3284 11.5 20.5V18L12 18M12 18V22"
                                }
                              />
                              <path
                                d={
                                  "M11 4H8C5.17157 4 3.75736 4 2.87868 4.87868C2 5.75736 2 7.17157 2 10V12C2 14.8284 2 16.2426 2.87868 17.1213C3.75736 18 5.17157 18 8 18H16C18.8284 18 20.2426 18 21.1213 17.1213C21.8897 16.3529 21.9862 15.175 21.9983 13"
                                }
                              />
                              <path
                                d={
                                  "M22 5.62043V3.6493C22 3.3393 21.7723 3.08201 21.477 3.02921C20.2869 2.81643 19.299 2.34309 18.817 2.08062C18.6197 1.97313 18.3803 1.97313 18.183 2.08062C17.701 2.34309 16.7131 2.81643 15.523 3.02921C15.2277 3.08201 15 3.3393 15 3.6493V5.62043C15 8.19182 17.5424 9.59437 18.2935 9.9526C18.426 10.0158 18.574 10.0158 18.7065 9.9526C19.4576 9.59437 22 8.19182 22 5.62043Z"
                                }
                              />
                            </svg>
                          </span>
                          <span className="min-w-0 flex-1 text-sm leading-tight text-white">
                            Assets without agents
                          </span>
                          <span data-charts={true} className="contents">
                            <span
                              data-slot={"chart-change-badge"}
                              className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 transition-colors duration-300 motion-reduce:transition-none bg-primary-green-50 text-primary-green-500"
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 12 12"}
                                fill={"currentColor"}
                                aria-hidden={true}
                                data-slot={"icon"}
                                className="shrink-0"
                              >
                                <path
                                  fillRule={"evenodd"}
                                  clipRule={"evenodd"}
                                  d={
                                    "M6 0.5C9.03756 0.5 11.5 2.96243 11.5 6C11.5 9.03757 9.03757 11.5 6 11.5C2.96243 11.5 0.5 9.03757 0.5 6C0.499999 2.96243 2.96243 0.5 6 0.5ZM6 3.5C5.72386 3.5 5.5 3.72386 5.5 4V6.79289L4.35355 5.64645C4.15829 5.45118 3.84171 5.45118 3.64645 5.64645C3.45118 5.84171 3.45118 6.15829 3.64645 6.35355L5.64645 8.35355C5.84171 8.54882 6.15829 8.54882 6.35355 8.35355L8.35355 6.35355C8.54882 6.15829 8.54882 5.84171 8.35355 5.64645C8.15829 5.45118 7.84171 5.45118 7.64645 5.64645L6.5 6.79289V4C6.5 3.72386 6.27614 3.5 6 3.5Z"
                                  }
                                />
                              </svg>
                              <span className="sr-only">Down</span>
                              <span className="typo-label-01-medium hug-w">
                                3%
                              </span>
                            </span>
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#6c6f78]">
                          {
                            "Deploy a Swarm agent to these assets to close the coverage gap."
                          }
                        </p>
                        <div className="mt-auto flex flex-col gap-5">
                          <span className="text-3xl leading-none tracking-[-0.02em] text-white">
                            18,915
                          </span>
                          <PriorityMeter
                            value={56.09929709048848}
                            label={"Of all assets"}
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-6 p-4 sm:p-5 bg-[#0b0c10]">
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-[#2C4CFD] shadow-[inset_0_4px_7px_rgb(255_255_255/0.35)] supports-[corner-shape:squircle]:rounded-full supports-[corner-shape:squircle]:[corner-shape:squircle] text-white">
                            <svg
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={1.5}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              className="size-[18px]"
                              aria-hidden={true}
                            >
                              <path
                                d={
                                  "M16.5962 16.5962C14.0578 19.1346 9.94221 19.1346 7.40381 16.5962C4.8654 14.0578 4.8654 9.94221 7.40381 7.40381C8.92815 5.87946 11.0212 5.27051 13 5.57693"
                                }
                              />
                              <path
                                d={
                                  "M12 12L16.9497 7.05025C17.9829 6.01707 18.4995 5.50048 18.3867 4.75173C18.2739 4.00298 17.7382 3.7198 16.6667 3.15343C15.2736 2.41699 13.6855 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 10.5778 21.7031 9.22492 21.1679 8"
                                }
                              />
                            </svg>
                          </span>
                          <span className="min-w-0 flex-1 text-sm leading-tight text-white">
                            Assets not scanned
                          </span>
                          <span data-charts={true} className="contents">
                            <span
                              data-slot={"chart-change-badge"}
                              className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 transition-colors duration-300 motion-reduce:transition-none bg-error-50 text-error-500"
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 12 12"}
                                fill={"currentColor"}
                                aria-hidden={true}
                                data-slot={"icon"}
                                className="shrink-0"
                              >
                                <path
                                  fillRule={"evenodd"}
                                  clipRule={"evenodd"}
                                  d={
                                    "M6 11.5C9.03756 11.5 11.5 9.03757 11.5 6C11.5 2.96243 9.03757 0.500001 6 0.5C2.96243 0.5 0.5 2.96243 0.5 6C0.499999 9.03757 2.96243 11.5 6 11.5ZM6 8.5C5.72386 8.5 5.5 8.27614 5.5 8V5.20711L4.35355 6.35355C4.15829 6.54882 3.84171 6.54882 3.64645 6.35355C3.45118 6.15829 3.45118 5.84171 3.64645 5.64645L5.64645 3.64645C5.84171 3.45118 6.15829 3.45118 6.35355 3.64645L8.35355 5.64645C8.54882 5.84171 8.54882 6.15829 8.35355 6.35355C8.15829 6.54882 7.84171 6.54882 7.64645 6.35355L6.5 5.20711V8C6.5 8.27614 6.27614 8.5 6 8.5Z"
                                  }
                                />
                              </svg>
                              <span className="sr-only">Up</span>
                              <span className="typo-label-01-medium hug-w">
                                12%
                              </span>
                            </span>
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#6c6f78]">
                          {
                            "Connect a vulnerability scanner so every asset is assessed."
                          }
                        </p>
                        <div className="mt-auto flex flex-col gap-5">
                          <span className="text-3xl leading-none tracking-[-0.02em] text-white">
                            7,912
                          </span>
                          <PriorityMeter
                            value={23.465907405759705}
                            label={"Of all assets"}
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-6 p-4 sm:p-5 bg-[#0b0c10]">
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-[#2C4CFD] shadow-[inset_0_4px_7px_rgb(255_255_255/0.35)] supports-[corner-shape:squircle]:rounded-full supports-[corner-shape:squircle]:[corner-shape:squircle] text-white">
                            <svg
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={1.5}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              className="size-[18px]"
                              aria-hidden={true}
                            >
                              <path
                                d={
                                  "M11.993 13.5646L10.998 13.4983C10.6426 13.508 10.3113 13.5209 9.99881 13.5362C6.29798 13.7176 3.28216 16.8041 2.99799 20.4985"
                                }
                              />
                              <path
                                d={
                                  "M19.498 16.9983V15.4983C19.498 14.3937 18.6026 13.4983 17.498 13.4983C16.3934 13.4983 15.498 14.3937 15.498 15.4983V16.9983M19.498 16.9983H19.998C20.5503 16.9983 20.998 17.446 20.998 17.9983V20.4983C20.998 21.0506 20.5503 21.4983 19.998 21.4983H14.998C14.4457 21.4983 13.998 21.0506 13.998 20.4983V17.9983C13.998 17.446 14.4457 16.9983 14.998 16.9983H15.498M19.498 16.9983H15.498"
                                }
                              />
                              <circle cx={"10.998"} cy={"6.49829"} r={"4"} />
                            </svg>
                          </span>
                          <span className="min-w-0 flex-1 text-sm leading-tight text-white">
                            Admins without MFA
                          </span>
                          <span data-charts={true} className="contents">
                            <span
                              data-slot={"chart-change-badge"}
                              className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 transition-colors duration-300 motion-reduce:transition-none bg-primary-green-50 text-primary-green-500"
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 12 12"}
                                fill={"currentColor"}
                                aria-hidden={true}
                                data-slot={"icon"}
                                className="shrink-0"
                              >
                                <path
                                  fillRule={"evenodd"}
                                  clipRule={"evenodd"}
                                  d={
                                    "M6 0.5C9.03756 0.5 11.5 2.96243 11.5 6C11.5 9.03757 9.03757 11.5 6 11.5C2.96243 11.5 0.5 9.03757 0.5 6C0.499999 2.96243 2.96243 0.5 6 0.5ZM6 3.5C5.72386 3.5 5.5 3.72386 5.5 4V6.79289L4.35355 5.64645C4.15829 5.45118 3.84171 5.45118 3.64645 5.64645C3.45118 5.84171 3.45118 6.15829 3.64645 6.35355L5.64645 8.35355C5.84171 8.54882 6.15829 8.54882 6.35355 8.35355L8.35355 6.35355C8.54882 6.15829 8.54882 5.84171 8.35355 5.64645C8.15829 5.45118 7.84171 5.45118 7.64645 5.64645L6.5 6.79289V4C6.5 3.72386 6.27614 3.5 6 3.5Z"
                                  }
                                />
                              </svg>
                              <span className="sr-only">Down</span>
                              <span className="typo-label-01-medium hug-w">
                                15%
                              </span>
                            </span>
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#6c6f78]">
                          {
                            "Enforce MFA for the accounts with the highest privileges."
                          }
                        </p>
                        <div className="mt-auto flex flex-col gap-5">
                          <span className="text-3xl leading-none tracking-[-0.02em] text-white">
                            29
                          </span>
                          <PriorityMeter
                            value={64.44444444444444}
                            label={"Of all admins"}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col p-0.5 rounded-2xl bg-[#121318] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]">
                  <div className="flex min-h-[52px] items-center justify-between gap-4 py-2 pl-3.5 pr-2">
                    <span className="truncate text-sm font-semibold leading-none text-white">
                      Coverage
                    </span>
                    <span className="hidden shrink-0 items-center gap-1.5 px-1.5 py-2 text-xs leading-none text-white/85 sm:inline-flex">
                      Set up connectors
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={14}
                        height={14}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        color={"currentColor"}
                        className=""
                      >
                        <path
                          d={"M16.5 7.5L6 18"}
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeWidth={"1.5"}
                        />
                        <path
                          d={
                            "M8 6.18791C8 6.18791 16.0479 5.50949 17.2692 6.73079C18.4906 7.95209 17.812 16 17.812 16"
                          }
                          stroke={"currentColor"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          strokeWidth={"1.5"}
                        />
                      </svg>
                    </span>
                  </div>
                  <div className="flex flex-col overflow-hidden rounded-[14px] bg-[#0b0c10] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_0_0_1px_#1f2027]">
                    <div className="grid gap-px bg-[#1f2027] grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                      <div className="flex flex-col bg-[#0b0c10] md:col-span-2 xl:col-span-1">
                        <span className="border-b border-[#1f2027] px-4 py-2.5 text-sm text-white sm:px-5">
                          Recommended connectors
                        </span>
                        <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
                          <div className="flex flex-col gap-4">
                            <span className="flex gap-4 text-xs text-[#a6a9b2]">
                              <span className="flex items-center gap-1.5">
                                <span className="size-2.5 rounded-full bg-[#2C4CFD]" />
                                Connected
                              </span>
                              <span className="flex items-center gap-1.5">
                                <span className="size-2.5 rounded-full bg-[#23252c]" />
                                To set up
                              </span>
                            </span>
                            <div className="mx-auto w-full max-w-[240px]">
                              <ConnectorCoverageGauge
                                data={[
                                  { label: "Swarm agent" },
                                  { label: "Windows EDR" },
                                  { label: "Cloud posture" },
                                ]}
                                target={5}
                              />
                            </div>
                            <ul className="flex flex-col border-t border-[#1f2027]">
                              <li className="flex items-center gap-2 border-b border-[#1f2027] py-1 last:border-b-0 last:pb-0">
                                <span className="grid size-5 shrink-0 place-items-center rounded-[5px] bg-[#16171c] text-[#a6a9b2] ring-1 ring-inset ring-[#1f2027]">
                                  <svg
                                    xmlns={"http://www.w3.org/2000/svg"}
                                    width={12}
                                    height={12}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    color={"currentColor"}
                                    className=""
                                    strokeWidth={1.75}
                                    stroke={"currentColor"}
                                    aria-hidden={true}
                                  >
                                    <path
                                      d={
                                        "M12 2C14.5009 2 16.8165 2.55382 18.7088 3.49534C19.6368 3.95706 20.1008 4.18791 20.5504 4.91378C21 5.63966 21 6.34249 21 7.74814L21 11.2371C21 16.9205 16.4576 20.0804 13.8269 21.4338C13.0933 21.8113 12.7265 22 12 22C11.2735 22 10.9067 21.8113 10.173 21.4338C7.54236 20.0804 3 16.9205 3 11.2371V7.74814C3 6.34248 3 5.63965 3.4496 4.91378C3.89919 4.18792 4.36318 3.95706 5.29116 3.49534C7.1835 2.55382 9.4991 2 12 2Z"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={
                                        "M12 9.125V11M12 11V12.875M12 11H10.5M12 11H13.5M15 11L13.6987 10.5662C13.1015 10.3672 12.6328 9.89853 12.4338 9.30132L12 8L11.5662 9.30132C11.3672 9.89853 10.8985 10.3672 10.3013 10.5662L9 11L10.3013 11.4338C10.8985 11.6328 11.3672 12.1015 11.5662 12.6987L12 14L12.4338 12.6987C12.6328 12.1015 13.1015 11.6328 13.6987 11.4338L15 11Z"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      strokeWidth={1.75}
                                    />
                                  </svg>
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col">
                                  <span className="truncate text-xs leading-4 text-white">
                                    Swarm agent
                                  </span>
                                  <span className="truncate text-[11px] leading-[13px] text-[#6c6f78]">
                                    Synced 2m ago
                                  </span>
                                </span>
                                <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#0d1440] px-1.5 py-px text-[11px] leading-4 text-[#8197fe]">
                                  <span className="size-1.5 rounded-full bg-[#2C4CFD]" />
                                  Connected
                                </span>
                              </li>
                              <li className="flex items-center gap-2 border-b border-[#1f2027] py-1 last:border-b-0 last:pb-0">
                                <span className="grid size-5 shrink-0 place-items-center rounded-[5px] bg-[#16171c] text-[#a6a9b2] ring-1 ring-inset ring-[#1f2027]">
                                  <svg
                                    xmlns={"http://www.w3.org/2000/svg"}
                                    width={12}
                                    height={12}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    color={"currentColor"}
                                    className=""
                                    strokeWidth={1.75}
                                    stroke={"currentColor"}
                                    aria-hidden={true}
                                  >
                                    <path
                                      d={
                                        "M14 21H16M14 21C13.1716 21 12.5 20.3284 12.5 19.5V17L12 17M14 21H10M10 21H8M10 21C10.8284 21 11.5 20.3284 11.5 19.5V17L12 17M12 17V21"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={
                                        "M16 3H8C5.17157 3 3.75736 3 2.87868 3.87868C2 4.75736 2 6.17157 2 9V11C2 13.8284 2 15.2426 2.87868 16.1213C3.75736 17 5.17157 17 8 17H16C18.8284 17 20.2426 17 21.1213 16.1213C22 15.2426 22 13.8284 22 11V9C22 6.17157 22 4.75736 21.1213 3.87868C20.2426 3 18.8284 3 16 3Z"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      strokeWidth={1.75}
                                    />
                                  </svg>
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col">
                                  <span className="truncate text-xs leading-4 text-white">
                                    Windows EDR
                                  </span>
                                  <span className="truncate text-[11px] leading-[13px] text-[#6c6f78]">
                                    Synced 6m ago
                                  </span>
                                </span>
                                <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#0d1440] px-1.5 py-px text-[11px] leading-4 text-[#8197fe]">
                                  <span className="size-1.5 rounded-full bg-[#2C4CFD]" />
                                  Connected
                                </span>
                              </li>
                              <li className="flex items-center gap-2 border-b border-[#1f2027] py-1 last:border-b-0 last:pb-0">
                                <span className="grid size-5 shrink-0 place-items-center rounded-[5px] bg-[#16171c] text-[#a6a9b2] ring-1 ring-inset ring-[#1f2027]">
                                  <svg
                                    xmlns={"http://www.w3.org/2000/svg"}
                                    width={12}
                                    height={12}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    color={"currentColor"}
                                    className=""
                                    strokeWidth={1.75}
                                    stroke={"currentColor"}
                                    aria-hidden={true}
                                  >
                                    <path
                                      d={
                                        "M17.4776 10.0001C17.485 10 17.4925 10 17.5 10C19.9853 10 22 12.0147 22 14.5C22 16.9853 19.9853 19 17.5 19H7C4.23858 19 2 16.7614 2 14C2 11.4003 3.98398 9.26407 6.52042 9.0227M17.4776 10.0001C17.4924 9.83536 17.5 9.66856 17.5 9.5C17.5 6.46243 15.0376 4 12 4C9.12324 4 6.76233 6.20862 6.52042 9.0227M17.4776 10.0001C17.3753 11.1345 16.9286 12.1696 16.2428 13M6.52042 9.0227C6.67826 9.00768 6.83823 9 7 9C8.12582 9 9.16474 9.37209 10.0005 10"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      strokeWidth={1.75}
                                    />
                                  </svg>
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col">
                                  <span className="truncate text-xs leading-4 text-white">
                                    Cloud posture
                                  </span>
                                  <span className="truncate text-[11px] leading-[13px] text-[#6c6f78]">
                                    Synced 14m ago
                                  </span>
                                </span>
                                <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#0d1440] px-1.5 py-px text-[11px] leading-4 text-[#8197fe]">
                                  <span className="size-1.5 rounded-full bg-[#2C4CFD]" />
                                  Connected
                                </span>
                              </li>
                              <li className="flex items-center gap-2 border-b border-[#1f2027] py-1 last:border-b-0 last:pb-0">
                                <span className="grid size-5 shrink-0 place-items-center rounded-[5px] bg-[#16171c] text-[#a6a9b2] ring-1 ring-inset ring-[#1f2027]">
                                  <svg
                                    xmlns={"http://www.w3.org/2000/svg"}
                                    width={12}
                                    height={12}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    color={"currentColor"}
                                    className=""
                                    strokeWidth={1.75}
                                    stroke={"currentColor"}
                                    aria-hidden={true}
                                  >
                                    <path
                                      d={
                                        "M3.01309 4.99084C2.89323 6.05084 3.55249 8.42285 6.48923 8.42285"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={
                                        "M17.5951 8.38081C18.8357 8.57881 21.1132 7.49881 20.9957 5.00281"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={
                                        "M20.9928 20.9989C21.0528 19.9429 20.1777 17.5549 17.599 17.4229"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={
                                        "M6.45163 17.4708C5.65013 17.2308 3.01306 18.3348 3.01306 20.9988"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={
                                        "M9.3299 6.11884C9.35388 5.09884 9.84533 2.99884 12.0029 2.99884C13.9208 2.99884 14.5861 4.61884 14.676 6.11884M6.26131 9.41884C6.38118 8.63884 7.29216 6.81484 9.36586 6.63484C11.4635 6.55564 14.3403 6.58684 14.8797 6.67084C15.5869 6.73377 17.2951 7.43884 17.7506 9.41884C17.9124 10.4388 17.8285 11.8788 17.8524 12.7188C17.8165 13.5588 17.9207 15.2623 17.7565 16.1388C17.6367 17.0988 16.9894 18.4668 16.1024 19.3068C14.7838 20.7228 11.1639 22.2108 8.03534 19.4508C6.41713 17.8908 6.30925 16.3788 6.18939 15.7788C6.15725 15.4571 6.15875 13.8763 6.16541 12.3588C6.14144 11.046 6.17235 9.78063 6.26131 9.41884Z"
                                      }
                                      stroke={"currentColor"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={"M3.01306 12.8988H5.9498"}
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={"M20.9929 12.8988L18.1161 12.8988"}
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={"M12.0033 16.4988L12.0033 20.2788"}
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeWidth={1.75}
                                    />
                                  </svg>
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col">
                                  <span className="truncate text-xs leading-4 text-white">
                                    Vulnerability scanner
                                  </span>
                                  <span className="truncate text-[11px] leading-[13px] text-[#6c6f78]">
                                    7,912 assets unscanned
                                  </span>
                                </span>
                                <span className="shrink-0 rounded-full bg-[#1a1b21] px-1.5 py-px text-[11px] leading-4 text-[#a6a9b2]">
                                  Set up
                                </span>
                              </li>
                              <li className="flex items-center gap-2 border-b border-[#1f2027] py-1 last:border-b-0 last:pb-0">
                                <span className="grid size-5 shrink-0 place-items-center rounded-[5px] bg-[#16171c] text-[#a6a9b2] ring-1 ring-inset ring-[#1f2027]">
                                  <svg
                                    xmlns={"http://www.w3.org/2000/svg"}
                                    width={12}
                                    height={12}
                                    viewBox={"0 0 24 24"}
                                    fill={"none"}
                                    color={"currentColor"}
                                    className=""
                                    strokeWidth={1.75}
                                    stroke={"currentColor"}
                                    aria-hidden={true}
                                  >
                                    <path
                                      d={
                                        "M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={
                                        "M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2"
                                      }
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      strokeWidth={1.75}
                                    />
                                    <path
                                      d={"M12 10.5L12 13.5"}
                                      stroke={"currentColor"}
                                      strokeLinecap={"round"}
                                      strokeLinejoin={"round"}
                                      strokeWidth={1.75}
                                    />
                                  </svg>
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col">
                                  <span className="truncate text-xs leading-4 text-white">
                                    Identity provider
                                  </span>
                                  <span className="truncate text-[11px] leading-[13px] text-[#6c6f78]">
                                    29 admins without MFA
                                  </span>
                                </span>
                                <span className="shrink-0 rounded-full bg-[#1a1b21] px-1.5 py-px text-[11px] leading-4 text-[#a6a9b2]">
                                  Set up
                                </span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <AttackGraphCard className="md:col-span-2" flush={true} />
                    </div>
                  </div>
                </div>
              </ScrollHandoff>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        <div className="flex flex-col items-start gap-4 px-[var(--pad)] py-6 sm:flex-row sm:items-center sm:justify-between lg:py-7">
          <p className="font-['Inter_Tight',sans-serif] text-base leading-snug text-[#9fc7ff] sm:text-lg">
            See your own attack surface, ranked, in the first week.
          </p>
          <a href={"#"} className="button05 button05--primary ">
            <span className="button05_bg" />
            <span
              data-text={"Map your attack surface"}
              className="button05_inner"
            >
              <span className="button05_text">Map your attack surface</span>
              <span className="button05_icon-wrap" aria-hidden={true}>
                <span className="button05_icon" style={{ "--index-parent": 3 }}>
                  <span className="button05_dot" style={{ "--index": 2 }} />
                  <span className="button05_dot" style={{ "--index": 1 }} />
                  <span className="button05_dot" style={{ "--index": 0 }} />
                  <span className="button05_dot" style={{ "--index": 1 }} />
                  <span className="button05_dot" style={{ "--index": 2 }} />
                </span>
                <span className="button05_icon" style={{ "--index-parent": 2 }}>
                  <span className="button05_dot" style={{ "--index": 2 }} />
                  <span className="button05_dot" style={{ "--index": 1 }} />
                  <span className="button05_dot" style={{ "--index": 0 }} />
                  <span className="button05_dot" style={{ "--index": 1 }} />
                  <span className="button05_dot" style={{ "--index": 2 }} />
                </span>
                <span className="button05_icon" style={{ "--index-parent": 1 }}>
                  <span className="button05_dot" style={{ "--index": 2 }} />
                  <span className="button05_dot" style={{ "--index": 1 }} />
                  <span className="button05_dot" style={{ "--index": 0 }} />
                  <span className="button05_dot" style={{ "--index": 1 }} />
                  <span className="button05_dot" style={{ "--index": 2 }} />
                </span>
                <span className="button05_icon" style={{ "--index-parent": 0 }}>
                  <span className="button05_dot" style={{ "--index": 2 }} />
                  <span className="button05_dot" style={{ "--index": 1 }} />
                  <span className="button05_dot" style={{ "--index": 0 }} />
                  <span className="button05_dot" style={{ "--index": 1 }} />
                  <span className="button05_dot" style={{ "--index": 2 }} />
                </span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section
      id={"integrations"}
      data-theme={useMode()}
      className="border-t border-white/10 bg-[#010101] text-white antialiased [--app-root:#010101]"
    >
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
          <div className="flex flex-col items-center gap-6 px-[var(--pad)] pt-12 pb-12 text-center lg:pt-16 lg:pb-16">
            <span className="rounded-[4px] bg-[#0b43a2] px-2 py-1 font-['Geist_Mono',monospace] text-sm uppercase leading-none">
              Integrations
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] max-w-[820px] text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl">
              Connects to the stack you already run.
            </h2>
            <p className="font-['Inter_Tight',sans-serif] max-w-[560px] text-base leading-relaxed text-[#9fc7ff] sm:text-lg">
              {
                "Swarm reads telemetry from your cloud, code and security tools, and acts in them only within the limits you set. Press any tool to see what it can touch."
              }
            </p>
          </div>
        </div>
      </div>
      <ToolGrid
        product={"Swarm"}
        showHeading={false}
        title={["Connects to the stack", "you already run."]}
        subline={
          "Swarm reads telemetry from your cloud, code and security tools, and acts in them only within the limits you set. Press any tool to see what it can touch."
        }
        integrations={tools}
        more={{ label: "See all integrations", href: "#integrations" }}
        demo={["qualys", "google-cloud"]}
        autoplay={true}
        accent={"#2C4CFD"}
        className="font-['Inter_Tight',sans-serif]"
      />
    </section>
  );
}

function Guardrails() {
  return (
    <section
      id={"guardrails"}
      className="border-t border-white/10 bg-[#010101] text-white antialiased"
    >
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
          <div className="flex flex-col items-center gap-6 px-[var(--pad)] pt-12 pb-12 text-center lg:pt-16 lg:pb-16">
            <span className="rounded-[4px] bg-[#0b43a2] px-2 py-1 font-['Geist_Mono',monospace] text-sm uppercase leading-none">
              Guardrails
            </span>
            <h2 className="font-['Inter_Tight',sans-serif] max-w-[820px] text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl">
              You decide what Swarm does on its own
            </h2>
            <p className="font-['Inter_Tight',sans-serif] max-w-[560px] text-base leading-relaxed text-[#9fc7ff] sm:text-lg">
              {
                "One policy file sets what runs automatically, what waits for a person, and what is never touched. Review it and version it like the rest of your code."
              }
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        <Policy />
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section
      id={"pricing"}
      className="border-t border-white/10 bg-[#010101] text-white antialiased"
    >
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        <div className="px-[var(--pad)] pb-[52px]">
          <div className="flex flex-col gap-10 pt-16 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-[18px]">
              <span className="self-start rounded-[4px] bg-[#0b43a2] px-2 py-1 font-['Geist_Mono',monospace] text-sm uppercase leading-none">
                Pricing
              </span>
              <h2 className="font-['Inter_Tight',sans-serif] text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
                Pay for coverage,
                <br />
                not for promises.
              </h2>
            </div>
            <div className="flex w-full max-w-[360px] flex-col gap-[18px] pb-2">
              <p className="font-['Inter_Tight',sans-serif] text-[15.5px] leading-[1.6] text-white/55">
                {
                  "One agent swarm across your cloud, endpoints, identities and code, with triage, containment and fixes included. Plans follow the assets you actually protect."
                }
              </p>
              <dl className="flex flex-col">
                <div className="font-['Geist_Mono',monospace] flex items-center justify-between gap-4 border-t border-white/10 py-2 text-[11.5px] leading-[15px]">
                  <dt className="text-white/35">BILLED</dt>
                  <dd className="text-right text-white/90">
                    per protected asset · month
                  </dd>
                </div>
                <div className="font-['Geist_Mono',monospace] flex items-center justify-between gap-4 border-t border-white/10 py-2 text-[11.5px] leading-[15px]">
                  <dt className="text-white/35">FREE</dt>
                  <dd className="text-right text-white/90">up to 50 assets</dd>
                </div>
                <div className="font-['Geist_Mono',monospace] flex items-center justify-between gap-4 border-t border-white/10 py-2 text-[11.5px] leading-[15px]">
                  <dt className="text-white/35">TERMS</dt>
                  <dd className="text-right text-white/90">
                    monthly · cancel anytime
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="-mx-[var(--pad)] border-y border-white/10 px-[var(--pad)] pt-10">
            <UsageGraphic />
            <div className="grid lg:grid-cols-[minmax(0,320fr)_minmax(0,550fr)_minmax(0,410fr)]">
              <div className="flex flex-col gap-4 pt-[26px] pb-[30px] lg:pr-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-['Inter_Tight',sans-serif] text-3xl leading-none tracking-[-0.02em] text-white">
                    Starter
                  </h3>
                  <span
                    className="font-['Geist_Mono',monospace] text-[10.5px] leading-none tracking-[0.08em]"
                    style={{ color: "rgb(255 255 255 / 0.35)" }}
                  >
                    01
                  </span>
                </div>
                <p className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/55">
                  For small teams securing their first cloud.
                </p>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <span className="font-['Inter_Tight',sans-serif] text-5xl leading-none tracking-[-0.03em] text-white tabular-nums">
                    $0
                  </span>
                  <span className="font-['Geist_Mono',monospace] text-[11px] leading-normal text-white/55">
                    free · up to 50 assets
                  </span>
                  <div className="mt-3.5 flex">
                    <a href={"#"} className="button05 button05--secondary ">
                      <span className="button05_bg" />
                      <span data-text={"Start free"} className="button05_inner">
                        <span className="button05_text">Start free</span>
                        <span className="button05_icon-wrap" aria-hidden={true}>
                          <span
                            className="button05_icon"
                            style={{ "--index-parent": 3 }}
                          >
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 0 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                          </span>
                          <span
                            className="button05_icon"
                            style={{ "--index-parent": 2 }}
                          >
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 0 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                          </span>
                          <span
                            className="button05_icon"
                            style={{ "--index-parent": 1 }}
                          >
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 0 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                          </span>
                          <span
                            className="button05_icon"
                            style={{ "--index-parent": 0 }}
                          >
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 0 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                          </span>
                        </span>
                      </span>
                    </a>
                  </div>
                </div>
                <div className="pt-0">
                  <ul className="flex flex-col gap-[9px]">
                    <li className="flex items-center gap-2.5">
                      <span
                        className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                        style={{ color: "rgb(255 255 255 / 0.35)" }}
                        aria-hidden={true}
                      >
                        +
                      </span>
                      <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                        1 cloud account
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span
                        className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                        style={{ color: "rgb(255 255 255 / 0.35)" }}
                        aria-hidden={true}
                      >
                        +
                      </span>
                      <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                        {"Triage agent & daily scans"}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span
                        className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                        style={{ color: "rgb(255 255 255 / 0.35)" }}
                        aria-hidden={true}
                      >
                        +
                      </span>
                      <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                        Community support
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex flex-col lg:border-l lg:border-white/[0.12]">
                <div className="flex flex-col gap-4 pt-[26px] pb-[30px] border-t border-[#2C4CFD]/90 bg-[#131315] px-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-['Inter_Tight',sans-serif] text-3xl leading-none tracking-[-0.02em] text-white">
                      Pro
                    </h3>
                    <span
                      className="font-['Geist_Mono',monospace] text-[10.5px] leading-none tracking-[0.08em]"
                      style={{ color: "#2c4cfd" }}
                    >
                      02 — RECOMMENDED
                    </span>
                  </div>
                  <p className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/55">
                    For security teams running production.
                  </p>
                  <div className="grid gap-8 sm:grid-cols-[minmax(0,230fr)_minmax(0,232fr)]">
                    <div className="flex min-w-0 flex-col gap-1.5">
                      <span className="font-['Inter_Tight',sans-serif] text-5xl leading-none tracking-[-0.03em] text-white tabular-nums">
                        $490
                      </span>
                      <span className="font-['Geist_Mono',monospace] text-[11px] leading-normal text-white/55">
                        {
                          "/ month · 1,000 assets included, then $0.40 per asset"
                        }
                      </span>
                      <div className="mt-3.5 flex">
                        <a href={"#"} className="button05 button05--primary ">
                          <span className="button05_bg" />
                          <span
                            data-text={"Start 14-day trial"}
                            className="button05_inner"
                          >
                            <span className="button05_text">
                              Start 14-day trial
                            </span>
                            <span
                              className="button05_icon-wrap"
                              aria-hidden={true}
                            >
                              <span
                                className="button05_icon"
                                style={{ "--index-parent": 3 }}
                              >
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 2 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 1 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 0 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 1 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 2 }}
                                />
                              </span>
                              <span
                                className="button05_icon"
                                style={{ "--index-parent": 2 }}
                              >
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 2 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 1 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 0 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 1 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 2 }}
                                />
                              </span>
                              <span
                                className="button05_icon"
                                style={{ "--index-parent": 1 }}
                              >
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 2 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 1 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 0 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 1 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 2 }}
                                />
                              </span>
                              <span
                                className="button05_icon"
                                style={{ "--index-parent": 0 }}
                              >
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 2 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 1 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 0 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 1 }}
                                />
                                <span
                                  className="button05_dot"
                                  style={{ "--index": 2 }}
                                />
                              </span>
                            </span>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="sm:pt-1.5">
                      <ul className="flex flex-col gap-2.5">
                        <li className="flex items-center gap-2.5">
                          <span
                            className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                            style={{ color: "#2c4cfd" }}
                            aria-hidden={true}
                          >
                            +
                          </span>
                          <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                            Unlimited cloud accounts
                          </span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span
                            className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                            style={{ color: "#2c4cfd" }}
                            aria-hidden={true}
                          >
                            +
                          </span>
                          <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                            {"Triage, hunt & remediation agents"}
                          </span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span
                            className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                            style={{ color: "#2c4cfd" }}
                            aria-hidden={true}
                          >
                            +
                          </span>
                          <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                            Guardrails policy as code
                          </span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span
                            className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                            style={{ color: "#2c4cfd" }}
                            aria-hidden={true}
                          >
                            +
                          </span>
                          <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                            90-day investigation history
                          </span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span
                            className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                            style={{ color: "#2c4cfd" }}
                            aria-hidden={true}
                          >
                            +
                          </span>
                          <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                            Email support, 1 business day
                          </span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span
                            className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                            style={{ color: "#2c4cfd" }}
                            aria-hidden={true}
                          >
                            +
                          </span>
                          <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                            {"Slack, Jira & PagerDuty"}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div
                  aria-hidden={true}
                  className="hidden flex-1 lg:block"
                  style={{
                    backgroundImage:
                      'url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%226%22%20height%3D%226%22%3E%3Ccircle%20cx%3D%222.5%22%20cy%3D%222.5%22%20r%3D%222.5%22%20fill%3D%22%23fff%22%20fill-opacity%3D%220.05%22%2F%3E%3C%2Fsvg%3E")',
                    backgroundSize: "6px 6px",
                    backgroundRepeat: "round",
                    backgroundOrigin: "content-box",
                    backgroundClip: "content-box",
                    padding: 2,
                  }}
                />
              </div>
              <div className="flex flex-col gap-4 pt-[26px] pb-[30px] border-t border-white/[0.14] lg:border-t-0 lg:border-l lg:border-white/[0.12] lg:px-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-['Inter_Tight',sans-serif] text-3xl leading-none tracking-[-0.02em] text-white">
                    Enterprise
                  </h3>
                  <span
                    className="font-['Geist_Mono',monospace] text-[10.5px] leading-none tracking-[0.08em]"
                    style={{ color: "rgb(255 255 255 / 0.35)" }}
                  >
                    03
                  </span>
                </div>
                <p className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/55">
                  For estates above 5,000 assets.
                </p>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <span className="font-['Inter_Tight',sans-serif] text-5xl leading-none tracking-[-0.03em] text-white tabular-nums">
                    Custom
                  </span>
                  <span className="font-['Geist_Mono',monospace] text-[11px] leading-normal text-white/55">
                    annual · volume pricing
                  </span>
                  <div className="mt-3.5 flex">
                    <a href={"#"} className="button05 button05--secondary ">
                      <span className="button05_bg" />
                      <span
                        data-text={"Talk to an engineer"}
                        className="button05_inner"
                      >
                        <span className="button05_text">
                          Talk to an engineer
                        </span>
                        <span className="button05_icon-wrap" aria-hidden={true}>
                          <span
                            className="button05_icon"
                            style={{ "--index-parent": 3 }}
                          >
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 0 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                          </span>
                          <span
                            className="button05_icon"
                            style={{ "--index-parent": 2 }}
                          >
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 0 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                          </span>
                          <span
                            className="button05_icon"
                            style={{ "--index-parent": 1 }}
                          >
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 0 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                          </span>
                          <span
                            className="button05_icon"
                            style={{ "--index-parent": 0 }}
                          >
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 0 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 1 }}
                            />
                            <span
                              className="button05_dot"
                              style={{ "--index": 2 }}
                            />
                          </span>
                        </span>
                      </span>
                    </a>
                  </div>
                </div>
                <div className="pt-0">
                  <ul className="flex flex-col gap-[9px]">
                    <li className="flex items-center gap-2.5">
                      <span
                        className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                        style={{ color: "rgb(255 255 255 / 0.35)" }}
                        aria-hidden={true}
                      >
                        +
                      </span>
                      <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                        Dedicated or self-hosted tenancy
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span
                        className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                        style={{ color: "rgb(255 255 255 / 0.35)" }}
                        aria-hidden={true}
                      >
                        +
                      </span>
                      <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                        {"SSO, SCIM & audit log"}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span
                        className="font-['Geist_Mono',monospace] text-[13px] leading-none"
                        style={{ color: "rgb(255 255 255 / 0.35)" }}
                        aria-hidden={true}
                      >
                        +
                      </span>
                      <span className="font-['Inter_Tight',sans-serif] text-sm leading-[18px] text-white/90">
                        99.99% uptime SLA
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="font-['Geist_Mono',monospace] flex flex-col gap-2 pt-4 text-[11px] leading-[1.5] tracking-[0.04em] text-white/35 sm:flex-row sm:justify-between sm:leading-none">
            <span>
              {
                "ALL PLANS · 24 INTEGRATIONS · ENCRYPTED AT REST · EU & US DATA RESIDENCY"
              }
            </span>
            <span>SOC 2 TYPE II · GDPR</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      data-slot={"site-footer"}
      className="border-t border-white/10 text-white antialiased"
      style={{
        background:
          "linear-gradient(to bottom, rgb(11 67 162 / 0.345) 0%, rgb(11 67 162 / 0.273) 6.25%, rgb(11 67 162 / 0.206) 12.5%, rgb(11 67 162 / 0.146) 18.75%, rgb(11 67 162 / 0.095) 25%, rgb(11 67 162 / 0.054) 31.25%, rgb(11 67 162 / 0.024) 37.5%, rgb(11 67 162 / 0.006) 43.75%, rgb(11 67 162 / 0) 50%) border-box no-repeat, #010101",
      }}
    >
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        <div className="px-[var(--pad)]">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 pt-16 pb-20 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-[minmax(0,1.4fr)_repeat(5,minmax(0,1fr))] lg:pt-20 lg:pb-28">
            <a
              href={"#top"}
              aria-label={"Swarm AI home"}
              className="col-span-2 self-start sm:col-span-3 lg:col-span-1"
            >
              <img
                src={"assets/brand/swarm-ai-logomark.svg"}
                alt={""}
                width={28}
                height={28}
              />
            </a>
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-3.5">
                <h3 className="font-['Inter_Tight',sans-serif] text-sm leading-5 font-medium text-white">
                  Platform
                </h3>
                <ul className="flex flex-col gap-2">
                  <li>
                    <a
                      href={"#about"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Agent swarm
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#platform"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      {"Detection & triage"}
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#platform"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Containment
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#platform"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Remediation
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#attack-surface"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Attack surface
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#guardrails"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Guardrails
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#integrations"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Integrations
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#pricing"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Pricing
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-3.5">
                <h3 className="font-['Inter_Tight',sans-serif] text-sm leading-5 font-medium text-white">
                  Solutions
                </h3>
                <ul className="flex flex-col gap-2">
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Cloud security
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Endpoint protection
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Identity threat response
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      {"Code & supply chain"}
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      {"AI & agent security"}
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Compliance automation
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Replace your SIEM
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-3.5">
                <h3 className="font-['Inter_Tight',sans-serif] text-sm leading-5 font-medium text-white">
                  Industries
                </h3>
                <ul className="flex flex-col gap-2">
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Financial services
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Healthcare
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      {"SaaS & technology"}
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Public sector
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      {"Retail & e-commerce"}
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Manufacturing
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      All industries
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-3.5">
                <h3 className="font-['Inter_Tight',sans-serif] text-sm leading-5 font-medium text-white">
                  Resources
                </h3>
                <ul className="flex flex-col gap-2">
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Changelog
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Security advisories
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#customers"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Customer stories
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#faq"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3.5">
                <h3 className="font-['Inter_Tight',sans-serif] text-sm leading-5 font-medium text-white">
                  Legal
                </h3>
                <ul className="flex flex-col gap-2">
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Privacy
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Terms
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Subprocessors
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      DPA
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-3.5">
                <h3 className="font-['Inter_Tight',sans-serif] text-sm leading-5 font-medium text-white">
                  Company
                </h3>
                <ul className="flex flex-col gap-2">
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      About us
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Careers
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      {"Press & brand"}
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Trust center
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#cta"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3.5">
                <h3 className="font-['Inter_Tight',sans-serif] text-sm leading-5 font-medium text-white">
                  Compare
                </h3>
                <ul className="flex flex-col gap-2">
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      SIEM + SOAR
                    </a>
                  </li>
                  <li>
                    <a
                      href={"#"}
                      className="font-['Inter_Tight',sans-serif] text-sm leading-5 text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                    >
                      MDR services
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="-mx-[var(--pad)] flex flex-col gap-6 border-t border-white/10 px-[var(--pad)] py-3 sm:h-[46px] sm:flex-row sm:py-0 sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="font-['Inter_Tight',sans-serif] text-sm text-white/50">
                © 2026 Swarm AI. All rights reserved.
              </span>
              <a
                href={"#"}
                className="font-['Inter_Tight',sans-serif] inline-flex h-7 items-center gap-2 rounded-full bg-white/[0.06] pr-3 pl-2.5 text-[13px] text-white/80 shadow-[0_0_0_1px_rgb(255_255_255/0.06)] outline-none transition-colors hover:bg-white/[0.09] focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span aria-hidden={true} className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/50 motion-reduce:hidden" />
                  <span className="relative size-2 rounded-full bg-emerald-400" />
                </span>
                All systems normal
              </a>
            </div>
            <div className="flex items-center gap-6">
              <ul className="flex items-center gap-5">
                <li>
                  <a
                    href={"#"}
                    aria-label={"LinkedIn"}
                    className="flex text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white"
                  >
                    <svg
                      viewBox={"0 0 24 24"}
                      className="size-4"
                      fill={"currentColor"}
                      aria-hidden={true}
                    >
                      <path
                        d={
                          "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                        }
                      />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href={"#"}
                    aria-label={"X"}
                    className="flex text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white"
                  >
                    <svg
                      viewBox={"0 0 24 24"}
                      className="size-4"
                      fill={"currentColor"}
                      aria-hidden={true}
                    >
                      <path
                        d={
                          "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
                        }
                      />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href={"#"}
                    aria-label={"GitHub"}
                    className="flex text-white/50 outline-none transition-colors duration-150 hover:text-white focus-visible:text-white"
                  >
                    <svg
                      viewBox={"0 0 24 24"}
                      className="size-4"
                      fill={"currentColor"}
                      aria-hidden={true}
                    >
                      <path
                        d={
                          "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3.678.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1 3.285-.678 3.285-.678.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                        }
                      />
                    </svg>
                  </a>
                </li>
              </ul>
              <a
                href={"#"}
                className="font-['Geist_Mono',monospace] flex items-center gap-1.5 text-xs uppercase tracking-[0.06em] text-white/50 outline-none transition-colors hover:text-white focus-visible:text-white"
              >
                Back to top
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={24}
                  height={24}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={2}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  className="lucide lucide-arrow-up size-3.5"
                  aria-hidden={true}
                >
                  <path d={"m5 12 7-7 7 7"} />
                  <path d={"M12 19V5"} />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div
          aria-hidden={true}
          className="@container overflow-hidden border-t border-white/10"
        >
          <p
            className="font-['Inter_Tight',sans-serif] text-center font-medium text-transparent select-none"
            style={{
              fontSize: "36.2cqw",
              lineHeight: 1.21,
              letterSpacing: "-0.03em",
              marginTop: "-0.335em",
              marginBottom: "-0.341em",
              backgroundImage:
                "linear-gradient(to bottom, rgb(255 255 255 / 0.85) 28%, rgb(255 255 255 / 0.32) 52%, rgb(255 255 255 / 0.04) 72%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            swarm
          </p>
        </div>
      </div>
    </footer>
  );
}

function Divider({ color = "#010101" }) {
  return (
    <div aria-hidden="true" className="relative" style={{ background: color }}>
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        <div className="flex h-[40px] flex-col justify-center px-[3px]">
          <div className="gutter h-[35px]" />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />
    </div>
  );
}
function Sections() {
  return (
    <>
      <Divider color="#0b43a2" />
      <About />
      <Divider />
      <Platform />
      <Divider />
      <AttackSurface />
      <Divider />
      <Integrations />
      <Divider />
      <Guardrails />
      <Divider />
      <Customers />
      <Divider />
      <Pricing />
      <Divider />
      <FAQ />
      <Divider color="#0b43a2" />
      <GetStarted />
      <Divider color="#05193b" />
      <Footer />
    </>
  );
}
createRoot(document.getElementById("navigation")).render(<Navigation />);
createRoot(document.getElementById("sections")).render(<Sections />);
