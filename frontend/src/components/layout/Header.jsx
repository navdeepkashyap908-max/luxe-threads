import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { TRENDING_SEARCHES } from '../../data/products';

export default function Header({ showMobileSearch = false, isProductPage = false }) {
  const { bagCount, wishlistCount, searchQuery, setSearchQuery, user, setAccountOpen } = useStore();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isWomenActive = isProductPage || location.hash === '#women';

  const handleNavClick = (hash) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSuggestionSelect = (term) => {
    setSearchQuery(term);
    setShowSuggestions(false);
    if (location.pathname !== '/') {
      navigate('/#new-arrivals');
    } else {
      const el = document.querySelector('#new-arrivals');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface border-b border-outline">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-page-margin py-3 lg:py-4 flex items-center justify-between gap-3 lg:gap-6">
          {/* Mobile Left Action: Back on PDP or Menu on Home */}
          <div className="lg:hidden">
            {isProductPage ? (
              <Link
                to="/"
                aria-label="Back to Storefront"
                className="inline-flex items-center justify-center w-10 h-10 bg-surface text-on-surface border border-outline rounded-full hover:border-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Open Menu"
                aria-expanded={mobileMenuOpen}
                className="inline-flex items-center justify-center w-10 h-10 bg-surface text-on-surface border border-outline rounded-full hover:border-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {mobileMenuOpen ? 'close' : 'menu'}
                </span>
              </button>
            )}
          </div>

          {/* Brand Logo */}
          <Link to="/" className="flex flex-col items-center lg:items-start shrink-0">
            <span className="font-display text-headline-sm lg:text-headline-md text-on-surface tracking-widest uppercase">
              LUXE THREADS
            </span>
            <span className="hidden lg:block font-label text-label-sm text-on-surface-variant uppercase tracking-widest">
              Wear Elegance. Live Luxury.
            </span>
          </Link>

          {/* Primary Navigation (Desktop) */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            <button
              type="button"
              onClick={() => handleNavClick('#men')}
              className="font-label text-label-lg uppercase text-on-surface hover:text-on-surface-variant transition-colors duration-state-change"
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#women')}
              className={`font-label text-label-lg uppercase text-on-surface transition-colors duration-state-change ${
                isWomenActive
                  ? 'border-b border-primary pb-0.5'
                  : 'hover:text-on-surface-variant'
              }`}
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#kids')}
              className="font-label text-label-lg uppercase text-on-surface hover:text-on-surface-variant transition-colors duration-state-change"
            >
              Kids
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#new-arrivals')}
              className="font-label text-label-lg uppercase text-on-surface hover:text-on-surface-variant transition-colors duration-state-change"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#atelier')}
              className="font-label text-label-lg uppercase text-on-surface hover:text-on-surface-variant transition-colors duration-state-change"
            >
              Atelier
            </button>
          </nav>

          {/* Search + Utility Icons */}
          <div className="flex items-center gap-2 lg:gap-3">
            <div className="relative hidden md:block w-64">
              <span
                aria-hidden="true"
                className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                placeholder="Search silk, bandhgala, kurtis..."
                aria-label="Search products"
                className="w-full pl-9 pr-3 py-2 bg-surface-container border border-outline rounded-none font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-0"
              />
              {showSuggestions && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-surface border border-outline-strong z-50 p-3 shadow-[0_12px_32px_rgba(17,17,17,0.08)]">
                  <p className="font-label text-label-sm uppercase text-on-surface-variant pb-2">
                    Trending Searches
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {TRENDING_SEARCHES.map((term) => (
                      <li key={term}>
                        <button
                          type="button"
                          onMouseDown={() => handleSuggestionSelect(term)}
                          className="w-full text-left font-body text-body-sm text-on-surface hover:text-on-surface-variant py-1"
                        >
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Account"
              title={user ? `Signed in as ${user.name}` : 'Sign in'}
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 bg-surface text-on-surface border border-outline rounded-full hover:border-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]">person</span>
            </button>

            <button
              type="button"
              aria-label="Wishlist"
              className="relative inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 bg-surface text-on-surface border border-outline rounded-full hover:border-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px] lg:text-[20px]">favorite</span>
              <span
                className="hidden lg:inline-flex absolute -top-1 -right-1 items-center justify-center min-w-4 h-4 px-1 bg-accent text-on-accent rounded-full font-mono text-label-sm tabular-nums"
                aria-hidden="true"
              >
                {wishlistCount}
              </span>
            </button>

            <button
              type="button"
              aria-label="Shopping Bag"
              className="relative inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 bg-primary text-on-primary border border-primary rounded-full hover:bg-charcoal transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px] lg:text-[20px]">
                shopping_bag
              </span>
              <span
                className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-4 h-4 px-1 bg-accent text-on-accent rounded-full font-mono text-label-sm tabular-nums"
                aria-hidden="true"
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-outline bg-surface px-4 py-4 flex flex-col gap-3"
          >
            <button
              type="button"
              onClick={() => handleNavClick('#men')}
              className="text-left font-label text-label-lg uppercase text-on-surface py-1"
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#women')}
              className="text-left font-label text-label-lg uppercase text-on-surface py-1"
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#kids')}
              className="text-left font-label text-label-lg uppercase text-on-surface py-1"
            >
              Kids
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#new-arrivals')}
              className="text-left font-label text-label-lg uppercase text-on-surface py-1"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#atelier')}
              className="text-left font-label text-label-lg uppercase text-on-surface py-1"
            >
              Atelier
            </button>
          </nav>
        )}
      </header>

      {/* Mobile Search Bar (shown on Home below header) */}
      {showMobileSearch && (
        <div className="md:hidden px-4 py-2.5 bg-surface-container border-b border-outline">
          <div className="relative">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search silk, bandhgala, kurtis..."
              aria-label="Search products"
              className="w-full pl-9 pr-3 py-2 bg-surface border border-outline rounded-none font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-0"
            />
          </div>
        </div>
      )}
    </>
  );
}
