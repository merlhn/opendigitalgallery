// Facts shared by the physical products (poster print / framed poster on
// the poster pages, and the photo print page), so the pages never disagree.
// Change a promise here and every page and the delivery estimate follow.

/** Days to make an order before it ships. */
export const PREP_DAYS = 7;
/** Days in transit after shipping: [earliest, latest]. */
export const SHIPPING_DAYS = { tr: [2, 3], abroad: [5, 5] } as const;

export type Detail = { title: string; desc: string };

const nb = (s: string) => s.replace(/ (?=gün|gram|cm)/g, " ");

/** Paper and press, for "Posterin" / "Fotoğrafın". */
export function printDetail(subject: string): Detail {
  return {
    title: "Baskı",
    desc: nb(`${subject} 300 gram mat kuşe kağıda basılır. Mat yüzeyi parlamaz, renkler yumuşak ve doğal görünür. Baskıda HP Indigo dijital baskı makinesi kullanıyoruz.`),
  };
}

/** Front panel of the frame, for "Posterini" / "Fotoğrafını". */
export function frontDetail(subject: string): Detail {
  return {
    title: "Ön yüz",
    desc: `Cam yerine dayanıklı plastik koruma paneli kullanılır. Yansıma yapmaz; ${subject} tozdan ve dokunmadan korur, çerçeve güvenle kullanılır.`,
  };
}

/** Made to order; the wording of what is made differs per product. */
export function customDetail(desc: string): Detail {
  return { title: "Sana özel üretim", desc };
}

const [trMin, trMax] = SHIPPING_DAYS.tr;
const abroad = SHIPPING_DAYS.abroad;

export const DELIVERY_DETAIL: Detail = {
  title: "Teslimat",
  desc: nb(
    `Siparişin ${PREP_DAYS} gün içinde kargoya verilir; Türkiye içinde ${trMin}–${trMax} gün, yurt dışında ${
      abroad[0] === abroad[1] ? abroad[0] : `${abroad[0]}–${abroad[1]}`
    } gün içinde sana ulaşır.`,
  ),
};

/** Damage in transit. Matches "Kargoda hasar ya da kayıp" on /iade-ve-cayma. */
export const SAFE_SHIPPING_DETAIL: Detail = {
  title: "Güvenli kargo",
  desc: "Her sipariş yolda zarar görmemesi için özenle paketlenir. Kargoda kırılır ya da zarar görürse fotoğrafıyla bize bildirmen yeterli; yenisini göndermeyi garanti ediyoruz.",
};

/**
 * Delivery window for an order placed on `today`: making time plus
 * transit. A date that falls on a Sunday moves to Monday (no deliveries).
 */
export function deliveryWindow(today: Date, inTurkey: boolean): [Date, Date] {
  const [min, max] = inTurkey ? SHIPPING_DAYS.tr : SHIPPING_DAYS.abroad;
  const at = (days: number) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + PREP_DAYS + days);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    return d;
  };
  return [at(min), at(max)];
}
