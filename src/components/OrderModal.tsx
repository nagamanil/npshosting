import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  SERVER_LOCATIONS,
  type HostingPlan,
} from '../data/siteData';
import {
  calculatePlanPricing,
  formatEur,
  type BillingCycle,
} from '../utils/pricing';

interface OrderModalProps {
  mode: 'order' | 'portal' | null;
  plan: HostingPlan | null;
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  selectedRegion: string;
  onSelectRegion: (regionId: string) => void;
  onClose: () => void;
}

export function OrderModal({
  mode,
  plan,
  billingCycle,
  onBillingCycleChange,
  selectedRegion,
  onSelectRegion,
  onClose,
}: OrderModalProps) {
  const [osChoice, setOsChoice] = useState<'Windows Server' | 'Ubuntu Linux'>('Windows Server');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setConfirmed(false);
  }, [mode, plan?.id]);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  if (!mode) return null;

  const priced = plan ? calculatePlanPricing(plan.monthlyEur, billingCycle) : null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080D19]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nexus-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[500px] rounded-[18px] border border-white/[0.12] bg-[#101827] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.65)] sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#151F31] text-[#A9B5C7] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {mode === 'portal' ? (
          <div>
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#00D4FF]">
              Client area
            </p>
            <h2 id="nexus-modal-title" className="mt-1.5 text-[24px] font-bold text-white">
              WHMCS Client Login
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#A9B5C7]">
              In production on WordPress, this action links directly to your WHMCS portal URL (<span className="font-[family-name:var(--font-mono)] text-[12px] text-white">billing.yourdomain.com/clientarea.php</span>).
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer rounded-[10px] bg-[#3478F6] px-5 text-[14px] font-semibold text-white hover:bg-[#2563EB]"
              >
                Close Preview
              </button>
            </div>
          </div>
        ) : plan && priced ? (
          confirmed ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#20C997]" aria-hidden="true" />
              <h2 id="nexus-modal-title" className="mt-3 text-[22px] font-bold text-white">
                Configuration ready
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#A9B5C7]">
                <span className="text-white">{plan.name}</span> · {osChoice} ·{' '}
                {SERVER_LOCATIONS.find((l) => l.id === selectedRegion)?.name ?? 'United States'} ·{' '}
                {formatEur(priced.perMonth)}/mo ({billingCycle}). On your live site, this hands off directly to WHMCS checkout.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[44px] cursor-pointer rounded-[10px] bg-[#3478F6] px-6 text-[14px] font-semibold text-white hover:bg-[#2563EB]"
              >
                Done
              </button>
            </div>
          ) : (
            <div>
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#00D4FF]">
                Order configuration · Preview
              </p>
              <h2 id="nexus-modal-title" className="mt-1.5 text-[24px] font-bold text-white">
                Configure {plan.name}
              </h2>
              <p className="mt-1 text-[13px] text-[#A9B5C7] tabular-nums">
                {plan.cpu} · {plan.ram} · {plan.storage} · {plan.bandwidth}
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <span className="mb-1.5 block text-[13px] font-semibold text-white">
                    Billing Cycle
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['monthly', 'annual'] as const).map((cycle) => (
                      <button
                        key={cycle}
                        type="button"
                        onClick={() => onBillingCycleChange(cycle)}
                        className={`min-h-[42px] cursor-pointer rounded-[10px] border text-[13px] font-semibold transition-colors ${
                          billingCycle === cycle
                            ? 'border-[#3478F6] bg-[#3478F6]/20 text-white'
                            : 'border-white/[0.1] bg-[#151F31] text-[#A9B5C7]'
                        }`}
                      >
                        {cycle === 'monthly' ? 'Monthly' : 'Annual (-20%)'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-region"
                    className="mb-1.5 block text-[13px] font-semibold text-white"
                  >
                    Server Region
                  </label>
                  <select
                    id="order-region"
                    value={selectedRegion}
                    onChange={(e) => onSelectRegion(e.target.value)}
                    className="min-h-[46px] w-full rounded-[10px] border border-white/[0.14] bg-[#080D19] px-3.5 text-[14px] text-white focus:border-[#00D4FF] focus:outline-none"
                  >
                    {SERVER_LOCATIONS.filter((l) => l.pin).map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name} — {loc.hub}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="order-os"
                    className="mb-1.5 block text-[13px] font-semibold text-white"
                  >
                    Operating System
                  </label>
                  <select
                    id="order-os"
                    value={osChoice}
                    onChange={(e) =>
                      setOsChoice(e.target.value as 'Windows Server' | 'Ubuntu Linux')
                    }
                    className="min-h-[46px] w-full rounded-[10px] border border-white/[0.14] bg-[#080D19] px-3.5 text-[14px] text-white focus:border-[#00D4FF] focus:outline-none"
                  >
                    <option value="Windows Server">Windows Server (RDP Ready)</option>
                    <option value="Ubuntu Linux">Ubuntu Linux (SSH)</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <div>
                  <p className="text-[12px] text-[#A9B5C7]">
                    {billingCycle === 'annual' ? 'Annual total (excl. VAT)' : 'Monthly total (excl. VAT)'}
                  </p>
                  <p className="font-[family-name:var(--font-mono)] text-[26px] font-semibold text-white tabular-nums">
                    {formatEur(priced.billedTotal)}
                    <span className="ml-1 font-[family-name:var(--font-body)] text-[13px] font-normal text-[#A9B5C7]">
                      {billingCycle === 'annual' ? '/yr' : '/mo'}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="min-h-[46px] cursor-pointer rounded-[10px] bg-[#3478F6] px-6 text-[14px] font-semibold text-white hover:bg-[#2563EB]"
                >
                  Continue
                </button>
              </div>
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}
