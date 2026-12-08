export const LOGO_URL = '/assets/aistudio/WhatsApp_Image_2026-11-28_at_8.57.33_AM_9864b548.jpeg';

export const BUSINESS_PHONE_DISPLAY = '+91 99439 49065';
export const BUSINESS_PHONE_RAW = '919943949065';
export const BUSINESS_TEL = 'tel:+919943949065';

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(
    '6/140, Othaivaadai Street, Kamachiyamman Pettai, K.V. Kuppam, Vellore 632001, Tamil Nadu'
  );

export function buildWhatsAppItemUrl(itemName: string): string {
  const message = `Hello Sankar Catering Service, I am interested in ordering ${itemName}. Please share the details and price.`;
  return `https://wa.me/${BUSINESS_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppGeneralUrl(customMessage?: string): string {
  const message =
    customMessage ||
    'Hello Sankar Catering Service, I would like to enquire about catering services and menu details.';
  return `https://wa.me/${BUSINESS_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}
