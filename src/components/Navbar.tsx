import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User } from 'lucide-react';
import { useCart } from '../hooks/useCart';

interface NavbarProps {
  onSearch?: (query: string) => void;
  onCategoryFilter?: (categoryName: string | null) => void;
  activeCategory?: string | null;
  searchValue?: string;
}

const NAV_CATEGORIES = ['Electronics', 'Fashion', 'Home', 'Beauty'];

export default function Navbar({ onSearch, onCategoryFilter, activeCategory, searchValue = '' }: NavbarProps) {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const [searchInput, setSearchInput] = useState(searchValue);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep input in sync if parent resets it
  useEffect(() => {
    setSearchInput(searchValue);
  }, [searchValue]);

  const handleSearch = (value: string) => {
    setSearchInput(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onSearch?.(value);
    }, 400);
  };

  const handleCategoryClick = (cat: string) => {
    if (onCategoryFilter) {
      onCategoryFilter(activeCategory === cat ? null : cat);
    } else {
      // Navigate home with category pre-selected
      navigate('/', { state: { category: cat } });
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="text-lg font-bold text-gray-900 shrink-0 mr-2">
          Shop Explorer
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`px-3 py-1.5 text-sm font-medium transition-colors rounded-md ${
                activeCategory === cat
                  ? 'text-blue-600 border-b-2 border-blue-600 rounded-none pb-3.5 -mb-px'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search */}
        <div className="relative hidden sm:flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search products..."
            className="pl-9 pr-4 py-1.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-48 transition-all focus:w-64"
          />
        </div>

        {/* Icons */}
        <Link
          to="/cart"
          id="cart-icon-btn"
          className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Shopping Cart"
        >
          <ShoppingCart className="w-5 h-5 text-gray-700" />
          {totalItems > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-blue-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center leading-none">
              {totalItems > 9 ? '9+' : totalItems}
            </span>
          )}
        </Link>

        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="User account">
          <User className="w-5 h-5 text-gray-700" />
        </button>
      </div>
    </header>
  );
}
