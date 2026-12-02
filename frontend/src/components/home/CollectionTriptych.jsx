import { COLLECTIONS } from '../../data/products';

export default function CollectionTriptych() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 lg:px-page-margin py-10 md:py-section">
      {/* Mobile Header */}
      <div className="flex items-baseline justify-between md:hidden pb-4">
        <h2 className="font-headline text-headline-lg-mobile text-on-surface">Collections</h2>
        <a
          href="#new-arrivals"
          className="font-label text-label-sm uppercase text-on-surface-variant"
        >
          View All
        </a>
      </div>

      {/* Desktop Header */}
      <div className="hidden md:flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-outline">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Curated Departments
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">Shop by Collection</h2>
        </div>
        <p className="font-body text-body-md text-on-surface-variant">
          Crafted for every generation
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-3 gap-2.5 md:gap-gutter-lg items-stretch md:pt-8">
        {COLLECTIONS.map((col) => (
          <a
            key={col.id}
            id={col.id}
            href="#new-arrivals"
            className="group bg-surface-container border border-outline flex flex-col h-full transition-colors duration-state-change hover:border-primary"
          >
            <div className="aspect-[3/4] overflow-hidden bg-surface-container-high">
              <img
                src={col.image}
                alt={col.alt}
                className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
              />
            </div>
            {/* Mobile compact label */}
            <span className="md:hidden p-2 text-center font-label text-label-sm uppercase text-on-surface">
              {col.mobileTitle}
            </span>
            {/* Desktop detailed card footer */}
            <div className="hidden md:flex p-6 items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-md text-on-surface">{col.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">{col.subtitle}</p>
              </div>
              <span className="material-symbols-outlined text-on-surface text-[22px]">
                arrow_forward
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
