// Seller identity and legal page list, shared by the legal pages and the
// footer.
//
// Turkish distance-sales rules require the seller's name/title, address and
// tax details in the pre-information form and the distance sales contract.
// opendigitalgallery is a brand of Rapio, LLC (Delaware).

import { WHATSAPP_NUMBER, whatsappDisplay } from "@/lib/contact";

export const SELLER = {
  name: "Rapio, LLC",
  entity: "Delaware (ABD) limited şirketi",
  registry: "Delaware sicil no 10763356",
  representative: "Ömer İlhan",
  address: "Mesnevi Sokak 32/23 Eren Apartmanı, 06690 Çankaya/Ankara, Türkiye",
  tax: "EIN 36-5194589 (ABD federal vergi kimlik numarası)",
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

export const LEGAL_LAST_UPDATED = "Son güncelleme: 16 Aralık 2026";
