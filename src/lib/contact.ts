// Contact channels shared across pages.

// WhatsApp number for orders and custom requests (digits only, no + or
// spaces) — used in wa.me deep links.
export const WHATSAPP_NUMBER = "905073202363";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
