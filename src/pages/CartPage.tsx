import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useShop, OrderRecord } from '../context/ShopContext';
import { ProductMedia } from '../components/ProductMedia';
import { SparkleStarSvg } from '../components/Y2KArtworks';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    cartSubtotal,
    formatPrice,
    updateQuantity,
    removeFromCart,
    placeOrder,
  } = useShop();

  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const freeShippingThreshold = 80;
  const shippingUsd = cartSubtotal === 0 || cartSubtotal >= freeShippingThreshold ? 0 : 8;
  const grandTotalUsd = cartSubtotal + shippingUsd;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const order = placeOrder();
    setConfirmedOrder(order);
  };

  const handleFinishCheckout = () => {
    setConfirmedOrder(null);
    navigate('/home');
  };

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1C25] flex items-center gap-2">
            <span>Shopping Bag</span>
            <SparkleStarSvg className="w-5 h-5" />
          </h1>
          <p className="text-xs sm:text-sm text-[#765E6B] mt-0.5">
            Review your curated Y2K pieces before checkout
          </p>
        </div>
        <span className="text-xs sm:text-sm font-semibold text-[#765E6B] tabular-nums">
          {cart.reduce((s, i) => s + i.quantity, 0)} items
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl y2k-glass-card border border-white p-10 text-center space-y-4 max-w-md mx-auto">
          <span className="w-14 h-14 mx-auto rounded-full chrome-surface border border-white text-[#8A4E68] flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </span>
          <h2 className="font-display text-xl font-bold text-[#2C1C25]">Your bag is empty</h2>
          <p className="text-sm text-[#765E6B]">
            Explore curated 2000s pieces or shuffle a complete look in Mix & Match.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
            <Link
              to="/explore"
              className="min-h-[44px] px-6 rounded-full mauve-pill text-white text-sm font-semibold flex items-center justify-center"
            >
              Browse Explore
            </Link>
            <Link
              to="/mix-match"
              className="min-h-[44px] px-6 rounded-full chrome-surface border border-white text-[#2C1C25] text-sm font-semibold flex items-center justify-center"
            >
              Try Mix & Match
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 cols: Cart Items */}
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-2xl chrome-surface border border-white px-4 py-3 text-xs sm:text-sm text-[#543B49]">
              {cartSubtotal >= freeShippingThreshold ? (
                <span className="font-semibold text-[#17683B]">
                  Free shipping unlocked on this order!
                </span>
              ) : (
                <span>
                  Add{' '}
                  <strong className="text-[#2C1C25] tabular-nums">
                    {formatPrice(freeShippingThreshold - cartSubtotal)}
                  </strong>{' '}
                  more for free shipping.
                </span>
              )}
            </div>

            {cart.map(({ product, size, quantity }) => (
              <div
                key={`${product.id}-${size}`}
                className="rounded-2xl y2k-glass-card border border-white p-4 flex gap-4 items-center"
              >
                <Link to={`/product/${product.id}`} className="shrink-0">
                  <ProductMedia
                    product={product}
                    className="w-24 h-24 rounded-2xl border border-[#EAD6E0]"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        to={`/product/${product.id}`}
                        className="font-display text-base font-bold text-[#2C1C25] hover:text-[#8A4E68]"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs text-[#765E6B] mt-0.5">
                        {product.category} · Size {size} · {product.condition}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id, size)}
                      aria-label={`Remove ${product.name}`}
                      className="p-2 text-[#8F7684] hover:text-[#991B1B] transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-base font-bold text-[#8A4E68] tabular-nums">
                      {formatPrice(product.price * quantity)}
                    </span>

                    <div className="inline-flex items-center rounded-full chrome-surface border border-white p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, size, -1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[#2C1C25] hover:bg-white/70"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold tabular-nums text-[#2C1C25]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, size, 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[#2C1C25] hover:bg-white/70"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right 4 cols: Sticky Summary Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl y2k-glass-card border border-white p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#2C1C25]">Order Summary</h2>
            <div className="flex items-center justify-between text-sm text-[#5E4554]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#2C1C25] tabular-nums">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm text-[#5E4554]">
              <span>Shipping</span>
              <span className="font-semibold text-[#2C1C25] tabular-nums">
                {shippingUsd === 0 ? 'Free' : formatPrice(shippingUsd)}
              </span>
            </div>
            <hr className="border-[#E6D1DC]" />
            <div className="flex items-center justify-between">
              <span className="font-display text-base font-bold text-[#2C1C25]">Total</span>
              <span className="font-display text-2xl font-extrabold text-[#8A4E68] tabular-nums">
                {formatPrice(grandTotalUsd)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-2 w-full min-h-[48px] rounded-full mauve-pill text-white font-display font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              <span>Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Checkout Success Modal */}
      <AnimatePresence>
        {confirmedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#2C1C25]/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              role="dialog"
              aria-modal="true"
              className="relative z-10 w-full max-w-md rounded-3xl bg-[#FAF2F5] border border-white p-7 text-center shadow-2xl space-y-4"
            >
              <span className="w-14 h-14 mx-auto rounded-full bg-[#EEF9F2] text-[#17683B] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-[#2C1C25]">
                  Order Confirmed!
                </h2>
                <p className="text-xs text-[#765E6B] mt-1 tabular-nums">
                  Order #{confirmedOrder.id} · {confirmedOrder.items.length} item(s) ·{' '}
                  {formatPrice(confirmedOrder.totalUsd)}
                </p>
              </div>
              <p className="text-sm text-[#543B49] leading-relaxed">
                Your Y2KLOSET pieces are being packed. You can view your receipt anytime in Profile under My Orders.
              </p>
              <button
                type="button"
                onClick={handleFinishCheckout}
                className="w-full min-h-[46px] rounded-full mauve-pill text-white text-sm font-semibold"
              >
                Back to Home
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
