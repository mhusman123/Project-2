import React, { useState, useMemo } from 'react';
import { Search, Sparkles, Heart } from 'lucide-react';
import { PRODUCTS } from '../../data/productsData';
import { CATEGORIES } from '../../data/categoriesData';
import { ProductCard } from './ProductCard';

export const ProductCatalog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'bestseller'>('featured');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under1500' | '1500to3000' | 'above3000'>('all');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category Match
      const matchesCategory =
        selectedCategory === 'all' || product.categoryId === selectedCategory;

      // Search Query Match
      const matchesSearch =
        searchQuery === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      // Price Filter
      let matchesPrice = true;
      if (priceFilter === 'under1500') matchesPrice = product.price < 1500;
      else if (priceFilter === '1500to3000') matchesPrice = product.price >= 1500 && product.price <= 3000;
      else if (priceFilter === 'above3000') matchesPrice = product.price > 3000;

      return matchesCategory && matchesSearch && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'bestseller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      return (b.rating * 10 + b.reviewCount) - (a.rating * 10 + a.reviewCount);
    });
  }, [selectedCategory, searchQuery, sortBy, priceFilter]);

  return (
    <section id="catalog" className="py-16 sm:py-24 bg-white/70 dark:bg-darkbg-card/50 relative font-sans transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blush-100 dark:bg-darkbg-paper text-deeprose dark:text-blush-300 text-xs font-bold uppercase tracking-wider mb-2">
            <Heart className="w-3.5 h-3.5 fill-deeprose dark:fill-blush-300" />
            <span>Complete Collection</span>
          </div>
          <h2 className="font-extrabold text-3xl sm:text-4xl text-charcoal dark:text-darkbg-text mb-3 tracking-tight">
            Handcrafted Treasures Catalog
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted dark:text-darkbg-muted font-normal">
            Find the perfect gift for birthdays, anniversaries, graduations, or just to make someone smile.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-cream dark:bg-darkbg-card rounded-3xl p-4 sm:p-5 border border-blush-200 dark:border-darkbg-border shadow-soft mb-8 space-y-4">
          {/* Top Row: Search and Sort */}
          <div className="flex flex-col sm:flex-row items-center gap-3 justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-charcoal-light dark:text-darkbg-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bouquets, frames, scrapbooks..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-xs sm:text-sm text-charcoal dark:text-darkbg-text placeholder:text-charcoal-light dark:placeholder:text-darkbg-muted focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-charcoal-light dark:text-darkbg-muted hover:text-deeprose dark:hover:text-blush-300"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort & Price Filter dropdowns */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as any)}
                className="flex-1 sm:flex-initial text-xs py-2.5 px-3 rounded-2xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-semibold"
              >
                <option value="all">All Prices</option>
                <option value="under1500">Under Rs. 1,500</option>
                <option value="1500to3000">Rs. 1,500 – Rs. 3,000</option>
                <option value="above3000">Above Rs. 3,000</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="flex-1 sm:flex-initial text-xs py-2.5 px-3 rounded-2xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-semibold"
              >
                <option value="featured">Featured / Popular</option>
                <option value="bestseller">Best Sellers First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Bottom Row: Category Pills Scrollable */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pt-2 border-t border-blush-100 dark:border-darkbg-border">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-deeprose text-white shadow-sm'
                  : 'bg-white dark:bg-darkbg-paper text-charcoal dark:text-darkbg-text hover:bg-blush-100 dark:hover:bg-darkbg-border border border-blush-200 dark:border-darkbg-border'
              }`}
            >
              All Treasures ({PRODUCTS.length})
            </button>

            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-deeprose text-white shadow-sm'
                      : 'bg-white dark:bg-darkbg-paper text-charcoal dark:text-darkbg-text hover:bg-blush-100 dark:hover:bg-darkbg-border border border-blush-200 dark:border-darkbg-border'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${isActive ? 'bg-white/25 text-white' : 'bg-blush-100 dark:bg-darkbg-card text-charcoal-muted dark:text-darkbg-muted'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Count Indicator */}
        <div className="flex items-center justify-between mb-6 px-1">
          <p className="text-xs text-charcoal-muted dark:text-darkbg-muted font-medium">
            Showing <strong className="text-charcoal dark:text-darkbg-text font-bold">{filteredProducts.length}</strong> handcrafted items
          </p>
          {(selectedCategory !== 'all' || searchQuery !== '' || priceFilter !== 'all') && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setPriceFilter('all');
              }}
              className="text-xs text-deeprose dark:text-blush-300 font-bold hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 rounded-3xl bg-cream dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border">
            <Sparkles className="w-10 h-10 text-rosegold mx-auto mb-3" />
            <h3 className="font-bold text-lg text-charcoal dark:text-darkbg-text mb-1">
              No matching treasures found
            </h3>
            <p className="text-xs text-charcoal-muted dark:text-darkbg-muted max-w-sm mx-auto mb-5 font-normal">
              Try adjusting your search query or category filter. We also do fully custom orders.
            </p>
            <a
              href="https://wa.me/923048844719?text=Hi%20Handmade%20Treasures!%20I'm%20looking%20for%20a%20custom%20gift%20item."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deeprose text-white text-xs font-bold shadow-sm hover:bg-deeprose-hover transition-colors"
            >
              Request Custom Design on WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
