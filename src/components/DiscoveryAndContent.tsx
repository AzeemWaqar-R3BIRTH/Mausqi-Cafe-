import React from 'react';
import {
  CONTENT_PILLARS,
  DISCOVERY_JOURNEY_STEPS,
  PROPOSAL_IMAGES,
} from '../data/proposalData';

export const DiscoveryAndContent: React.FC = () => {
  return (
    <>
      {/* CHAPTER 05: DIGITAL DISCOVERY & CONVERSION (Deep Oxblood) */}
      <section
        id="chapter-05"
        className="bg-[#210406] py-20 text-[#F5EBD0] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D9A86C]">
              Chapter 05 · Digital Discovery &amp; Conversion
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5EBD0] sm:text-5xl">
              From "Where Should We Go in Phase 8?" to a Seated Table on Zulfiqar Street 1
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#C9B9A3]">
              Great Reels lose revenue if a hungry group cannot confirm directions, browse signature dishes, or reserve a table in two taps. We connect Google Maps, Generative AI search readiness, and WhatsApp booking without making exaggerated ranking guarantees.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {DISCOVERY_JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-[#D9A86C]/20 bg-[#2A0608] p-7"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#D9A86C]/15 pb-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[#D9A86C]">
                      Stage {item.step}
                    </span>
                    <span className="text-xs text-[#C9B9A3]">
                      {item.channel}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#F5EBD0]">
                    {item.trigger}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C9B9A3]">
                    <strong className="font-semibold text-[#E7D8BE]">Current Friction:</strong>{' '}
                    {item.frictionToday}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#D9A86C]/15 pt-4 text-sm leading-relaxed text-[#F5EBD0]">
                  <strong className="font-semibold text-[#D9A86C]">Rex Media System:</strong>{' '}
                  {item.rexIntervention}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 06: CONTENT, CAMPAIGNS & RETENTION (Warm Parchment) */}
      <section
        id="chapter-06"
        className="bg-[#FAF4E8] py-20 text-[#290709] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid items-end gap-8 border-b border-[#41090C]/15 pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A87235]">
                Chapter 06 · Content, Campaigns &amp; Customer Retention
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#41090C] sm:text-5xl">
                Two Distinct Dayparts. Four Disciplined Content Pillars.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4D2426] lg:col-span-5">
              A café open 3:00 PM to 4:00 AM cannot publish a single generic coffee mood all week. Every shoot and story block aligns to either afternoon calm or after-dark table energy.
            </p>
          </div>

          {/* Two Editorial Photography Showcases */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <figure className="overflow-hidden rounded-xl border border-[#41090C]/15 bg-[#F2E8D7]">
              <img
                src={PROPOSAL_IMAGES.culinarySpread}
                alt="Visual mood reference for Mausqi Café burger, matcha latte, mocktail and bakery spread"
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover"
              />
              <figcaption className="p-5 text-sm text-[#4D2426]">
                <span className="font-semibold text-[#41090C]">Culinary Hero Storytelling:</span>{' '}
                Pairing cold ceremonial matcha and mocktails with hearty burgers, steaks, and rotating counter bakery.
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-xl border border-[#41090C]/15 bg-[#F2E8D7]">
              <img
                src={PROPOSAL_IMAGES.productionReel}
                alt="On-site cinema camera filming espresso pour in warm moody cafe lighting"
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover"
              />
              <figcaption className="p-5 text-sm text-[#4D2426]">
                <span className="font-semibold text-[#41090C]">On-Site Production Cadence:</span>{' '}
                Two dedicated monthly shoots inside Mausqi Café so visuals reflect real plates, real art walls, and real warmth.
              </figcaption>
            </figure>
          </div>

          {/* Four Content Pillars */}
          <div className="mt-12 divide-y divide-[#41090C]/15 border-y border-[#41090C]/15">
            {CONTENT_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="grid gap-4 py-6 md:grid-cols-12 md:items-baseline"
              >
                <div className="font-mono-tabular text-xs font-semibold text-[#A87235] md:col-span-2">
                  Pillar {pillar.index} · {pillar.daypart}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#41090C] md:col-span-4">
                  {pillar.pillar}
                </h3>
                <div className="text-xs font-medium text-[#6B494B] md:col-span-2">
                  {pillar.format}
                </div>
                <p className="text-sm leading-relaxed text-[#4D2426] md:col-span-4">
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
