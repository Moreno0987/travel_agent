// Bali Easy Ride WhatsApp Configuration
// Standard Balinese tourism WhatsApp business number (realistic placeholder)
export const WHATSAPP_NUMBER = "6281236247372";

export type WhatsAppTemplateKey =
  | "general"
  | "airport"
  | "halfDay"
  | "fullDay"
  | "custom"
  | "ubud"
  | "sunset"
  | "waterfall";

const TEMPLATES: Record<WhatsAppTemplateKey, string> = {
  general: "Hi, I am interested in booking a private driver for my Bali trip. Can I get more details?",
  airport: "Hi, I would like to book an Airport Transfer. Can you share more details and availability?",
  halfDay: "Hi, I would like to book a Half-Day Tour in Bali. Can you share more details and availability?",
  fullDay: "Hi, I would like to book a Full-Day Tour in Bali. Can you share more details and availability?",
  custom: "Hi, I am interested in creating a Custom Day Trip itinerary. Can you help me plan it?",
  ubud: "Hi, I would like to inquire about the Ubud Cultural Highlights tour package.",
  sunset: "Hi, I would like to inquire about the Sunset Temple Tour package.",
  waterfall: "Hi, I would like to inquire about the North Bali Waterfalls tour package.",
};

/**
 * Generates a WhatsApp API URL with a prefilled, URL-encoded message
 * @param template Key of the message template to send
 * @returns Fully formatted wa.me URL
 */
export function getWhatsAppUrl(template: WhatsAppTemplateKey = "general"): string {
  const message = TEMPLATES[template] || TEMPLATES.general;
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
}
