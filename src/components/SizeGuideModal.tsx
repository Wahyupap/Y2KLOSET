import React from 'react';
import { X, Ruler } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sizeChartData } from '../data';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2A1624]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            className="relative z-10 w-full max-w-lg bg-[#FAF2F5] rounded-t-3xl sm:rounded-3xl border border-white p-6 shadow-2xl"
          >
            <div className="w-10 h-1 bg-[#DFC7D4] rounded-full mx-auto mb-4 sm:hidden" />

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl chrome-surface border border-white text-[#8A4E68] flex items-center justify-center">
                  <Ruler className="w-4 h-4" />
                </span>
                <div>
                  <h2 id="size-guide-title" className="font-display text-lg font-bold text-[#2C1C25]">
                    Y2K Size Guide
                  </h2>
                  <p className="text-xs text-[#765E6B]">
                    Vintage 2000s silhouettes tend to run snug
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close size guide"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#765E6B] hover:bg-white/70 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-white border border-[#E5CEDB]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F5E7EE] text-[#765E6B] border-b border-[#E5CEDB]">
                    <th className="py-2.5 px-3 font-semibold">Size</th>
                    <th className="py-2.5 px-3 font-semibold">US</th>
                    <th className="py-2.5 px-3 font-semibold">Bust</th>
                    <th className="py-2.5 px-3 font-semibold">Waist</th>
                    <th className="py-2.5 px-3 font-semibold">Shoe</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3E7EE] tabular-nums">
                  {sizeChartData.map((row) => (
                    <tr key={row.size} className="text-[#2C1C25]">
                      <td className="py-3 px-3 font-bold">{row.size}</td>
                      <td className="py-3 px-3 text-[#765E6B]">{row.us}</td>
                      <td className="py-3 px-3">{row.bust}</td>
                      <td className="py-3 px-3">{row.waist}</td>
                      <td className="py-3 px-3">{row.shoe}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-2xl bg-white/80 border border-[#E5CEDB] p-3.5 text-xs text-[#543B49] leading-relaxed">
              <span className="font-semibold text-[#2C1C25]">Fit tip:</span> Low-rise skirts sit 4–5 cm below your natural waist. For a relaxed Y2K slouch on hoodies or baby tees, select one size up.
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full min-h-[46px] rounded-full mauve-pill text-white text-sm font-semibold transition-all"
            >
              Got It
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
