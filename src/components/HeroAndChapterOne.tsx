import React from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import {
  CHAPTER_ONE_CONTRAST,
  CLIENT_PROFILE,
  PROPOSAL_IMAGES,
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
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-10 sm:pt-20">
        {/* Chapter Header & Seamless Co-Brand Lockup */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D9A86C]/20 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D9A86C]">
              Chapter 01 · The Business Opportunity
            </p>
            <CoBrandLockup surface="dark" size="lg" />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#C9B9A3]">
            <span>{CLIENT_PROFILE.neighbourhood}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{CLIENT_PROFILE.operatingHours}</span>
            <span aria-hidden="true">·</span>
            <span>{CLIENT_PROFILE.launchWindow}</span>
          </div>
        </div>

        {/* Hero Split */}
        <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#F5EBD0] sm:text-5xl xl:text-[3.5rem]">
                Late-Night Phase 8 Has No Shortage of Coffee. Why Should Tables Choose Mausqi After Midnight?
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E7D8BE]">
                Opened in mid-December 2026 on Zulfiqar Street 1, Mausqi Café already holds three rare advantages in DHA Phase 8: an intimate art-filled setting, a full kitchen-to-shisha basket, and a 3:00 PM to 4:00 AM operating window. The commercial task now is turning neighbourhood curiosity into unmistakable destination demand.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreArchitecture}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D9A86C] px-6 py-3 text-sm font-semibold text-[#210406] transition-colors hover:bg-[#E7BA82] whitespace-nowrap shrink-0"
                >
                  <span>Explore 8-Layer System</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D9A86C]/40 px-5 py-3 text-sm font-medium text-[#F5EBD0] transition-colors hover:border-[#D9A86C] hover:bg-[#41090C] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-[#D9A86C]" />
                  <span>Download Proposal PDF</span>
                </button>
              </div>
            </div>

            {/* Verified Client Metadata Strip (Clean unboxed rows) */}
            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[#D9A86C]/20 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#C9B9A3]">
                  Verified Address
                </dt>
                <dd className="mt-1 text-sm leading-snug text-[#F5EBD0]">
                  Shop 1, Bldg 3, 8-C, Zulfiqar St 1, DHA Phase 8
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#C9B9A3]">
                  Menu Footprint
                </dt>
                <dd className="mt-1 text-sm leading-snug text-[#F5EBD0]">
                  Coffee, Matcha, Bakery, Burgers, Pastas, Steaks &amp; Shisha
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 overflow-hidden rounded-xl border border-[#D9A86C]/20 bg-[#2F0609] sm:h-96 lg:h-full lg:min-h-[460px]">
              <img
                src={PROPOSAL_IMAGES.heroEspresso}
                alt="Moody evening specialty coffee counter mood and visual direction for Mausqi Café"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#210406]/90 via-[#210406]/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D9A86C]">
                  Creative Direction Reference · Dusk-to-4 AM Ritual
                </p>
                <p className="mt-1 text-sm text-[#F5EBD0]">
                  Translating Mausqi Café’s oxblood arch and warm hospitality into unmistakable nocturnal visual storytelling.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Profile & Contrast Matrix */}
        <div className="mt-16 grid gap-10 border-t border-[#D9A86C]/20 pt-14 lg:grid-cols-2 lg:gap-14">
          {/* Consequences of Inaction */}
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D9A86C]">
              Cost of Leaving Growth Unstructured
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EBD0]">
              Four Commercial Risks in Month 1–6
            </h2>
            <div className="mt-6 divide-y divide-[#D9A86C]/15 border-y border-[#D9A86C]/15">
              {CHAPTER_ONE_CONTRAST.consequencesOfInaction.map((item, idx) => (
                <div key={item.title} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tabular text-xs text-[#D9A86C]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#F5EBD0]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#C9B9A3]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Immediate Gains */}
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D9A86C]">
              What This Partnership Unlocks
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EBD0]">
              Four Immediate Commercial Gains
            </h2>
            <div className="mt-6 divide-y divide-[#D9A86C]/15 border-y border-[#D9A86C]/15">
              {CHAPTER_ONE_CONTRAST.immediateGains.map((item, idx) => (
                <div key={item.title} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tabular text-xs text-[#D9A86C]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#F5EBD0]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#E7D8BE]">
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
