import React from 'react';
import { motion } from 'motion/react';
import type { TranslationDict } from '../data/translations';
import { IMAGES } from '../data/menuData';
import { KolamCorner, VelDivider } from './CulturalMotifs';

interface AboutSectionProps {
  t: TranslationDict;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ t }) => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FDFBF5] border-t border-[#C6922C]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Photography Column */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 min-h-[320px] rounded-2xl overflow-hidden border border-[#C6922C]/35 bg-[#2C060B]">
              <img
                src={IMAGES.weddingCatering}
                alt="Traditional Tamil Nadu wedding banana leaf catering spread by Sankar Catering Service"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 flex items-end p-6"
                style={{
                  background:
                    'linear-gradient(to top, rgba(36, 5, 9, 0.9) 0%, rgba(36, 5, 9, 0.2) 55%, transparent 100%)',
                }}
              >
                <div>
                  <p className="text-xs font-medium text-[#DFB350]">
                    {t.about.ownerLabel}
                  </p>
                  <p className="font-display text-2xl font-bold text-[#FDFBF5] mt-0.5">
                    {t.about.ownerName}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & 5 Pillars Column */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 relative bg-[#FAF6ED] rounded-2xl border border-[#C6922C]/25 p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
          >
            <KolamCorner className="hidden sm:block absolute top-3 right-3 opacity-60 pointer-events-none" />

            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#8C1D2C]">
                {t.about.kicker}
              </p>
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C060B]">
                  {t.about.title}
                </h2>
                <p className="font-tamil text-lg font-semibold text-[#8C1D2C] mt-1">
                  {t.about.subtitle}
                </p>
              </div>

              <div className="max-w-xs">
                <VelDivider className="justify-start!" />
              </div>

              <p className="text-sm sm:text-base text-[#3D241E] leading-relaxed">
                {t.about.description}
              </p>
              <p className="text-sm text-[#5C433C] leading-relaxed">
                {t.about.secondParagraph}
              </p>
            </div>

            {/* Clean Numbered Catering Pillars */}
            <div className="mt-8 pt-6 border-t border-[#C6922C]/25 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {t.about.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className={idx === 4 ? 'sm:col-span-2' : ''}
                >
                  <h3 className="text-sm font-semibold text-[#2C060B] flex items-baseline gap-2">
                    <span className="font-display text-base font-bold text-[#C6922C] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{pillar.title}</span>
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#5C433C] leading-relaxed pl-6">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
