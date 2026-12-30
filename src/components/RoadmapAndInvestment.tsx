import React from 'react';
import { Calendar, Check, Download } from 'lucide-react';
import {
  CLIENT_PROFILE,
  MONTHLY_DELIVERABLES,
  PACKAGE_INCLUSIONS,
  ROADMAP_PHASES,
  formatPkr,
} from '../data/proposalData';

interface RoadmapAndInvestmentProps {
  onBookCall: () => void;
  onDownloadPdf: () => void;
  isExportingPdf: boolean;
}

export const RoadmapAndInvestment: React.FC<RoadmapAndInvestmentProps> = ({
  onBookCall,
  onDownloadPdf,
  isExportingPdf,
}) => {
  return (
    <>
      {/* CHAPTER 07: EXECUTION ROADMAP (No timeframe) */}
      <section
        id="chapter-07"
        className="bg-[#210406] py-16 text-[#F5EBD0] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D9A86C]">
              Chapter 07 · Execution Roadmap
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5EBD0] sm:text-5xl">
              Clear Sequencing From Foundation to Repeat Demand
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#C9B9A3]">
              First we establish brand clarity and local discovery foundations, then we amplify Phase 8 reach, and finally we build steady repeat guest habits.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ROADMAP_PHASES.map((phase) => (
              <div
                key={phase.phase}
                className="flex flex-col rounded-xl border border-[#D9A86C]/25 bg-[#2A0608] p-6"
              >
                <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A86C]">
                  {phase.phase}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5EBD0]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C9B9A3]">
                  {phase.focus}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#D9A86C]/15 pt-4 text-sm text-[#E7D8BE]">
                  {phase.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A86C]"
                      />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 08: COMMERCIAL INVESTMENT (Flat PKR 350,000 Package, No Per Service Pricing, No Add Ons) */}
      <section
        id="chapter-08"
        className="bg-[#FAF4E8] py-16 text-[#290709] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A87235]">
              Chapter 08 · Commercial Investment
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#41090C] sm:text-5xl">
              One Complete Growth Package at PKR 350,000
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4D2426]">
              Everything needed to build, produce, publish, and grow Mausqi Café is bundled under a single monthly retainer with zero hidden fees or separate service pricing.
            </p>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Left: Complete Package Inclusions Checklist (No individual prices) */}
            <div className="rounded-xl border border-[#41090C]/15 bg-[#FFFDF9] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#41090C]/15 pb-4">
                <h3 className="font-display text-2xl font-semibold text-[#41090C]">
                  What Is Included in the Package
                </h3>
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#A87235]">
                  All Inclusive Scope
                </span>
              </div>

              <div className="mt-4 divide-y divide-[#41090C]/10">
                {PACKAGE_INCLUSIONS.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3.5 py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#41090C] text-[#F5EBD0]"
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#290709]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#6B494B]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Clean Single Price Summary Card */}
            <aside className="rounded-2xl border border-[#41090C]/20 bg-[#41090C] p-7 text-[#F5EBD0] sm:p-9 lg:col-span-5 lg:sticky lg:top-24">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D9A86C]">
                Package Summary
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#F5EBD0]">
                Mausqi Café × Rex Media
              </h3>

              <div className="mt-6 border-y border-[#D9A86C]/25 py-6">
                <p className="text-xs uppercase tracking-[0.14em] text-[#C9B9A3]">
                  Monthly Professional Retainer
                </p>
                <p
                  data-testid="package-price-total"
                  className="font-mono-tabular mt-2 text-4xl font-semibold text-[#D9A86C]"
                >
                  {formatPkr(CLIENT_PROFILE.monthlyRetainerPkr)}
                </p>
                <p className="mt-1 text-xs text-[#E7D8BE]">
                  Per month · Includes all 8 deliverables above
                </p>
              </div>

              <dl className="mt-5 space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#C9B9A3]">Reels Delivered</dt>
                  <dd className="font-mono-tabular font-semibold text-[#F5EBD0]">
                    {MONTHLY_DELIVERABLES.reels} / month
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#C9B9A3]">Static / Carousel Posts</dt>
                  <dd className="font-mono-tabular font-semibold text-[#F5EBD0]">
                    {MONTHLY_DELIVERABLES.staticOrCarouselPosts} / month
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#C9B9A3]">On Site Production</dt>
                  <dd className="font-mono-tabular font-semibold text-[#F5EBD0]">
                    {MONTHLY_DELIVERABLES.shootSessions} shoots / month
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#C9B9A3]">Stories &amp; Management</dt>
                  <dd className="font-mono-tabular font-semibold text-[#F5EBD0]">
                    {MONTHLY_DELIVERABLES.storiesCadence}
                  </dd>
                </div>
              </dl>

              <ul className="mt-6 space-y-2 border-t border-[#D9A86C]/20 pt-5 text-xs leading-relaxed text-[#E7D8BE]">
                <li>· Paid advertising spend is separate and billed directly to Meta or TikTok.</li>
                <li>· Monthly retainer invoiced in advance before shoot scheduling.</li>
                <li>· All produced Reels, photos, and assets remain Mausqi Café property.</li>
              </ul>

              <div className="mt-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={onBookCall}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D9A86C] px-5 py-3.5 text-sm font-semibold text-[#210406] transition-colors hover:bg-[#E7BA82]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Schedule Strategy Review</span>
                </button>
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  disabled={isExportingPdf}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D9A86C]/40 px-5 py-3 text-sm font-medium text-[#F5EBD0] transition-colors hover:border-[#D9A86C] hover:bg-[#2A0608] disabled:opacity-60"
                >
                  <Download className="h-4 w-4 text-[#D9A86C]" />
                  <span>
                    {isExportingPdf ? 'Generating PDF...' : 'Download Proposal PDF'}
                  </span>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
