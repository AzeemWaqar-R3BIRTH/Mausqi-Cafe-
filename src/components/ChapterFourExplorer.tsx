import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  GROWTH_STATIONS,
  ServiceCategory,
  filterGrowthStations,
} from '../data/proposalData';

const CATEGORY_FILTERS: Array<{ id: ServiceCategory; label: string }> = [
  { id: 'all', label: 'All 8 Layers' },
  { id: 'demand', label: 'Demand & Awareness' },
  { id: 'content', label: 'Content & Creative' },
  { id: 'discovery', label: 'Trust & Discovery' },
  { id: 'conversion', label: 'Conversion & Retention' },
];

function playSelectTone(enabled: boolean, index: number) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const notes = [293.66, 329.63, 369.99, 440, 493.88, 554.37, 587.33, 659.25];
    osc.type = 'sine';
    osc.frequency.setValueAtTime(notes[index % notes.length], ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.28);
    window.setTimeout(() => ctx.close().catch(() => {}), 350);
  } catch {
    // Ignore audio context errors
  }
}

export const ChapterFourExplorer: React.FC = () => {
  const [filter, setFilter] = useState<ServiceCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(GROWTH_STATIONS[0].id);
  const [exploded, setExploded] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const visibleStations = useMemo(
    () => filterGrowthStations(GROWTH_STATIONS, filter),
    [filter]
  );

  const activeStation =
    GROWTH_STATIONS.find((s) => s.id === selectedId) ?? GROWTH_STATIONS[0];

  const handleSelectFilter = (cat: ServiceCategory) => {
    setFilter(cat);
    const matching = filterGrowthStations(GROWTH_STATIONS, cat);
    if (matching.length > 0 && !matching.some((m) => m.id === selectedId)) {
      setSelectedId(matching[0].id);
    }
  };

  const handleSelectStation = (id: string) => {
    setSelectedId(id);
    const idx = GROWTH_STATIONS.findIndex((s) => s.id === id);
    playSelectTone(soundOn, idx >= 0 ? idx : 0);
  };

  const handleStep = (direction: -1 | 1) => {
    const pool = visibleStations.length > 0 ? visibleStations : GROWTH_STATIONS;
    const currentIdx = pool.findIndex((s) => s.id === activeStation.id);
    const nextIdx =
      currentIdx === -1
        ? 0
        : (currentIdx + direction + pool.length) % pool.length;
    handleSelectStation(pool[nextIdx].id);
  };

  const handleReset = () => {
    setFilter('all');
    setExploded(false);
    setSelectedId(GROWTH_STATIONS[0].id);
  };

  return (
    <section
      id="chapter-04"
      className="bg-[#FAF4E8] py-20 text-[#290709] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#41090C]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A87235]">
              Chapter 04 · The Eight-Layer Growth Architecture
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#41090C] sm:text-5xl">
              An Interconnected Hospitality Flywheel—Not Eight Disconnected Services
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                exploded
                  ? 'border-[#41090C] bg-[#41090C] text-[#F5EBD0]'
                  : 'border-[#41090C]/25 bg-white text-[#41090C] hover:border-[#41090C]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{exploded ? 'Assemble View' : 'Explode Layers'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#41090C]/25 bg-white px-3.5 py-2 text-xs font-medium text-[#41090C] transition-colors hover:border-[#41090C] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset View</span>
            </button>
            <button
              type="button"
              onClick={() => setSoundOn((v) => !v)}
              aria-label={soundOn ? 'Mute station tones' : 'Enable station tones'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#41090C]/25 bg-white px-3 py-2 text-xs font-medium text-[#41090C] transition-colors hover:border-[#41090C] whitespace-nowrap shrink-0"
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter growth layers by commercial function"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectFilter(cat.id)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#41090C] text-[#F5EBD0]'
                    : 'border border-[#41090C]/15 bg-[#F2E8D7] text-[#4D2426] hover:bg-[#EADBC3]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Stage + Live Station Inspector */}
        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Architectural Constellation Blueprint */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#41090C]/15 bg-[#210406] p-6 text-[#F5EBD0] lg:col-span-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D9A86C]">
                  Mausqi Café Growth Constellation
                </p>
                <p className="mt-0.5 text-xs text-[#C9B9A3]">
                  Select any station node to inspect deliverables and commercial role
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous growth layer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D9A86C]/30 text-[#F5EBD0] hover:bg-[#41090C]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next growth layer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D9A86C]/30 text-[#F5EBD0] hover:bg-[#41090C]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive SVG Arch & Node Orbit */}
            <div className="relative mx-auto my-6 aspect-square w-full max-w-[470px]">
              <svg
                viewBox="0 0 420 420"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                {/* Decorative Mughal arch silhouette & concentric orbits */}
                <circle
                  cx="210"
                  cy="210"
                  r={exploded ? 172 : 154}
                  fill="none"
                  stroke="#D9A86C"
                  strokeOpacity="0.22"
                  strokeDasharray="4 5"
                  className="transition-all duration-300"
                />
                <circle
                  cx="210"
                  cy="210"
                  r={exploded ? 124 : 108}
                  fill="none"
                  stroke="#F5EBD0"
                  strokeOpacity="0.14"
                  className="transition-all duration-300"
                />
                {/* Central Ogee Arch */}
                <path
                  d="M174 246 L174 202 C174 178 197 170 210 154 C223 170 246 178 246 202 L246 246 Z"
                  fill="#41090C"
                  stroke="#D9A86C"
                  strokeWidth="1.5"
                />
                <text
                  x="210"
                  y="206"
                  textAnchor="middle"
                  fill="#F5EBD0"
                  fontSize="13"
                  fontFamily="Cormorant Garamond, serif"
                  fontWeight="600"
                >
                  Mausqi
                </text>
                <text
                  x="210"
                  y="222"
                  textAnchor="middle"
                  fill="#D9A86C"
                  fontSize="7.5"
                  letterSpacing="2"
                >
                  FLYWHEEL
                </text>

                {/* Connection beams to each station */}
                {GROWTH_STATIONS.map((station) => {
                  const rad = (station.angleDeg * Math.PI) / 180;
                  const baseR =
                    station.ring === 'inner'
                      ? exploded
                        ? 148
                        : 132
                      : exploded
                        ? 176
                        : 160;
                  const cx = 210 + Math.cos(rad) * baseR;
                  const cy = 210 + Math.sin(rad) * baseR;
                  const isSelected = station.id === activeStation.id;
                  const isVisible =
                    filter === 'all' || station.category === filter;

                  return (
                    <line
                      key={`line-${station.id}`}
                      x1="210"
                      y1="210"
                      x2={cx}
                      y2={cy}
                      stroke={isSelected ? '#D9A86C' : '#F5EBD0'}
                      strokeOpacity={isSelected ? 0.85 : isVisible ? 0.2 : 0.06}
                      strokeWidth={isSelected ? 2 : 1}
                    />
                  );
                })}
              </svg>

              {/* Accessible Interactive Station Buttons positioned around center */}
              {GROWTH_STATIONS.map((station) => {
                const rad = (station.angleDeg * Math.PI) / 180;
                const radiusPct =
                  station.ring === 'inner'
                    ? exploded
                      ? 36.5
                      : 33
                    : exploded
                      ? 42.5
                      : 39;
                const leftPct = 50 + Math.cos(rad) * radiusPct;
                const topPct = 50 + Math.sin(rad) * radiusPct;
                const isSelected = station.id === activeStation.id;
                const isVisible =
                  filter === 'all' || station.category === filter;

                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => handleSelectStation(station.id)}
                    aria-label={`${station.index}. ${station.name}`}
                    aria-pressed={isSelected}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1.5 text-center transition-all duration-200 whitespace-nowrap ${
                      isSelected
                        ? 'z-20 border-[#F5EBD0] bg-[#D9A86C] text-[#210406] shadow-lg scale-105'
                        : isVisible
                          ? 'z-10 border-[#D9A86C]/45 bg-[#2F0609] text-[#F5EBD0] hover:border-[#D9A86C]'
                          : 'z-0 border-[#D9A86C]/15 bg-[#210406]/70 text-[#C9B9A3]/45'
                    }`}
                  >
                    <span className="block font-mono-tabular text-[10px] font-semibold">
                      {station.index}
                    </span>
                    <span className="block text-[11px] font-medium">
                      {station.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Station Quick Selector Strip for Mobile / Linear Scan */}
            <div className="grid grid-cols-4 gap-1.5 border-t border-[#D9A86C]/15 pt-4 sm:grid-cols-8">
              {GROWTH_STATIONS.map((station) => {
                const isSelected = station.id === activeStation.id;
                const isVisible =
                  filter === 'all' || station.category === filter;
                return (
                  <button
                    key={`btn-${station.id}`}
                    type="button"
                    onClick={() => handleSelectStation(station.id)}
                    aria-label={`Select layer ${station.index}: ${station.name}`}
                    className={`rounded-md py-1.5 font-mono-tabular text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#D9A86C] text-[#210406]'
                        : isVisible
                          ? 'bg-[#2F0609] text-[#E7D8BE] hover:bg-[#41090C]'
                          : 'bg-[#1B0305] text-[#C9B9A3]/40'
                    }`}
                  >
                    {station.index}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Selected Station Detail Panel */}
          <div
            data-testid="station-inspector"
            className="flex flex-col justify-between rounded-2xl border border-[#41090C]/15 bg-[#FFFDF9] p-7 sm:p-9 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#41090C]/15 pb-4">
                <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.15em] text-[#A87235]">
                  Layer {activeStation.index} · {activeStation.categoryLabel}
                </span>
                <span className="text-xs text-[#6B494B]">
                  Active Blueprint Node
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-semibold text-[#41090C]">
                {activeStation.name}
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B494B]">
                    Business Problem Solved
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#290709]">
                    {activeStation.problemSolved}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B494B]">
                    Execution Strategy
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4D2426]">
                    {activeStation.executionStrategy}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B494B]">
                    Monthly Activities
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#290709]">
                    {activeStation.monthlyActivities.map((act) => (
                      <li key={act} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A87235]"
                        />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 border-t border-[#41090C]/15 pt-5 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B494B]">
                  Commercial Contribution
                </h4>
                <p className="mt-1 text-sm leading-snug text-[#290709]">
                  {activeStation.commercialContribution}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B494B]">
                  Measurement Indicators
                </h4>
                <p className="mt-1 text-sm leading-snug text-[#41090C]">
                  {activeStation.kpis.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
