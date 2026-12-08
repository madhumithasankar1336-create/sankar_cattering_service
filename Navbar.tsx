import React, { useState } from 'react';
import { Menu, X, MessageCircle, Globe } from 'lucide-react';
import type { Language } from '../types/catering';
import type { TranslationDict } from '../data/translations';
import { LOGO_URL, buildWhatsAppGeneralUrl } from '../utils/whatsapp';

interface NavbarProps {
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  t: TranslationDict;
}

export const Navbar: React.FC<NavbarProps> = ({ language, onToggleLanguage, t }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#menu', label: t.nav.menu },
    { href: '#extra-items', label: t.nav.extraItems },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF5]/95 backdrop-blur-md border-b border-[#C6922C]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Uploaded Logo + Single-line Brand Title */}
        <a
          href="#home"
          className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C] rounded-lg"
        >
          <img
            src={LOGO_URL}
            alt="Sankar Catering Service Logo"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover border border-[#C6922C]/60 shadow-sm shrink-0"
          />
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#4A0E17] whitespace-nowrap shrink-0 group-hover:text-[#7A1826] transition-colors">
            {t.brandName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3D241E]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#5A1019] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#C6922C] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + WhatsApp CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Bilingual Switcher */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center p-0.5 rounded-lg bg-[#F2E9D5] border border-[#C6922C]/30"
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C] ${
                language === 'en'
                  ? 'bg-[#4A0E17] text-[#FDFBF5]'
                  : 'text-[#4A0E17] hover:bg-[#FAF6ED]'
              }`}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('ta')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C] ${
                language === 'ta'
                  ? 'bg-[#4A0E17] text-[#FDFBF5]'
                  : 'text-[#4A0E17] hover:bg-[#FAF6ED]'
              }`}
              aria-pressed={language === 'ta'}
            >
              தமிழ்
            </button>
          </div>

          {/* Primary WhatsApp Action (Desktop & Tablet) */}
          <a
            href={buildWhatsAppGeneralUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FDFBF5] bg-[#143D28] hover:bg-[#1D4F36] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#DFB350]" aria-hidden="true" />
            <span>{t.nav.whatsappBtn}</span>
          </a>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#4A0E17] hover:bg-[#F2E9D5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#C6922C]/25 bg-[#FDFBF5] px-4 py-4 space-y-2 shadow-lg">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="px-3 py-2.5 text-sm font-medium text-[#3D241E] hover:text-[#4A0E17] hover:bg-[#F2E9D5]/70 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#C6922C]/20 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-xs text-[#5C433C]">
              <Globe className="w-3.5 h-3.5 text-[#C6922C]" aria-hidden="true" />
              <span>{language === 'en' ? 'English' : 'தமிழ்'}</span>
            </div>
            <a
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#FDFBF5] bg-[#143D28] hover:bg-[#1D4F36] rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
              <span>{t.nav.whatsappBtn}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
