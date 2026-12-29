import React from 'react';
import { Check, Download, Calendar } from 'lucide-react';
import {
  CLIENT_PROFILE,
  OPTIONAL_ADDONS,
  ROADMAP_PHASES,
  SERVICE_ALLOCATIONS,
  calculateInvestment,
  formatPkr,
} from '../data/proposalData';

interface RoadmapAndInvestmentProps {
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
  onBookCall: () => void;
  onDownloadPdf: () => void;
  isExportingPdf: boolean;
}

export const RoadmapAndInvestment: React.FC<RoadmapAndInvestmentProps> = ({
  selectedAddOnIds,
  onToggleAddOn,
  onBookCall,
  onDownloadPdf,
  isExportingPdf,
}) => {
  const pricing = calculateInvestment(
    CLIENT_PROFILE.monthlyRetainerPkr,
    3,
    selectedAddOnIds,
    OPTIONAL_ADDONS
  );

  return (
    <>
      {/* CHAPTER 07: 90-DAY EXECUTION ROADMAP (Deep Oxblood) */}
      <section
        id="chapter-07"
        className="bg-[#210406] py-20 text-[#F5EBD0] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D9A86C]">
              Chapter 07 · 90-Day Execution Roadmap
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5EBD0] sm:text-5xl">
              Three Months to Cement Mausqi Café Across DHA Phase 8
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#C9B9A3]">
              Structured sequencing prevents wasted ad spend: first we capture the café visually and lock in local search foundations, then we amplify across Phase 8, and finally we build recurring weekly cultural momentum.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ROADMAP_PHASES.map((phase) => (
              <div
                key={phase.month}
                className="flex flex-col justify-between rounded-xl border border-[#D9A86C]/25 bg-[#2A0608] p-7"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A86C]">
                    {phase.month}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5EBD0]">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C9B9A3]">
                    {phase.focus}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-[#D9A86C]/15 pt-5 text-sm text-[#E7D8BE]">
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 08: COMMERCIAL INVESTMENT & NEXT STEPS (Warm Parchment) */}
      <section
        id="chapter-08"
        className="bg-[#FAF4E8] py-20 text-[#290709] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A87235]">
              Chapter 08 · Commercial Investment &amp; Partnership Terms
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#41090C] sm:text-5xl">
              Transparent Monthly Retainer Across All Eight Growth Layers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4D2426]">
              Designed specifically for Mausqi Café’s 90-day post-launch growth sprint. Media advertising budget is paid directly to Meta, TikTok, or Google at actual invoice cost—Rex Media never marks up client ad spend.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
            {/* Left: 8 Core Service Allocations + Optional Add-Ons */}
            <div className="space-y-8 lg:col-span-7">
              {/* 8 Allocations Table */}
              <div className="rounded-xl border border-[#41090C]/15 bg-[#FFFDF9] p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#41090C]/15 pb-4">
                  <h3 className="font-display text-2xl font-semibold text-[#41090C]">
                    Core Growth Retainer Scope
                  </h3>
                  <span className="font-mono-tabular text-sm font-semibold text-[#41090C]">
                    {formatPkr(CLIENT_PROFILE.monthlyRetainerPkr)} / month
                  </span>
                </div>
                <div className="mt-4 divide-y divide-[#41090C]/10">
                  {SERVICE_ALLOCATIONS.map((alloc) => (
                    <div
                      key={alloc.id}
                      className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono-tabular text-xs text-[#A87235]">
                            {alloc.index}
                          </span>
                          <span className="text-sm font-semibold text-[#290709]">
                            {alloc.name}
                          </span>
                        </div>
                        <p className="mt-0.5 pl-6 text-xs text-[#6B494B]">
                          {alloc.deliverableSummary}
                        </p>
                      </div>
                      <span className="font-mono-tabular pl-6 text-xs font-semibold text-[#41090C] sm:pl-0 shrink-0">
                        {alloc.sharePercent}% Effort
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selectable Optional Add-Ons */}
              <div className="rounded-xl border border-[#41090C]/15 bg-[#F2E8D7] p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-[#41090C]">
                  Optional Growth Accelerators
                </h3>
                <p className="mt-1 text-xs text-[#6B494B]">
                  Select any optional add-on below to update your 90-day investment summary and downloadable PDF.
                </p>

                <div className="mt-5 space-y-3">
                  {OPTIONAL_ADDONS.map((addon) => {
                    const checked = selectedAddOnIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggleAddOn(addon.id)}
                        className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${
                          checked
                            ? 'border-[#41090C] bg-[#FFFDF9]'
                            : 'border-[#41090C]/15 bg-[#FAF4E8] hover:border-[#41090C]/40'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? 'border-[#41090C] bg-[#41090C] text-[#F5EBD0]'
                                : 'border-[#41090C]/35 bg-white'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <div>
                            <span className="block text-sm font-semibold text-[#290709]">
                              {addon.title}
                            </span>
                            <span className="mt-1 block text-xs leading-relaxed text-[#4D2426]">
                              {addon.description}
                            </span>
                            <span className="mt-1.5 block text-[11px] font-medium text-[#A87235]">
                              Best for: {addon.recommendedFor}
                            </span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono-tabular block text-sm font-semibold text-[#41090C]">
                            {formatPkr(addon.pricePkr)}
                          </span>
                          <span className="block text-[11px] text-[#6B494B]">
                            {addon.cadence}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Live Investment Summary & Commercial Terms */}
            <aside className="rounded-2xl border border-[#41090C]/20 bg-[#41090C] p-7 text-[#F5EBD0] sm:p-9 lg:col-span-5 lg:sticky lg:top-24">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D9A86C]">
                90-Day Commercial Summary
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#F5EBD0]">
                Mausqi Café × Rex Media
              </h3>

              <dl className="mt-6 space-y-3 border-y border-[#D9A86C]/20 py-5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#C9B9A3]">Core Monthly Retainer</dt>
                  <dd className="font-mono-tabular font-semibold text-[#F5EBD0]">
                    {formatPkr(pricing.monthlyRetainerPkr)}
                  </dd>
                </div>
                {pricing.monthlyAddOnsPkr > 0 && (
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#C9B9A3]">Selected Monthly Add-Ons</dt>
                    <dd className="font-mono-tabular font-semibold text-[#D9A86C]">
                      + {formatPkr(pricing.monthlyAddOnsPkr)}
                    </dd>
                  </div>
                )}
                {pricing.oneTimeAddOnsPkr > 0 && (
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#C9B9A3]">Selected One-Time Builds</dt>
                    <dd className="font-mono-tabular font-semibold text-[#D9A86C]">
                      {formatPkr(pricing.oneTimeAddOnsPkr)}
                    </dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-4 border-t border-[#D9A86C]/15 pt-3">
                  <dt className="font-medium text-[#F5EBD0]">Effective Monthly Investment</dt>
                  <dd
                    data-testid="effective-monthly-total"
                    className="font-mono-tabular text-lg font-semibold text-[#D9A86C]"
                  >
                    {formatPkr(pricing.effectiveMonthlyPkr)} / mo
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#C9B9A3]">3-Month Total Commitment</dt>
                  <dd
                    data-testid="sprint-total"
                    className="font-mono-tabular text-base font-semibold text-[#F5EBD0]"
                  >
                    {formatPkr(pricing.totalSprintPkr)}
                  </dd>
                </div>
              </dl>

              {/* Separate Direct Ad Spend Callout */}
              <div className="mt-5 rounded-xl border border-[#D9A86C]/25 bg-[#2A0608] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D9A86C]">
                  Recommended Direct Ad Budget
                </p>
                <p className="font-mono-tabular mt-1 text-base font-semibold text-[#F5EBD0]">
                  {formatPkr(CLIENT_PROFILE.recommendedAdSpendMinPkr)} –{' '}
                  {formatPkr(CLIENT_PROFILE.recommendedAdSpendMaxPkr)} / month
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#C9B9A3]">
                  Paid directly by Mausqi Café to Meta/TikTok/Google via card for 100% spend transparency.
                </p>
              </div>

              {/* Terms */}
              <ul className="mt-5 space-y-2 text-xs leading-relaxed text-[#E7D8BE]">
                <li>· Initial engagement: 3-month sprint, rolling monthly thereafter with 30-day notice.</li>
                <li>· Monthly retainer invoiced 100% in advance prior to production scheduling.</li>
                <li>· All raw photography, edited Reels, and creative assets remain Mausqi Café property.</li>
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
                    {isExportingPdf ? 'Generating Branded PDF...' : 'Download Proposal PDF'}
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
