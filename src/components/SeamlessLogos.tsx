import React from 'react';
import { resolvePublicAsset } from '../data/proposalData';

interface LogoProps {
  surface?: 'dark' | 'light';
  className?: string;
  alt?: string;
}

export const MausqiLogo: React.FC<LogoProps> = ({
  surface = 'dark',
  className = 'h-12 w-auto',
  alt = 'Mausqi Café',
}) => {
  const src = resolvePublicAsset(
    surface === 'dark'
      ? 'assets/logos/mausqi-light.png'
      : 'assets/logos/mausqi-dark.png'
  );

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`select-none object-contain ${className}`}
      draggable={false}
    />
  );
};

interface RexLogoProps {
  surface?: 'dark' | 'light';
  variant?: 'teal' | 'oxblood';
  className?: string;
  alt?: string;
}

export const RexMediaLogo: React.FC<RexLogoProps> = ({
  surface = 'dark',
  variant = 'oxblood',
  className = 'h-6 w-auto',
  alt = 'Rex Media',
}) => {
  const src = resolvePublicAsset(
    surface === 'dark'
      ? 'assets/logos/rex-light.png'
      : variant === 'teal'
        ? 'assets/logos/rex-dark.png'
        : 'assets/logos/rex-oxblood.png'
  );

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`select-none object-contain ${className}`}
      draggable={false}
    />
  );
};

export const CoBrandLockup: React.FC<{
  surface?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}> = ({ surface = 'dark', size = 'md' }) => {
  const mausqiHeight =
    size === 'lg' ? 'h-16 sm:h-20' : size === 'sm' ? 'h-9' : 'h-12 sm:h-14';
  const rexHeight =
    size === 'lg' ? 'h-7 sm:h-8' : size === 'sm' ? 'h-4' : 'h-5 sm:h-6';
  const dividerColor =
    surface === 'dark' ? 'bg-[#D9A86C]/35' : 'bg-[#41090C]/20';
  const captionColor =
    surface === 'dark' ? 'text-[#C9B9A3]' : 'text-[#6B494B]';

  return (
    <div className="inline-flex flex-wrap items-center gap-4 sm:gap-6">
      <MausqiLogo surface={surface} className={mausqiHeight} />
      <span
        aria-hidden="true"
        className={`h-8 w-px ${dividerColor}`}
      />
      <div className="flex flex-col items-start gap-1">
        <span className={`text-[11px] font-medium tracking-[0.16em] uppercase ${captionColor}`}>
          Prepared By
        </span>
        <RexMediaLogo surface={surface} className={rexHeight} />
      </div>
    </div>
  );
};
