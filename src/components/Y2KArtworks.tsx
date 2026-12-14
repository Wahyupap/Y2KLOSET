import React from 'react';
import { Creator, Y2KEvent } from '../data';

export const SparkleStarSvg: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="starChrome" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#E6D5DF" />
        <stop offset="100%" stopColor="#A98B9B" />
      </linearGradient>
    </defs>
    <path
      d="M20 2 Q22 17 38 20 Q22 23 20 38 Q18 23 2 20 Q18 17 20 2 Z"
      fill="url(#starChrome)"
      stroke="#8D6D7F"
      strokeWidth="1.2"
    />
  </svg>
);

export const DiscoBallSvg: React.FC<{ className?: string }> = ({
  className = 'w-44 h-44',
}) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="discoSphere" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="45%" stopColor="#E9DCE4" />
        <stop offset="85%" stopColor="#C7B2C1" />
        <stop offset="100%" stopColor="#A28A9B" />
      </radialGradient>
      <clipPath id="discoClip">
        <circle cx="100" cy="100" r="94" />
      </clipPath>
    </defs>
    <circle cx="100" cy="100" r="94" fill="url(#discoSphere)" stroke="#BDA8B6" strokeWidth="1.5" />
    <g clipPath="url(#discoClip)" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" fill="none">
      {/* Latitude arcs */}
      <ellipse cx="100" cy="36" rx="70" ry="12" />
      <ellipse cx="100" cy="60" rx="88" ry="16" />
      <ellipse cx="100" cy="84" rx="94" ry="18" />
      <ellipse cx="100" cy="108" rx="94" ry="18" />
      <ellipse cx="100" cy="132" rx="88" ry="16" />
      <ellipse cx="100" cy="156" rx="70" ry="12" />
      {/* Longitude arcs */}
      <ellipse cx="100" cy="100" rx="20" ry="94" />
      <ellipse cx="100" cy="100" rx="48" ry="94" />
      <ellipse cx="100" cy="100" rx="76" ry="94" />
      <line x1="100" y1="6" x2="100" y2="194" />
      {/* Mirrored tile glints */}
      <rect x="52" y="48" width="14" height="12" fill="#FFFFFF" fillOpacity="0.65" stroke="none" />
      <rect x="118" y="72" width="16" height="12" fill="#FFFFFF" fillOpacity="0.5" stroke="none" />
      <rect x="74" y="102" width="16" height="12" fill="#F8E2ED" fillOpacity="0.7" stroke="none" />
      <rect x="134" y="122" width="14" height="11" fill="#FFFFFF" fillOpacity="0.55" stroke="none" />
    </g>
  </svg>
);

export const ChromeHeartRibbonSvg: React.FC<{ className?: string }> = ({
  className = 'w-64 h-64',
}) => (
  <svg viewBox="0 0 280 260" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="chromeHeartStroke" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="35%" stopColor="#D8C9D4" />
        <stop offset="65%" stopColor="#8F7584" />
        <stop offset="100%" stopColor="#FFFFFF" />
      </linearGradient>
      <linearGradient id="ribbonMetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="45%" stopColor="#EBD9E3" />
        <stop offset="100%" stopColor="#B89AA9" />
      </linearGradient>
    </defs>
    {/* Chrome orbital swoosh */}
    <ellipse
      cx="140"
      cy="128"
      rx="126"
      ry="52"
      transform="rotate(-14 140 128)"
      fill="none"
      stroke="url(#chromeHeartStroke)"
      strokeWidth="4.5"
    />
    {/* Metallic heart outline */}
    <path
      d="M140 205 C140 205, 52 152, 52 96 C52 64, 78 46, 104 46 C122 46, 134 56, 140 68 C146 56, 158 46, 176 46 C202 46, 228 64, 228 96 C228 152, 140 205, 140 205 Z"
      fill="rgba(255,255,255,0.28)"
      stroke="url(#chromeHeartStroke)"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    {/* Satin Chrome Bow at bottom of heart */}
    <g transform="translate(140 206)">
      <path d="M-4 0 C-26 -16, -42 -4, -34 10 C-26 20, -8 10, -4 4 Z" fill="url(#ribbonMetal)" stroke="#927585" strokeWidth="1.6" />
      <path d="M4 0 C26 -16, 42 -4, 34 10 C26 20, 8 10, 4 4 Z" fill="url(#ribbonMetal)" stroke="#927585" strokeWidth="1.6" />
      <path d="M-3 4 L-22 36 L-10 34 L-1 8 Z" fill="url(#ribbonMetal)" stroke="#927585" strokeWidth="1.4" />
      <path d="M3 4 L22 36 L10 34 L1 8 Z" fill="url(#ribbonMetal)" stroke="#927585" strokeWidth="1.4" />
      <circle cx="0" cy="2" r="6" fill="url(#ribbonMetal)" stroke="#927585" strokeWidth="1.6" />
    </g>
  </svg>
);

export const ChromeButterflySvg: React.FC<{ className?: string }> = ({
  className = 'w-12 h-12',
}) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="bfWing" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="45%" stopColor="#EED4E1" />
        <stop offset="100%" stopColor="#C9B2C2" />
      </linearGradient>
    </defs>
    <path
      d="M38 36 C20 12, 4 24, 14 42 C22 52, 34 45, 38 40 Z"
      fill="url(#bfWing)"
      stroke="#8D6E7F"
      strokeWidth="1.5"
    />
    <path
      d="M42 36 C60 12, 76 24, 66 42 C58 52, 46 45, 42 40 Z"
      fill="url(#bfWing)"
      stroke="#8D6E7F"
      strokeWidth="1.5"
    />
    <path
      d="M38 42 C24 44, 16 62, 28 66 C36 67, 38 52, 38 45 Z"
      fill="url(#bfWing)"
      stroke="#8D6E7F"
      strokeWidth="1.5"
    />
    <path
      d="M42 42 C56 44, 64 62, 52 66 C44 67, 42 52, 42 45 Z"
      fill="url(#bfWing)"
      stroke="#8D6E7F"
      strokeWidth="1.5"
    />
    <rect x="38.5" y="28" width="3" height="28" rx="1.5" fill="#5D4152" />
    <path d="M39 28 Q33 18 29 20" fill="none" stroke="#5D4152" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M41 28 Q47 18 51 20" fill="none" stroke="#5D4152" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const FlipPhoneSvg: React.FC<{ className?: string }> = ({
  className = 'w-14 h-20',
}) => (
  <svg viewBox="0 0 80 120" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="flipBody" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F8DCE9" />
        <stop offset="50%" stopColor="#DBA9C2" />
        <stop offset="100%" stopColor="#C48EA8" />
      </linearGradient>
    </defs>
    <rect x="52" y="4" width="6" height="16" rx="3" fill="#B8C0CC" />
    <rect x="18" y="16" width="44" height="44" rx="10" fill="url(#flipBody)" stroke="#9A6D84" strokeWidth="1.8" />
    <rect x="25" y="24" width="30" height="24" rx="5" fill="#2C1C25" />
    <polygon points="40,29 42,34 47,34 43,37 44,42 40,39 36,42 37,37 33,34 38,34" fill="#F8DCE9" />
    <rect x="22" y="57" width="36" height="6" rx="3" fill="#DDE2EA" stroke="#9EA7B5" strokeWidth="1.2" />
    <rect x="18" y="62" width="44" height="46" rx="10" fill="url(#flipBody)" stroke="#9A6D84" strokeWidth="1.8" />
    <g fill="#FFF7FA" stroke="#BD8DA5" strokeWidth="0.9">
      <rect x="25" y="70" width="8" height="6" rx="2" />
      <rect x="36" y="70" width="8" height="6" rx="2" />
      <rect x="47" y="70" width="8" height="6" rx="2" />
      <rect x="25" y="80" width="8" height="6" rx="2" />
      <rect x="36" y="80" width="8" height="6" rx="2" />
      <rect x="47" y="80" width="8" height="6" rx="2" />
      <rect x="25" y="90" width="8" height="6" rx="2" />
      <rect x="36" y="90" width="8" height="6" rx="2" />
      <rect x="47" y="90" width="8" height="6" rx="2" />
    </g>
  </svg>
);

export const HoloDiscSvg: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cdHolo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F5DCE8" />
        <stop offset="35%" stopColor="#DCE6FA" />
        <stop offset="70%" stopColor="#E4D7F5" />
        <stop offset="100%" stopColor="#FFFFFF" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="34" fill="url(#cdHolo)" stroke="#B7BAC6" strokeWidth="1.8" />
    <path d="M40 6 L54 32 L40 40 Z" fill="#FFFFFF" fillOpacity="0.5" />
    <path d="M40 74 L26 48 L40 40 Z" fill="#DEB3CA" fillOpacity="0.35" />
    <circle cx="40" cy="40" r="11" fill="#F8FAFC" stroke="#B6BFCC" strokeWidth="1.5" />
    <circle cx="40" cy="40" r="5" fill="#FFFBFD" stroke="#CBD5E1" strokeWidth="1.2" />
  </svg>
);

export const CreatorAvatar: React.FC<{
  name: string;
  variant: Creator['avatarVariant'];
  size?: 'sm' | 'md' | 'lg';
}> = ({ name, variant, size = 'md' }) => {
  const palette: Record<Creator['avatarVariant'], string> = {
    pink: 'from-[#F4D6E4] to-[#CE96B0] text-[#2C1C25]',
    lavender: 'from-[#E8DEF7] to-[#C6B4E6] text-[#2C1C25]',
    chrome: 'from-[#F4F6F9] to-[#CED5E0] text-[#2C1C25]',
    berry: 'from-[#F1C9DC] to-[#B77796] text-[#2C1C25]',
  };
  const dims =
    size === 'lg'
      ? 'w-16 h-16 text-xl'
      : size === 'sm'
      ? 'w-9 h-9 text-xs'
      : 'w-11 h-11 text-sm';

  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`${dims} rounded-full bg-gradient-to-br ${palette[variant]} border-2 border-white shadow-sm font-display font-bold flex items-center justify-center shrink-0`}
    >
      {initials}
    </div>
  );
};

export const EventBannerGraphic: React.FC<{ variant: Y2KEvent['bannerVariant'] }> = ({
  variant,
}) => {
  const styles: Record<Y2KEvent['bannerVariant'], { bg: string; label: string }> = {
    thrift: { bg: 'from-[#F4DCE8] via-[#EADCEF] to-[#E2D8EC]', label: 'POP-UP MARKET' },
    charms: { bg: 'from-[#EAE0F6] via-[#F4DCE8] to-[#F7F3F5]', label: 'DIY WORKSHOP' },
    styling: { bg: 'from-[#F5E0EB] via-[#E8DFF2] to-[#F5E0EB]', label: 'LIVE STYLING' },
  };
  const cfg = styles[variant];

  return (
    <div
      className={`h-24 w-full rounded-xl bg-gradient-to-r ${cfg.bg} border border-[#DEC9D5] p-3 flex items-center justify-between overflow-hidden`}
    >
      <span className="font-display text-xs font-bold tracking-wider text-[#5A3A4B]">
        {cfg.label}
      </span>
      <HoloDiscSvg className="w-14 h-14 opacity-85" />
    </div>
  );
};
