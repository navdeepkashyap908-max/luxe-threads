import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import AnnouncementBar from '../components/layout/AnnouncementBar';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ProductGallery from '../components/product/ProductGallery';
import ProductInfo from '../components/product/ProductInfo';
import ClientReviews from '../components/product/ClientReviews';
import FrequentlyStyled from '../components/product/FrequentlyStyled';
import { useStore } from '../context/StoreContext';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { products } = useStore();
  const product = products.find((p) => p.slug === slug) || products[1] || products[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AnnouncementBar />
      <Header isProductPage />

      <main className="flex-1">
        {/* Breadcrumb (Desktop & Tablet) */}
        <div className="hidden md:block max-w-[1400px] mx-auto px-4 lg:px-page-margin pt-6 pb-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-label text-label-sm uppercase text-on-surface-variant"
          >
            <Link to="/" className="hover:text-on-surface">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to={`/#${product.department}`} className="hover:text-on-surface">
              {product.category.split('·')[0].trim()}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface">{product.name}</span>
          </nav>
        </div>

        {/* Product Hero Split */}
        <section className="max-w-[1400px] mx-auto md:px-4 lg:px-page-margin pb-10 md:pb-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-start">
            <ProductGallery
              images={product.gallery}
              badge={product.heroBadge || product.badge}
              title={product.fullTitle || product.name}
            />
            <ProductInfo product={product} />
          </div>
        </section>

        <ClientReviews rating={product.pdpRating || product.rating} />
        <FrequentlyStyled />
      </main>

      <Footer />
    </div>
  );
}
