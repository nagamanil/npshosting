import { Check } from 'lucide-react';
import { HOSTING_PLANS, SERVER_LOCATIONS, type HostingPlan } from '../data/siteData';
import {
  calculatePlanPricing,
  formatEur,
  getRegionLabel,
  type BillingCycle,
} from '../utils/pricing';

interface PricingSectionProps {
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  selectedRegion: string;
  onOrderPlan: (plan: HostingPlan) => void;
  showComparison?: boolean;
  id?: string;
}

export function PricingSection({
  billingCycle,
  onBillingCycleChange,
  selectedRegion,
  onOrderPlan,
  showComparison = true,
  id = 'hosting-plans',
}: PricingSectionProps) {
  const regionName = getRegionLabel(selectedRegion, SERVER_LOCATIONS);

  return (
    <section id={id} className="bg-[#101827] py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
            Hosting plans · EUR
          </p>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px]">
            Transparent EUR pricing built to scale with your trading
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A9B5C7] sm:text-[16px]">
            All plans include dedicated resources, NVMe storage, and selectable regions.
            Currently highlighting deployments in <span className="text-white">{regionName}</span>.
          </p>

          {/* Interactive Segmented Control */}
          <div
            role="group"
            aria-label="Billing cycle selector"
            className="mt-8 inline-flex items-center gap-1 rounded-[12px] border border-white/[0.1] bg-[#151F31] p-1.5"
          >
            <button
              type="button"
              onClick={() => onBillingCycleChange('monthly')}
              aria-pressed={billingCycle === 'monthly'}
              className={`min-h-[42px] cursor-pointer rounded-[8px] px-5 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                billingCycle === 'monthly'
                  ? 'bg-[#3478F6] text-white'
                  : 'text-[#A9B5C7] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => onBillingCycleChange('annual')}
              aria-pressed={billingCycle === 'annual'}
              className={`min-h-[42px] cursor-pointer rounded-[8px] px-5 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                billingCycle === 'annual'
                  ? 'bg-[#3478F6] text-white'
                  : 'text-[#A9B5C7] hover:text-white'
              }`}
            >
              Annual{' '}
              <span
                className={
                  billingCycle === 'annual' ? 'text-white/90' : 'text-[#20C997]'
                }
              >
                (-20%)
              </span>
            </button>
          </div>
        </div>

        {/* 4-Tier Plan Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {HOSTING_PLANS.map((plan) => {
            const priced = calculatePlanPricing(plan.monthlyEur, billingCycle);
            const isFeatured = Boolean(plan.recommended);

            return (
              <article
                key={plan.id}
                data-testid={`plan-card-${plan.id}`}
                className={`relative flex h-full flex-col rounded-[16px] p-6 transition-all duration-200 hover:-translate-y-1 ${
                  isFeatured
                    ? 'border border-[#3478F6]/70 bg-[radial-gradient(circle_at_50%_0%,rgba(52,120,246,0.18)_0%,rgba(21,31,49,0)_56%),#151F31] shadow-[0_20px_50px_rgba(0,0,0,0.4)] lg:-translate-y-2 lg:hover:-translate-y-3'
                    : 'border border-white/[0.08] bg-[#151F31] hover:border-[#3478F6]/45'
                }`}
              >
                {isFeatured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent"
                  />
                )}

                <div className="min-h-[20px]">
                  {isFeatured ? (
                    <span className="text-[12px] font-semibold tracking-[0.04em] text-[#00D4FF]">
                      Recommended plan
                    </span>
                  ) : (
                    <span className="text-[12px] font-medium text-[#A9B5C7]/80">
                      {plan.workload}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-[22px] font-bold tracking-[-0.01em] text-white">
                  {plan.name}
                </h3>
                <p className="mt-2 min-h-[44px] text-[14px] leading-relaxed text-[#A9B5C7]">
                  {plan.tagline}
                </p>

                <div className="mt-5 border-y border-white/[0.08] py-5">
                  <div className="flex items-baseline gap-1.5">
                    <span
                      data-testid={`price-${plan.id}`}
                      className="font-[family-name:var(--font-mono)] text-[38px] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums"
                    >
                      {formatEur(priced.perMonth)}
                    </span>
                    <span className="text-[14px] text-[#A9B5C7]">/mo</span>
                  </div>
                  <p className="mt-2 min-h-[18px] text-[12px] text-[#A9B5C7] tabular-nums">
                    {billingCycle === 'annual'
                      ? `${formatEur(priced.billedTotal)} billed yearly · Save ${formatEur(priced.annualSavings)}`
                      : 'Flexible monthly billing · excl. VAT'}
                  </p>
                </div>

                <ul className="my-6 space-y-3 text-[14px]">
                  {[
                    plan.cpu,
                    `${plan.ram} RAM`,
                    `${plan.storage} SSD`,
                    `${plan.bandwidth} Bandwidth`,
                    `${plan.ip} Dedicated`,
                    plan.os,
                    plan.support,
                  ].map((spec) => (
                    <li key={spec} className="flex items-center gap-2.5 text-[#A9B5C7]">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#20C997]"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onOrderPlan(plan)}
                  className={`mt-auto flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-[10px] px-4 text-[14px] font-semibold transition-all duration-200 whitespace-nowrap ${
                    isFeatured
                      ? 'bg-[#3478F6] text-white hover:bg-[#2563EB] hover:shadow-[0_8px_24px_rgba(52,120,246,0.4)]'
                      : 'border border-white/[0.16] bg-transparent text-white hover:border-[#00D4FF] hover:bg-[#00D4FF]/[0.06]'
                  }`}
                >
                  Order {plan.name}
                </button>
              </article>
            );
          })}
        </div>

        {/* Comparison Table */}
        {showComparison && (
          <div className="mt-16">
            <h3 className="mb-5 text-[22px] font-bold tracking-[-0.01em] text-white">
              Compare hosting specifications
            </h3>
            <div
              role="region"
              aria-label="Hosting plan comparison table"
              tabIndex={0}
              className="overflow-x-auto rounded-[16px] border border-white/[0.08] bg-[#151F31]"
            >
              <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-[#080D19]/70">
                    <th className="sticky left-0 z-10 bg-[#080D19] px-5 py-4 font-[family-name:var(--font-display)] text-[13px] font-semibold text-white whitespace-nowrap">
                      Specification
                    </th>
                    {HOSTING_PLANS.map((plan) => (
                      <th
                        key={plan.id}
                        className={`px-5 py-4 font-[family-name:var(--font-display)] text-[14px] font-bold whitespace-nowrap ${
                          plan.recommended
                            ? 'bg-[#3478F6]/20 text-[#00D4FF]'
                            : 'text-white'
                        }`}
                      >
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  {[
                    {
                      label:
                        billingCycle === 'annual'
                          ? 'Annual Price (-20%)'
                          : 'Monthly Price',
                      getValue: (p: HostingPlan) => {
                        const r = calculatePlanPricing(p.monthlyEur, billingCycle);
                        return billingCycle === 'annual'
                          ? `${formatEur(r.perMonth)}/mo (${formatEur(r.billedTotal)}/yr)`
                          : `${formatEur(r.perMonth)}/mo`;
                      },
                      bold: true,
                    },
                    { label: 'CPU Allocation', getValue: (p: HostingPlan) => p.cpu },
                    { label: 'Dedicated RAM', getValue: (p: HostingPlan) => p.ram },
                    { label: 'NVMe SSD Storage', getValue: (p: HostingPlan) => p.storage },
                    { label: 'Monthly Bandwidth', getValue: (p: HostingPlan) => p.bandwidth },
                    { label: 'Dedicated IPv4', getValue: (p: HostingPlan) => p.ip },
                    { label: 'Operating System', getValue: (p: HostingPlan) => p.os },
                    { label: 'Trading Platforms', getValue: (p: HostingPlan) => p.platforms },
                    { label: 'Remote Desktop (RDP)', getValue: () => 'Included' },
                    { label: 'Server Regions', getValue: (p: HostingPlan) => p.locations },
                    { label: 'Technical Support', getValue: (p: HostingPlan) => p.support },
                  ].map((row, idx, arr) => (
                    <tr
                      key={row.label}
                      className={idx < arr.length - 1 ? 'border-b border-white/[0.06]' : ''}
                    >
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#151F31] px-5 py-3.5 font-medium text-white whitespace-nowrap"
                      >
                        {row.label}
                      </th>
                      {HOSTING_PLANS.map((plan) => (
                        <td
                          key={plan.id}
                          className={`px-5 py-3.5 ${
                            plan.recommended
                              ? 'bg-[#3478F6]/[0.08] text-white'
                              : 'text-[#A9B5C7]'
                          } ${row.bold ? 'font-semibold text-white' : ''}`}
                        >
                          {row.getValue(plan)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[12px] text-[#A9B5C7]/85">
              *Default starting prices in EUR. Confirm VAT treatment, Windows Server licensing terms, and unmetered fair-use limits before enabling live checkout. Swipe horizontally on smaller screens to compare all plans.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
