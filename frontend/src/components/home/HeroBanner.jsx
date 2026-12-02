import { HERO_IMAGE } from '../../data/products';

export default function HeroBanner() {
  return (
    <section className="relative bg-primary text-on-primary overflow-hidden">
      <div className="relative h-[460px] md:h-auto md:min-h-[540px] lg:h-[640px] w-full">
        <img
          src={HERO_IMAGE}
          alt="LUXE THREADS Autumn Winter Couture Campaign"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-deep-black/75" />
        <div className="absolute inset-0 max-w-[1400px] mx-auto px-5 md:px-4 lg:px-page-margin py-5 md:py-0 flex items-end md:items-center">
          <div className="max-w-xl flex flex-col gap-3 md:gap-5 w-full">
            <span className="font-label text-label-sm md:text-label-lg uppercase text-warm-ivory border-b border-champagne-gold pb-0.5 md:pb-1 self-start">
              <span className="md:hidden">Autumn / Winter Edit</span>
              <span className="hidden md:inline">Autumn / Winter Atelier Edit</span>
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
              <span className="md:hidden">Wear Elegance. Live Luxury.</span>
              <span className="hidden md:inline">Tailored Heritage for the Modern Wardrobe</span>
            </h1>
            <p className="font-body text-body-sm md:text-body-lg text-warm-ivory text-pretty max-w-prose">
              <span className="md:hidden">
                Handloom mulberry silk &amp; architectural tailoring for Men, Women, and Kids.
              </span>
              <span className="hidden md:inline">
                Handloom mulberry silk, breathable organic linen, and sculpted silhouettes crafted
                in India for Men, Women, and Kids.
              </span>
            </p>
            {/* Mobile 3-col CTA grid */}
            <div className="grid grid-cols-3 gap-2 pt-2 md:hidden">
              <a
                href="#men"
                className="py-2.5 bg-surface text-on-surface text-center font-label text-label-sm uppercase"
              >
                Men
              </a>
              <a
                href="#women"
                className="py-2.5 bg-deep-black/60 text-on-primary border border-on-primary text-center font-label text-label-sm uppercase"
              >
                Women
              </a>
              <a
                href="#kids"
                className="py-2.5 bg-deep-black/60 text-on-primary border border-champagne-gold text-center font-label text-label-sm uppercase"
              >
                Kids
              </a>
            </div>
            {/* Desktop CTA row */}
            <div className="hidden md:flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#men"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-surface text-on-surface border border-surface rounded-none font-label text-label-lg uppercase hover:bg-accent hover:text-on-accent hover:border-accent transition-colors duration-state-change"
              >
                <span>Shop Men</span>
              </a>
              <a
                href="#women"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-deep-black/60 text-on-primary border border-on-primary rounded-none font-label text-label-lg uppercase hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
              >
                <span>Shop Women</span>
              </a>
              <a
                href="#kids"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-deep-black/60 text-on-primary border border-champagne-gold rounded-none font-label text-label-lg uppercase hover:bg-champagne-gold hover:text-on-accent transition-colors duration-state-change"
              >
                <span>Shop Kids</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
