import { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import ProductCard from '../common/ProductCard';

const TABS = [
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'best-sellers', label: 'Best Sellers' },
  { id: 'trending', label: 'Trending' },
  { id: 'luxury', label: 'Luxury' },
];

export default function CuratedArrivals() {
  const [activeTab, setActiveTab] = useState('new-arrivals');
  const { products, searchQuery } = useStore();

  const filteredProducts = products.filter((product) => {
    const matchesTab = activeTab === 'new-arrivals' || product.tabs.includes(activeTab);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q);
    return matchesTab && matchesQuery;
  });

  return (
    <section
      id="new-arrivals"
      className="bg-surface md:bg-surface-container md:border-y border-outline py-4 md:py-section"
    >
      <div className="max-w-[1400px] mx-auto px-4 lg:px-page-margin">
        {/* Mobile Heading */}
        <div className="flex md:hidden items-baseline justify-between border-b border-outline pb-2 mb-4">
          <h2 className="font-headline text-headline-lg-mobile text-on-surface">New Arrivals</h2>
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            {filteredProducts.length} Pieces
          </span>
        </div>

        {/* Desktop Heading + Tabs */}
        <div className="hidden md:flex flex-wrap items-end justify-between gap-6 pb-8">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Season 2026
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Curated Arrivals &amp; Icons
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-outline">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 border-b-2 font-label text-label-md uppercase transition-colors duration-state-change ${
                    isActive
                      ? 'border-primary text-on-surface'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-12 text-center border border-outline bg-surface">
            <p className="font-body text-body-md text-on-surface-variant">
              No pieces matched &ldquo;{searchQuery}&rdquo;. Try clearing your search.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-gutter-lg items-stretch">
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
