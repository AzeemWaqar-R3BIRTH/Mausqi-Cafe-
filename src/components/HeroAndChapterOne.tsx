import React from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import {
  CHAPTER_ONE_CONTRAST,
  CLIENT_PROFILE,
  MONTHLY_DELIVERABLES,
} from '../data/proposalData';
import { CoBrandLockup } from './SeamlessLogos';

interface HeroAndChapterOneProps {
  onDownloadPdf: () => void;
  onExploreArchitecture: () => void;
}

export const HeroAndChapterOne: React.FC<HeroAndChapterOneProps> = ({
  onDownloadPdf,
  onExploreArchitecture,
}) => {
  return (
    <section
      id="chapter-01"
      className="relative overflow-hidden bg-[#210406] text-[#F5EBD0]"
    >
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 sm:px-10 sm:pt-16">
        {/* Chapter Header & Seamless Co-Brand Lockup */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#D9A86C]/20 pb-7 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D9A86C]">
              Chapter 01 · The Business Opportunity
            </p>
            <CoBrandLockup surface="dark" size="lg" />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#C9B9A3]">
            <span>{CLIENT_PROFILE.neighbourhood}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{CLIENT_PROFILE.operatingHours}</span>
          </div>
        </div>

        {/* Hero Split */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#F5EBD0] sm:text-5xl">
                Late Night Phase 8 Has No Shortage of Coffee. Why Should Tables Choose Mausqi?
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E7D8BE]">
                Mausqi Café holds rare strengths on Zulfiqar Street 1: an art led interior, a full kitchen and shisha menu, and 3:00 PM to 4:00 AM hours. Our focus is turning neighbourhood awareness into consistent seated demand.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onExploreArchitecture}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D9A86C] px-6 py-3 text-sm font-semibold text-[#210406] transition-colors hover:bg-[#E7BA82] whitespace-nowrap shrink-0"
                >
                  <span>Explore 8 Layer System</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D9A86C]/40 px-5 py-3 text-sm font-medium text-[#F5EBD0] transition-colors hover:border-[#D9A86C] hover:bg-[#41090C] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-[#D9A86C]" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#D9A86C]/20 pt-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#C9B9A3]">
                  Location
                </dt>
                <dd className="mt-1 text-sm leading-snug text-[#F5EBD0]">
                  Shop 1, Bldg 3, 8C, Zulfiqar St 1, DHA Phase 8
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#C9B9A3]">
                  Instagram
                </dt>
                <dd className="mt-1 text-sm leading-snug text-[#F5EBD0]">
                  <a
                    href={CLIENT_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D9A86C] hover:underline"
                  >
                    {CLIENT_PROFILE.handle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Venue Positioning Summary Panel */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#D9A86C]/25 bg-[#2A0608] p-7">
              <div className="flex items-start justify-between gap-4 border-b border-[#D9A86C]/15 pb-5">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D9A86C]">
                    Venue Positioning Dossier
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#F5EBD0] sm:text-3xl">
                    Thirteen Daily Hours. Two Revenue Engines.
                  </h2>
                </div>
                <svg
                  viewBox="0 0 64 80"
                  className="h-14 w-11 shrink-0 text-[#D9A86C]"
                  aria-hidden="true"
                >
                  <path
                    d="M8 76 L8 38 C8 20 24 14 32 4 C40 14 56 20 56 38 L56 76"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M32 62 C25 52 40 44 31 32 C26 25 35 19 32 14"
                    fill="none"
                    stroke="#F5EBD0"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="my-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-[#D9A86C]/20 bg-[#210406] p-4">
                  <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A86C]">
                    3:00 PM to 7:30 PM
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5EBD0]">
                    Afternoon Pour &amp; Bakery
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C9B9A3]">
                    Remote workers, residents, and specialty coffee guests before peak evening traffic.
                  </p>
                </div>

                <div className="rounded-lg border border-[#D9A86C]/35 bg-[#41090C]/75 p-4">
                  <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A86C]">
                    8:30 PM to 4:00 AM
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5EBD0]">
                    Late Night Dining &amp; Shisha
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E7D8BE]">
                    Post dinner and midnight groups seeking full mains, mocktails, art walls, and shisha.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-[#D9A86C]/15 pt-4">
                <div>
                  <p className="font-mono-tabular text-lg font-semibold text-[#D9A86C]">
                    {MONTHLY_DELIVERABLES.reels} Reels
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#C9B9A3]">Every Month</p>
                </div>
                <div>
                  <p className="font-mono-tabular text-lg font-semibold text-[#F5EBD0]">
                    {MONTHLY_DELIVERABLES.staticOrCarouselPosts} Posts
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#C9B9A3]">Static / Carousel</p>
                </div>
                <div>
                  <p className="font-mono-tabular text-lg font-semibold text-[#D9A86C]">
                    13 hrs
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#C9B9A3]">Daily Open Window</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tight Contrast Matrix */}
        <div className="mt-12 grid gap-8 border-t border-[#D9A86C]/20 pt-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D9A86C]">
              Key Risks Today
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#F5EBD0]">
              Cost of Unstructured Growth
            </h2>
            <div className="mt-5 divide-y divide-[#D9A86C]/15 border-y border-[#D9A86C]/15">
              {CHAPTER_ONE_CONTRAST.consequencesOfInaction.map((item, idx) => (
                <div key={item.title} className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tabular text-xs text-[#D9A86C]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#F5EBD0]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 pl-7 text-sm leading-relaxed text-[#C9B9A3]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D9A86C]">
              Partnership Impact
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#F5EBD0]">
              Immediate Commercial Gains
            </h2>
            <div className="mt-5 divide-y divide-[#D9A86C]/15 border-y border-[#D9A86C]/15">
              {CHAPTER_ONE_CONTRAST.immediateGains.map((item, idx) => (
                <div key={item.title} className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tabular text-xs text-[#D9A86C]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#F5EBD0]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 pl-7 text-sm leading-relaxed text-[#E7D8BE]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
