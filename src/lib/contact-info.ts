export const PHONE_DISPLAY = "+966 55 123 4567";
export const WHATSAPP_NUMBER = "966551234567";
export const EMAIL = "info@modernlaundry.net";
export const CITIES = ["الرياض", "جدة", "الدمام", "الخبر", "مكة"] as const;

export function waLink(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
