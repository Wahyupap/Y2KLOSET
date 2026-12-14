import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  Ruler,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { products } from '../data';
import { useShop } from '../context/ShopContext';
import { ProductMedia } from '../components/ProductMedia';
import { SizeGuideModal } from '../components/SizeGuideModal';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { formatPrice, addToCart, toggleWishlist, isWishlisted, showToast } = useShop();

  const product = products.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string>(product?.sizes[0] || 'M');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'M');
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#2C1C25]">Piece Not Found</h1>
        <p className="text-sm text-[#765E6B]">
          This vintage item may have been sold out or removed from the archive.
        </p>
        <Link
          to="/explore"
          className="min-h-[44px] px-6 rounded-full mauve-pill text-white text-sm font-semibold flex items-center"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  const liked = isWishlisted(product.id);
  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch {
      // Ignore clipboard permission errors in sandboxed iframes
    }
    showToast(`Link copied for ${product.name}`);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    navigate('/cart');
  };

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 pb-28 md:pb-12">
      {/* Breadcrumb & Back Row */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full chrome-surface border border-white text-xs font-semibold text-[#2C1C25] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={liked ? 'Remove from wishlist' : 'Save to wishlist'}
            className="min-w-[42px] min-h-[42px] px-3.5 rounded-full chrome-surface border border-white flex items-center gap-1.5 text-xs font-semibold text-[#8A4E68]"
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-[#A46580]' : ''}`} />
            <span className="hidden sm:inline">{liked ? 'Saved' : 'Wishlist'}</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share product"
            className="min-w-[42px] min-h-[42px] rounded-full chrome-surface border border-white flex items-center justify-center text-[#2C1C25]"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Desktop 2-Column Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left 6 cols: Product Media */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="rounded-[28px] y2k-glass-card border border-white p-3">
            <ProductMedia
              product={product}
              className="aspect-square w-full rounded-2xl border border-[#EAD6E0]"
            />
          </div>
        </div>

        {/* Right 6 cols: Contiguous Purchase Module */}
        <div className="lg:col-span-6 rounded-[28px] y2k-glass-card border border-white p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#765E6B]">
              {product.category} · {product.eraTag} · {product.condition}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1C25] mt-1.5 leading-tight">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#2C1C25] tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-[#8F7684] line-through tabular-nums">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              {discountPct && (
                <span className="text-xs font-bold text-[#8A4E68] tabular-nums">
                  -{discountPct}%
                </span>
              )}
            </div>

            <div className="mt-2.5 flex items-center gap-2 text-xs sm:text-sm text-[#5E4554] tabular-nums">
              <span className="inline-flex items-center gap-1 font-semibold text-[#2C1C25]">
                <Star className="w-4 h-4 fill-[#E5A93B] text-[#E5A93B]" />
                {product.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{(product.soldCount / 1000).toFixed(1)}k sold</span>
              <span aria-hidden="true">·</span>
              <span>Verified thrift</span>
            </div>
          </div>

          <hr className="border-[#E6D1DC]" />

          {/* Size Selector + Size Guide Trigger */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-sm font-bold text-[#2C1C25]">Size</span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A4E68] hover:underline min-h-[36px]"
              >
                <Ruler className="w-4 h-4" />
                <span>Size Guide &gt;</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[58px] min-h-[42px] px-4 rounded-full text-sm font-semibold transition-all ${
                      active
                        ? 'mauve-pill text-white'
                        : 'chrome-surface border border-white text-[#2C1C25]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Counter */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#2C1C25]">Quantity</span>
            <div className="inline-flex items-center rounded-full chrome-surface border border-white p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#2C1C25] hover:bg-white/70"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold tabular-nums text-[#2C1C25]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#2C1C25] hover:bg-white/70"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Desktop Inline Purchase Actions */}
          <div className="hidden md:flex flex-col sm:flex-row items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => addToCart(product, selectedSize, quantity)}
              className="w-full sm:flex-1 min-h-[48px] rounded-full mauve-pill text-white font-display font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full sm:flex-1 min-h-[48px] rounded-full chrome-surface border border-white text-[#2C1C25] font-display font-bold text-sm flex items-center justify-center active:scale-[0.98] transition-all"
            >
              Buy Now
            </button>
          </div>

          {/* Description */}
          <div className="rounded-2xl bg-white/75 border border-[#E6D1DC] p-4 sm:p-5">
            <h2 className="text-sm font-bold text-[#2C1C25] mb-1.5">Garment Notes</h2>
            <p className="text-sm text-[#543B49] leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Purchase Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 chrome-surface border-t border-[#D9C2CF] px-4 py-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => addToCart(product, selectedSize, quantity)}
          className="flex-1 min-h-[48px] rounded-full mauve-pill text-white font-display font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          className="flex-1 min-h-[48px] rounded-full chrome-surface border border-white text-[#2C1C25] font-display font-bold text-sm flex items-center justify-center active:scale-[0.98] transition-transform"
        >
          Buy Now
        </button>
      </div>

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
};
