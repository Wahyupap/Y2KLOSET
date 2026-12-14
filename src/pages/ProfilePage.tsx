import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  CreditCard,
  HelpCircle,
  ChevronRight,
  Heart,
  X,
  Edit3,
  ShoppingBag,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { ProductMedia } from '../components/ProductMedia';
import { CreatorAvatar, ChromeButterflySvg } from '../components/Y2KArtworks';

type SettingsSheet = 'address' | 'payment' | 'help' | 'edit' | null;

export const ProfilePage: React.FC = () => {
  const {
    userProfile,
    setUserName,
    wishlist,
    toggleWishlist,
    orders,
    savedOutfits,
    formatPrice,
    addToCart,
    showToast,
  } = useShop();

  const [sheet, setSheet] = useState<SettingsSheet>(null);
  const [nameDraft, setNameDraft] = useState(userProfile.name);
  const [address, setAddress] = useState('Jl. Kemang Raya No. 42, Jakarta Selatan');

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setUserName(nameDraft);
    setSheet(null);
    showToast('Profile name updated');
  };

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 4 cols: Profile Card + Stats + Settings */}
        <div className="lg:col-span-4 space-y-5">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#F3E2EC] via-[#EAE0EE] to-[#FAF2F5] border border-white p-6 space-y-5 shadow-sm overflow-hidden">
            <ChromeButterflySvg className="w-12 h-12 absolute top-3 right-3 opacity-85 rotate-12" />

            <div className="flex items-center gap-3.5 relative z-10">
              <CreatorAvatar name={userProfile.name} variant="pink" size="lg" />
              <div className="min-w-0">
                <h1 className="font-display text-2xl font-bold text-[#2C1C25] truncate">
                  {userProfile.name} ♡
                </h1>
                <p className="text-xs text-[#765E6B] truncate">{userProfile.handle}</p>
                <button
                  type="button"
                  onClick={() => {
                    setNameDraft(userProfile.name);
                    setSheet('edit');
                  }}
                  className="mt-2 min-h-[32px] px-3.5 rounded-full chrome-surface border border-white text-xs font-semibold text-[#2C1C25] inline-flex items-center gap-1.5"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div className="py-2">
                <p className="font-display text-xl font-bold text-[#2C1C25] tabular-nums">
                  {wishlist.length}
                </p>
                <p className="text-[11px] text-[#765E6B]">Wishlist</p>
              </div>
              <div className="py-2 border-x border-[#DFC7D4]">
                <p className="font-display text-xl font-bold text-[#2C1C25] tabular-nums">
                  {orders.length}
                </p>
                <p className="text-[11px] text-[#765E6B]">Orders</p>
              </div>
              <div className="py-2">
                <p className="font-display text-xl font-bold text-[#2C1C25] tabular-nums">
                  {userProfile.followers}
                </p>
                <p className="text-[11px] text-[#765E6B]">Followers</p>
              </div>
            </div>
          </div>

          <section
            aria-label="Account settings"
            className="rounded-3xl y2k-glass-card border border-white divide-y divide-[#EAD6E0] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setSheet('address')}
              className="w-full min-h-[54px] px-5 flex items-center justify-between text-left hover:bg-white/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-[#2C1C25]">
                <MapPin className="w-4 h-4 text-[#8A4E68]" />
                Address
              </span>
              <ChevronRight className="w-4 h-4 text-[#8F7684]" />
            </button>

            <button
              type="button"
              onClick={() => setSheet('payment')}
              className="w-full min-h-[54px] px-5 flex items-center justify-between text-left hover:bg-white/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-[#2C1C25]">
                <CreditCard className="w-4 h-4 text-[#8A4E68]" />
                Payment Methods
              </span>
              <ChevronRight className="w-4 h-4 text-[#8F7684]" />
            </button>

            <button
              type="button"
              onClick={() => setSheet('help')}
              className="w-full min-h-[54px] px-5 flex items-center justify-between text-left hover:bg-white/60 transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-[#2C1C25]">
                <HelpCircle className="w-4 h-4 text-[#8A4E68]" />
                Help Center
              </span>
              <ChevronRight className="w-4 h-4 text-[#8F7684]" />
            </button>
          </section>
        </div>

        {/* Right 8 cols: Orders, Wishlist & Saved Looks */}
        <div className="lg:col-span-8 space-y-8">
          {/* My Orders */}
          <section aria-labelledby="orders-heading" className="space-y-3">
            <h2 id="orders-heading" className="font-display text-lg font-bold text-[#2C1C25]">
              My Orders
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl y2k-glass-card border border-white p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {order.items[0] && (
                      <ProductMedia
                        product={order.items[0].product}
                        className="w-14 h-14 rounded-xl border border-[#EAD6E0] shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#2C1C25] tabular-nums">
                        Order #{order.id}
                      </p>
                      <p className="text-xs text-[#765E6B] truncate tabular-nums">
                        {order.date} · {order.items.length} item(s) · {order.status}
                      </p>
                    </div>
                  </div>
                  <span className="font-display text-sm font-bold text-[#8A4E68] tabular-nums shrink-0">
                    {formatPrice(order.totalUsd)}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* My Wishlist */}
          <section aria-labelledby="wishlist-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="wishlist-heading" className="font-display text-lg font-bold text-[#2C1C25]">
                My Wishlist
              </h2>
              <Link to="/explore" className="text-xs font-semibold text-[#8A4E68] hover:underline">
                Discover More →
              </Link>
            </div>

            {wishlist.length === 0 ? (
              <div className="rounded-2xl y2k-glass-card border border-white p-6 text-center text-sm text-[#765E6B]">
                Tap the heart icon on any piece in Explore to save it here.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {wishlist.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl y2k-glass-card border border-white overflow-hidden flex flex-col"
                  >
                    <div className="relative p-2 pb-0">
                      <Link to={`/product/${item.id}`}>
                        <ProductMedia product={item} className="aspect-square w-full rounded-xl" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item)}
                        aria-label={`Remove ${item.name} from wishlist`}
                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/95 border border-[#E5CEDB] flex items-center justify-center text-[#A46580]"
                      >
                        <Heart className="w-4 h-4 fill-[#A46580]" />
                      </button>
                    </div>
                    <div className="p-3 flex flex-col justify-between flex-1">
                      <Link
                        to={`/product/${item.id}`}
                        className="text-sm font-semibold text-[#2C1C25] truncate"
                      >
                        {item.name}
                      </Link>
                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="text-sm font-bold text-[#2C1C25] tabular-nums">
                          {formatPrice(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item, item.sizes[0], 1)}
                          aria-label={`Add ${item.name} to cart`}
                          className="w-9 h-9 rounded-full chrome-surface border border-white flex items-center justify-center text-[#8A4E68]"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Saved Outfits */}
          {savedOutfits.length > 0 && (
            <section aria-labelledby="saved-looks-heading" className="space-y-3">
              <div className="flex items-center justify-between">
                <h2
                  id="saved-looks-heading"
                  className="font-display text-lg font-bold text-[#2C1C25]"
                >
                  Saved Outfits
                </h2>
                <Link to="/mix-match" className="text-xs font-semibold text-[#8A4E68]">
                  Open Studio →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedOutfits.map((look) => (
                  <div
                    key={look.id}
                    className="rounded-2xl y2k-glass-card border border-white p-3 space-y-2.5"
                  >
                    <div className="grid grid-cols-3 gap-1.5">
                      <ProductMedia product={look.top} className="aspect-square rounded-xl" />
                      <ProductMedia product={look.bottom} className="aspect-square rounded-xl" />
                      <ProductMedia product={look.accessory} className="aspect-square rounded-xl" />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#765E6B]">{look.createdAt}</span>
                      <span className="font-bold text-[#2C1C25] tabular-nums">
                        {formatPrice(look.top.price + look.bottom.price + look.accessory.price)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Interactive Settings Modal / Sheet */}
      <AnimatePresence>
        {sheet && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheet(null)}
              className="fixed inset-0 bg-[#2C1C25]/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="relative z-10 w-full max-w-md bg-[#FAF2F5] rounded-t-3xl sm:rounded-3xl border border-white p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#2C1C25]">
                  {sheet === 'edit' && 'Edit Profile'}
                  {sheet === 'address' && 'Shipping Address'}
                  {sheet === 'payment' && 'Payment Methods'}
                  {sheet === 'help' && 'Help Center'}
                </h2>
                <button
                  type="button"
                  onClick={() => setSheet(null)}
                  aria-label="Close panel"
                  className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#765E6B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {sheet === 'edit' && (
                <form onSubmit={handleSaveName} className="space-y-3">
                  <label className="block text-xs font-medium text-[#765E6B]">
                    Display Name
                    <input
                      type="text"
                      value={nameDraft}
                      onChange={(e) => setNameDraft(e.target.value)}
                      className="mt-1.5 w-full min-h-[44px] px-3.5 rounded-2xl bg-white border border-[#DFC7D4] text-sm text-[#2C1C25] focus:outline-none focus:border-[#A46580]"
                    />
                  </label>
                  <button
                    type="submit"
                    className="w-full min-h-[44px] rounded-full mauve-pill text-white text-sm font-semibold"
                  >
                    Save Changes
                  </button>
                </form>
              )}

              {sheet === 'address' && (
                <div className="space-y-3">
                  <label className="block text-xs font-medium text-[#765E6B]">
                    Default Delivery Address
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl bg-white border border-[#DFC7D4] p-3 text-sm text-[#2C1C25] focus:outline-none focus:border-[#A46580]"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setSheet(null);
                      showToast('Shipping address saved');
                    }}
                    className="w-full min-h-[44px] rounded-full mauve-pill text-white text-sm font-semibold"
                  >
                    Save Address
                  </button>
                </div>
              )}

              {sheet === 'payment' && (
                <div className="space-y-3 text-xs text-[#543B49]">
                  <div className="rounded-2xl bg-white border border-[#EAD6E0] p-3.5 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-[#2C1C25]">Visa Debit ···· 4208</p>
                      <p className="text-[#765E6B] mt-0.5">Default checkout method</p>
                    </div>
                    <span className="font-semibold text-[#17683B]">Active</span>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#EAD6E0] p-3.5">
                    <p className="font-bold text-[#2C1C25]">Instant QRIS / E-Wallet</p>
                    <p className="text-[#765E6B] mt-0.5">Available at simulated checkout</p>
                  </div>
                </div>
              )}

              {sheet === 'help' && (
                <div className="space-y-2.5 text-xs text-[#543B49] leading-relaxed">
                  <p>
                    <strong className="text-[#2C1C25]">Vintage Sizing:</strong> Every product page includes a Size Guide with flat-lay bust, waist, and shoe measurements.
                  </p>
                  <p>
                    <strong className="text-[#2C1C25]">Thrift Grading:</strong> All pieces are authenticated, steam-sanitized, and graded Grade A or Deadstock before listing.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
