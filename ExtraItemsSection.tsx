import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone, Utensils } from 'lucide-react';
import type { Language } from '../types/catering';
import type { TranslationDict } from '../data/translations';
import { EXTRA_SPECIAL_ITEMS } from '../data/menuData';
import {
  BUSINESS_TEL,
  buildWhatsAppGeneralUrl,
  buildWhatsAppItemUrl,
} from '../utils/whatsapp';
import { VelDivider } from './CulturalMotifs';

interface ExtraItemsSectionProps {
  language: Language;
  t: TranslationDict;
}

export const ExtraItemsSection: React.FC<ExtraItemsSectionProps> = ({ language, t }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="extra-items" className="py-16 sm:py-24 bg-[#2C060B] text-[#FDFBF5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#DFB350]">
            {t.extra.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FDFBF5]">
            {language === 'en'
              ? 'Extra Special Items'
              : 'கூடுதல் சிறப்பு உணவுகள்'}
          </h2>
          <p className="font-tamil text-base sm:text-lg font-medium text-[#F3E2B3]">
            {language === 'en'
              ? 'கூடுதல் சிறப்பு உணவுகள்'
              : 'Extra Special Items'}
          </p>
          <VelDivider light />
          <p className="text-sm sm:text-base text-[#F2E9D5]/85 leading-relaxed">
            {t.extra.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXTRA_SPECIAL_ITEMS.map((item, idx) => {
            const primaryName = language === 'ta' ? item.nameTa : item.nameEn;
            const secondaryName = language === 'ta' ? item.nameEn : item.nameTa;
            const desc = language === 'ta' ? item.descTa : item.descEn;
            const tag = language === 'ta' ? item.tagTa : item.tagEn;
            const whatsappUrl = buildWhatsAppItemUrl(item.nameEn);
            const hasFailed = failedImages[item.id];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                className="group bg-[#3B0B12] rounded-xl border border-[#C6922C]/30 overflow-hidden flex flex-col hover:border-[#DFB350]/70 transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#1F0407]">
                  {!hasFailed ? (
                    <img
                      src={item.image}
                      alt={`${item.nameEn} - ${item.nameTa}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      style={{ objectPosition: item.objectPosition || 'center center' }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#4A0E17] to-[#143D28] p-6 text-center">
                      <Utensils className="w-8 h-8 text-[#DFB350] mb-2" aria-hidden="true" />
                      <span className="font-display text-lg font-semibold text-[#F3E2B3]">
                        {primaryName}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C060B]/75 via-transparent to-transparent" />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-[#DFB350]">{tag}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#FDFBF5] leading-snug">
                    {primaryName}
                  </h3>
                  <p className="text-xs text-[#F3E2B3]/75 mt-0.5">{secondaryName}</p>

                  <p className="mt-2.5 text-sm text-[#F2E9D5]/80 leading-relaxed flex-1">
                    {desc}
                  </p>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#143D28] hover:bg-[#1D4F36] border border-[#DFB350]/40 text-[#FDFBF5] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB350]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
                    <span>{t.extra.enquireBtn}</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Contact Owner Directly for Additional Custom Items */}
        <div className="mt-12 rounded-2xl bg-[#3B0B12] border border-[#DFB350]/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F3E2B3]">
              {t.extra.additionalBannerTitle}
            </h3>
            <p className="text-sm text-[#F2E9D5]/85 leading-relaxed">
              {t.extra.additionalBannerDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_TEL}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C6922C] hover:bg-[#DFB350] text-[#240509] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E2B3]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{t.extra.callOwnerBtn}</span>
            </a>
            <a
              href={buildWhatsAppGeneralUrl(
                'Hello Sankar Catering Service, I would like to contact the owner regarding additional catering items.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#143D28] hover:bg-[#1D4F36] border border-[#DFB350]/45 text-[#FDFBF5] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB350]"
            >
              <MessageCircle className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
              <span>{t.extra.enquireBtn}</span>
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs sm:text-sm text-[#F3E2B3]/80">
          {t.extra.note}
        </p>
      </div>
    </section>
  );
};
