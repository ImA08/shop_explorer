import { Link } from 'react-router-dom';
import type { Product } from '../types';
import StarRating from './StarRating';

interface ProductCardProps {
  product: Product;
  index?: number;
}

// Deterministic helpers based on product id
const getBadge = (id: number): 'Bestseller' | 'New' | null => {
  if (id % 7 === 0) return 'Bestseller';
  if (id % 5 === 0) return 'New';
  return null;
};

const getRating = (id: number) => {
  const ratings = [4.9, 4.7, 5.0, 4.8, 4.6, 4.5, 4.3];
  return ratings[id % ratings.length];
};

const getReviewCount = (id: number) => {
  const counts = [328, 85, 42, 215, 64, 312, 128, 94];
  return counts[id % counts.length];
};

function parseImageUrl(raw: string): string {
  try {
    // Handle JSON-encoded arrays like ["url"] or ['url']
    const cleaned = raw.replace(/'/g, '"');
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) return parsed[0];
  } catch {}
  return raw.replace(/[\[\]"']/g, '');
}

export default function ProductCard({ product }: ProductCardProps) {
  const badge = getBadge(product.id);
  const rating = getRating(product.id);
  const reviewCount = getReviewCount(product.id);
  const imageUrl = parseImageUrl(product.images[0] || '');

  return (
    <div className="card group flex flex-col">
      {/* Image container */}
      <div className="relative overflow-hidden bg-gray-50" style={{ paddingTop: '75%' }}>
        {badge && (
          <span
            className={`absolute top-2 left-2 z-10 badge text-white ${
              badge === 'Bestseller' ? 'bg-gray-800' : 'bg-blue-600'
            }`}
          >
            {badge}
          </span>
        )}
        <img
          src={imageUrl}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/400x300/f3f4f6/9ca3af?text=${encodeURIComponent(product.title.slice(0, 15))}`;
          }}
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <StarRating rating={rating} reviewCount={reviewCount} />
        <h3 className="mt-2 text-sm font-bold text-gray-900 leading-snug line-clamp-2">
          {product.title}
        </h3>
        <p className="mt-1 text-xs text-gray-500 line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Price + CTA */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </span>
          <Link
            to={`/product/${product.id}`}
            id={`view-product-${product.id}`}
            className="text-xs font-semibold text-gray-600 hover:text-blue-600 border border-gray-300 hover:border-blue-600 px-3 py-1.5 rounded-lg transition-all"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
