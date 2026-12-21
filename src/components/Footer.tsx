import type { PageId } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectRegion: (regionId: string) => void;
  onOpenPortal: () => void;
}

export function Footer({ onNavigate, onSelectRegion, onOpenPortal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#101827]">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          {/* Col 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer"
              aria-label="NexusVPS Home (Footer)"
            >
              <BrandLogo compact />
            </button>
            <p className="mt-4 max-w-[280px] text-[14px] leading-relaxed text-[#A9B5C7]">
              Reliable, low-latency VPS hosting built for forex, algorithmic, and financial traders across configurable global regions.
            </p>
            <p className="mt-4 text-[12px] text-[#A9B5C7]/80">
              support@nexusvps.example
            </p>
          </div>

          {/* Col 2: Hosting Services */}
          <div>
            <h3 className="text-[14px] font-semibold text-white">Hosting Services</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { id: 'vps-hosting' as PageId, label: 'VPS Hosting' },
                { id: 'forex-vps' as PageId, label: 'Forex VPS Hosting' },
                { id: 'trading-vps' as PageId, label: 'Trading VPS Hosting' },
                { id: 'windows-vps' as PageId, label: 'Windows VPS' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="cursor-pointer text-[#A9B5C7] transition-colors hover:text-[#00D4FF]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Useful Links */}
          <div>
            <h3 className="text-[14px] font-semibold text-white">Useful Links</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'pricing' as PageId, label: 'Pricing Plans' },
                { id: 'about' as PageId, label: 'About Us' },
                { id: 'faq' as PageId, label: 'FAQ' },
                { id: 'contact' as PageId, label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="cursor-pointer text-[#A9B5C7] transition-colors hover:text-[#00D4FF]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Server Locations */}
          <div>
            <h3 className="text-[14px] font-semibold text-white">Locations</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { id: 'us', label: 'United States' },
                { id: 'uk', label: 'United Kingdom' },
                { id: 'de', label: 'Germany' },
                { id: 'nl', label: 'Netherlands' },
                { id: 'sg', label: 'Singapore' },
              ].map((loc) => (
                <li key={loc.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectRegion(loc.id);
                      onNavigate('locations');
                    }}
                    className="cursor-pointer text-[#A9B5C7] transition-colors hover:text-[#00D4FF]"
                  >
                    {loc.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Support */}
          <div>
            <h3 className="text-[14px] font-semibold text-white">Support</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="cursor-pointer text-[#A9B5C7] transition-colors hover:text-[#00D4FF]"
                >
                  Client Login
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer text-[#A9B5C7] transition-colors hover:text-[#00D4FF]"
                >
                  Submit Inquiry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer text-[#A9B5C7] transition-colors hover:text-[#00D4FF]"
                >
                  WhatsApp Desk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="cursor-pointer text-[#A9B5C7] transition-colors hover:text-[#00D4FF]"
                >
                  Help Center
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-[13px] text-[#A9B5C7] sm:flex-row">
          <p>© {year} NexusVPS. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('refund')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Refund Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
