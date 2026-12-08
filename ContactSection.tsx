import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, User, Building2, CheckCircle2, AlertCircle } from 'lucide-react';
import type { TranslationDict } from '../data/translations';
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_TEL,
  GOOGLE_MAPS_URL,
  buildWhatsAppGeneralUrl,
} from '../utils/whatsapp';
import { VelDivider } from './CulturalMotifs';

interface ContactSectionProps {
  t: TranslationDict;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ t }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventTypeIdx, setEventTypeIdx] = useState(0);
  const [mealPrefIdx, setMealPrefIdx] = useState(1);
  const [guests, setGuests] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedEventType = t.contact.eventTypes[eventTypeIdx] ?? t.contact.eventTypes[0];
  const selectedMealPref = t.contact.mealPrefs[mealPrefIdx] ?? t.contact.mealPrefs[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!name.trim() || cleanedPhone.length < 10) {
      setError(t.contact.validationError);
      setSubmitted(false);
      return;
    }

    setError('');
    const lines = [
      `Hello Sankar Catering Service,`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Occasion: ${selectedEventType}`,
      `Service: ${selectedMealPref}`,
      guests.trim() ? `Approx. Guests: ${guests.trim()}` : '',
      date ? `Event Date: ${date}` : '',
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ].filter(Boolean);

    const url = buildWhatsAppGeneralUrl(lines.join('\n'));
    setSubmitted(true);

    // Navigate via anchor click to avoid popup blocker / window.open restrictions
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#F4ECDC] border-t border-[#C6922C]/25 kolam-pattern-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#8C1D2C]">
            {t.contact.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C060B]">
            {t.contact.title}
          </h2>
          <VelDivider />
          <p className="text-sm sm:text-base text-[#5C433C] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info Cards + Action Buttons */}
          <div className="lg:col-span-5 space-y-5">
            {/* Proprietor & Business Card */}
            <div className="bg-[#FDFBF5] rounded-2xl border border-[#C6922C]/30 p-6 space-y-5">
              <h3 className="font-display text-2xl font-bold text-[#2C060B]">
                {t.contact.ownerCardTitle}
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#2C060B]">{t.contact.businessName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#7C5A4F]">{t.about.ownerLabel}</p>
                    <p className="font-semibold text-[#2C060B]">{t.contact.ownerName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#7C5A4F]">{t.contact.phoneLabel}</p>
                    <a
                      href={BUSINESS_TEL}
                      className="font-semibold text-[#4A0E17] hover:text-[#C6922C] tabular-nums transition-colors"
                    >
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#8C1D2C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#7C5A4F]">{t.contact.addressLabel}</p>
                    <address className="not-italic text-[#3D241E] leading-relaxed mt-0.5">
                      {t.contact.addressLines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Call Now, WhatsApp, Google Maps */}
              <div className="pt-4 border-t border-[#C6922C]/20 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_TEL}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#4A0E17] hover:bg-[#631520] text-[#FDFBF5] text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C]"
                >
                  <Phone className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
                  <span>{t.contact.callNow}</span>
                </a>

                <a
                  href={buildWhatsAppGeneralUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#143D28] hover:bg-[#1D4F36] text-[#FDFBF5] text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C]"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
                  <span>{t.contact.whatsappNow}</span>
                </a>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#FAF6ED] hover:bg-[#F2E9D5] border border-[#C6922C]/45 text-[#4A0E17] text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C]"
                >
                  <MapPin className="w-4 h-4 text-[#8C1D2C]" aria-hidden="true" />
                  <span>{t.contact.openMaps}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive WhatsApp Enquiry Builder */}
          <div className="lg:col-span-7 bg-[#FDFBF5] rounded-2xl border border-[#C6922C]/30 p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-[#2C060B]">
              {t.contact.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#5C433C]">{t.contact.formSubtitle}</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold text-[#3D241E] mb-1.5"
                  >
                    {t.contact.nameLabel} *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAF6ED] border border-[#C6922C]/35 text-[#2C060B] placeholder:text-[#8C6D62] focus:outline-none focus:ring-2 focus:ring-[#C6922C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold text-[#3D241E] mb-1.5"
                  >
                    {t.contact.phoneInputLabel} *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.phonePlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAF6ED] border border-[#C6922C]/35 text-[#2C060B] placeholder:text-[#8C6D62] focus:outline-none focus:ring-2 focus:ring-[#C6922C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-event"
                    className="block text-xs font-semibold text-[#3D241E] mb-1.5"
                  >
                    {t.contact.eventTypeLabel}
                  </label>
                  <select
                    id="enquiry-event"
                    value={eventTypeIdx}
                    onChange={(e) => setEventTypeIdx(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAF6ED] border border-[#C6922C]/35 text-[#2C060B] focus:outline-none focus:ring-2 focus:ring-[#C6922C]"
                  >
                    {t.contact.eventTypes.map((opt, idx) => (
                      <option key={idx} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-meal"
                    className="block text-xs font-semibold text-[#3D241E] mb-1.5"
                  >
                    {t.contact.mealPrefLabel}
                  </label>
                  <select
                    id="enquiry-meal"
                    value={mealPrefIdx}
                    onChange={(e) => setMealPrefIdx(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAF6ED] border border-[#C6922C]/35 text-[#2C060B] focus:outline-none focus:ring-2 focus:ring-[#C6922C]"
                  >
                    {t.contact.mealPrefs.map((opt, idx) => (
                      <option key={idx} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-guests"
                    className="block text-xs font-semibold text-[#3D241E] mb-1.5"
                  >
                    {t.contact.guestsLabel}
                  </label>
                  <input
                    id="enquiry-guests"
                    type="number"
                    min={10}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder={t.contact.guestsPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAF6ED] border border-[#C6922C]/35 text-[#2C060B] placeholder:text-[#8C6D62] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#C6922C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="block text-xs font-semibold text-[#3D241E] mb-1.5"
                  >
                    {t.contact.dateLabel}
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAF6ED] border border-[#C6922C]/35 text-[#2C060B] focus:outline-none focus:ring-2 focus:ring-[#C6922C]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block text-xs font-semibold text-[#3D241E] mb-1.5"
                >
                  {t.contact.notesLabel}
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.contact.notesPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAF6ED] border border-[#C6922C]/35 text-[#2C060B] placeholder:text-[#8C6D62] focus:outline-none focus:ring-2 focus:ring-[#C6922C]"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 p-3 rounded-lg bg-[#FFF1F2] border border-[#9F1239]/30 text-xs text-[#881337]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2 p-3 rounded-lg bg-[#F0FDF4] border border-[#15803D]/30 text-xs text-[#14532D]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.contact.submittedMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#143D28] hover:bg-[#1D4F36] text-[#FDFBF5] text-sm font-semibold transition-colors cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6922C]"
              >
                <MessageCircle className="w-4 h-4 text-[#DFB350]" aria-hidden="true" />
                <span>{t.contact.submitBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
