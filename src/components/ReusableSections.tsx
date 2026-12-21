import {
  Clock,
  Cpu,
  Headphones,
  Layers,
  Shield,
  Zap,
  ArrowRight,
  Monitor,
  Network,
  Activity,
  Lock,
  Terminal,
  Server,
} from 'lucide-react';
import {
  ASSET_TRADING_INFRA,
  INFRASTRUCTURE_CAPABILITIES,
  PLACEHOLDER_TESTIMONIALS,
  PROCESS_STEPS,
  TECH_SPECS,
  TRUST_INDICATORS,
  WHY_CHOOSE_FEATURES,
  type PageId,
} from '../data/siteData';

const FEATURE_ICONS = {
  latency: Zap,
  availability: Clock,
  hardware: Cpu,
  security: Shield,
  scalability: Layers,
  support: Headphones,
} as const;

const INFRA_ICONS = [Monitor, Activity, Terminal, Network, Lock, Server];

export function TrustStrip() {
  return (
    <section
      aria-label="Trust and performance indicators"
      className="border-y border-white/[0.06] bg-[#101827] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {TRUST_INDICATORS.map((item) => (
            <div
              key={item.label}
              className="relative overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#151F31] px-4 py-5 text-center transition-colors hover:border-[#3478F6]/45 sm:px-5 sm:py-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00D4FF]/60 to-transparent"
              />
              <p className="font-[family-name:var(--font-mono)] text-[26px] font-semibold tracking-[-0.02em] text-white tabular-nums sm:text-[34px]">
                {item.value}
              </p>
              <p className="mt-1.5 text-[13px] font-semibold text-white sm:text-[14px]">
                {item.label}
              </p>
              <p className="mt-0.5 text-[11px] text-[#A9B5C7] sm:text-[12px]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-[12px] text-[#A9B5C7]/80">
          Editable placeholder indicators shown until verified company infrastructure metrics are finalized.
        </p>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  return (
    <section className="bg-[#080D19] py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
            Why NexusVPS
          </p>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px]">
            Engineered for stability, speed, and control
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A9B5C7] sm:text-[16px]">
            Every virtual server runs on isolated resources built around continuous trading sessions rather than shared general web hosting.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {WHY_CHOOSE_FEATURES.map((feat) => {
            const Icon =
              FEATURE_ICONS[feat.id as keyof typeof FEATURE_ICONS] ?? Cpu;
            return (
              <div
                key={feat.id}
                className="group rounded-[16px] border border-white/[0.08] bg-[#151F31] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#3478F6]/50"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#00D4FF]/25 bg-[#3478F6]/[0.14] text-[#00D4FF] transition-colors duration-200 group-hover:border-[#00D4FF] group-hover:bg-[#3478F6] group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-[19px] font-bold tracking-[-0.01em] text-white">
                  {feat.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#A9B5C7]">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface TradingInfraSectionProps {
  onNavigate: (page: PageId) => void;
}

export function TradingInfraSection({ onNavigate }: TradingInfraSectionProps) {
  return (
    <section className="bg-[#080D19] py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        {/* Visual Stage */}
        <div className="relative overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#101827] p-3 shadow-[0_24px_55px_rgba(0,0,0,0.45)]">
          <img
            src={ASSET_TRADING_INFRA}
            alt="Trading platform candlestick interface linked to dedicated NexusVPS server"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="block aspect-[4/3] w-full rounded-[12px] object-cover"
          />
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-[10px] border border-white/[0.08] bg-[#080D19]/85 px-4 py-2.5 text-[12px] font-medium text-[#A9B5C7] sm:text-[13px]">
            <span className="text-white">MT4 / MT5 / cTrader</span>
            <span aria-hidden="true">·</span>
            <span>RDP Access</span>
            <span aria-hidden="true">·</span>
            <span>24/7 Active</span>
          </div>
        </div>

        {/* Content Column */}
        <div>
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
            Trading infrastructure
          </p>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[36px]">
            Built around how financial markets actually operate
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A9B5C7] sm:text-[16px]">
            Keep charts, automated strategies, and remote desktop sessions steady inside isolated datacenter infrastructure tailored for traders.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {INFRASTRUCTURE_CAPABILITIES.map((cap, idx) => {
              const Icon = INFRA_ICONS[idx % INFRA_ICONS.length];
              return (
                <div
                  key={cap.title}
                  className="rounded-[12px] border border-white/[0.07] bg-[#151F31]/80 p-4 transition-colors hover:border-[#00D4FF]/35"
                >
                  <div className="flex items-start gap-3">
                    <Icon
                      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#00D4FF]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-[15px] font-semibold text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#A9B5C7]">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('forex-vps')}
            className="mt-8 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[10px] border border-white/[0.16] px-6 text-[14px] font-semibold text-white transition-colors hover:border-[#00D4FF] hover:bg-[#00D4FF]/[0.06]"
          >
            Explore Forex VPS
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function TechSpecsSection() {
  return (
    <section className="bg-[#080D19] py-20 lg:py-24">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
            Technical specifications
          </p>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[36px]">
            Core platform architecture
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A9B5C7]">
            Standard baseline hardware and virtualization stack across NexusVPS deployments.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#151F31]">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead className="hidden sm:table-header-group">
              <tr className="border-b border-white/[0.08] bg-[#080D19]/75">
                <th className="w-[32%] px-6 py-4 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#00D4FF]">
                  Component
                </th>
                <th className="px-6 py-4 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#00D4FF]">
                  Standard Architecture (Editable)
                </th>
              </tr>
            </thead>
            <tbody>
              {TECH_SPECS.map((row, idx) => (
                <tr
                  key={row.component}
                  className={`block sm:table-row ${
                    idx < TECH_SPECS.length - 1 ? 'border-b border-white/[0.06]' : ''
                  } px-5 py-4 transition-colors hover:bg-[#3478F6]/[0.05] sm:p-0`}
                >
                  <th
                    scope="row"
                    className="block pb-1 font-semibold text-white sm:table-cell sm:px-6 sm:py-4"
                  >
                    {row.component}
                  </th>
                  <td className="block text-[14px] leading-relaxed text-[#A9B5C7] sm:table-cell sm:px-6 sm:py-4 sm:text-[15px]">
                    {row.detail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="bg-[#101827] py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
            Getting started
          </p>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[36px]">
            Deploy your trading VPS in four steps
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-[16px] border border-white/[0.08] bg-[#151F31] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#00D4FF]/40"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-[#00D4FF]/35 bg-[#3478F6]/[0.16] font-[family-name:var(--font-mono)] text-[15px] font-semibold text-[#00D4FF]">
                {item.step}
              </span>
              <h3 className="mt-5 text-[18px] font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#A9B5C7]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-[#080D19] py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
            Client feedback
          </p>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[36px]">
            Reserved for verified trader reviews
          </h2>
          <p className="mt-3 text-[14px] text-[#A9B5C7]">
            Placeholder testimonial cards marked for replacement with authentic customer feedback before launch.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLACEHOLDER_TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.id}
              className={`flex h-full flex-col rounded-[16px] border border-white/[0.08] bg-[#151F31] p-7 transition-colors hover:border-[#3478F6]/45 ${
                idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <blockquote className="text-[15px] leading-relaxed text-[#A9B5C7]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t border-white/[0.08] pt-5 mt-6">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#00D4FF]/35 bg-[#3478F6]/20 font-[family-name:var(--font-display)] text-[13px] font-bold text-white">
                  {item.initials}
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-white">{item.name}</p>
                  <p className="text-[12px] text-[#A9B5C7]">{item.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

interface FinalCtaSectionProps {
  onNavigate: (page: PageId) => void;
}

export function FinalCtaSection({ onNavigate }: FinalCtaSectionProps) {
  return (
    <section className="bg-[#080D19] py-20 lg:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[22px] border border-[#3478F6]/40 bg-[radial-gradient(circle_at_20%_20%,rgba(52,120,246,0.24)_0%,rgba(21,31,49,0)_52%),radial-gradient(circle_at_82%_80%,rgba(0,212,255,0.14)_0%,rgba(21,31,49,0)_48%),#151F31] px-6 py-14 text-center shadow-[0_28px_64px_rgba(0,0,0,0.45)] sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#3478F6] to-transparent"
          />
          <h2 className="mx-auto max-w-[680px] text-[28px] font-bold leading-[1.16] tracking-[-0.02em] text-white sm:text-[38px]">
            Ready to upgrade your trading infrastructure?
          </h2>
          <p className="mx-auto mt-4 max-w-[580px] text-[15px] leading-relaxed text-[#A9B5C7] sm:text-[17px]">
            Choose a VPS hosting solution designed for performance, connectivity, and reliability.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="min-h-[48px] cursor-pointer rounded-[10px] bg-[#3478F6] px-7 text-[15px] font-semibold text-white transition-all hover:bg-[#2563EB] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(52,120,246,0.4)]"
            >
              View Hosting Plans
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[48px] cursor-pointer rounded-[10px] border border-white/[0.18] bg-transparent px-7 text-[15px] font-semibold text-white transition-colors hover:border-[#00D4FF] hover:bg-[#00D4FF]/[0.06]"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
