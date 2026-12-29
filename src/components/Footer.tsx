import React from 'react';
import { RotateCcw } from 'lucide-react';
import { AGENCY_INFO, CLIENT_PROFILE } from '../data/proposalData';
import { MausqiLogo, RexMediaLogo } from './SeamlessLogos';

interface FooterProps {
  onReplayIntro: () => void;
  onBookCall: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro, onBookCall }) => {
  return (
    <footer className="border-t border-[#D9A86C]/20 bg-[#1B0305] py-14 text-[#F5EBD0]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-10 border-b border-[#D9A86C]/15 pb-10 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-6">
            <MausqiLogo surface="dark" className="h-14 w-auto" />
            <span aria-hidden="true" className="h-10 w-px bg-[#D9A86C]/30" />
            <RexMediaLogo surface="dark" className="h-7 w-auto" />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D9A86C]/30 px-4 py-2 text-xs font-medium text-[#E7D8BE] transition-colors hover:border-[#D9A86C] hover:bg-[#41090C] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#D9A86C]" />
              <span>Replay Intro</span>
            </button>
            <button
              type="button"
              onClick={onBookCall}
              className="rounded-lg bg-[#D9A86C] px-5 py-2 text-xs font-semibold text-[#210406] transition-colors hover:bg-[#E7BA82] whitespace-nowrap shrink-0"
            >
              Book Strategy Review
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 text-xs text-[#C9B9A3] sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-semibold text-[#F5EBD0]">Client Venue</p>
            <p className="mt-1 leading-relaxed">{CLIENT_PROFILE.address}</p>
            <p className="mt-1">
              <a
                href={CLIENT_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D9A86C] hover:underline"
              >
                {CLIENT_PROFILE.handle}
              </a>{' '}
              · {CLIENT_PROFILE.operatingHours}
            </p>
          </div>

          <div>
            <p className="font-semibold text-[#F5EBD0]">{AGENCY_INFO.name}</p>
            <p className="mt-1">
              <a
                href={AGENCY_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D9A86C] hover:underline"
              >
                {AGENCY_INFO.website}
              </a>
            </p>
            <p className="mt-1">
              <a
                href={`mailto:${AGENCY_INFO.email}`}
                className="hover:text-[#F5EBD0]"
              >
                {AGENCY_INFO.email}
              </a>{' '}
              ·{' '}
              <a href={AGENCY_INFO.phoneLink} className="hover:text-[#F5EBD0]">
                {AGENCY_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="sm:col-span-2 lg:col-span-1 lg:text-right">
            <p className="font-semibold text-[#F5EBD0]">Direct Channels</p>
            <p className="mt-1 space-x-3">
              <a
                href={AGENCY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D9A86C] hover:underline"
              >
                WhatsApp
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={AGENCY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D9A86C] hover:underline"
              >
                Instagram {AGENCY_INFO.instagramHandle}
              </a>
            </p>
            <p className="mt-2 text-[11px] text-[#C9B9A3]/75">
              Proposal Reference: {CLIENT_PROFILE.proposalSubdomain}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
