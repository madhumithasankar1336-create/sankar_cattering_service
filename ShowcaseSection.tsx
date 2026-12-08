import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { MealPeriod } from '../types/catering';
import type { TranslationDict } from '../data/translations';
import { IMAGES } from '../data/menuData';
import { VelDivider } from './CulturalMotifs';

interface ShowcaseSectionProps {
  t: TranslationDict;
  onSelectMealAndScroll: (meal: MealPeriod) => void;
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  t,
  onSelectMealAndScroll,
}) => {
  const imageMap: Record<'morning' | 'afternoon' | 'night' | 'special', string> = {
    morning: IMAGES.morningTiffin,
    afternoon: IMAGES.vegBiryani,
    night: IMAGES.vegNightTiffin,
    special: IMAGES.weddingCatering,
  };

  const handleCardAction = (id: 'morning' | 'afternoon' | 'night' | 'special') => {
    if (id === 'special') {
      document.getElementById('extra-items')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      onSelectMealAndScroll(id);
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-[#FAF6ED] kolam-pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#8C1D2C]">
            {t.showcase.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C060B]">
            {t.showcase.title}
          </h2>
          <VelDivider />
          <p className="text-sm sm:text-base text-[#5C433C] leading-relaxed">
            {t.showcase.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.showcase.cards.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group bg-[#FDFBF5] rounded-xl border border-[#C6922C]/25 overflow-hidden flex flex-col hover:border-[#C6922C]/60 transition-colors"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#2C060B]">
                <img
                  src={imageMap[card.id]}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-[#143D28]">{card.tag}</p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#2C060B]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-[#5C433C] leading-relaxed flex-1">
                  {card.desc}
                </p>

                <button
                  type="button"
                  onClick={() => handleCardAction(card.id)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A1019] hover:text-[#C6922C] transition-colors cursor-pointer self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C] rounded"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
