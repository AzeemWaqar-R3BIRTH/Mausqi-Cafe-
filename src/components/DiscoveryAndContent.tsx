import React from 'react';
import {
  CONTENT_DELIVERABLES,
  CONTENT_PILLARS,
  DISCOVERY_JOURNEY_STEPS,
} from '../data/proposalData';

export const DiscoveryAndContent: React.FC = () => {
  return (
    <>
      {/* CHAPTER 05: DIGITAL DISCOVERY & CONVERSION */}
      <section
        id="chapter-05"
        className="bg-[#210406] py-16 text-[#F5EBD0] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D9A86C]">
              Chapter 05 · Local Discovery &amp; Booking Flow
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5EBD0] sm:text-5xl">
              From Search to a Seated Table on Zulfiqar Street 1
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#C9B9A3]">
              Google Maps, Instagram, and WhatsApp carry the full booking journey. We tighten every step so interested diners never drop off.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {DISCOVERY_JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-[#D9A86C]/20 bg-[#2A0608] p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#D9A86C]/15 pb-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[#D9A86C]">
                      Stage {item.step}
                    </span>
                    <span className="text-xs text-[#C9B9A3]">{item.channel}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5EBD0]">
                    {item.trigger}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C9B9A3]">
                    <strong className="font-semibold text-[#E7D8BE]">Today:</strong>{' '}
                    {item.frictionToday}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#D9A86C]/15 pt-3 text-sm leading-relaxed text-[#F5EBD0]">
                  <strong className="font-semibold text-[#D9A86C]">Our Setup:</strong>{' '}
                  {item.rexIntervention}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 06: CONTENT DELIVERABLES & PILLARS (Zero reel ideas, zero cinema) */}
      <section
        id="chapter-06"
        className="bg-[#FAF4E8] py-16 text-[#290709] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid items-end gap-6 border-b border-[#41090C]/15 pb-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A87235]">
                Chapter 06 · Monthly Content &amp; Deliverables
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#41090C] sm:text-5xl">
                12 Reels &amp; 8 Static / Carousel Posts Every Month
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4D2426] lg:col-span-5">
              Everything is shot inside Mausqi Café across afternoon and evening lighting windows so online visuals match the real room accurately.
            </p>
          </div>

          {/* 4 Metric Deliverable Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONTENT_DELIVERABLES.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#41090C]/15 bg-[#FFFDF9] p-6"
              >
                <p className="font-mono-tabular text-3xl font-semibold text-[#41090C]">
                  {item.metric}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#290709]">
                  {item.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#6B494B]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Four High Level Strategic Pillars (no reel ideas) */}
          <div className="mt-10 divide-y divide-[#41090C]/15 border-y border-[#41090C]/15">
            {CONTENT_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="grid gap-3 py-5 md:grid-cols-12 md:items-baseline"
              >
                <div className="font-mono-tabular text-xs font-semibold text-[#A87235] md:col-span-3">
                  Pillar {pillar.index} · {pillar.daypart}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#41090C] md:col-span-4">
                  {pillar.pillar}
                </h3>
                <p className="text-sm leading-relaxed text-[#4D2426] md:col-span-5">
                  {pillar.objective}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
