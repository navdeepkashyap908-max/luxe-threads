import AnnouncementBar from '../components/layout/AnnouncementBar';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroBanner from '../components/home/HeroBanner';
import CollectionTriptych from '../components/home/CollectionTriptych';
import CuratedArrivals from '../components/home/CuratedArrivals';
import AtelierStory from '../components/home/AtelierStory';
import Testimonials from '../components/home/Testimonials';
import LookbookNewsletter from '../components/home/LookbookNewsletter';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AnnouncementBar />
      <Header showMobileSearch />
      <main id="top" className="flex-1 flex flex-col">
        <HeroBanner />
        <CollectionTriptych />
        <CuratedArrivals />
        <AtelierStory />
        <Testimonials />
        <LookbookNewsletter />
      </main>
      <Footer />
    </div>
  );
}
