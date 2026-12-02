import { useState } from 'react';
import { MEN_COLLECTION_IMAGE, WOMEN_COLLECTION_IMAGE } from '../../data/products';
import { apiFetch } from '../../api/client';

export default function LookbookNewsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await apiFetch('/newsletter', { method: 'POST', body: { email: email.trim() } });
    } catch {
      // Allow graceful confirmation if backend/MongoDB is offline
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="max-w-[1400px] mx-auto px-4 lg:px-page-margin py-10 md:py-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Lookbook */}
        <div className="hidden md:flex lg:col-span-6 flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              @luxethreads.in
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">Seen in LUXE THREADS</h2>
          </div>
          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="aspect-[3/4] overflow-hidden border border-outline bg-surface-container">
              <img
                src={WOMEN_COLLECTION_IMAGE}
                alt="Lookbook 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden border border-outline bg-surface-container">
              <img
                src={MEN_COLLECTION_IMAGE}
                alt="Lookbook 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="lg:col-span-6 bg-surface-container border border-outline p-5 md:p-6 lg:p-12 flex flex-col gap-3 md:gap-5">
          <span className="font-label text-label-sm md:text-label-md uppercase text-on-surface-variant">
            Private Client List
          </span>
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
            <span className="md:hidden">₹1,500 Welcome Privilege</span>
            <span className="hidden md:inline">Receive Early Access to Limited Capsules</span>
          </h2>
          <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
            <span className="md:hidden">Early access to seasonal capsules &amp; lookbooks.</span>
            <span className="hidden md:inline">
              Subscribe for private trunk show invitations, seasonal lookbooks, and ₹1,500 welcome
              privilege on your first order.
            </span>
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 md:gap-3 pt-1 md:pt-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="flex-1 px-3.5 md:px-4 py-2.5 md:py-3.5 bg-surface border border-outline-strong rounded-none font-body text-body-sm md:text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-0"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center px-8 py-3 md:py-3.5 bg-primary text-on-primary border border-primary rounded-none font-label text-label-md md:text-label-lg uppercase hover:bg-charcoal transition-colors duration-state-change"
            >
              <span>Subscribe</span>
            </button>
          </form>
          {subscribed && (
            <p className="font-body text-body-sm text-success">
              Welcome to the LUXE THREADS Private Client List.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
