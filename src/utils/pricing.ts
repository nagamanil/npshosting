export type BillingCycle = 'monthly' | 'annual';

export const ANNUAL_DISCOUNT_RATE = 0.2;

export interface PlanPricingResult {
  perMonth: number;
  billedTotal: number;
  annualSavings: number;
}

export function calculatePlanPricing(
  monthlyPrice: number,
  cycle: BillingCycle
): PlanPricingResult {
  const safeMonthly = Math.max(0, monthlyPrice);
  const annualPerMonth = Math.round(safeMonthly * (1 - ANNUAL_DISCOUNT_RATE));
  if (cycle === 'annual') {
    const billedTotal = annualPerMonth * 12;
    const annualSavings = safeMonthly * 12 - billedTotal;
    return { perMonth: annualPerMonth, billedTotal, annualSavings };
  }
  return { perMonth: safeMonthly, billedTotal: safeMonthly, annualSavings: 0 };
}

export function formatEur(amount: number): string {
  return `€${new Intl.NumberFormat('en-IE', { maximumFractionDigits: 0 }).format(amount)}`;
}

export interface ContactFormInput {
  fullName: string;
  email: string;
  inquiryType: string;
  location: string;
  message: string;
  acceptedPrivacy: boolean;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  message?: string;
  acceptedPrivacy?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Please share at least 10 characters about your requirements.';
  }
  if (!input.acceptedPrivacy) {
    errors.acceptedPrivacy = 'Please confirm acceptance of the Privacy Policy.';
  }
  return errors;
}

export function getRegionLabel(
  code: string,
  regions: ReadonlyArray<{ id: string; name: string }>
): string {
  return regions.find((r) => r.id === code)?.name ?? 'United States';
}
