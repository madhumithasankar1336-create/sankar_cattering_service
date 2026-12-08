import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import type { Language } from '../types/catering';
import type { TranslationDict } from '../data/translations';
import { GALLERY_PHOTOS } from '../data/menuData';
import { VelDivider } from './CulturalMotifs';

interface GallerySectionProps {
  language: Language;
  t: TranslationDict;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ language, t }) => {
  const [filter, setFilter] = useState<'all' | 'meals' | 'specials' | 'events'>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visiblePhotos = GALLERY_PHOTOS.filter((photo) =>
    filter === 'all' ? true : photo.category === filter
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, visiblePhotos.length]);

  const filterOptions: { id: 'all' | 'meals' | 'specials' | 'events'; label: string }[] = [
    { id: 'all', label: t.gallery.filters.all },
    { id: 'meals', label: t.gallery.filters.meals },
    { id: 'specials', label: t.gallery.filters.specials },
    { id: 'events', label: t.gallery.filters.events },
  ];

  const activePhoto = lightboxIdx !== null ? visiblePhotos[lightboxIdx] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FAF6ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#8C1D2C]">
            {t.gallery.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C060B]">
            {t.gallery.title}
          </h2>
          <VelDivider />
          <p className="text-sm sm:text-base text-[#5C433C] leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex justify-center">
          <div
            role="group"
            aria-label="Gallery Category Filter"
            className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-xl bg-[#F2E9D5] border border-[#C6922C]/25"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setFilter(opt.id);
                    setLightboxIdx(null);
                  }}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C] ${
                    active
                      ? 'bg-[#4A0E17] text-[#FDFBF5]'
                      : 'text-[#4A0E17] hover:bg-[#FAF6ED]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photo Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visiblePhotos.map((photo, index) => {
            const title = language === 'ta' ? photo.titleTa : photo.titleEn;
            const cat = language === 'ta' ? photo.categoryLabelTa : photo.categoryLabelEn;
            const caption = language === 'ta' ? photo.captionTa : photo.captionEn;

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(index)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#2C060B] border border-[#C6922C]/25 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C]"
              >
                <img
                  src={photo.image}
                  alt={title}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: photo.objectPosition || 'center center' }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div
                  className="absolute inset-0 flex flex-col justify-between p-4"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(30, 5, 8, 0.88) 0%, rgba(30, 5, 8, 0.28) 45%, transparent 100%)',
                  }}
                >
                  <div className="flex justify-end">
                    <span className="w-8 h-8 rounded-full bg-[#2C060B]/70 border border-[#DFB350]/40 flex items-center justify-center text-[#F3E2B3] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium text-[#DFB350]">{cat}</p>
                    <h3 className="font-display text-lg font-bold text-[#FDFBF5] leading-snug">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs text-[#F2E9D5]/85 line-clamp-2">
                      {caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'ta' ? activePhoto.titleTa : activePhoto.titleEn}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#2C060B] border border-[#C6922C]/40 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={t.gallery.closeLightbox}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-black">
              <img
                src={activePhoto.image}
                alt={language === 'ta' ? activePhoto.titleTa : activePhoto.titleEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    aria-label={t.gallery.prevPhoto}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length)
                    }
                    aria-label={t.gallery.nextPhoto}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-[#DFB350]">
                  {language === 'ta'
                    ? activePhoto.categoryLabelTa
                    : activePhoto.categoryLabelEn}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#FDFBF5]">
                  {language === 'ta' ? activePhoto.titleTa : activePhoto.titleEn}
                </h3>
                <p className="text-sm text-[#F2E9D5]/85 mt-1">
                  {language === 'ta' ? activePhoto.captionTa : activePhoto.captionEn}
                </p>
              </div>
              <span className="text-xs text-[#DFB350] tabular-nums shrink-0">
                {lightboxIdx + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
