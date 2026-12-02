import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container border-t border-outline pt-8 md:pt-14 pb-6 md:pb-8">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-page-margin">
        {/* Compact Mobile Footer */}
        <div className="md:hidden text-center flex flex-col gap-2 py-2">
          <span className="font-display text-headline-sm text-on-surface uppercase tracking-widest">
            LUXE THREADS
          </span>
          <p className="font-body text-body-sm text-on-surface-variant">
            Secured by Razorpay · INR (₹) · India
          </p>
        </div>

        {/* Full Desktop Footer */}
        <div className="hidden md:block">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-12 border-b border-outline">
            <div className="md:col-span-4 flex flex-col gap-3">
              <span className="font-display text-headline-md text-on-surface tracking-widest uppercase">
                LUXE THREADS
              </span>
              <p className="font-body text-body-sm text-on-surface-variant max-w-xs">
                Wear Elegance. Live Luxury. India’s destination for modern architectural tailoring
                and heirloom fabrics.
              </p>
            </div>
            <div className="md:col-span-2 flex flex-col gap-2.5">
              <h3 className="font-label text-label-md uppercase text-on-surface">Collections</h3>
              <Link
                to="/#men"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface"
              >
                Men&apos;s Wear
              </Link>
              <Link
                to="/#women"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface"
              >
                Women&apos;s Wear
              </Link>
              <Link
                to="/#kids"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface"
              >
                Kids&apos; Wear
              </Link>
              <Link
                to="/#new-arrivals"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface"
              >
                New Arrivals
              </Link>
            </div>
            <div className="md:col-span-3 flex flex-col gap-2.5">
              <h3 className="font-label text-label-md uppercase text-on-surface">Client Care</h3>
              <a
                href="#track"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface"
              >
                Track Your Order
              </a>
              <a
                href="#returns"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface"
              >
                Returns &amp; Exchanges
              </a>
              <a
                href="#sizing"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface"
              >
                Size Guide
              </a>
              <a
                href="#support"
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface"
              >
                WhatsApp Concierge
              </a>
            </div>
            <div className="md:col-span-3 flex flex-col gap-2.5">
              <h3 className="font-label text-label-md uppercase text-on-surface">
                Flagship Atelier
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Kala Ghoda, Fort, Mumbai 400001
              </p>
              <p className="font-mono text-mono-sm text-on-surface-variant">
                concierge@luxethreads.in
              </p>
              <p className="font-label text-label-sm uppercase text-on-surface pt-1">
                Secured by Razorpay · GST Invoice
              </p>
            </div>
          </div>
          <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-body text-body-sm text-on-surface-variant">
              © 2026 LUXE THREADS India Pvt. Ltd. All rights reserved.
            </p>
            <p className="font-label text-label-sm uppercase text-on-surface-variant">
              INR (₹) · English
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
