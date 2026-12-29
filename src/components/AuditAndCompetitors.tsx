import React, { useState } from 'react';
import {
  AUDIT_OPPORTUNITIES,
  AUDIT_STRENGTHS,
  COMPETITORS,
  PROPOSAL_IMAGES,
  UNFAIR_ADVANTAGES,
} from '../data/proposalData';
import { MausqiLogo } from './SeamlessLogos';

export const AuditAndCompetitors: React.FC = () => {
  const [selectedCompetitor, setSelectedCompetitor] = useState(0);
  const activeCompetitor = COMPETITORS[selectedCompetitor];

  return (
    <>
      {/* CHAPTER 02: BRAND AUDIT & GROWTH OPPORTUNITIES (Warm Parchment Canvas) */}
      <section
        id="chapter-02"
        className="bg-[#FAF4E8] py-20 text-[#290709] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#41090C]/15 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A87235]">
                Chapter 02 · Brand Audit &amp; Growth Opportunities
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#41090C] sm:text-5xl">
                Strong Physical Foundations. An Early-Stage Digital Archive Ready to Scale.
              </h2>
            </div>
            <MausqiLogo surface="light" className="h-14 w-auto shrink-0" />
          </div>

          {/* Moodboard Visual + Narrative */}
          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-[#41090C]/15 bg-[#F2E8D7] lg:col-span-7">
              <img
                src={PROPOSAL_IMAGES.brandMoodboard}
                alt="Warm burgundy and travertine hospitality brand collateral visual direction"
                referrerPolicy="no-referrer"
                className="h-full max-h-80 w-full object-cover lg:max-h-full"
              />
            </div>
            <div className="flex flex-col justify-center rounded-xl border border-[#41090C]/15 bg-[#F2E8D7] p-7 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A87235]">
                Audit Methodology
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#41090C]">
                Evidence-First Assessment of @mausqicafe
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4D2426]">
                Because Mausqi Café opened in mid-December 2026, low early post volume is a normal launch stage—not a brand flaw. Our strategy protects the warm oxblood-and-arch identity already built while closing the search, content, and booking gaps that keep Phase 8 diners on main avenues.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#41090C]/15 pt-4 text-xs text-[#6B494B]">
                <span>Instagram: @mausqicafe</span>
                <span aria-hidden="true">·</span>
                <span>Hours: 3 PM – 4 AM</span>
                <span aria-hidden="true">·</span>
                <span>DHA Phase 8</span>
              </div>
            </div>
          </div>

          {/* Two Clear Audit Columns */}
          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="rounded-xl border border-[#41090C]/15 bg-[#FFFDF9] p-7 sm:p-9">
              <div className="border-b border-[#41090C]/15 pb-4">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#094643]">
                  Verified Strengths Worth Protecting
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#41090C]">
                  Assets Already Built
                </h3>
              </div>
              <div className="mt-6 space-y-6">
                {AUDIT_STRENGTHS.map((item) => (
                  <div key={item.title} className="border-b border-[#41090C]/10 pb-5 last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-xl font-semibold text-[#290709]">
                        {item.title}
                      </h4>
                      <span className="text-xs text-[#6B494B]">
                        {item.evidence}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4D2426]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#41090C]/15 bg-[#F2E8D7] p-7 sm:p-9">
              <div className="border-b border-[#41090C]/15 pb-4">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A87235]">
                  High-Leverage Commercial Upside
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#41090C]">
                  Strategic Opportunities
                </h3>
              </div>
              <div className="mt-6 space-y-6">
                {AUDIT_OPPORTUNITIES.map((item) => (
                  <div key={item.title} className="border-b border-[#41090C]/10 pb-5 last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-xl font-semibold text-[#290709]">
                        {item.title}
                      </h4>
                      <span className="text-xs font-medium text-[#A87235]">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4D2426]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 03: COMPETITIVE LANDSCAPE (Deep Oxblood Canvas) */}
      <section
        id="chapter-03"
        className="bg-[#210406] py-20 text-[#F5EBD0] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D9A86C]">
              Chapter 03 · Competitive Landscape
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5EBD0] sm:text-5xl">
              How Zulfiqar &amp; Al Murtaza Commercial Competes Today—and Where Mausqi Wins
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#C9B9A3]">
              Rather than measuring Mausqi against distant Clifton chains, we audited five active cafés operating within the exact DHA Phase 8 commercial catchment. No synthetic follower or revenue figures are used—only verifiable positioning and customer behaviour.
            </p>
          </div>

          {/* Interactive Competitor Selector + Deep Dive */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-4">
              {COMPETITORS.map((comp, index) => {
                const isActive = index === selectedCompetitor;
                return (
                  <button
                    key={comp.name}
                    type="button"
                    onClick={() => setSelectedCompetitor(index)}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors ${
                      isActive
                        ? 'border-[#D9A86C] bg-[#41090C] text-[#F5EBD0]'
                        : 'border-[#D9A86C]/20 bg-[#2A0608] text-[#C9B9A3] hover:border-[#D9A86C]/50 hover:text-[#F5EBD0]'
                    }`}
                  >
                    <span className="font-display text-xl font-semibold">
                      {comp.name}
                    </span>
                    <span className="mt-0.5 text-xs text-[#D9A86C]">
                      {comp.category}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[#D9A86C]/25 bg-[#2A0608] p-7 sm:p-9 lg:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#D9A86C]/20 pb-5">
                <div>
                  <h3 className="font-display text-3xl font-semibold text-[#F5EBD0]">
                    {activeCompetitor.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#C9B9A3]">
                    {activeCompetitor.area} · {activeCompetitor.category}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-[#D9A86C]">
                    Positioning
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#E7D8BE]">
                    {activeCompetitor.positioning}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-[#D9A86C]">
                    Competitive Advantage
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#E7D8BE]">
                    {activeCompetitor.competitiveAdvantage}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-[#D9A86C]">
                    Market Opportunity
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#E7D8BE]">
                    {activeCompetitor.marketOpportunity}
                  </p>
                </div>
                <div className="rounded-lg border border-[#D9A86C]/30 bg-[#41090C]/70 p-4">
                  <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-[#D9A86C]">
                    Rex Media Counter Strategy
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5EBD0]">
                    {activeCompetitor.rexCounterStrategy}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Competitive Matrix Summary Table */}
          <div className="mt-12 overflow-x-auto rounded-xl border border-[#D9A86C]/20">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#D9A86C]/20 bg-[#2F0609] text-xs uppercase tracking-[0.12em] text-[#D9A86C]">
                  <th className="px-5 py-3.5 font-medium">Venue</th>
                  <th className="px-5 py-3.5 font-medium">Location Pocket</th>
                  <th className="px-5 py-3.5 font-medium">Primary Hook</th>
                  <th className="px-5 py-3.5 font-medium">Mausqi Whitespace</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9A86C]/15 bg-[#250507]">
                {COMPETITORS.map((comp) => (
                  <tr key={comp.name} className="hover:bg-[#35070A]/60">
                    <td className="px-5 py-4 font-semibold text-[#F5EBD0]">
                      {comp.name}
                    </td>
                    <td className="px-5 py-4 text-[#C9B9A3]">{comp.area}</td>
                    <td className="px-5 py-4 text-[#E7D8BE]">{comp.category}</td>
                    <td className="px-5 py-4 text-[#C9B9A3]">
                      {comp.marketOpportunity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 3 Defensible Advantages Mausqi Can Own */}
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {UNFAIR_ADVANTAGES.map((adv) => (
              <div
                key={adv.index}
                className="rounded-xl border border-[#D9A86C]/25 bg-[#2A0608] p-6"
              >
                <span className="font-mono-tabular text-xs text-[#D9A86C]">
                  Advantage {adv.index}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5EBD0]">
                  {adv.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C9B9A3]">
                  {adv.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
