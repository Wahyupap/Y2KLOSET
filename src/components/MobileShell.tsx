import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { TopNav } from './TopNav';
import { BottomNav } from './BottomNav';
import { useShop } from '../context/ShopContext';
import { DiscoBallSvg, ChromeButterflySvg, SparkleStarSvg } from './Y2KArtworks';

interface MobileShellProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
  hideTopNav?: boolean;
}

const Y2KBackdropDecor: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
  >
    {/* Top-right mirrored disco ball */}
    <div className="absolute -top-14 -right-12 opacity-65">
      <DiscoBallSvg className="w-52 h-52 sm:w-64 sm:h-64 drop-shadow-md" />
    </div>

    {/* Top-left floating butterfly & sparkle */}
    <div className="hidden md:block absolute top-24 left-8 opacity-75">
      <ChromeButterflySvg className="w-14 h-14 -rotate-12 drop-shadow-sm" />
    </div>
    <div className="absolute top-36 right-12 opacity-80">
      <SparkleStarSvg className="w-6 h-6" />
    </div>
    <div className="hidden lg:block absolute bottom-24 left-12 opacity-75">
      <SparkleStarSvg className="w-7 h-7" />
    </div>
    <div className="hidden lg:block absolute bottom-16 right-16 opacity-60">
      <DiscoBallSvg className="w-36 h-36" />
    </div>

    {/* Fine orbital chrome curves */}
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full opacity-55"
    >
      <defs>
        <linearGradient id="bgChromeOrbit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#D4BAC8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <ellipse
        cx="160"
        cy="240"
        rx="180"
        ry="54"
        transform="rotate(-16 160 240)"
        fill="none"
        stroke="url(#bgChromeOrbit)"
        strokeWidth="1.6"
      />
      <ellipse
        cx="1280"
        cy="680"
        rx="190"
        ry="58"
        transform="rotate(18 1280 680)"
        fill="none"
        stroke="url(#bgChromeOrbit)"
        strokeWidth="1.6"
      />
    </svg>
  </div>
);

export const MobileShell: React.FC<MobileShellProps> = ({
  children,
  hideBottomNav = false,
  hideTopNav = false,
}) => {
  const { toast } = useShop();

  return (
    <div className="min-h-screen w-full flex flex-col y2k-canvas-bg relative overflow-x-clip">
      <Y2KBackdropDecor />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-md pointer-events-none"
          >
            <div className="bg-[#2C1C25] text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 justify-center">
              <CheckCircle2 className="w-4 h-4 text-[#EAB6CE] shrink-0" />
              <span className="truncate">{toast}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!hideTopNav && <TopNav />}

      <main className="relative z-10 flex-1 flex flex-col w-full">{children}</main>

      {!hideTopNav && (
        <footer className="relative z-10 hidden md:block border-t border-[#D9C2CF] chrome-surface mt-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6D5663]">
            <div className="flex items-center gap-3">
              <span className="font-display italic font-bold text-base text-[#2C1C25]">
                Y2KLOSET
              </span>
              <span aria-hidden="true">·</span>
              <span>Your Style, Your Era</span>
            </div>
            <div className="flex items-center gap-6 font-medium">
              <Link to="/home" className="hover:text-[#2C1C25]">
                Home
              </Link>
              <Link to="/explore" className="hover:text-[#2C1C25]">
                Explore
              </Link>
              <Link to="/mix-match" className="hover:text-[#2C1C25]">
                Mix & Match
              </Link>
              <Link to="/profile" className="hover:text-[#2C1C25]">
                Wishlist
              </Link>
            </div>
          </div>
        </footer>
      )}

      {!hideBottomNav && (
        <div className="relative z-40 md:hidden">
          <BottomNav />
        </div>
      )}
    </div>
  );
};
