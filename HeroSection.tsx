import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, MessageCircle, UtensilsCrossed } from 'lucide-react';
import type { TranslationDict } from '../data/translations';
import { IMAGES } from '../data/menuData';
import { LOGO_URL, buildWhatsAppGeneralUrl } from '../utils/whatsapp';
import { BrassLampAnimated, PeacockFeatherMotif, VelDivider } from './CulturalMotifs';

interface HeroSectionProps {
  t: TranslationDict;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ t }) => {
  return (
    <section id="home" className="relative overflow-hidden bg-[#240509] text-[#FDFBF5]">
      {/* Background Traditional Banana Leaf Feast Photography */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroBanquet}
          alt="Authentic Tamil Nadu traditional banana leaf Virundhu feast with brass lamp"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        {/* Measured Contrast Scrim for >= 4.5:1 Text Readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(36, 5, 9, 0.93) 0%, rgba(44, 6, 11, 0.82) 52%, rgba(20, 40, 26, 0.68) 100%)',
          }}
        />
      </div>

      {/* Subtle Peacock Feather Corner Decor (Desktop) */}
      <div className="hidden lg:block absolute top-6 right-8 opacity-45 pointer-events-none">
        <PeacockFeatherMotif />
      </div>
      <div className="hidden lg:block absolute top-6 left-8 opacity-45 pointer-events-none">
        <PeacockFeatherMotif flip />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full p-0.5 bg-gradient-to-br from-[#DFB350] to-[#9A6B19] shadow-md shrink-0">
                <img
                  src={LOGO_URL}
                  alt="Sankar Catering Service Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover bg-[#4A0E17]"
                />
              </div>
              <p className="text-xs sm:text-sm font-medium tracking-wider text-[#DFB350]">
                {t.hero.locationLine}
              </p>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.08] tracking-tight text-[#FDFBF5]">
                {t.hero.headingMain}
              </h1>
              <p className="font-tamil text-xl sm:text-2xl lg:text-[1.65rem] font-semibold text-[#F3E2B3] leading-snug">
                {t.hero.headingSub}
              </p>
            </div>

            <div className="max-w-xs">
              <VelDivider light className="justify-start!" />
            </div>

            <p className="text-sm sm:text-base lg:text-[1.05rem] text-[#F2E9D5]/90 leading-relaxed max-w-2xl">
              {t.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C6922C] hover:bg-[#DFB350] text-[#240509] font-semibold text-sm transition-colors shadow-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E2B3]"
              >
                <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                <span>{t.hero.exploreMenu}</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#143D28]/90 hover:bg-[#1D4F36] border border-[#DFB350]/45 text-[#FDFBF5] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB350]"
              >
                <MessageCircle className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
                <span>{t.hero.contactWhatsapp}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Front Visual Column — Framed Lord Murugan Portrait + Logo Seal + Animated Kuthuvilakku */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative w-full max-w-[340px]">
              <div className="hidden sm:block absolute -left-10 bottom-10 z-10 pointer-events-none">
                <BrassLampAnimated className="w-11 h-16" />
              </div>
              <div className="hidden sm:block absolute -right-10 bottom-10 z-10 pointer-events-none">
                <BrassLampAnimated className="w-11 h-16" />
              </div>

              <div className="p-2.5 rounded-2xl bg-gradient-to-b from-[#DFB350]/35 via-[#C6922C]/20 to-[#2C060B]/90 border border-[#DFB350]/55 shadow-2xl backdrop-blur-sm">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#1D0407]">
                  <img
                    src={IMAGES.lordMurugan}
                    alt="Lord Murugan sacred temple portrait with Vel and peacock"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-28"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(36, 5, 9, 0.94) 0%, rgba(36, 5, 9, 0.55) 55%, transparent 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-center gap-3">
                    <img
                      src={LOGO_URL}
                      alt="Sankar Catering Service Official Emblem"
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border border-[#DFB350]/75 bg-[#4A0E17] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-[#F3E2B3] truncate">
                        {t.brandName}
                      </p>
                      <p className="text-[11px] text-[#DFB350]/95 truncate">
                        {t.about.ownerName} · +91 99439 49065
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Trust Strip Below Split */}
        <div className="mt-10 pt-6 border-t border-[#C6922C]/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.hero.trustItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 text-xs sm:text-sm text-[#F3E2B3]/90 font-medium"
            >
              <span className="text-[#DFB350] font-display text-base font-bold tabular-nums">
                0{idx + 1}.
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
