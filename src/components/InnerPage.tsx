import {
  ASSET_DATACENTER,
  SERVER_LOCATIONS,
  type HostingPlan,
  type PageId,
} from '../data/siteData';
import type { BillingCycle } from '../utils/pricing';
import { ContactSection } from './ContactSection';
import { FaqSection } from './FaqSection';
import { LocationsSection } from './LocationsSection';
import { PricingSection } from './PricingSection';
import {
  FinalCtaSection,
  HowItWorksSection,
  TechSpecsSection,
  TradingInfraSection,
  TrustStrip,
  WhyChooseSection,
} from './ReusableSections';

interface InnerPageProps {
  page: Exclude<PageId, 'home'>;
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  selectedRegion: string;
  onSelectRegion: (regionId: string) => void;
  onNavigate: (page: PageId) => void;
  onOrderPlan: (plan: HostingPlan) => void;
  onOpenPortal: () => void;
}

const PAGE_HEADERS: Record<
  Exclude<PageId, 'home'>,
  { kicker: string; title: string; subtitle: string }
> = {
  'vps-hosting': {
    kicker: 'Cloud hosting',
    title: 'High-Performance VPS Hosting',
    subtitle:
      'Dedicated-resource KVM virtual private servers on NVMe SSD storage with configurable Windows and Linux operating systems.',
  },
  'forex-vps': {
    kicker: 'Foreign exchange infrastructure',
    title: 'Forex VPS Hosting for MT4 & MT5',
    subtitle:
      'Keep MetaTrader 4, MetaTrader 5, and cTrader terminals connected around the clock in regions aligned with your broker.',
  },
  'trading-vps': {
    kicker: 'Automated & multi-asset',
    title: 'Trading VPS Hosting for Algorithmic Strategies',
    subtitle:
      'Isolated virtual environments tailored for Expert Advisors, custom API scripts, copy trading, and multi-terminal setups.',
  },
  'windows-vps': {
    kicker: 'Remote desktop environments',
    title: 'Windows VPS Hosting with Full RDP Access',
    subtitle:
      'Connect cleanly from Windows, macOS, tablet, or mobile devices to manage desktop trading platforms without local downtime.',
  },
  locations: {
    kicker: 'Global footprint',
    title: 'Global VPS Server Locations',
    subtitle:
      'Deploy across configurable financial hubs in the United States, United Kingdom, Netherlands, Germany, and Singapore.',
  },
  pricing: {
    kicker: 'EUR plans & comparison',
    title: 'VPS Hosting Plans & Pricing',
    subtitle:
      'Compare CPU, memory, NVMe storage, and regional availability across all four NexusVPS tiers. Save 20% with annual billing.',
  },
  about: {
    kicker: 'About NexusVPS',
    title: 'Infrastructure designed for serious market participants',
    subtitle:
      'Focused on hardware isolation, stable network routes, and transparent specifications across global trading regions.',
  },
  faq: {
    kicker: 'Knowledge base',
    title: 'Frequently Asked Questions',
    subtitle:
      'Browse answers covering server setup, MetaTrader compatibility, operating systems, billing, and support.',
  },
  contact: {
    kicker: 'Contact us',
    title: 'Sales & Technical Support',
    subtitle:
      'Reach out for custom VPS sizing, regional availability requests, or help configuring your trading environment.',
  },
  terms: {
    kicker: 'Legal',
    title: 'Terms & Conditions',
    subtitle: 'Template placeholder — replace with legal counsel-approved terms before publishing.',
  },
  privacy: {
    kicker: 'Legal',
    title: 'Privacy Policy',
    subtitle: 'Template placeholder — replace with GDPR-aligned privacy documentation before publishing.',
  },
  refund: {
    kicker: 'Legal',
    title: 'Refund Policy',
    subtitle: 'Template placeholder — specify verified refund eligibility, notice windows, and billing exclusions.',
  },
};

export function InnerPage({
  page,
  billingCycle,
  onBillingCycleChange,
  selectedRegion,
  onSelectRegion,
  onNavigate,
  onOrderPlan,
  onOpenPortal,
}: InnerPageProps) {
  const header = PAGE_HEADERS[page];

  return (
    <>
      {/* Subpage Hero */}
      <section className="nexus-hero-bg border-b border-white/[0.06] py-16 lg:py-20">
        <div className="mx-auto max-w-[820px] px-5 text-center sm:px-6">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
            {header.kicker}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
            {header.title}
          </h1>
          <p className="mx-auto mt-4 max-w-[640px] text-[16px] leading-relaxed text-[#A9B5C7]">
            {header.subtitle}
          </p>
        </div>
      </section>

      {page === 'vps-hosting' && (
        <>
          <WhyChooseSection />
          <PricingSection
            billingCycle={billingCycle}
            onBillingCycleChange={onBillingCycleChange}
            selectedRegion={selectedRegion}
            onOrderPlan={onOrderPlan}
          />
          <TechSpecsSection />
          <FaqSection onNavigate={onNavigate} />
          <FinalCtaSection onNavigate={onNavigate} />
        </>
      )}

      {page === 'forex-vps' && (
        <>
          <TradingInfraSection onNavigate={onNavigate} />
          <LocationsSection
            selectedRegion={selectedRegion}
            onSelectRegion={onSelectRegion}
            onNavigate={onNavigate}
          />
          <PricingSection
            billingCycle={billingCycle}
            onBillingCycleChange={onBillingCycleChange}
            selectedRegion={selectedRegion}
            onOrderPlan={onOrderPlan}
          />
          <HowItWorksSection />
          <FaqSection onNavigate={onNavigate} bgClass="bg-[#080D19]" />
          <FinalCtaSection onNavigate={onNavigate} />
        </>
      )}

      {page === 'trading-vps' && (
        <>
          <section className="bg-[#080D19] py-20">
            <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-6 px-5 sm:px-6 md:grid-cols-3 lg:px-8">
              {[
                {
                  title: 'Expert Advisors & Bots',
                  body: 'Dedicated vCPU allocation helps keep automated scripts responsive across volatile sessions without local restarts.',
                },
                {
                  title: 'Copy Trading Hubs',
                  body: 'Scale memory and storage cleanly to host multiple master/slave terminals from a single isolated server.',
                },
                {
                  title: 'Multi-Asset Platforms',
                  body: 'Flexible Windows or Linux environments supporting desktop terminals, API connectors, and scheduled jobs.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-[16px] border border-white/[0.08] bg-[#151F31] p-7"
                >
                  <h2 className="text-[20px] font-bold text-white">{card.title}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#A9B5C7]">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
          <TechSpecsSection />
          <PricingSection
            billingCycle={billingCycle}
            onBillingCycleChange={onBillingCycleChange}
            selectedRegion={selectedRegion}
            onOrderPlan={onOrderPlan}
          />
          <FinalCtaSection onNavigate={onNavigate} />
        </>
      )}

      {page === 'windows-vps' && (
        <>
          <section className="bg-[#080D19] py-20">
            <div className="mx-auto max-w-[960px] px-5 sm:px-6">
              <div className="overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#151F31]">
                <table className="w-full border-collapse text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-white/[0.08] bg-[#080D19]/70">
                      <th className="px-6 py-4 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#00D4FF]">
                        Capability
                      </th>
                      <th className="px-6 py-4 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#00D4FF]">
                        Windows VPS Standard
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Remote Access', 'Full Remote Desktop (RDP) administrator access'],
                      ['Operating System', 'Windows Server editions (confirm license fee per tier in WHMCS)'],
                      ['Cross-Device Login', 'Connect via Windows, macOS, iOS, and Android RDP clients'],
                      ['Supported Platforms', 'MetaTrader 4, MetaTrader 5, cTrader, and Windows desktop tools'],
                    ].map(([k, v], i, arr) => (
                      <tr
                        key={k}
                        className={i < arr.length - 1 ? 'border-b border-white/[0.06]' : ''}
                      >
                        <th className="w-[34%] px-6 py-4 font-semibold text-white">{k}</th>
                        <td className="px-6 py-4 text-[#A9B5C7]">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
          <PricingSection
            billingCycle={billingCycle}
            onBillingCycleChange={onBillingCycleChange}
            selectedRegion={selectedRegion}
            onOrderPlan={onOrderPlan}
          />
          <FaqSection onNavigate={onNavigate} bgClass="bg-[#080D19]" />
          <FinalCtaSection onNavigate={onNavigate} />
        </>
      )}

      {page === 'locations' && (
        <>
          <LocationsSection
            selectedRegion={selectedRegion}
            onSelectRegion={onSelectRegion}
            onNavigate={onNavigate}
          />
          <section className="bg-[#080D19] py-16">
            <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
              <h2 className="mb-5 text-[24px] font-bold text-white">
                Regional availability overview
              </h2>
              <div className="overflow-x-auto rounded-[16px] border border-white/[0.08] bg-[#151F31]">
                <table className="w-full min-w-[600px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-white/[0.08] bg-[#080D19]/70 text-[#00D4FF]">
                      <th className="px-5 py-3.5 font-semibold">Region</th>
                      <th className="px-5 py-3.5 font-semibold">Metro / Hub</th>
                      <th className="px-5 py-3.5 font-semibold">Availability</th>
                      <th className="px-5 py-3.5 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SERVER_LOCATIONS.map((loc, idx, arr) => (
                      <tr
                        key={loc.id}
                        className={idx < arr.length - 1 ? 'border-b border-white/[0.06]' : ''}
                      >
                        <th className="px-5 py-3.5 font-semibold text-white">{loc.name}</th>
                        <td className="px-5 py-3.5 text-[#A9B5C7]">{loc.hub}</td>
                        <td className="px-5 py-3.5 text-[#A9B5C7]">{loc.availability}</td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              if (loc.id === 'custom') {
                                onNavigate('contact');
                              } else {
                                onSelectRegion(loc.id);
                                onNavigate('pricing');
                              }
                            }}
                            className="cursor-pointer font-semibold text-[#00D4FF] hover:underline"
                          >
                            {loc.id === 'custom' ? 'Request' : 'Select'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
          <FinalCtaSection onNavigate={onNavigate} />
        </>
      )}

      {page === 'pricing' && (
        <>
          <PricingSection
            billingCycle={billingCycle}
            onBillingCycleChange={onBillingCycleChange}
            selectedRegion={selectedRegion}
            onOrderPlan={onOrderPlan}
          />
          <section className="bg-[#080D19] py-16">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
              <h2 className="text-[24px] font-bold text-white">Optional add-ons</h2>
              <p className="mt-2 text-[14px] text-[#A9B5C7]">
                Configure final add-on prices inside WHMCS before going live.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {[
                  {
                    title: 'Automated Backups',
                    price: '€[X] / mo',
                    desc: 'Scheduled snapshot retention and fast restore options.',
                  },
                  {
                    title: 'Additional IPv4',
                    price: '€[X] / mo',
                    desc: 'Assign extra dedicated IPv4 addresses for isolated terminals.',
                  },
                  {
                    title: 'Managed Setup',
                    price: '€[X] one-time',
                    desc: 'Optional onboarding assistance for Windows RDP and trading tools.',
                  },
                ].map((addon) => (
                  <div
                    key={addon.title}
                    className="rounded-[14px] border border-white/[0.08] bg-[#151F31] p-6"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[17px] font-bold text-white">{addon.title}</h3>
                      <span className="font-[family-name:var(--font-mono)] text-[13px] text-[#00D4FF] tabular-nums">
                        {addon.price}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] text-[#A9B5C7]">{addon.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <FaqSection onNavigate={onNavigate} />
          <FinalCtaSection onNavigate={onNavigate} />
        </>
      )}

      {page === 'about' && (
        <>
          <section className="bg-[#080D19] py-20">
            <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
              <div>
                <h2 className="text-[28px] font-bold tracking-[-0.02em] text-white sm:text-[34px]">
                  Built on predictable isolation and clear specs
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#A9B5C7]">
                  NexusVPS focuses exclusively on hosting infrastructure for forex, algorithmic, and financial traders. Rather than overselling shared web nodes, every tier isolates dedicated CPU, memory, and NVMe storage so active platforms stay responsive.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#A9B5C7]">
                  Replace this section with your verified founding story, legal entity details, and datacenter partner disclosures prior to publishing.
                </p>
              </div>
              <div className="relative overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#101827]">
                <img
                  src={ASSET_DATACENTER}
                  alt="Enterprise cloud datacenter corridor with high-density server cabinets"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="block aspect-[16/9] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D19]/75 via-transparent to-transparent"
                />
              </div>
            </div>
          </section>
          <TrustStrip />
          <FinalCtaSection onNavigate={onNavigate} />
        </>
      )}

      {page === 'faq' && (
        <>
          <FaqSection
            onNavigate={onNavigate}
            showCategoryFilter
            bgClass="bg-[#080D19]"
          />
          <FinalCtaSection onNavigate={onNavigate} />
        </>
      )}

      {page === 'contact' && (
        <ContactSection
          defaultLocation={selectedRegion}
          onNavigate={onNavigate}
          onOpenPortal={onOpenPortal}
        />
      )}

      {(page === 'terms' || page === 'privacy' || page === 'refund') && (
        <section className="bg-[#080D19] py-16 lg:py-20">
          <div className="mx-auto max-w-[820px] rounded-[16px] border border-white/[0.08] bg-[#151F31] p-7 text-[15px] leading-[1.75] text-[#A9B5C7] sm:p-10">
            <h2 className="text-[20px] font-bold text-white">1. Scope &amp; Placeholder Notice</h2>
            <p className="mt-3">
              This document is a structured WordPress/Elementor layout placeholder for NexusVPS ({header.title}). Replace every clause with jurisdiction-appropriate policies reviewed by qualified legal counsel before accepting customer orders or processing payments.
            </p>
            <h2 className="mt-8 text-[20px] font-bold text-white">2. Service &amp; Acceptable Use</h2>
            <p className="mt-3">
              Specify permitted trading workloads, resource fairness limits for unmetered tiers, Windows Server licensing obligations, prohibited network activities, and suspension rules clearly in plain language.
            </p>
            <h2 className="mt-8 text-[20px] font-bold text-white">3. Billing, Taxes &amp; Contact</h2>
            <p className="mt-3">
              State exact EUR billing cycles, EU VAT rules, renewal notifications, refund request windows, and your registered company contact email (support@nexusvps.example).
            </p>
          </div>
        </section>
      )}
    </>
  );
}
