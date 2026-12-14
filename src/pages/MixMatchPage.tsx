import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Shuffle, Bookmark, ShoppingBag, Lock, Unlock, ExternalLink, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { products, Product } from '../data';
import { useShop } from '../context/ShopContext';
import { ProductMedia } from '../components/ProductMedia';
import { SparkleStarSvg } from '../components/Y2KArtworks';

const pickRandom = (pool: Product[], excludeId?: string): Product => {
  const candidates = pool.filter((p) => p.id !== excludeId);
  const source = candidates.length > 0 ? candidates : pool;
  return source[Math.floor(Math.random() * source.length)];
};

export const MixMatchPage: React.FC = () => {
  const { formatPrice, addToCart, saveOutfit, showToast } = useShop();

  const tops = useMemo(() => products.filter((p) => p.category === 'Tops'), []);
  const bottoms = useMemo(() => products.filter((p) => p.category === 'Bottoms'), []);
  const accessories = useMemo(() => products.filter((p) => p.category === 'Accessories'), []);
  const shoes = useMemo(() => products.filter((p) => p.category === 'Shoes'), []);

  const [top, setTop] = useState<Product>(tops[0]);
  const [bottom, setBottom] = useState<Product>(bottoms[0]);
  const [accessory, setAccessory] = useState<Product>(accessories[0]);
  const [shoe, setShoe] = useState<Product>(shoes[0]);
  const [lockedSlots, setLockedSlots] = useState<Record<string, boolean>>({});
  const [shuffleKey, setShuffleKey] = useState(0);

  const toggleLock = (slot: string) => {
    setLockedSlots((prev) => ({ ...prev, [slot]: !prev[slot] }));
  };

  const generateNewOutfit = () => {
    if (!lockedSlots.top) setTop((prev) => pickRandom(tops, prev.id));
    if (!lockedSlots.bottom) setBottom((prev) => pickRandom(bottoms, prev.id));
    if (!lockedSlots.accessory) setAccessory((prev) => pickRandom(accessories, prev.id));
    if (!lockedSlots.shoe) setShoe((prev) => pickRandom(shoes, prev.id));
    setShuffleKey((k) => k + 1);
  };

  const applyPreset = (tIdx: number, bIdx: number, aIdx: number, sIdx: number, label: string) => {
    setTop(tops[tIdx % tops.length]);
    setBottom(bottoms[bIdx % bottoms.length]);
    setAccessory(accessories[aIdx % accessories.length]);
    setShoe(shoes[sIdx % shoes.length]);
    setShuffleKey((k) => k + 1);
    showToast(`Loaded "${label}" look`);
  };

  const outfitItems = [
    { slot: 'top', label: 'Top', item: top },
    { slot: 'bottom', label: 'Bottom', item: bottom },
    { slot: 'accessory', label: 'Accessory', item: accessory },
    { slot: 'shoe', label: 'Shoes', item: shoe },
  ];

  const totalPrice = top.price + bottom.price + accessory.price;

  const handleAddOutfitToCart = () => {
    addToCart(top, top.sizes[0], 1);
    addToCart(bottom, bottom.sizes[0], 1);
    addToCart(accessory, accessory.sizes[0], 1);
    showToast('Added Top + Bottom + Accessory to bag');
  };

  const handleSaveLook = () => {
    saveOutfit({ top, bottom, accessory, shoes: shoe });
  };

  const handleShareLook = () => {
    showToast('Outfit lookbook link copied');
  };

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-10 space-y-8">
      {/* Page Title Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1C25] flex items-center gap-2">
            <span>Mix & Match</span>
            <SparkleStarSvg className="w-5 h-5" />
          </h1>
          <p className="text-xs sm:text-sm text-[#765E6B] mt-0.5">
            Lock your favorite pieces and shuffle AI outfit combinations in real time
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={handleSaveLook}
            className="min-h-[42px] px-4 rounded-full chrome-surface border border-white text-xs font-semibold text-[#2C1C25] flex items-center gap-1.5 whitespace-nowrap"
          >
            <Bookmark className="w-4 h-4 text-[#8A4E68]" />
            <span>Save Outfit</span>
          </button>
          <button
            type="button"
            onClick={handleShareLook}
            className="min-h-[42px] px-4 rounded-full chrome-surface border border-white text-xs font-semibold text-[#2C1C25] flex items-center gap-1.5 whitespace-nowrap"
          >
            <Share2 className="w-4 h-4 text-[#8A4E68]" />
            <span>Share</span>
          </button>
          <button
            type="button"
            onClick={generateNewOutfit}
            className="min-h-[42px] px-5 rounded-full mauve-pill text-white text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap"
          >
            <Shuffle className="w-4 h-4" />
            <span>Generate New Outfit</span>
          </button>
        </div>
      </div>

      {/* Desktop 12-Col Outfit Studio */}
      <motion.div
        key={shuffleKey}
        initial={{ opacity: 0.78, scale: 0.995 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Left 5 cols: Frosted Lookbook Collage matching screenshot */}
        <div className="lg:col-span-5 relative rounded-[28px] bg-gradient-to-b from-[#F5E7EE] via-[#EFE0EC] to-[#E9D8E6] border border-white p-6 flex flex-col items-center justify-center gap-4 shadow-sm">
          <SparkleStarSvg className="w-5 h-5 absolute top-5 left-5 opacity-80" />
          <SparkleStarSvg className="w-4 h-4 absolute bottom-6 right-5 opacity-80" />

          <Link to={`/product/${top.id}`} className="w-full max-w-[210px] text-center group">
            <ProductMedia
              product={top}
              className="aspect-square w-full rounded-2xl border border-white shadow-xs group-hover:border-[#A46580] transition-colors"
            />
            <span className="block text-xs font-semibold text-[#2C1C25] mt-1.5 truncate">
              {top.name}
            </span>
          </Link>

          <Link to={`/product/${bottom.id}`} className="w-full max-w-[210px] text-center group">
            <ProductMedia
              product={bottom}
              className="aspect-square w-full rounded-2xl border border-white shadow-xs group-hover:border-[#A46580] transition-colors"
            />
            <span className="block text-xs font-semibold text-[#2C1C25] mt-1.5 truncate">
              {bottom.name}
            </span>
          </Link>

          <div className="w-full max-w-[260px] grid grid-cols-2 gap-3 pt-1">
            <Link to={`/product/${accessory.id}`} className="text-center group">
              <ProductMedia
                product={accessory}
                className="aspect-square w-full rounded-2xl border border-white shadow-xs group-hover:border-[#A46580] transition-colors"
              />
              <span className="block text-[11px] font-medium text-[#5E4554] mt-1 truncate">
                {accessory.name}
              </span>
            </Link>
            <Link to={`/product/${shoe.id}`} className="text-center group">
              <ProductMedia
                product={shoe}
                className="aspect-square w-full rounded-2xl border border-white shadow-xs group-hover:border-[#A46580] transition-colors"
              />
              <span className="block text-[11px] font-medium text-[#5E4554] mt-1 truncate">
                {shoe.name}
              </span>
            </Link>
          </div>
        </div>

        {/* Right 7 cols: Slot Controls + Outfit Summary */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {outfitItems.map(({ slot, label, item }) => {
              const locked = !!lockedSlots[slot];
              return (
                <div
                  key={slot}
                  className="rounded-2xl y2k-glass-card border border-white p-3.5 flex items-center gap-3.5"
                >
                  <ProductMedia
                    product={item}
                    className="w-20 h-20 rounded-xl border border-[#EAD6E0] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#765E6B]">{label}</span>
                      <button
                        type="button"
                        onClick={() => toggleLock(slot)}
                        aria-label={locked ? `Unlock ${label}` : `Lock ${label}`}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                          locked
                            ? 'mauve-pill text-white'
                            : 'chrome-surface border border-white text-[#765E6B] hover:text-[#2C1C25]'
                        }`}
                      >
                        {locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <Link
                      to={`/product/${item.id}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-[#2C1C25] hover:text-[#8A4E68] mt-0.5 max-w-full"
                    >
                      <span className="truncate">{item.name}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </Link>

                    <p className="text-sm font-bold text-[#8A4E68] tabular-nums mt-1">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bundle Purchase Card */}
          <div className="rounded-3xl y2k-glass-card border border-white p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#765E6B]">
                  Core 3-Piece Outfit (Top + Bottom + Accessory)
                </p>
                <p className="font-display text-3xl font-extrabold text-[#2C1C25] tabular-nums mt-0.5">
                  {formatPrice(totalPrice)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddOutfitToCart}
                className="min-h-[48px] px-7 rounded-full mauve-pill text-white font-display font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Outfit to Cart</span>
              </button>
            </div>
            <p className="text-xs text-[#765E6B]">
              Tip: Lock any piece you want to keep, then click Generate New Outfit to shuffle the rest.
            </p>
          </div>
        </div>
      </motion.div>

      {/* More Looks for You Presets */}
      <section aria-labelledby="presets-heading" className="space-y-3">
        <h2
          id="presets-heading"
          className="font-display text-xl font-bold text-[#2C1C25] flex items-center gap-2"
        >
          <span>More Looks for You</span>
          <SparkleStarSvg className="w-4 h-4" />
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => applyPreset(0, 0, 0, 0, '2002 Star Pop')}
            className="rounded-2xl y2k-glass-card border border-white p-3.5 text-left hover:border-[#A46580] transition-colors flex items-center gap-3.5"
          >
            <ProductMedia product={tops[0]} className="w-20 h-20 rounded-xl shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-[#2C1C25]">2002 Star Pop</p>
              <p className="text-xs text-[#765E6B] mt-0.5">Lace Cami + Denim Mini + Chrome Bag</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => applyPreset(1, 1, 1, 1, 'Cyber Cargo')}
            className="rounded-2xl y2k-glass-card border border-white p-3.5 text-left hover:border-[#A46580] transition-colors flex items-center gap-3.5"
          >
            <ProductMedia product={tops[1]} className="w-20 h-20 rounded-xl shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-[#2C1C25]">Cyber Cargo</p>
              <p className="text-xs text-[#765E6B] mt-0.5">Butterfly Tee + Parachute Pants + Shades</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => applyPreset(0, 1, 0, 1, 'Chrome Street')}
            className="rounded-2xl y2k-glass-card border border-white p-3.5 text-left hover:border-[#A46580] transition-colors flex items-center gap-3.5"
          >
            <ProductMedia product={accessories[0]} className="w-20 h-20 rounded-xl shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-[#2C1C25]">Chrome Street</p>
              <p className="text-xs text-[#765E6B] mt-0.5">Metallic Crescent + Cargo Silhouette</p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
