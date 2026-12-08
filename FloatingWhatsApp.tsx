import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { LOGO_URL, buildWhatsAppGeneralUrl } from '../utils/whatsapp';
import { BrassLampAnimated } from './CulturalMotifs';

export const FloatingWhatsApp: React.FC<{ label: string }> = ({ label }) => {
  return (
    <a
      href={buildWhatsAppGeneralUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#143D28] hover:bg-[#1D4F36] text-[#FDFBF5] border border-[#DFB350]/50 shadow-xl transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB350]"
    >
      <MessageCircle className="w-5 h-5 text-[#DFB350]" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        {label}
      </span>
    </a>
  );
};

export const WelcomeLoader: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 550);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-50 bg-[#240509] flex flex-col items-center justify-center p-6 pointer-events-none"
          aria-hidden="true"
        >
          <div className="flex items-center gap-4">
            <BrassLampAnimated className="w-10 h-14" />
            <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-br from-[#DFB350] to-[#9A6B19] shadow-lg">
              <img
                src={LOGO_URL}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <BrassLampAnimated className="w-10 h-14" />
          </div>
          <p className="mt-4 font-display text-xl font-semibold text-[#F3E2B3]">
            Sankar Catering Service
          </p>
          <p className="font-tamil text-sm text-[#DFB350] mt-1">
            பாரம்பரிய சுவையில் அன்பான விருந்து
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
