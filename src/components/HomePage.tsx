import {
  ASSET_HERO_SERVER,
  type HostingPlan,
  type PageId,
} from '../data/siteData';
import type { BillingCycle } from '../utils/pricing';
import { FaqSection } from './FaqSection';
import { LocationsSection } from './LocationsSection';
import { PricingSection } from './PricingSection';
import {
  FinalCtaSection,
  HowItWorksSection,
  TechSpecsSection,
  TestimonialsSection,
  TradingInfraSection,
  TrustStrip,
  WhyChooseSection,
} from './ReusableSections';

interface HomePageProps {
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  selectedRegion: string;
  onSelectRegion: (regionId: string) => void;
  onNavigate: (page: PageId) => void;
  onOrderPlan: (plan: HostingPlan) => void;
}

export function HomePage({
  billingCycle,
  onBillingCycleChange,
  selectedRegion,
  onSelectRegion,
  onNavigate,
  onOrderPlan,
}: HomePageProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Section 2: Hero */}
      <section className="nexus-hero-bg relative overflow-x-clip py-14 sm:py-18 lg:py-22">
        <div
          aria-hidden="true"
          className="nexus-grid-overlay pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-8">
          <div className="text-center lg:text-left">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
              Trading VPS infrastructure
            </p>
            <h1 className="mx-auto mt-4 max-w-[620px] font-[family-name:var(--font-display)] text-[34px] font-extrabold leading-[1.1] tracking-[-0.025em] text-white sm:text-[46px] lg:mx-0 lg:text-[54px]">
              High-Performance VPS Hosting Built for Serious Traders
            </h1>
            <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-[1.65] text-[#A9B5C7] sm:text-[18px] lg:mx-0">
              Experience reliable, low-latency VPS infrastructure designed to keep your trading platforms connected, responsive, and running around the clock.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row lg:justify-start">
              <button
                type="button"
                onClick={() => scrollTo('hosting-plans')}
                className="min-h-[48px] cursor-pointer rounded-[10px] bg-[#3478F6] px-7 text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:shadow-[0_10px_28px_rgba(52,120,246,0.42)] whitespace-nowrap"
              >
                Explore VPS Plans
              </button>
              <button
                type="button"
                onClick={() => scrollTo('server-locations')}
                className="min-h-[48px] cursor-pointer rounded-[10px] border border-white/[0.18] bg-transparent px-7 text-[15px] font-semibold text-white transition-colors hover:border-[#00D4FF] hover:bg-[#00D4FF]/[0.06] whitespace-nowrap"
              >
                View Server Locations
              </button>
            </div>

            <p className="mt-7 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13px] text-[#A9B5C7] lg:justify-start">
              <span className="whitespace-nowrap">From €20/mo billed annually</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="whitespace-nowrap">Windows &amp; Linux</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="whitespace-nowrap">5 Global Regions</span>
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
            <div className="animate-nexus-float relative">
              <img
                src={ASSET_HERO_SERVER}
                alt="NexusVPS high-performance trading server rack infrastructure"
                referrerPolicy="no-referrer"
                className="nexus-hero-img-mask block aspect-[4/3] w-full rounded-[16px] object-cover"
              />
            </div>

            {/* Subtle architectural overlay captions on desktop */}
            <div className="mt-4 hidden items-center justify-between gap-4 rounded-[12px] border border-white/[0.08] bg-[#151F31]/80 px-5 py-3.5 text-[13px] backdrop-blur-md sm:flex">
              <div>
                <p className="text-[11px] font-semibold text-[#A9B5C7]">
                  Region Routing
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-display)] font-bold text-white">
                  US · UK · DE · NL · SG
                </p>
              </div>
              <div className="h-7 w-[1px] bg-white/[0.1]" aria-hidden="true" />
              <div className="text-right">
                <p className="text-[11px] font-semibold text-[#A9B5C7]">
                  Virtualization
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-display)] font-bold text-[#00D4FF]">
                  Isolated KVM Nodes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Trust & Performance Indicators */}
      <TrustStrip />

      {/* Section 4: Why Choose Us */}
      <WhyChooseSection />

      {/* Section 5: EUR Hosting Plans & Comparison Table */}
      <PricingSection
        billingCycle={billingCycle}
        onBillingCycleChange={onBillingCycleChange}
        selectedRegion={selectedRegion}
        onOrderPlan={onOrderPlan}
      />

      {/* Section 6: Trading Infrastructure */}
      <TradingInfraSection onNavigate={onNavigate} />

      {/* Section 7: Global Server Locations */}
      <LocationsSection
        selectedRegion={selectedRegion}
        onSelectRegion={onSelectRegion}
        onNavigate={onNavigate}
      />

      {/* Section 8: Technical Specifications */}
      <TechSpecsSection />

      {/* Section 9: How It Works */}
      <HowItWorksSection />

      {/* Section 10: Testimonials */}
      <TestimonialsSection />

      {/* Section 11: FAQ Accordion */}
      <FaqSection onNavigate={onNavigate} />

      {/* Section 12: Final CTA */}
      <FinalCtaSection onNavigate={onNavigate} />
    </>
  );
}
