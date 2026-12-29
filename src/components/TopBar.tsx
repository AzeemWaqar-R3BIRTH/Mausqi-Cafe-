import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MausqiLogo } from './SeamlessLogos';

interface TopBarProps {
  onBookCall: () => void;
}

const NAV_LINKS = [
  { href: '#chapter-01', label: 'Opportunity' },
  { href: '#chapter-02', label: 'Brand Audit' },
  { href: '#chapter-03', label: 'Competitors' },
  { href: '#chapter-04', label: 'Growth System' },
  { href: '#chapter-08', label: 'Investment' },
];

export const TopBar: React.FC<TopBarProps> = ({ onBookCall }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#D9A86C]/20 bg-[#210406]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-8">
        {/* Zone 1: Single clean seamless brand mark */}
        <a
          href="#chapter-01"
          aria-label="Mausqi Café Proposal Top"
          className="inline-flex items-center shrink-0 whitespace-nowrap"
        >
          <MausqiLogo surface="dark" className="h-9 w-auto sm:h-10" />
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Proposal Chapters"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#E7D8BE] transition-colors hover:text-[#D9A86C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookCall}
            className="rounded-lg bg-[#D9A86C] px-4 py-2 text-xs font-semibold text-[#210406] transition-colors hover:bg-[#E7BA82] sm:px-5 sm:text-sm whitespace-nowrap shrink-0"
          >
            Schedule Review
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D9A86C]/30 text-[#F5EBD0] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Proposal Chapters"
          className="border-t border-[#D9A86C]/15 bg-[#290709] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-[#F5EBD0] hover:bg-[#41090C]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
