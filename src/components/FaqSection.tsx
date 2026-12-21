import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, type PageId } from '../data/siteData';

interface FaqSectionProps {
  onNavigate?: (page: PageId) => void;
  showCategoryFilter?: boolean;
  bgClass?: string;
}

const CATEGORIES = ['All', 'General', 'Trading & OS', 'Billing & Support'] as const;

export function FaqSection({
  onNavigate,
  showCategoryFilter = false,
  bgClass = 'bg-[#101827]',
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const items =
    showCategoryFilter && category !== 'All'
      ? FAQ_ITEMS.filter((item) => item.category === category)
      : FAQ_ITEMS;

  return (
    <section className={`${bgClass} py-20 lg:py-24`}>
      <div className="mx-auto max-w-[880px] px-5 sm:px-6">
        <div className="text-center">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
            FAQ
          </p>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px]">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A9B5C7]">
            Straight answers about VPS hosting, MetaTrader compatibility, server regions, and support.
          </p>
        </div>

        {showCategoryFilter && (
          <div
            role="tablist"
            aria-label="Filter FAQ category"
            className="mt-8 flex flex-wrap justify-center gap-1.5 rounded-[12px] border border-white/[0.08] bg-[#151F31] p-1.5"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`min-h-[40px] cursor-pointer rounded-[8px] px-4 text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-[#3478F6] text-white'
                    : 'text-[#A9B5C7] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="mt-10 space-y-3.5">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-[14px] border bg-[#151F31] transition-colors ${
                  isOpen ? 'border-[#3478F6]/55' : 'border-white/[0.08] hover:border-white/[0.16]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <span
                    className={`font-[family-name:var(--font-display)] text-[16px] font-semibold sm:text-[17px] ${
                      isOpen ? 'text-[#00D4FF]' : 'text-white'
                    }`}
                  >
                    {item.question}
                  </span>
                  <span className="shrink-0 text-[#00D4FF]" aria-hidden="true">
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-white/[0.07] bg-[#080D19]/30 px-5 py-4 text-[15px] leading-relaxed text-[#A9B5C7] sm:px-6 sm:py-5">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {onNavigate && (
          <p className="mt-8 text-center text-[14px] text-[#A9B5C7]">
            Still have a question?{' '}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cursor-pointer font-semibold text-[#00D4FF] underline-offset-4 hover:underline"
            >
              Contact our team
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
