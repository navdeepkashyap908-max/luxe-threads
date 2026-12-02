import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const [addedFeedback, setAddedFeedback] = useState(false);

  const wishlisted = isWishlisted(product.slug);

  const handleAddToBag = () => {
    addToBag(1, { productSlug: product.slug });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  };

  const badgeStyles =
    product.badgeVariant === 'accent'
      ? 'bg-accent text-on-accent'
      : 'bg-primary text-on-primary';

  return (
    <article className="group bg-surface border border-outline flex flex-col h-full">
      <div className="relative aspect-[3/4] bg-surface-container-high overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
          />
        </Link>
        {product.badge && (
          <span
            className={`absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 font-label text-label-sm uppercase ${badgeStyles}`}
          >
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label="Save to Wishlist"
          className="hidden sm:flex absolute top-3 right-3 w-9 h-9 bg-surface text-on-surface border border-outline rounded-full items-center justify-center hover:border-primary transition-colors duration-state-change"
        >
          <span
            className={`material-symbols-outlined text-[18px] ${
              wishlisted ? 'icon-filled text-accent' : ''
            }`}
          >
            favorite
          </span>
        </button>
      </div>

      <div className="p-3 sm:p-4 flex flex-col gap-1 sm:gap-2 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            <span className="sm:hidden">{product.mobileCategory}</span>
            <span className="hidden sm:inline">{product.category}</span>
          </span>
          <div className="hidden sm:flex items-center gap-1">
            <span className="material-symbols-outlined icon-filled text-accent text-[14px]">
              star
            </span>
            <span className="font-mono text-mono-sm text-on-surface tabular-nums">
              {product.rating}
            </span>
          </div>
        </div>

        <Link to={`/product/${product.slug}`} className="hover:text-on-surface-variant">
          <h3 className="font-headline text-body-md sm:text-title-lg text-on-surface font-semibold sm:font-normal">
            <span className="sm:hidden">{product.mobileName}</span>
            <span className="hidden sm:inline">{product.name}</span>
          </h3>
        </Link>

        <div className="hidden sm:flex items-center gap-1.5 pt-1">
          {product.colors.map((color) => (
            <span
              key={color.name}
              className={`w-3.5 h-3.5 rounded-full border border-outline-strong ${color.swatchClass}`}
              title={color.name}
            />
          ))}
          <span className="font-body text-body-sm text-on-surface-variant pl-1">
            {product.sizesSummary}
          </span>
        </div>

        <div className="flex items-baseline gap-1.5 sm:gap-2.5 mt-auto pt-1 sm:pt-2">
          <span className="font-title text-body-md sm:text-title-md text-on-surface font-semibold tabular-nums">
            {product.price}
          </span>
          {product.originalPrice && (
            <span className="font-body text-body-sm text-on-surface-variant line-through tabular-nums">
              {product.originalPrice}
            </span>
          )}
          {product.discount && (
            <span className="hidden sm:inline font-label text-label-sm text-on-surface-variant">
              {product.discount}
            </span>
          )}
        </div>
      </div>

      <footer className="hidden sm:flex px-4 pb-4 pt-2 border-t border-outline items-center gap-2">
        <button
          type="button"
          onClick={handleAddToBag}
          className="flex-1 py-2.5 bg-primary text-on-primary font-label text-label-md uppercase hover:bg-charcoal transition-colors duration-state-change"
        >
          <span>{addedFeedback ? 'Added to Bag' : 'Add to Bag'}</span>
        </button>
        <Link
          to={`/product/${product.slug}`}
          aria-label="Quick View"
          className="px-3 py-2.5 border border-outline text-on-surface hover:border-primary transition-colors duration-state-change flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-[18px]">visibility</span>
        </Link>
      </footer>
    </article>
  );
}
