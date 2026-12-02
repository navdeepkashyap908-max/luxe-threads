import { ATELIER_STORY_IMAGE } from '../../data/products';

export default function AtelierStory() {
  return (
    <section id="atelier" className="max-w-[1400px] mx-auto px-4 lg:px-page-margin py-10 md:py-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center bg-surface-container border border-outline">
        <div className="lg:col-span-7 h-[320px] lg:h-[460px] overflow-hidden bg-deep-black">
          <img
            src={ATELIER_STORY_IMAGE}
            alt="Master artisan draping silk at the LUXE THREADS Atelier"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 p-6 lg:p-10 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            The Atelier Story
          </span>
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
            Indian Handloom Meets Architectural Tailoring
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Every LUXE THREADS garment is cut in small numbered runs using ethically sourced
            Varanasi mulberry silk, Giza cotton, and fine merino wool. Designed in Mumbai for
            wardrobes that outlast seasons.
          </p>
          <div className="pt-2">
            <a
              href="#new-arrivals"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-on-primary border border-primary rounded-none font-label text-label-lg uppercase hover:bg-charcoal transition-colors duration-state-change"
            >
              <span>Explore Atelier</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
