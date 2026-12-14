import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { HERO_BANNER_IMAGE } from '../data';
import {
  ChromeButterflySvg,
  ChromeHeartRibbonSvg,
  FlipPhoneSvg,
  HoloDiscSvg,
  SparkleStarSvg,
} from '../components/Y2KArtworks';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setUserName, showToast } = useShop();
  const [handleInput, setHandleInput] = useState('dinny');

  const handleEnter = (mode: 'signup' | 'login') => {
    const cleanName = handleInput.trim() || 'dinny';
    setUserName(cleanName);
    showToast(
      mode === 'signup'
        ? `Welcome to Y2KLOSET, ${cleanName}!`
        : `Welcome back, ${cleanName}!`
    );
    navigate('/home');
  };

  return (
    <div className="flex-1 flex flex-col justify-center px-4 sm:px-8 py-10">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Chrome Heart Brand Lockup + Auth Pill Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
        >
          {/* Chrome Heart & Ribbon Emblem */}
          <div className="relative w-72 h-60 flex items-center justify-center">
            <ChromeHeartRibbonSvg className="w-72 h-64 drop-shadow-md" />
            <div className="relative z-10 -mt-5 text-center px-4">
              <h1 className="font-display italic text-4xl sm:text-5xl font-extrabold tracking-tight text-[#2C1C25] drop-shadow-[0_2px_0_rgba(255,255,255,0.95)] leading-none">
                Y2K
                <span className="block -mt-1">LOSET</span>
              </h1>
              <p className="font-display italic text-sm font-semibold text-[#5C3F50] mt-1.5">
                Your Style, Your Era.
              </p>
            </div>
            <ChromeButterflySvg className="w-12 h-12 absolute -top-2 -left-2 -rotate-12" />
            <SparkleStarSvg className="w-6 h-6 absolute top-4 right-2" />
          </div>

          <p className="text-sm sm:text-base text-[#5E4554] max-w-md leading-relaxed">
            Discover curated early-2000s vintage fashion, mix & match full outfits with AI, and shop budget-friendly archival drops with confidence.
          </p>

          {/* Glossy Auth Card */}
          <div className="w-full max-w-md rounded-3xl y2k-glass-card border border-white p-5 space-y-3">
            <div className="bg-white/90 border border-[#DFC7D4] rounded-full px-5 py-2.5 flex items-center justify-between gap-3">
              <label
                htmlFor="y2k-handle"
                className="text-xs font-semibold text-[#765E6B] whitespace-nowrap"
              >
                Style handle
              </label>
              <input
                id="y2k-handle"
                type="text"
                value={handleInput}
                onChange={(e) => setHandleInput(e.target.value)}
                placeholder="Your nickname"
                className="w-full text-right text-sm font-semibold text-[#2C1C25] bg-transparent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleEnter('signup')}
                className="min-h-[48px] px-5 rounded-full chrome-surface border border-white text-[#2C1C25] font-display font-bold text-sm flex items-center justify-center gap-2 hover:brightness-98 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleEnter('login')}
                className="min-h-[48px] px-5 rounded-full mauve-pill text-white font-display font-bold text-sm active:scale-[0.98] transition-all whitespace-nowrap"
              >
                Log In
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Nostalgic Y2K Collage Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-[32px] y2k-glass-card border border-white p-4 sm:p-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#E5CEDB]">
              <img
                src={HERO_BANNER_IMAGE}
                alt="Y2KLOSET editorial style showcase"
                referrerPolicy="no-referrer"
                className="w-full h-72 sm:h-96 object-cover object-top"
              />
              <div className="absolute top-3 right-3">
                <HoloDiscSvg className="w-14 h-14 drop-shadow-md" />
              </div>
              <div className="absolute bottom-3 left-3">
                <FlipPhoneSvg className="w-12 h-16 drop-shadow-md" />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-medium text-[#5E4554]">
              <span>Archival 2000s Marketplace</span>
              <span aria-hidden="true">·</span>
              <span>AI Mix & Match Studio</span>
              <span aria-hidden="true">·</span>
              <span>Verified Vintage Sizing</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
