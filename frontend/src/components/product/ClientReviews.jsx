import { PDP_REVIEWS } from '../../data/products';

export default function ClientReviews({ rating = '4.9' }) {
  return (
    <section id="reviews" className="bg-surface-container border-y border-outline py-10 md:py-section">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-page-margin flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-outline pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Verified Patrons
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Client Reviews ({rating} ★)
            </h2>
          </div>
          <button
            type="button"
            className="px-6 py-2.5 border border-primary font-label text-label-md uppercase text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
          >
            Write a Review
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PDP_REVIEWS.map((review) => (
            <article
              key={review.author}
              className="bg-surface border border-outline p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">{review.author}</span>
                <span className="font-mono text-mono-sm text-on-surface">{review.rating}</span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {review.quote}
              </p>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {review.meta}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
