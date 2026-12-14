import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Bell, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useShop, NavTab } from '../context/ShopContext';
import { SparkleStarSvg } from './Y2KArtworks';

export const TopNav: React.FC = () => {
  const { activeTab, setActiveTab, cartCount, currency, toggleCurrency, formatPrice } = useShop();
  const [notifOpen, setNotifOpen] = useState(false);

  const navLinks: Array<{ key: NavTab; label: string; to: string }> = [
    { key: 'home', label: 'Home', to: '/home' },
    { key: 'explore', label: 'Explore', to: '/explore' },
    { key: 'mix-match', label: 'Mix & Match', to: '/mix-match' },
    { key: 'profile', label: 'Profile', to: '/profile' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full chrome-surface border-b border-[#D9C2CF]/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/home"
            onClick={() => setActiveTab('home')}
            className="inline-flex items-center gap-1.5 font-display italic text-2xl font-extrabold tracking-tight text-[#2C1C25] whitespace-nowrap shrink-0"
          >
            <span>Y2KLOSET</span>
            <SparkleStarSvg className="w-4 h-4" />
          </Link>

          {/* Zone 2: Desktop Single-line Text Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navLinks.map((link) => {
              const isActive = activeTab === link.key;
              return (
                <Link
                  key={link.key}
                  to={link.to}
                  onClick={() => setActiveTab(link.key)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#8A4E68] border-[#A46580] font-semibold'
                      : 'text-[#6D5663] border-transparent hover:text-[#2C1C25] hover:border-[#D7BECA]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Utility Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleCurrency}
              aria-label="Switch currency"
              className="min-h-[38px] px-3 rounded-full bg-white/80 border border-[#D7C0CD] text-xs font-semibold text-[#2C1C25] hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              {currency === 'USD' ? 'USD $' : 'IDR Rp'}
            </button>

            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label="Notifications"
              className="min-w-[40px] min-h-[40px] rounded-full bg-white/80 border border-[#D7C0CD] flex items-center justify-center text-[#2C1C25] hover:bg-white transition-colors shrink-0"
            >
              <Bell className="w-4 h-4" />
            </button>

            <Link
              to="/cart"
              onClick={() => setActiveTab('cart')}
              className="min-h-[40px] px-4 rounded-full mauve-pill text-white text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Bag</span>
              <span className="tabular-nums font-bold">({cartCount})</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Notifications Drawer / Modal */}
      <AnimatePresence>
        {notifOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNotifOpen(false)}
              className="fixed inset-0 bg-[#2C1C25]/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="relative z-10 w-full max-w-md bg-[#FAF2F5] rounded-t-3xl sm:rounded-3xl border border-[#DFC9D5] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-lg font-bold text-[#2C1C25]">
                  Closet Activity
                </h2>
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  aria-label="Close notifications"
                  className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#765E6B] hover:bg-white/70"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="divide-y divide-[#E9D7E0] text-sm">
                <div className="py-3">
                  <p className="font-semibold text-[#2C1C25]">New 2002 Archival Lace Drop</p>
                  <p className="text-xs text-[#765E6B] mt-0.5">
                    3 tops under {formatPrice(40)} just landed in Explore.
                  </p>
                </div>
                <div className="py-3">
                  <p className="font-semibold text-[#2C1C25]">Mina Park posted a new style tip</p>
                  <p className="text-xs text-[#765E6B] mt-0.5">
                    Pairing fitted lace camisoles with metallic bags.
                  </p>
                </div>
                <div className="py-3">
                  <p className="font-semibold text-[#2C1C25]">Free Shipping Threshold</p>
                  <p className="text-xs text-[#765E6B] mt-0.5">
                    Orders over {formatPrice(80)} ship free across the archive.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
