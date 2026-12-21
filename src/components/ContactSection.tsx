import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageSquare, ShieldCheck } from 'lucide-react';
import { SERVER_LOCATIONS, type PageId } from '../data/siteData';
import { validateContactForm, type ContactFormErrors } from '../utils/pricing';

interface ContactSectionProps {
  defaultLocation?: string;
  onNavigate: (page: PageId) => void;
  onOpenPortal: () => void;
}

export function ContactSection({
  defaultLocation = 'us',
  onNavigate,
  onOpenPortal,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Sales');
  const [location, setLocation] = useState(defaultLocation);
  const [message, setMessage] = useState('');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm({
      fullName,
      email,
      inquiryType,
      location,
      message,
      acceptedPrivacy,
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section className="bg-[#101827] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
        {/* Left: Direct Channels */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#00D4FF]">
              Direct channels
            </p>
            <h2 className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-white">
              Speak with our infrastructure team
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#A9B5C7]">
              Questions about broker regions, Windows Server licensing, custom multi-terminal VPS setups, or billing? Send a message and our team will follow up.
            </p>
          </div>

          <div className="mt-2 space-y-4">
            <div className="rounded-[14px] border border-white/[0.08] bg-[#151F31] p-5">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                <div>
                  <h3 className="text-[15px] font-semibold text-white">Email Support</h3>
                  <p className="mt-1 text-[14px] text-[#A9B5C7]">
                    support@nexusvps.example
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[14px] border border-white/[0.08] bg-[#151F31] p-5">
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                <div>
                  <h3 className="text-[15px] font-semibold text-white">Client Portal</h3>
                  <p className="mt-1 text-[14px] text-[#A9B5C7]">
                    Existing customers can open tickets directly inside WHMCS.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenPortal}
                    className="mt-2.5 cursor-pointer text-[13px] font-semibold text-[#00D4FF] hover:underline"
                  >
                    Open client login preview
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-[14px] border border-white/[0.08] bg-[#151F31] p-5">
              <div className="flex items-start gap-3.5">
                <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                <div>
                  <h3 className="text-[15px] font-semibold text-white">WhatsApp Desk</h3>
                  <p className="mt-1 text-[14px] text-[#A9B5C7]">
                    Configurable click-to-chat link placeholder for fast pre-sales questions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Validated Form */}
        <div className="rounded-[18px] border border-white/[0.08] bg-[#151F31] p-6 sm:p-8">
          {submitted ? (
            <div
              data-testid="contact-success"
              className="flex min-h-[380px] flex-col items-center justify-center text-center"
            >
              <CheckCircle2 className="h-12 w-12 text-[#20C997]" aria-hidden="true" />
              <h3 className="mt-4 text-[24px] font-bold text-white">
                Inquiry received
              </h3>
              <p className="mt-2 max-w-[420px] text-[15px] leading-relaxed text-[#A9B5C7]">
                Thank you, {fullName}. This preview confirmed validation for your{' '}
                <span className="text-white">{inquiryType}</span> inquiry regarding{' '}
                <span className="text-white">
                  {SERVER_LOCATIONS.find((l) => l.id === location)?.name ?? 'United States'}
                </span>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setEmail('');
                  setMessage('');
                  setAcceptedPrivacy(false);
                  setErrors({});
                }}
                className="mt-6 min-h-[44px] cursor-pointer rounded-[10px] border border-white/[0.16] px-5 text-[14px] font-semibold text-white transition-colors hover:border-[#00D4FF]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[13px] font-semibold text-white"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Elena Novak"
                    className="min-h-[48px] w-full rounded-[10px] border border-white/[0.14] bg-[#080D19] px-4 text-[15px] text-white placeholder:text-[#A9B5C7]/50 focus:border-[#00D4FF] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-[12px] text-[#FF8A8A]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[13px] font-semibold text-white"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="min-h-[48px] w-full rounded-[10px] border border-white/[0.14] bg-[#080D19] px-4 text-[15px] text-white placeholder:text-[#A9B5C7]/50 focus:border-[#00D4FF] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-[12px] text-[#FF8A8A]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-inquiry"
                    className="mb-1.5 block text-[13px] font-semibold text-white"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="contact-inquiry"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="min-h-[48px] w-full rounded-[10px] border border-white/[0.14] bg-[#080D19] px-4 text-[15px] text-white focus:border-[#00D4FF] focus:outline-none"
                  >
                    <option value="Sales">Sales</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="Custom VPS">Custom VPS</option>
                    <option value="Billing">Billing</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-location"
                    className="mb-1.5 block text-[13px] font-semibold text-white"
                  >
                    Preferred Region
                  </label>
                  <select
                    id="contact-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="min-h-[48px] w-full rounded-[10px] border border-white/[0.14] bg-[#080D19] px-4 text-[15px] text-white focus:border-[#00D4FF] focus:outline-none"
                  >
                    {SERVER_LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[13px] font-semibold text-white"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your trading platforms, number of terminals, and preferred region."
                  className="w-full rounded-[10px] border border-white/[0.14] bg-[#080D19] px-4 py-3 text-[15px] text-white placeholder:text-[#A9B5C7]/50 focus:border-[#00D4FF] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-[12px] text-[#FF8A8A]">{errors.message}</p>
                )}
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-[13px] text-[#A9B5C7]">
                  <input
                    type="checkbox"
                    checked={acceptedPrivacy}
                    onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-[#080D19] accent-[#3478F6]"
                  />
                  <span>
                    I accept the{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('privacy')}
                      className="cursor-pointer text-[#00D4FF] hover:underline"
                    >
                      Privacy Policy
                    </button>{' '}
                    and consent to NexusVPS responding to my inquiry.
                  </span>
                </label>
                {errors.acceptedPrivacy && (
                  <p className="mt-1.5 text-[12px] text-[#FF8A8A]">
                    {errors.acceptedPrivacy}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#3478F6] px-6 text-[15px] font-semibold text-white transition-all hover:bg-[#2563EB] hover:shadow-[0_8px_24px_rgba(52,120,246,0.38)]"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
