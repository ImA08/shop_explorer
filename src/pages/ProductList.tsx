import { useState, useCallback, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { fetchProducts, fetchCategories } from '../api/platzi';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';


const ITEMS_PER_PAGE = 8;

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Name: A–Z', value: 'name_asc' },
];

export default function ProductList() {
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | undefined>();
  const [activeCategoryName, setActiveCategoryName] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Handle navigation from Navbar category clicks on other pages
  useEffect(() => {
    const state = location.state as { category?: string } | null;
    if (state?.category) {
      handleCategoryFilter(state.category);
      window.history.replaceState({}, '');
    }
  }, [location.state]);

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });

  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products', search, selectedCategoryId],
    queryFn: () => fetchProducts(search || undefined, selectedCategoryId),
  });

  const handleCategoryFilter = useCallback((catName: string | null) => {
    if (catName === null) {
      setActiveCategoryName(null);
      setSelectedCategoryId(undefined);
      setVisibleCount(ITEMS_PER_PAGE);
      return;
    }
    setActiveCategoryName(catName);
    setVisibleCount(ITEMS_PER_PAGE);
    // Find the matching category id (case-insensitive partial match)
    const match = categories?.find(c =>
      c.name.toLowerCase().includes(catName.toLowerCase()) ||
      catName.toLowerCase().includes(c.name.toLowerCase())
    );
    setSelectedCategoryId(match?.id);
  }, [categories]);

  const handleSearch = useCallback((query: string) => {
    setSearch(query);
    setVisibleCount(ITEMS_PER_PAGE);
  }, []);

  // Sort products
  const sortedProducts = [...(products || [])].sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'name_asc') return a.title.localeCompare(b.title);
    return 0; // featured
  });

  const visibleProducts = sortedProducts.slice(0, visibleCount);
  const hasMore = visibleCount < sortedProducts.length;

  const activeSortLabel = SORT_OPTIONS.find(o => o.value === sortBy)?.label || 'Featured';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        onSearch={handleSearch}
        onCategoryFilter={handleCategoryFilter}
        activeCategory={activeCategoryName}
        searchValue={search}
      />

      <main className="flex-1">
        <HeroBanner activeCategory={activeCategoryName} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {/* Filter bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            {/* Category pill tabs */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => handleCategoryFilter(null)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                  !activeCategoryName
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                All
              </button>
              {/* API categories */}
              {categories?.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryFilter(cat.name)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                    activeCategoryName === cat.name
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Sort + Filter */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  id="sort-dropdown-btn"
                  onClick={() => setShowSortDropdown(v => !v)}
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg px-3 py-1.5 bg-white hover:bg-gray-50 transition-colors"
                >
                  Sort by: {activeSortLabel}
                  <ChevronDown className="w-4 h-4" />
                </button>
                {showSortDropdown && (
                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-1 min-w-48">
                    {SORT_OPTIONS.map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => { setSortBy(opt.value); setShowSortDropdown(false); }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${sortBy === opt.value ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-gray-700  px-3 py-1.5 bg-white hover:bg-gray-50 transition-colors">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </div>
            </div>
          </div>

          {/* Product grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="bg-gray-200 w-full" style={{ paddingTop: '75%' }} />
                  <div className="p-4 space-y-2">
                    <div className="h-3 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                    <div className="h-5 bg-gray-200 rounded w-1/3 mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">Failed to load products. Please try again.</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 btn-primary text-sm px-5 py-2"
              >
                Retry
              </button>
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products found.</p>
              <button
                onClick={() => { setSearch(''); setSelectedCategoryId(undefined); setActiveCategoryName(null); }}
                className="mt-4 text-sm text-blue-600 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {visibleProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>

              {/* Load More */}
              {hasMore && (
                <div className="flex justify-center mt-10">
                  <button
                    id="load-more-btn"
                    onClick={() => setVisibleCount(c => c + ITEMS_PER_PAGE)}
                    className="btn-secondary rounded-full px-8 py-3 text-sm"
                  >
                    Load More Products
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}