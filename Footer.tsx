import React from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import type { TranslationDict } from '../data/translations';
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_TEL,
  GOOGLE_MAPS_URL,
  LOGO_URL,
  buildWhatsAppGeneralUrl,
} from '../utils/whatsapp';

interface FooterProps {
  t: TranslationDict;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const year = new Date().getFullYear();

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#menu', label: t.nav.menu },
    { href: '#extra-items', label: t.nav.extraItems },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#240509] text-[#F2E9D5] border-t border-[#C6922C]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src={LOGO_URL}
                alt="Sankar Catering Service Logo"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-[#DFB350]/60"
              />
              <div>
                <p className="font-display text-xl font-bold text-[#FDFBF5]">
                  {t.brandName}
                </p>
                <p className="text-xs text-[#DFB350]">{t.contact.ownerName}</p>
              </div>
            </a>

            <p className="text-sm text-[#F2E9D5]/80 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>

            <a
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#143D28] hover:bg-[#1D4F36] border border-[#DFB350]/40 text-xs font-semibold text-[#FDFBF5] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
              <span>{t.footer.whatsappCta}</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[#DFB350] mb-4">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F2E9D5]/80 hover:text-[#DFB350] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-semibold text-[#DFB350] mb-4">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-2.5 text-sm text-[#F2E9D5]/85">
              <p className="font-medium text-[#FDFBF5]">{t.contact.ownerName}</p>
              <a
                href={BUSINESS_TEL}
                className="inline-flex items-center gap-2 hover:text-[#DFB350] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#DFB350]" aria-hidden="true" />
                <span>{BUSINESS_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Address */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[#DFB350] mb-4">
              {t.footer.addressTitle}
            </h3>
            <address className="not-italic text-sm text-[#F2E9D5]/80 leading-relaxed space-y-0.5">
              {t.contact.addressLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFB350] hover:underline"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.contact.openMaps}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#C6922C]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F2E9D5]/65">
          <p>
            &copy; {year} {t.footer.copyright}
          </p>
          <p>K.V. Kuppam, Vellore · Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
};
