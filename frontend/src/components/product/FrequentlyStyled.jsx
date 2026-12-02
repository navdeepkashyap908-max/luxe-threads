import { Link } from 'react-router-dom';
import { FREQUENTLY_STYLED } from '../../data/products';

export default function FrequentlyStyled() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 lg:px-page-margin py-10 md:py-section">
      <div className="flex items-end justify-between gap-4 pb-6 border-b border-outline">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Complete the Look
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Frequently Styled Together
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-gutter-lg pt-8 items-stretch">
        {FREQUENTLY_STYLED.map((item) => (
          <Link
            key={item.name}
            to={`/product/${item.slug}`}
            className="group bg-surface border border-outline flex flex-col h-full hover:border-primary transition-colors duration-state-change"
          >
            <div className="aspect-[3/4] bg-surface-container-high overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
              />
            </div>
            <div className="p-3 sm:p-4 flex flex-col gap-1 flex-1">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {item.category}
              </span>
              <h3 className="font-headline text-body-md sm:text-title-lg text-on-surface font-semibold sm:font-normal">
                {item.name}
              </h3>
              <span className="font-title text-body-md sm:text-title-md text-on-surface tabular-nums mt-auto pt-2 font-semibold sm:font-normal">
                {item.price}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
