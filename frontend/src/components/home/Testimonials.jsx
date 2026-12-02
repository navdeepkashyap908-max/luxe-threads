import { TESTIMONIALS } from '../../data/products';

export default function Testimonials() {
  return (
    <section className="bg-primary text-on-primary py-10 md:py-section">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-page-margin flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md uppercase text-champagne-gold">
            Client Voices
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
            Trusted Across India
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.author}
              className="border border-charcoal p-6 flex flex-col justify-between gap-4 bg-deep-black"
            >
              <p className="font-body text-body-md text-warm-ivory text-pretty">{item.quote}</p>
              <div className="pt-2 border-t border-charcoal flex items-center justify-between">
                <span className="font-title text-title-md text-on-primary">{item.author}</span>
                <span className="font-label text-label-sm uppercase text-champagne-gold">
                  {item.city}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
