import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  Heart,
  Shirt,
  Star,
  ShoppingBag,
  ArrowRight,
  Calendar,
  MapPin,
  MessageCircle,
  Check,
  X,
  Send,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { products, creators, events, HERO_BANNER_IMAGE, Creator } from '../data';
import { useShop } from '../context/ShopContext';
import { ProductMedia } from '../components/ProductMedia';
import { CreatorAvatar, EventBannerGraphic, SparkleStarSvg } from '../components/Y2KArtworks';

const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    userProfile,
    formatPrice,
    toggleWishlist,
    isWishlisted,
    addToCart,
    followedCreators,
    toggleFollowCreator,
    registeredEvents,
    registerEvent,
    showToast,
  } = useShop();

  const [searchTerm, setSearchTerm] = useState('');
  const [communityTab, setCommunityTab] = useState<'stylists' | 'events'>('stylists');
  const [chatCreator, setChatCreator] = useState<Creator | null>(null);
  const [chatMessage, setChatMessage] = useState('');

  const tops = useMemo(() => products.filter((p) => p.category === 'Tops'), []);
  const bottoms = useMemo(() => products.filter((p) => p.category === 'Bottoms'), []);
  const accessories = useMemo(() => products.filter((p) => p.category === 'Accessories'), []);

  const [aiLook, setAiLook] = useState(() => ({
    top: tops[0],
    bottom: bottoms[0],
    accessory: accessories[0],
  }));
  const [aiGeneratedOnce, setAiGeneratedOnce] = useState(false);

  const handleFindYourStyle = () => {
    setAiLook({
      top: getRandomItem(tops),
      bottom: getRandomItem(bottoms),
      accessory: getRandomItem(accessories),
    });
    setAiGeneratedOnce(true);
    showToast('AI styled a fresh Y2K outfit for you');
  };

  const handleAddRecommendedOutfit = () => {
    addToCart(aiLook.top, 'S', 1);
    addToCart(aiLook.bottom, 'S', 1);
    addToCart(aiLook.accessory, aiLook.accessory.sizes[0], 1);
    showToast('Added all 3 styled pieces to bag');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : '/explore');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim() || !chatCreator) return;
    showToast(`Message sent to ${chatCreator.name}`);
    setChatMessage('');
    setChatCreator(null);
  };

  const trendingProducts = useMemo(() => products.filter((p) => p.isTrending), []);
  const aiTotal = aiLook.top.price + aiLook.bottom.price + aiLook.accessory.price;

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 space-y-9 pb-24 md:pb-10">
      {/* Search Bar & Quick Greeting */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#765E6B]">
            Welcome back, {userProfile.name}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1C25] flex items-center gap-2">
            <span>Curated Y2K Closet</span>
            <SparkleStarSvg className="w-5 h-5" />
          </h1>
        </div>

        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-[#765E6B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for Y2K outfits..."
            aria-label="Search Y2K outfits"
            className="w-full min-h-[44px] pl-10 pr-10 rounded-full chrome-surface border border-white text-sm text-[#2C1C25] placeholder:text-[#866C7B] focus:outline-none focus:border-[#A46580]"
          />
          <SparkleStarSvg className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </form>
      </div>

      {/* Desktop 12-Col Hero Banner + AI Outfit Recommendation Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 cols: Soft Blush Editorial Hero Banner matching reference */}
        <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden border border-white shadow-sm bg-gradient-to-br from-[#F2DCE6] via-[#E9D4E3] to-[#DFC8D8] grid grid-cols-1 sm:grid-cols-12 items-stretch min-h-[300px] lg:min-h-[360px]">
          <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-center relative z-10">
            <div className="flex items-center gap-1.5 mb-2">
              <SparkleStarSvg className="w-4 h-4" />
              <span className="text-xs font-semibold text-[#6D4D5E]">2000s Archive</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1C25] leading-[1.12] text-balance">
              Step into{' '}
              <span className="italic font-semibold">the Y2K era</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4150] mt-2.5 max-w-[230px]">
              Discover your perfect outfit with curated vintage drops.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-full mauve-pill text-white text-xs sm:text-sm font-semibold transition-all whitespace-nowrap"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="sm:col-span-6 relative min-h-[220px] sm:min-h-full">
            <img
              src={HERO_BANNER_IMAGE}
              alt="Model wearing Y2K pink rhinestone star top and chrome crescent bag"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Right 5 cols: AI Outfit Recommendation ("Find Your Style") */}
        <div className="lg:col-span-5 rounded-[28px] y2k-glass-card border border-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#2C1C25]">
                  AI Style Recommendation
                </h2>
                <p className="text-xs text-[#765E6B]">
                  {aiGeneratedOnce
                    ? 'Fresh Top + Bottom + Accessory pairing'
                    : 'Tap Find Your Style to shuffle a look'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleFindYourStyle}
                className="min-h-[40px] px-4 rounded-full mauve-pill text-white text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Find Your Style</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[aiLook.top, aiLook.bottom, aiLook.accessory].map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="group block rounded-2xl bg-white/85 border border-[#E5CEDB] overflow-hidden hover:border-[#A46580] transition-colors"
                >
                  <ProductMedia product={item} className="aspect-square w-full" />
                  <div className="p-2.5">
                    <p className="text-[11px] font-medium text-[#765E6B] truncate">
                      {item.category}
                    </p>
                    <p className="text-xs font-semibold text-[#2C1C25] truncate">
                      {item.name}
                    </p>
                    <p className="text-xs font-bold text-[#8A4E68] tabular-nums mt-0.5">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E6D1DC] flex items-center justify-between gap-3">
            <div>
              <span className="text-xs text-[#765E6B] block">3-piece set total</span>
              <span className="font-display text-xl font-bold text-[#2C1C25] tabular-nums">
                {formatPrice(aiTotal)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link
                to="/mix-match"
                className="min-h-[40px] px-4 rounded-full chrome-surface border border-white text-xs font-semibold text-[#2C1C25] flex items-center whitespace-nowrap"
              >
                Customize
              </Link>
              <button
                type="button"
                onClick={handleAddRecommendedOutfit}
                className="min-h-[40px] px-4 rounded-full mauve-pill text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add Set</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Glossy Pearl-Sphere Shortcut Orbs matching reference */}
      <section aria-label="Quick shortcuts" className="grid grid-cols-4 gap-3 max-w-2xl mx-auto">
        <Link
          to="/explore"
          className="flex flex-col items-center gap-2 py-2 rounded-2xl hover:bg-white/40 transition-colors"
        >
          <span className="w-14 h-14 rounded-full chrome-surface border border-white text-[#2C1C25] flex items-center justify-center">
            <Shirt className="w-5 h-5" />
          </span>
          <span className="text-xs font-semibold text-[#2C1C25] whitespace-nowrap">Shop</span>
        </Link>
        <Link
          to="/mix-match"
          className="flex flex-col items-center gap-2 py-2 rounded-2xl hover:bg-white/40 transition-colors"
        >
          <span className="w-14 h-14 rounded-full chrome-surface border border-white text-[#2C1C25] flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </span>
          <span className="text-xs font-semibold text-[#2C1C25] whitespace-nowrap">
            Mix & Match
          </span>
        </Link>
        <button
          type="button"
          onClick={handleFindYourStyle}
          className="flex flex-col items-center gap-2 py-2 rounded-2xl hover:bg-white/40 transition-colors"
        >
          <span className="w-14 h-14 rounded-full chrome-surface border border-white text-[#2C1C25] flex items-center justify-center">
            <Star className="w-5 h-5" />
          </span>
          <span className="text-xs font-semibold text-[#2C1C25] whitespace-nowrap">
            AI Stylist
          </span>
        </button>
        <Link
          to="/profile"
          className="flex flex-col items-center gap-2 py-2 rounded-2xl hover:bg-white/40 transition-colors"
        >
          <span className="w-14 h-14 rounded-full chrome-surface border border-white text-[#2C1C25] flex items-center justify-center">
            <Heart className="w-5 h-5" />
          </span>
          <span className="text-xs font-semibold text-[#2C1C25] whitespace-nowrap">
            Wishlist
          </span>
        </Link>
      </section>

      {/* Trending Now */}
      <section aria-labelledby="trending-heading">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="trending-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#2C1C25] flex items-center gap-2"
          >
            <span>Trending Now</span>
            <SparkleStarSvg className="w-4 h-4" />
          </h2>
          <Link
            to="/explore"
            className="text-xs sm:text-sm font-semibold text-[#8A4E68] hover:underline whitespace-nowrap"
          >
            See All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {trendingProducts.slice(0, 5).map((item) => {
            const liked = isWishlisted(item.id);
            return (
              <article
                key={item.id}
                className="rounded-2xl y2k-glass-card border border-white overflow-hidden hover:-translate-y-0.5 transition-transform flex flex-col"
              >
                <div className="relative p-2 pb-0">
                  <Link to={`/product/${item.id}`}>
                    <ProductMedia product={item} className="aspect-square w-full rounded-xl" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item)}
                    aria-label={
                      liked
                        ? `Remove ${item.name} from wishlist`
                        : `Add ${item.name} to wishlist`
                    }
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/95 border border-[#E5CEDB] flex items-center justify-center text-[#A46580] shadow-xs"
                  >
                    <Heart className={`w-4 h-4 ${liked ? 'fill-[#A46580]' : ''}`} />
                  </button>
                </div>
                <Link
                  to={`/product/${item.id}`}
                  className="p-3 flex-1 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[11px] text-[#765E6B] truncate">
                      {item.category} · {item.eraTag}
                    </p>
                    <h3 className="text-sm font-semibold text-[#2C1C25] truncate mt-0.5">
                      {item.name}
                    </h3>
                  </div>
                  <p className="text-sm font-bold text-[#2C1C25] tabular-nums mt-1.5">
                    {formatPrice(item.price)}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Community Stylists & Pop-up Events */}
      <section aria-label="Community stylists and events" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1C25]">
              Community Stylists & Events
            </h2>
            <p className="text-xs text-[#765E6B]">
              Follow Y2K creatives for styling notes or reserve a thrift pop-up spot
            </p>
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-full chrome-surface border border-white self-start">
            <button
              type="button"
              onClick={() => setCommunityTab('stylists')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                communityTab === 'stylists'
                  ? 'mauve-pill text-white'
                  : 'text-[#6D5663]'
              }`}
            >
              Y2K Stylists
            </button>
            <button
              type="button"
              onClick={() => setCommunityTab('events')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                communityTab === 'events'
                  ? 'mauve-pill text-white'
                  : 'text-[#6D5663]'
              }`}
            >
              Pop-Up Events
            </button>
          </div>
        </div>

        {communityTab === 'stylists' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {creators.map((creator) => {
              const isFollowing = followedCreators.includes(creator.id);
              return (
                <div
                  key={creator.id}
                  className="rounded-2xl y2k-glass-card border border-white p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <CreatorAvatar name={creator.name} variant={creator.avatarVariant} />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#2C1C25] truncate">
                          {creator.name}
                        </p>
                        <p className="text-xs text-[#765E6B] truncate tabular-nums">
                          {creator.handle} · {creator.followers} followers · {creator.specialty}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setChatCreator(creator)}
                        aria-label={`Message ${creator.name}`}
                        className="min-w-[40px] min-h-[40px] rounded-full chrome-surface border border-white flex items-center justify-center text-[#5E4554]"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFollowCreator(creator.id, creator.name)}
                        className={`min-h-[38px] px-4 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                          isFollowing
                            ? 'chrome-surface text-[#2C1C25] border border-white'
                            : 'mauve-pill text-white'
                        }`}
                      >
                        {isFollowing ? 'Following' : 'Follow'}
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[#543B49] leading-relaxed">
                    <span className="font-semibold text-[#2C1C25]">Style tip:</span>{' '}
                    {creator.styleTip}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {events.map((ev) => {
              const isJoined = registeredEvents.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className="rounded-2xl y2k-glass-card border border-white p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <EventBannerGraphic variant={ev.bannerVariant} />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#2C1C25]">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-[#765E6B] mt-1 flex flex-col gap-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {ev.date} · {ev.time}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {ev.location}
                        </span>
                      </p>
                      <p className="text-xs text-[#543B49] mt-2 leading-relaxed">
                        {ev.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#E6D1DC]">
                    <span className="text-xs font-medium text-[#765E6B] tabular-nums">
                      {isJoined ? ev.spotsLeft - 1 : ev.spotsLeft} spots left
                    </span>
                    <button
                      type="button"
                      onClick={() => registerEvent(ev.id, ev.title)}
                      disabled={isJoined}
                      className={`min-h-[40px] px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                        isJoined
                          ? 'bg-[#EEF9F2] text-[#17683B] border border-[#BEE5CD]'
                          : 'mauve-pill text-white'
                      }`}
                    >
                      {isJoined && <Check className="w-3.5 h-3.5" />}
                      <span>{isJoined ? 'Confirmed' : 'Register Spot'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Creator Message Modal */}
      <AnimatePresence>
        {chatCreator && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setChatCreator(null)}
              className="fixed inset-0 bg-[#2C1C25]/40 backdrop-blur-sm"
            />
            <motion.form
              onSubmit={handleSendMessage}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="relative z-10 w-full max-w-md bg-[#FAF2F5] rounded-t-3xl sm:rounded-3xl border border-white p-6 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CreatorAvatar
                    name={chatCreator.name}
                    variant={chatCreator.avatarVariant}
                    size="sm"
                  />
                  <div>
                    <h2 className="font-display text-sm font-bold text-[#2C1C25]">
                      Message {chatCreator.name}
                    </h2>
                    <p className="text-[11px] text-[#765E6B]">{chatCreator.specialty}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setChatCreator(null)}
                  aria-label="Close message dialog"
                  className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#765E6B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <textarea
                rows={3}
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder={`Ask ${chatCreator.name} about sizing or Y2K outfit pairings...`}
                className="w-full rounded-2xl bg-white border border-[#DFC7D4] p-3 text-sm text-[#2C1C25] focus:outline-none focus:border-[#A46580]"
              />

              <button
                type="submit"
                className="w-full min-h-[44px] rounded-full mauve-pill text-white text-sm font-semibold flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Styling Note</span>
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
