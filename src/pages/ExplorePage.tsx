import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Heart, Star } from 'lucide-react';
import { products, Category } from '../data';
import { useShop } from '../context/ShopContext';
import { ProductMedia } from '../components/ProductMedia';
import { SparkleStarSvg } from '../components/Y2KArtworks';

type BudgetRange = 'all' | 'under-50' | '50-100' | 'over-100';

const CATEGORIES: Array<'All' | Category> = [
  'All',
  'Tops',
  'Bottoms',
  'Outerwear',
  'Shoes',
  'Accessories',
];

export const ExplorePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>('All');
  const [budgetFilter, setBudgetFilter] = useState<BudgetRange>('all');

  const { formatPrice, toggleWishlist, isWishlisted } = useShop();

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      const matchesQuery =
        !query.trim() ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.eraTag.toLowerCase().includes(query.toLowerCase());

      let matchesBudget = true;
      if (budgetFilter === 'under-50') matchesBudget = item.price < 50;
      else if (budgetFilter === '50-100')
        matchesBudget = item.price >= 50 && item.price <= 100;
      else if (budgetFilter === 'over-100') matchesBudget = item.price > 100;

      return matchesCategory && matchesQuery && matchesBudget;
    });
  }, [query, selectedCategory, budgetFilter]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setBudgetFilter('all');
    setSearchParams({});
  };

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-10 space-y-6">
      {/* Header & Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1C25] flex items-center gap-2">
              <span>Explore</span>
              <SparkleStarSvg className="w-5 h-5" />
            </h1>
            <p className="text-xs sm:text-sm text-[#765E6B] mt-0.5">
              Filter by category or budget to uncover curated 2000s staples
            </p>
          </div>
          <span className="text-xs font-semibold text-[#765E6B] tabular-nums">
            Showing {filteredProducts.length} of {products.length} pieces
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 y2k-glass-card border border-white rounded-3xl p-3.5">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] px-4 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'mauve-pill text-white'
                      : 'chrome-surface border border-white text-[#5E4554] hover:text-[#2C1C25]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search + Budget Filter Dropdown */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <div className="relative sm:w-64">
              <Search className="w-4 h-4 text-[#765E6B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Y2K pieces..."
                aria-label="Search marketplace"
                className="w-full min-h-[42px] pl-9 pr-3 rounded-full bg-white/90 border border-[#DFC7D4] text-sm text-[#2C1C25] placeholder:text-[#8F7684] focus:outline-none focus:border-[#A46580]"
              />
            </div>

            <div className="relative shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#5E4554] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value as BudgetRange)}
                aria-label="Filter by budget"
                className="w-full sm:w-auto min-h-[42px] pl-9 pr-4 rounded-full chrome-surface border border-white text-xs font-semibold text-[#2C1C25] focus:outline-none focus:border-[#A46580] cursor-pointer"
              >
                <option value="all">All Budgets</option>
                <option value="under-50">Under {formatPrice(50)}</option>
                <option value="50-100">
                  {formatPrice(50)} – {formatPrice(100)}
                </option>
                <option value="over-100">Over {formatPrice(100)}</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl y2k-glass-card border border-white p-10 text-center space-y-3 max-w-md mx-auto">
          <p className="font-display text-lg font-bold text-[#2C1C25]">
            No matching Y2K finds
          </p>
          <p className="text-sm text-[#765E6B]">
            Try widening your budget range or clearing your search keywords.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[44px] px-6 rounded-full mauve-pill text-white text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredProducts.map((item) => {
            const liked = isWishlisted(item.id);
            return (
              <article
                key={item.id}
                className="rounded-2xl y2k-glass-card border border-white overflow-hidden flex flex-col hover:-translate-y-0.5 transition-transform"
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
                  className="p-3.5 flex-1 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[11px] text-[#765E6B] truncate">
                      {item.category} · {item.eraTag}
                    </p>
                    <h2 className="text-sm font-semibold text-[#2C1C25] leading-snug mt-0.5 line-clamp-2">
                      {item.name}
                    </h2>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="text-base font-bold text-[#2C1C25] tabular-nums">
                      {formatPrice(item.price)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#765E6B] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#E5A93B] text-[#E5A93B]" />
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
