import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Truck, CheckCircle2 } from 'lucide-react';
import { fetchProductById } from '../api/platzi';
import { useCart } from '../hooks/useCart';
import Navbar from '../components/Navbar';
import StarRating from '../components/StarRating';
import Footer from '../components/Footer';

function parseImageUrl(raw: string): string {
  try {
    const cleaned = raw.replace(/'/g, '"');
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) return parsed[0];
  } catch {}
  return raw.replace(/[\[\]"']/g, '');
}

const COLOR_OPTIONS = [
  { name: 'Midnight Black', hex: '#111827' },
  { name: 'Pearl White', hex: '#F9FAFB', border: true },
  { name: 'Space Grey', hex: '#6B7280' },
];

const getRating = (id: number) => {
  const ratings = [4.9, 4.7, 5.0, 4.8, 4.6, 4.5, 4.3];
  return ratings[id % ratings.length];
};

const getReviewCount = (id: number) => {
  const counts = [328, 85, 42, 215, 64, 312, 128, 124];
  return counts[id % counts.length];
};

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, isAddingToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-6xl mx-auto px-6 py-10 w-full">
          <div className="flex flex-col md:flex-row gap-10 animate-pulse">
            <div className="flex-1 space-y-3">
              <div className="bg-gray-200 rounded-xl" style={{ paddingTop: '100%' }} />
              <div className="flex gap-3">
                {[0, 1, 2].map(i => <div key={i} className="w-20 h-20 bg-gray-200 rounded-lg" />)}
              </div>
            </div>
            <div className="flex-1 space-y-4 pt-4">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="h-8 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-1/3" />
              <div className="h-6 bg-gray-200 rounded w-1/4 mt-4" />
              <div className="h-20 bg-gray-200 rounded mt-2" />
              <div className="h-12 bg-gray-200 rounded mt-6" />
              <div className="h-12 bg-gray-200 rounded" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500 text-lg mb-4">Product not found.</p>
            <Link to="/" className="btn-primary text-sm px-5 py-2">Back to Shop</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const images = product.images.map(parseImageUrl).filter(Boolean);
  const displayImages = images.length >= 3 ? images.slice(0, 3) : [...images, ...Array(3 - images.length).fill(images[0] || '')];
  const rating = getRating(product.id);
  const reviewCount = getReviewCount(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link to="/" className="hover:text-gray-800 transition-colors">{product.category.name}</Link>
            <span>›</span>
            <span className="text-gray-400">Audio</span>
            <span>›</span>
            <span className="text-gray-900 font-medium truncate max-w-xs">{product.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-10">
            {/* ── Left: Image Gallery ─────────────────────────────────── */}
            <div className="lg:w-[52%] space-y-3">
              {/* Main image */}
              <div className="relative overflow-hidden rounded-xl bg-gray-100 border border-gray-200" style={{ paddingTop: '75%' }}>
                <img
                  src={displayImages[selectedImage]}
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/600x450/f3f4f6/9ca3af?text=${encodeURIComponent(product.title.slice(0, 20))}`;
                  }}
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3">
                {displayImages.map((img, idx) => (
                  <button
                    key={idx}
                    id={`thumbnail-${idx}`}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                      selectedImage === idx ? 'border-blue-600 ring-2 ring-blue-200' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.title} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/80x80/f3f4f6/9ca3af?text=${idx + 1}`;
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* ── Right: Product Info ──────────────────────────────────── */}
            <div className="lg:flex-1 space-y-5">
              {/* Badge */}
              <span className="inline-block text-xs font-semibold text-blue-600 border border-blue-200 bg-blue-50 px-3 py-1 rounded-full">
                New Arrival
              </span>

              <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">{product.title}</h1>

              <StarRating rating={rating} reviewCount={reviewCount} size="md" />

              <div className="text-3xl font-extrabold text-blue-600">${product.price.toFixed(2)}</div>

              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

              {/* Color picker */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">
                  Color: <span className="font-normal text-gray-500">{COLOR_OPTIONS[selectedColor].name}</span>
                </p>
                <div className="flex gap-3">
                  {COLOR_OPTIONS.map((color, idx) => (
                    <button
                      key={idx}
                      id={`color-option-${idx}`}
                      onClick={() => setSelectedColor(idx)}
                      title={color.name}
                      className={`w-9 h-9 rounded-full transition-all ${
                        selectedColor === idx ? 'ring-2 ring-offset-2 ring-blue-600' : 'hover:ring-2 hover:ring-offset-2 hover:ring-gray-400'
                      } ${color.border ? 'border border-gray-300' : ''}`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3 pt-2">
                <button
                  id="add-to-cart-btn"
                  onClick={handleAddToCart}
                  disabled={isAddingToCart}
                  className={`w-full btn-primary py-3.5 text-sm font-semibold transition-all ${
                    addedFeedback ? 'bg-green-600 hover:bg-green-600' : ''
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  {addedFeedback ? (
                    <><CheckCircle2 className="w-4 h-4" /> Added to Cart!</>
                  ) : isAddingToCart ? (
                    'Adding...'
                  ) : (
                    'Add to Cart'
                  )}
                </button>

                <button
                  id="buy-now-btn"
                  onClick={handleBuyNow}
                  className="w-full btn-secondary py-3.5 text-sm font-semibold"
                >
                  Buy Now
                </button>
              </div>

              {/* Shipping note */}
              <div className="flex items-center gap-2 text-sm text-gray-500 pt-1">
                <Truck className="w-4 h-4 text-gray-400 shrink-0" />
                Free 2-day shipping on all orders
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}