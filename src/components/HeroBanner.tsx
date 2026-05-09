interface HeroBannerProps {
  activeCategory?: string | null;
}

const HERO_CONTENT: Record<string, { tag: string; title: string; subtitle: string; cta: string }> = {
  Electronics: {
    tag: 'NEW ARRIVALS',
    title: 'Elevate Your Tech\nEcosystem.',
    subtitle: 'Discover top-tier performance blended with minimalist design. Our latest collection is engineered for the modern professional.',
    cta: 'Explore Collection',
  },
  Fashion: {
    tag: 'TRENDING NOW',
    title: 'Style Meets\nSubstance.',
    subtitle: 'Curated fashion from the world\'s most sought-after designers. Dress with intention.',
    cta: 'Shop Fashion',
  },
  Home: {
    tag: 'HOME ESSENTIALS',
    title: 'Craft Your\nIdeal Space.',
    subtitle: 'Transform every room with thoughtfully designed furniture and decor for modern living.',
    cta: 'Explore Home',
  },
  Beauty: {
    tag: 'GLOW UP',
    title: 'Beauty That\nFeels Effortless.',
    subtitle: 'Premium skincare and beauty products for your daily ritual. Look and feel your best.',
    cta: 'Shop Beauty',
  },
};

const DEFAULT_HERO = HERO_CONTENT['Electronics'];

export default function HeroBanner({ activeCategory }: HeroBannerProps) {
  const content = (activeCategory && HERO_CONTENT[activeCategory]) || DEFAULT_HERO;

  // Background gradient based on category
  const bgGradient = activeCategory === 'Fashion'
    ? 'from-rose-50 to-pink-100'
    : activeCategory === 'Home'
    ? 'from-emerald-50 to-teal-100'
    : activeCategory === 'Beauty'
    ? 'from-purple-50 to-fuchsia-100'
    : 'from-gray-50 to-slate-200';

  return (
    <div className={`relative w-full bg-gradient-to-r ${bgGradient} overflow-hidden`} style={{ minHeight: 220 }}>
      {/* Decorative blob */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none">
        <div className="absolute right-8 top-4 w-64 h-64 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute right-24 bottom-0 w-48 h-48 rounded-full bg-slate-300/60 blur-2xl" />
      </div>

      {/* Decorative circle image placeholder */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center">
        <div className="w-44 h-44 rounded-full bg-white/30 backdrop-blur-sm border border-white/40 flex items-center justify-center shadow-xl">
          <div className="w-32 h-32 rounded-full bg-white/50 flex items-center justify-center text-5xl">
            {activeCategory === 'Fashion' ? '👗' : activeCategory === 'Home' ? '🏠' : activeCategory === 'Beauty' ? '✨' : '🎧'}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 relative z-10">
        <span className="text-xs font-semibold tracking-widest text-blue-600 uppercase">{content.tag}</span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-3 leading-tight whitespace-pre-line">
          {content.title}
        </h1>
        <p className="text-sm text-gray-600 max-w-sm leading-relaxed mb-6">{content.subtitle}</p>
        <button className="btn-primary text-sm px-5 py-2.5 inline-flex">
          {content.cta}
        </button>
      </div>
    </div>
  );
}
