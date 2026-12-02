import { useEffect, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { apiFetch } from '../../api/client';

export default function ProductInfo({ product }) {
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Deep Black');
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.find((s) => !s.unavailable)?.label || product.sizes[0]?.label
  );
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [pinCode, setPinCode] = useState('400001');
  const [pinResult, setPinResult] = useState({
    valid: true,
    message: 'Express Delivery to 400001 by Thursday, 4 Dec · Free Shipping & COD Available',
  });

  useEffect(() => {
    setSelectedColor(product.colors[0]?.name || 'Deep Black');
    setSelectedSize(product.sizes.find((s) => !s.unavailable)?.label || product.sizes[0]?.label);
    setQty(1);
    setShowSizeChart(false);
  }, [product]);

  const currentSizeObj = product.sizes.find((s) => s.label === selectedSize);
  const isUnavailable = Boolean(currentSizeObj?.unavailable);
  const wishlisted = isWishlisted(product.slug);

  const handleAddToBag = () => {
    if (isUnavailable) return;
    addToBag(qty, {
      productSlug: product.slug,
      color: selectedColor,
      size: selectedSize,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  };

  const handlePinCheck = async (e) => {
    e.preventDefault();
    const trimmed = pinCode.trim();
    if (!/^[1-9][0-9]{5}$/.test(trimmed)) {
      setPinResult({
        valid: false,
        message: 'Please enter a valid 6-digit Indian PIN code.',
      });
      return;
    }
    try {
      const data = await apiFetch(`/delivery/check?pincode=${encodeURIComponent(trimmed)}`);
      setPinResult({ valid: Boolean(data.serviceable), message: data.message });
    } catch {
      setPinResult({
        valid: true,
        message: `Express Delivery to ${trimmed} by Thursday, 4 Dec · Free Shipping & COD Available`,
      });
    }
  };

  return (
    <div className="lg:col-span-5 px-4 lg:px-0 flex flex-col gap-6">
      {/* Title, SKU & Pricing */}
      <div className="flex flex-col gap-2 border-b border-outline pb-5">
        <div className="flex items-center justify-between gap-4">
          <span className="font-label text-label-sm md:text-label-md uppercase text-on-surface-variant">
            SKU: {product.sku}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined icon-filled text-accent text-[16px]">
              star
            </span>
            <span className="font-mono text-mono-sm md:text-mono-md text-on-surface tabular-nums">
              {product.pdpRating || product.rating}
            </span>
            <a href="#reviews" className="font-body text-body-sm text-on-surface-variant underline">
              ({product.reviewCount} Reviews)
            </a>
          </div>
        </div>

        <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
          {product.fullTitle || product.name}
        </h1>

        <div className="flex items-baseline gap-3 pt-1">
          <span className="font-title text-headline-sm md:text-headline-md text-on-surface tabular-nums font-semibold md:font-normal">
            {product.price}
          </span>
          {product.originalPrice && (
            <span className="font-body text-body-md md:text-body-lg text-on-surface-variant line-through tabular-nums">
              {product.originalPrice}
            </span>
          )}
          {product.discount && (
            <span className="px-2 py-0.5 bg-surface-container border border-outline font-label text-label-sm uppercase text-on-surface">
              {product.discount}
            </span>
          )}
        </div>
        <p className="font-body text-body-sm text-on-surface-variant">
          Inclusive of all taxes (12% GST included)
        </p>
      </div>

      {/* Colour Selector */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-md uppercase text-on-surface">
            Colour: <strong className="font-semibold">{selectedColor}</strong>
          </span>
        </div>
        <div className="flex items-center gap-3">
          {product.colors.map((color) => {
            const active = selectedColor === color.name;
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColor(color.name)}
                aria-label={color.name}
                className={`w-8 h-8 md:w-9 md:h-9 rounded-full ${color.swatchClass} ${
                  active
                    ? 'border-2 border-primary ring-2 ring-offset-2 ring-primary'
                    : 'border border-outline-strong'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Size Selector + Size Chart */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-md uppercase text-on-surface">
            Select Size (India / UK)
          </span>
          <button
            type="button"
            onClick={() => setShowSizeChart((prev) => !prev)}
            className="font-label text-label-sm uppercase text-on-surface underline hover:text-on-surface-variant"
          >
            Size Chart
          </button>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {product.sizes.map((size) => {
            const active = selectedSize === size.label;
            return (
              <button
                key={size.label}
                type="button"
                onClick={() => setSelectedSize(size.label)}
                className={`py-2.5 md:py-3 border font-mono text-mono-sm md:text-mono-md transition-colors duration-state-change ${
                  active
                    ? 'border-primary bg-primary text-on-primary'
                    : size.unavailable
                      ? 'border-outline bg-surface-container text-on-surface-variant line-through'
                      : 'border-outline bg-surface text-on-surface hover:border-primary'
                }`}
              >
                {size.label}
              </button>
            );
          })}
        </div>

        <p className={`font-body text-body-sm ${isUnavailable ? 'text-error' : 'text-success'}`}>
          {isUnavailable
            ? `Currently out of stock in ${selectedSize} for ${selectedColor}`
            : 'In Stock — 4 pieces remaining in Mumbai Atelier'}
        </p>
      </div>

      {/* Size Chart Panel */}
      {showSizeChart && (
        <div className="bg-surface-container border border-outline p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md uppercase text-on-surface">
              Atelier Size Guide (Inches)
            </span>
            <button
              type="button"
              onClick={() => setShowSizeChart(false)}
              aria-label="Close Size Chart"
              className="material-symbols-outlined text-[18px]"
            >
              close
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2 font-mono text-mono-sm text-on-surface border-t border-outline pt-2">
            <span>Size</span>
            <span>Bust</span>
            <span>Waist</span>
            <span>Hip</span>
            <span>XS</span>
            <span>32</span>
            <span>26</span>
            <span>35</span>
            <span>S</span>
            <span>34</span>
            <span>28</span>
            <span>37</span>
            <span>M</span>
            <span>36</span>
            <span>30</span>
            <span>39</span>
            <span>L</span>
            <span>38</span>
            <span>32</span>
            <span>41</span>
          </div>
        </div>
      )}

      {/* Quantity & Primary Actions */}
      <div className="flex flex-col gap-3 pt-1">
        <div className="flex items-stretch gap-3">
          <div className="flex items-center border border-outline-strong bg-surface">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="px-3.5 py-3 text-on-surface hover:bg-surface-container font-mono text-mono-md"
            >
              -
            </button>
            <span className="px-4 py-3 font-mono text-mono-md text-on-surface tabular-nums">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(5, q + 1))}
              aria-label="Increase quantity"
              className="px-3.5 py-3 text-on-surface hover:bg-surface-container font-mono text-mono-md"
            >
              +
            </button>
          </div>

          <button
            type="button"
            disabled={isUnavailable}
            onClick={handleAddToBag}
            className="flex-1 inline-flex items-center justify-center px-8 py-3.5 bg-primary text-on-primary border border-primary rounded-none font-label text-label-lg uppercase hover:bg-charcoal transition-colors duration-state-change disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span>{addedFeedback ? 'Added to Bag' : 'Add to Bag'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.slug)}
            aria-label="Save to Wishlist"
            className="px-4 border border-outline-strong bg-surface text-on-surface hover:border-primary flex items-center justify-center"
          >
            <span
              className={`material-symbols-outlined text-[20px] ${
                wishlisted ? 'icon-filled text-accent' : ''
              }`}
            >
              favorite
            </span>
          </button>
        </div>

        <button
          type="button"
          disabled={isUnavailable}
          onClick={handleAddToBag}
          className="w-full py-3.5 bg-accent text-on-accent border border-accent font-label text-label-lg uppercase hover:bg-primary hover:text-on-primary hover:border-primary transition-colors duration-state-change disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span>Buy Now · Express Checkout</span>
        </button>
      </div>

      {/* Indian PIN Code Delivery Checker */}
      <div className="bg-surface-container border border-outline p-4 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-on-surface text-[18px]">
            local_shipping
          </span>
          <span className="font-label text-label-md uppercase text-on-surface">
            Check Delivery &amp; COD Availability
          </span>
        </div>
        <form onSubmit={handlePinCheck} className="flex items-stretch gap-2">
          <input
            type="text"
            maxLength={6}
            inputMode="numeric"
            value={pinCode}
            onChange={(e) => setPinCode(e.target.value)}
            placeholder="Enter 6-digit PIN code"
            aria-label="PIN code"
            className="flex-1 px-3.5 py-2.5 bg-surface border border-outline-strong rounded-none font-mono text-mono-md text-on-surface focus:outline-none focus:border-primary focus:ring-0"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-primary text-on-primary font-label text-label-md uppercase"
          >
            Check
          </button>
        </form>
        <p className={`font-body text-body-sm ${pinResult.valid ? 'text-success' : 'text-error'}`}>
          {pinResult.message}
        </p>
      </div>

      {/* Material, Care & Return Policy Details */}
      <div className="border-t border-outline divide-y divide-outline">
        <details open className="py-4">
          <summary className="flex items-center justify-between cursor-pointer font-label text-label-md uppercase text-on-surface">
            <span>Description &amp; Material</span>
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </summary>
          <p className="pt-3 font-body text-body-md text-on-surface-variant text-pretty">
            {product.description}
          </p>
        </details>
        <details className="py-4">
          <summary className="flex items-center justify-between cursor-pointer font-label text-label-md uppercase text-on-surface">
            <span>Fabric Care &amp; Washing</span>
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </summary>
          <p className="pt-3 font-body text-body-md text-on-surface-variant">{product.care}</p>
        </details>
        <details className="py-4">
          <summary className="flex items-center justify-between cursor-pointer font-label text-label-md uppercase text-on-surface">
            <span>14-Day Returns &amp; Exchanges</span>
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </summary>
          <p className="pt-3 font-body text-body-md text-on-surface-variant">
            Complimentary reverse pickup across 19,000+ Indian PIN codes within 14 days of delivery,
            provided original atelier tags remain intact.
          </p>
        </details>
      </div>
    </div>
  );
}
