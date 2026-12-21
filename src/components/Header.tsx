import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HEADER_NAV, type PageId } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenPortal: () => void;
}

const MOBILE_EXTRA_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'trading-vps', label: 'Trading VPS' },
  { id: 'windows-vps', label: 'Windows VPS' },
  { id: 'about', label: 'About Us' },
  { id: 'faq', label: 'FAQ' },
];

export function Header({ activePage, onNavigate, onOpenPortal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#080D19]/95 border-b border-white/[0.1] backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.35)]'
          : 'bg-[#080D19]/82 border-b border-white/[0.06] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-[#00D4FF] whitespace-nowrap shrink-0"
          aria-label="NexusVPS Home"
        >
          <BrandLogo />
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {HEADER_NAV.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative cursor-pointer py-1.5 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-[#A9B5C7] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#00D4FF]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA on desktop + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('pricing')}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-[#3478F6] px-5 py-2.5 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-[#2563EB] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(52,120,246,0.38)] whitespace-nowrap shrink-0"
          >
            Get Started
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] border border-white/[0.12] bg-[#151F31] text-white transition-colors hover:border-[#00D4FF]/60 lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-white/[0.08] bg-[#101827] px-5 py-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`flex min-h-[46px] cursor-pointer items-center border-b border-white/[0.06] text-left text-[15px] font-medium ${
                activePage === 'home' ? 'text-[#00D4FF]' : 'text-white'
              }`}
            >
              Home
            </button>
            {[...HEADER_NAV, ...MOBILE_EXTRA_LINKS].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex min-h-[46px] cursor-pointer items-center border-b border-white/[0.06] text-left text-[15px] font-medium ${
                  activePage === item.id ? 'text-[#00D4FF]' : 'text-[#A9B5C7] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPortal();
              }}
              className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center rounded-[10px] border border-white/[0.16] px-4 text-[14px] font-semibold text-white transition-colors hover:border-[#00D4FF]"
            >
              Client Login
            </button>
            <button
              type="button"
              onClick={() => handleNav('pricing')}
              className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center rounded-[10px] bg-[#3478F6] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
