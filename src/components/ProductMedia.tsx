import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Product } from '../data';

interface ProductMediaProps {
  product: Product;
  className?: string;
}

const GarmentSvgIllustration: React.FC<{ variant: NonNullable<Product['svgVariant']> }> = ({
  variant,
}) => {
  switch (variant) {
    case 'butterfly-tee':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="teeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E9D8FD" />
              <stop offset="55%" stopColor="#F8D8EC" />
              <stop offset="100%" stopColor="#D8C4F8" />
            </linearGradient>
            <linearGradient id="wingGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="#FAF2F7" />
          <path
            d="M68 38 C82 50, 118 50, 132 38 L166 56 L154 90 L138 82 L140 156 C116 162, 84 162, 60 156 L62 82 L46 90 L34 56 Z"
            fill="url(#teeGrad)"
            stroke="#C099B7"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M78 41 C88 53, 112 53, 122 41"
            fill="none"
            stroke="#B685AA"
            strokeWidth="2"
          />
          {/* Chrome Butterfly Motif */}
          <g transform="translate(100 96)">
            <path d="M-2 -4 C-16 -22, -32 -12, -24 4 C-18 14, -4 8, -2 2 Z" fill="url(#wingGrad)" stroke="#7C6378" strokeWidth="1.4" />
            <path d="M2 -4 C16 -22, 32 -12, 24 4 C18 14, 4 8, 2 2 Z" fill="url(#wingGrad)" stroke="#7C6378" strokeWidth="1.4" />
            <path d="M-2 3 C-16 6, -24 22, -12 24 C-4 25, -2 12, -2 5 Z" fill="url(#wingGrad)" stroke="#7C6378" strokeWidth="1.4" />
            <path d="M2 3 C16 6, 24 22, 12 24 C4 25, 2 12, 2 5 Z" fill="url(#wingGrad)" stroke="#7C6378" strokeWidth="1.4" />
            <rect x="-1.5" y="-8" width="3" height="22" rx="1.5" fill="#4A2E45" />
          </g>
        </svg>
      );

    case 'cargo-pants':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="cargoGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E9ECEF" />
              <stop offset="100%" stopColor="#CED4DA" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="#F8F3F7" />
          <path
            d="M54 34 L146 34 L160 168 L116 170 L100 88 L84 170 L40 168 Z"
            fill="url(#cargoGrad)"
            stroke="#8C7E8A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="56" y1="46" x2="144" y2="46" stroke="#8C7E8A" strokeWidth="1.8" />
          {/* Pink drawcords */}
          <path d="M96 40 C90 54, 88 64, 92 74" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M104 40 C110 54, 112 64, 108 74" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" />
          {/* Utility pockets */}
          <rect x="46" y="88" width="22" height="32" rx="4" fill="#DEE2E6" stroke="#8C7E8A" strokeWidth="1.8" />
          <rect x="132" y="88" width="22" height="32" rx="4" fill="#DEE2E6" stroke="#8C7E8A" strokeWidth="1.8" />
          <line x1="46" y1="98" x2="68" y2="98" stroke="#8C7E8A" strokeWidth="1.6" />
          <line x1="132" y1="98" x2="154" y2="98" stroke="#8C7E8A" strokeWidth="1.6" />
        </svg>
      );

    case 'fur-jacket':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="suedeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5B6CE" />
              <stop offset="100%" stopColor="#D67EA6" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="#FAF2F7" />
          {/* Sleeves + Body */}
          <path
            d="M58 46 L142 46 L172 126 L148 134 L136 86 L138 148 L62 148 L64 86 L52 134 L28 126 Z"
            fill="url(#suedeGrad)"
            stroke="#9C4D72"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Plush Collar */}
          <path
            d="M58 46 C58 32, 84 30, 100 42 C116 30, 142 32, 142 46 C140 62, 118 66, 100 58 C82 66, 60 62, 58 46 Z"
            fill="#F4E8FF"
            stroke="#B699CE"
            strokeWidth="2.2"
          />
          {/* Faux fur cuffs */}
          <rect x="26" y="120" width="26" height="14" rx="6" transform="rotate(18 39 127)" fill="#F4E8FF" stroke="#B699CE" strokeWidth="2" />
          <rect x="148" y="120" width="26" height="14" rx="6" transform="rotate(-18 161 127)" fill="#F4E8FF" stroke="#B699CE" strokeWidth="2" />
          <line x1="100" y1="58" x2="100" y2="148" stroke="#E2E8F0" strokeWidth="3" strokeDasharray="3 2" />
        </svg>
      );

    case 'rose-shades':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="lensGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF7EB6" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#FFC7DF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFF5FA" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="#F9F1F7" />
          {/* Temple arms */}
          <path d="M24 88 L46 66 L58 68" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <path d="M176 88 L154 66 L142 68" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          {/* Rimless Shield Lenses */}
          <path
            d="M32 82 C34 72, 86 72, 94 86 C98 92, 102 92, 106 86 C114 72, 166 72, 168 82 C170 112, 148 124, 126 122 C110 120, 105 104, 100 104 C95 104, 90 120, 74 122 C52 124, 30 112, 32 82 Z"
            fill="url(#lensGrad)"
            stroke="#E11D74"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          {/* Bridge & Star accents */}
          <path d="M90 88 Q100 84 110 88" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="48" y1="84" x2="70" y2="112" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
          <line x1="120" y1="84" x2="142" y2="112" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'star-sneakers':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="shoeUpper" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE1EE" />
              <stop offset="100%" stopColor="#F3B8D3" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="#FAF2F7" />
          {/* Chunky platform sole */}
          <path
            d="M28 136 C28 126, 168 124, 174 138 C178 148, 168 156, 150 156 L42 156 C28 156, 26 146, 28 136 Z"
            fill="#FFFFFF"
            stroke="#B6A3B0"
            strokeWidth="2.5"
          />
          {/* Shoe body */}
          <path
            d="M36 134 L42 86 L68 78 L98 98 C126 100, 156 108, 168 130 L36 134 Z"
            fill="url(#shoeUpper)"
            stroke="#A16583"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Chrome Star */}
          <polygon
            points="92,102 96,112 106,112 98,118 101,128 92,122 83,128 86,118 78,112 88,112"
            fill="#E2E8F0"
            stroke="#64748B"
            strokeWidth="1.4"
          />
          {/* Laces */}
          <line x1="84" y1="88" x2="96" y2="83" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="94" y1="95" x2="106" y2="90" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="104" y1="102" x2="116" y2="97" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};

export const ProductMedia: React.FC<ProductMediaProps> = ({ product, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (product.svgVariant && !product.image) {
    return (
      <div className={`relative overflow-hidden bg-[#FAF2F7] ${className}`}>
        <GarmentSvgIllustration variant={product.svgVariant} />
      </div>
    );
  }

  if (imgError || !product.image) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#FDE8F2] to-[#EEE8FC] p-4 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#D93B84] mb-1.5" />
        <span className="font-display text-xs font-semibold text-[#2A1624] leading-tight">
          {product.name}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#FAF2F7] ${className}`}>
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
