import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Sunrise,
  Sun,
  Moon,
  Sparkles,
  Flame,
  Search,
  X,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { Language, MealPeriod, MenuItem } from '../types/catering';
import type { TranslationDict } from '../data/translations';
import { MENU_ITEMS, IMAGES } from '../data/menuData';
import { BUSINESS_TEL, buildWhatsAppGeneralUrl } from '../utils/whatsapp';
import { DishArtwork } from './DishArtwork';
import { VegNonVegIndicator, VelDivider } from './CulturalMotifs';

interface MenuSectionProps {
  language: Language;
  t: TranslationDict;
  activeMeal: MealPeriod;
  onChangeMeal: (meal: MealPeriod) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  language,
  t,
  activeMeal,
  onChangeMeal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const mealBannerMap: Record<MealPeriod, string> = {
    morning: IMAGES.morningTiffin,
    afternoon: IMAGES.heroBanquet,
    night: IMAGES.vegNightTiffin,
    seemantham: IMAGES.seemanthamPrasadam,
    prasadam: IMAGES.seemanthamPrasadam,
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (item.meal !== activeMeal) return false;
      if (!q) return true;
      return (
        item.nameEn.toLowerCase().includes(q) ||
        item.nameTa.toLowerCase().includes(q) ||
        item.descEn.toLowerCase().includes(q) ||
        item.descTa.toLowerCase().includes(q)
      );
    });
  }, [activeMeal, searchQuery]);

  const mealTabs: { id: MealPeriod; icon: React.ReactNode; label: string; sub: string }[] = [
    {
      id: 'morning',
      icon: <Sunrise className="w-4 h-4" aria-hidden="true" />,
      label: t.menu.tabs.morning.label,
      sub: t.menu.tabs.morning.sub,
    },
    {
      id: 'afternoon',
      icon: <Sun className="w-4 h-4" aria-hidden="true" />,
      label: t.menu.tabs.afternoon.label,
      sub: t.menu.tabs.afternoon.sub,
    },
    {
      id: 'night',
      icon: <Moon className="w-4 h-4" aria-hidden="true" />,
      label: t.menu.tabs.night.label,
      sub: t.menu.tabs.night.sub,
    },
    {
      id: 'seemantham',
      icon: <Sparkles className="w-4 h-4" aria-hidden="true" />,
      label: t.menu.tabs.seemantham.label,
      sub: t.menu.tabs.seemantham.sub,
    },
    {
      id: 'prasadam',
      icon: <Flame className="w-4 h-4" aria-hidden="true" />,
      label: t.menu.tabs.prasadam.label,
      sub: t.menu.tabs.prasadam.sub,
    },
  ];

  const renderCard = (item: MenuItem) => {
    const primaryName = language === 'ta' ? item.nameTa : item.nameEn;
    const secondaryName = language === 'ta' ? item.nameEn : item.nameTa;
    const desc = language === 'ta' ? item.descTa : item.descEn;

    return (
      <motion.article
        key={item.id}
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="group bg-[#FDFBF5] rounded-xl border border-[#C6922C]/25 p-4 flex items-start gap-4 hover:-translate-y-0.5 hover:border-[#C6922C]/65 hover:shadow-md transition-all duration-200"
      >
        <DishArtwork art={item.art} dietary="veg" />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <VegNonVegIndicator type="veg" label={t.menu.vegLabel} />
          </div>

          <h4 className="mt-1.5 font-display text-xl font-bold text-[#2C060B] leading-snug">
            {primaryName}
          </h4>
          <p className="text-xs font-medium text-[#7C5A4F] mt-0.5">{secondaryName}</p>

          <p className="mt-2 text-xs sm:text-sm text-[#5C433C] leading-relaxed line-clamp-2">
            {desc}
          </p>
        </div>
      </motion.article>
    );
  };

  return (
    <section id="menu" className="py-16 sm:py-24 bg-[#F4ECDC] border-y border-[#C6922C]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#143D28]">
            {t.menu.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C060B]">
            {t.menu.title}
          </h2>
          <VelDivider />
          <p className="text-sm sm:text-base text-[#5C433C] leading-relaxed">
            {t.menu.subtitle}
          </p>
        </div>

        {/* Meal Period Tabs + Search */}
        <div className="mt-10 bg-[#FDFBF5] rounded-2xl border border-[#C6922C]/30 p-4 sm:p-6 shadow-sm space-y-4">
          {/* 5 Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu Category Tabs"
            className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#F2E9D5] border border-[#C6922C]/25"
          >
            {mealTabs.map((tab) => {
              const isActive = activeMeal === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeMeal(tab.id)}
                  className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C] ${
                    isActive
                      ? 'bg-[#4A0E17] text-[#FDFBF5] shadow-sm'
                      : 'text-[#4A0E17] hover:bg-[#FAF6ED]'
                  }`}
                >
                  <span className={isActive ? 'text-[#DFB350]' : 'text-[#8C1D2C]'}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Pure Veg Marker + Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-[#F0FDF4] border border-[#15803D]/30 shrink-0 self-start sm:self-auto">
              <VegNonVegIndicator type="veg" label={t.menu.pureVegBadge} />
            </div>

            <div className="relative flex-1 sm:max-w-xs">
              <Search
                className="w-4 h-4 text-[#8C6D62] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.menu.searchPlaceholder}
                aria-label={t.menu.searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-xl bg-[#FAF6ED] border border-[#C6922C]/30 text-[#2C060B] placeholder:text-[#8C6D62] focus:outline-none focus:ring-2 focus:ring-[#C6922C]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t.menu.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C6D62] hover:text-[#4A0E17] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Active Meal Spotlight Banner */}
          <div className="relative h-36 sm:h-48 rounded-xl overflow-hidden bg-[#2C060B]">
            <img
              src={mealBannerMap[activeMeal]}
              alt={t.menu.tabs[activeMeal].label}
              referrerPolicy="no-referrer"
              style={{
                objectPosition:
                  activeMeal === 'seemantham'
                    ? 'left center'
                    : activeMeal === 'prasadam'
                    ? 'right center'
                    : 'center center',
              }}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 flex items-end p-4 sm:p-6"
              style={{
                background:
                  'linear-gradient(to top, rgba(36, 5, 9, 0.9) 0%, rgba(36, 5, 9, 0.35) 60%, transparent 100%)',
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 w-full">
                <div>
                  <p className="text-xs font-medium text-[#DFB350]">
                    {t.menu.tabs[activeMeal].sub}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FDFBF5]">
                    {t.menu.tabs[activeMeal].label}
                  </h3>
                </div>
                <p className="text-xs text-[#F3E2B3]/90 max-w-md">{t.menu.priceNote}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pure Vegetarian Menu Cards Output */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 bg-[#FDFBF5] rounded-2xl border border-[#C6922C]/25 p-10 text-center max-w-lg mx-auto">
            <h3 className="font-display text-2xl font-bold text-[#2C060B]">
              {t.menu.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-[#5C433C]">{t.menu.emptyDesc}</p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 px-5 py-2.5 rounded-lg bg-[#4A0E17] text-[#FDFBF5] text-xs font-semibold hover:bg-[#631520] transition-colors cursor-pointer"
            >
              {t.menu.clearSearch}
            </button>
          </div>
        ) : (
          <div className="mt-10">
            <div className="flex items-center justify-between border-b border-[#143D28]/20 pb-3 mb-5">
              <div className="flex items-center gap-2.5">
                <VegNonVegIndicator type="veg" label={t.menu.tabs[activeMeal].label} />
                <span className="text-xs text-[#5C433C] tabular-nums">
                  ({filteredItems.length})
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredItems.map(renderCard)}
            </div>
          </div>
        )}

        {/* Additional Items -> Contact Owner S. Sankar Banner */}
        <div className="mt-12 bg-[#FDFBF5] rounded-2xl border border-[#C6922C]/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2C060B]">
              {t.menu.additionalTitle}
            </h3>
            <p className="text-sm text-[#5C433C] leading-relaxed">
              {t.menu.additionalDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_TEL}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#4A0E17] hover:bg-[#631520] text-[#FDFBF5] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C]"
            >
              <Phone className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
              <span>{t.menu.callOwnerBtn}</span>
            </a>

            <a
              href={buildWhatsAppGeneralUrl(
                `Hello Sankar Catering Service, I would like to enquire about additional items and customize a ${t.menu.tabs[activeMeal].label} menu.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#143D28] hover:bg-[#1D4F36] text-[#FDFBF5] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C]"
            >
              <MessageCircle className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
              <span>{t.menu.whatsappOwnerBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
