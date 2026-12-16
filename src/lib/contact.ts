// Contact channels shared across pages.

export const CONTACT_EMAIL = "opendigitalgallery@gmail.com";

// WhatsApp number for orders and custom requests (digits only, no + or
// spaces) — used in wa.me deep links.
export const WHATSAPP_NUMBER = "905073202363";

// Human-readable form of the number: "+90 507 320 23 63".
export function whatsappDisplay(): string {
  const n = WHATSAPP_NUMBER;
  return `+${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8, 10)} ${n.slice(10)}`;
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
