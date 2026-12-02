import { useEffect, useState } from 'react';

export default function ProductGallery({ images, badge, title }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setSelectedIndex(0);
    setZoomed(false);
  }, [images]);

  const activeImage = images[selectedIndex] || images[0];

  return (
    <div className="lg:col-span-7 flex flex-col md:grid md:grid-cols-12 gap-2.5 md:gap-gutter-md">
      {/* Desktop Vertical Thumbnails */}
      <div className="hidden md:flex md:col-span-2 flex-col gap-3">
        {images.map((img, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={img.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`aspect-[3/4] bg-surface-container overflow-hidden ${
                isSelected ? 'border-2 border-primary' : 'border border-outline hover:border-primary'
              }`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </button>
          );
        })}
      </div>

      {/* Main Image */}
      <div className="md:col-span-10 relative aspect-[3/4] bg-surface-container border-b md:border border-outline overflow-hidden group">
        <img
          src={activeImage.src}
          alt={title}
          onClick={() => setZoomed((prev) => !prev)}
          className={`w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom cursor-zoom-in ${
            zoomed ? 'scale-125' : 'group-hover:scale-110'
          }`}
        />
        {badge && (
          <span className="absolute top-3 left-3 md:top-4 md:left-4 px-2.5 py-1 md:px-3 bg-accent text-on-accent font-label text-label-sm uppercase">
            {badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => setZoomed((prev) => !prev)}
          aria-label="Toggle Image Zoom"
          className="hidden md:flex absolute bottom-4 right-4 px-3 py-2 bg-surface text-on-surface border border-outline font-label text-label-sm uppercase items-center gap-1.5 hover:border-primary"
        >
          <span className="material-symbols-outlined text-[16px]">
            {zoomed ? 'zoom_out' : 'zoom_in'}
          </span>
          <span>{zoomed ? 'Reset' : 'Zoom'}</span>
        </button>
      </div>

      {/* Mobile Horizontal Thumbnails */}
      {images.length > 1 && (
        <div className="px-4 md:hidden grid grid-cols-3 gap-2">
          {images.map((img, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`aspect-[3/4] overflow-hidden ${
                  isSelected ? 'border-2 border-primary' : 'border border-outline'
                }`}
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
