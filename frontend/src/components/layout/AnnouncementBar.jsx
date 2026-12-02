export default function AnnouncementBar() {
  return (
    <div className="bg-primary text-on-primary py-2 lg:py-2.5 px-4 lg:px-page-margin border-b border-charcoal">
      <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2 text-center sm:text-left">
        <p className="font-label text-label-sm uppercase text-on-primary">
          <span className="sm:hidden">Free Express Delivery Above ₹9,999 · UPI &amp; COD</span>
          <span className="hidden sm:inline">
            Complimentary Express Delivery Across India Above ₹9,999
          </span>
        </p>
        <p className="hidden sm:block font-label text-label-sm uppercase text-champagne-gold">
          UPI · Cards · NetBanking · Cash on Delivery
        </p>
      </div>
    </div>
  );
}
