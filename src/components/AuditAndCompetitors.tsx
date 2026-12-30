import React, { useState } from 'react';
import {
  AUDIT_OPPORTUNITIES,
  AUDIT_STRENGTHS,
  BRAND_TOKENS,
  COMPETITORS,
  UNFAIR_ADVANTAGES,
} from '../data/proposalData';
import { ScratchRevealPrivilege } from './ScratchRevealPrivilege';
import { MausqiLogo } from './SeamlessLogos';

interface AuditAndCompetitorsProps {
  insightRevealed: boolean;
  onRevealInsightChange: (revealed: boolean) => void;
}

export const AuditAndCompetitors: React.FC<AuditAndCompetitorsProps> = ({
  insightRevealed,
  onRevealInsightChange,
}) => {
  const [selectedCompetitor, setSelectedCompetitor] = useState(0);
  const activeCompetitor = COMPETITORS[selectedCompetitor];

  return (
    <>
      {/* CHAPTER 02: BRAND AUDIT & GROWTH OPPORTUNITIES */}
      <section
        id="chapter-02"
        className="bg-[#FAF4E8] py-16 text-[#290709] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-5 border-b border-[#41090C]/15 pb-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A87235]">
                Chapter 02 · Brand Audit &amp; Opportunities
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#41090C] sm:text-5xl">
                Strong Venue Identity. Ready for Consistent Local Reach.
              </h2>
            </div>
            <MausqiLogo surface="light" className="h-12 w-auto shrink-0" />
          </div>

          {/* Compact Brand Palette Row */}
          <div className="mt-8 rounded-xl border border-[#41090C]/15 bg-[#FFFDF9] p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A87235]">
                Verified @mausqicafe Brand Palette
              </p>
              <span className="text-xs text-[#6B494B]">
                Applied across Reels, graphics &amp; local profile
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {BRAND_TOKENS.map((token) => (
                <div
                  key={token.name}
                  className="flex items-center gap-3 rounded-lg border border-[#41090C]/12 bg-[#FAF4E8] p-2.5"
                >
                  <div
                    className="h-10 w-10 shrink-0 rounded-md border border-[#41090C]/15"
                    style={{ backgroundColor: token.hex }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#290709]">
                      {token.name}
                    </p>
                    <p className="font-mono-tabular text-[11px] text-[#A87235]">
                      {token.hex}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Two Audit Columns */}
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[#41090C]/15 bg-[#FFFDF9] p-6 sm:p-7">
              <div className="border-b border-[#41090C]/15 pb-3">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#094643]">
                  Verified Strengths
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#41090C]">
                  Assets Already Built
                </h3>
              </div>
              <div className="mt-5 space-y-4">
                {AUDIT_STRENGTHS.map((item) => (
                  <div key={item.title} className="border-b border-[#41090C]/10 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-xl font-semibold text-[#290709]">
                        {item.title}
                      </h4>
                      <span className="text-xs text-[#6B494B]">{item.evidence}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#4D2426]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#41090C]/15 bg-[#F2E8D7] p-6 sm:p-7">
              <div className="border-b border-[#41090C]/15 pb-3">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A87235]">
                  Priority Upside
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#41090C]">
                  Strategic Opportunities
                </h3>
              </div>
              <div className="mt-5 space-y-4">
                {AUDIT_OPPORTUNITIES.map((item) => (
                  <div key={item.title} className="border-b border-[#41090C]/10 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-xl font-semibold text-[#290709]">
                        {item.title}
                      </h4>
                      <span className="text-xs font-medium text-[#A87235]">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#4D2426]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 03: COMPETITIVE LANDSCAPE */}
      <section
        id="chapter-03"
        className="bg-[#210406] py-16 text-[#F5EBD0] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D9A86C]">
              Chapter 03 · Competitive Landscape
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5EBD0] sm:text-5xl">
              Local DHA Phase 8 Peers &amp; Where Mausqi Wins
            </h2>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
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

            <div className="rounded-xl border border-[#D9A86C]/25 bg-[#2A0608] p-6 sm:p-8 lg:col-span-8">
              <div className="border-b border-[#D9A86C]/20 pb-4">
                <h3 className="font-display text-3xl font-semibold text-[#F5EBD0]">
                  {activeCompetitor.name}
                </h3>
                <p className="mt-1 text-xs text-[#C9B9A3]">
                  {activeCompetitor.area} · {activeCompetitor.category}
                </p>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-[#D9A86C]">
                    Positioning
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E7D8BE]">
                    {activeCompetitor.positioning}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-[#D9A86C]">
                    Competitive Advantage
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E7D8BE]">
                    {activeCompetitor.competitiveAdvantage}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-[#D9A86C]">
                    Market Opportunity
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E7D8BE]">
                    {activeCompetitor.marketOpportunity}
                  </p>
                </div>
                <div className="rounded-lg border border-[#D9A86C]/30 bg-[#41090C]/70 p-4">
                  <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-[#D9A86C]">
                    Rex Media Counter Strategy
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F5EBD0]">
                    {activeCompetitor.rexCounterStrategy}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Strategic Positioning Scratch Card (moved out of pricing) */}
          <div className="mt-8">
            <ScratchRevealPrivilege
              revealed={insightRevealed}
              onRevealChange={onRevealInsightChange}
            />
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {UNFAIR_ADVANTAGES.map((adv) => (
              <div
                key={adv.index}
                className="rounded-xl border border-[#D9A86C]/25 bg-[#2A0608] p-5"
              >
                <span className="font-mono-tabular text-xs text-[#D9A86C]">
                  Advantage {adv.index}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F5EBD0]">
                  {adv.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C9B9A3]">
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
