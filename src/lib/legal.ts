// Seller identity and legal page list, shared by the legal pages and the
// footer.
//
// The fields marked TODO must be filled in with the business's real details
// before these pages go live: Turkish distance-sales rules require the
// seller's name/title, address and tax details in the pre-information form
// and the distance sales contract.

import { WHATSAPP_NUMBER, whatsappDisplay } from "@/lib/contact";

export const SELLER = {
  // TODO: legal name or company title (ad soyad / ticaret unvanı).
  name: "[Satıcı adı soyadı / ticaret unvanı]",
  // TODO: registered address.
  address: "[Satıcı adresi]",
  // TODO: tax office and number (vergi dairesi / vergi no or TCKN).
  tax: "[Vergi dairesi / vergi numarası]",
  phone: whatsappDisplay(),
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  email: "opendigitalgallery@gmail.com",
  web: "opendigitalgallery.com",
};

export const LEGAL_PAGES: { href: string; label: string }[] = [
  { href: "/mesafeli-satis-sozlesmesi", label: "Mesafeli Satış Sözleşmesi" },
  { href: "/on-bilgilendirme-formu", label: "Ön Bilgilendirme Formu" },
  { href: "/iade-ve-cayma", label: "İade ve Cayma" },
  { href: "/kvkk-aydinlatma-metni", label: "KVKK Aydınlatma Metni" },
  { href: "/privacy", label: "Gizlilik Politikası" },
  { href: "/terms", label: "Kullanım Koşulları" },
];

export const LEGAL_LAST_UPDATED = "Son güncelleme: 15 Aralık 2026";
