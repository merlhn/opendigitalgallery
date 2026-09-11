# `/app` Görünürlük Analizi — Aracı Nasıl Öne Çıkarırız?

**Tarih:** 2026-09-07
**Soru:** `http://localhost:3000/app` sayfasını nasıl öne çıkarabiliriz?
**Yöntem:** `/app` ve ana sayfanın render edilmiş HTML'i, `App.tsx` / `Landing.tsx` / `share.ts` / `layouts.ts` kaynak incelemesi, `Keyword Stats 2026-05-06.csv` hacim verisi.
**İlgili:** [site-audit-2026-09.md](./site-audit-2026-09.md)

---

## Sonuç: `/app`'i indexlemek yanlış hamle

| | `/app` | Ana sayfa |
|---|---|---|
| İçerik | **81 kelime** | 427 kelime |
| Başlık yapısı | 1 H1, **0 H2** | 1 H1, 5 H2, 19 H3 |
| Şema | yok | Organization + WebSite + SoftwareApplication |
| Durum | `noindex, follow` | index |
| Title hedefi | "Wall Designer — opendigitalgallery" | "Free Gallery Wall Designer — Plan Your Wall Online" |

`/app` bir tam ekran editör kabuğu. Indexlense "gallery wall designer" için ana sayfayla kannibalize olur ve her ölçüde ana sayfa kazanır.

**Mevcut mimari zaten doğru kurulmuş:** ana sayfa aracı `EmbeddedApp` ile `ssr: false` gömüyor (`Landing.tsx:19-20`) — yani Google ana sayfada sadece içeriği görüyor, araç DOM'u duplicate yaratmıyor. `/app`'in `noindex`'i bilinçli ve doğru bir karar.

### Hacim gerçeği

Google Ads verisi (`Keyword Stats 2026-05-06`, TRY, Nisan 2025 – Mart 2026):

| Keyword | Aylık hacim |
|---|---|
| gallery wall | 50.000 |
| gallery wall frames | 50.000 |
| gallery wall living room / bedroom / vintage / mirror | 5.000 (her biri) |
| **gallery wall designer** | **500** |
| poster designer | 500 |

Araç niyetli kümenin tavanı düşük. Tek bir sayfayı bu terim için zorlamak yerine, aracı içerik motoruna çevirmek daha yüksek getirili.

---

## Fırsat 1 — `?template=` deep-link'i yazılmış ama kullanılmıyor

`src/components/App.tsx:99-114` `?template={slug}` parametresiyle aracı hazır düzenle açıyor. Koddaki yorum niyeti açıkça söylüyor:

> *"URL ?template={slug} — explicit external deep link from the templates page **or any indexed entry**."*

Bugün bunu tüketen tek yer `/templates/gallery-wall-layouts` sayfasındaki kartlar (`page.tsx:589` → `/?template=${slug}#tool`). Yani 8 düzenin tamamı tek bir sayfada sıkışmış durumda.

`src/lib/layouts.ts`'teki hazır düzenler:

```
tight-grid-2x3        salon-style           spotlight            two-line-stagger
tight-grid-3x3        asymmetric-anchor     horizontal-triptych  single-line-ascending
```

**Öneri:** Her düzen kendi sayfası olsun (`/templates/salon-style-gallery-wall` gibi), her sayfada "bu düzeni tasarımcıda aç" CTA'sı `?template=` ile araca girsin.

**Kazanç:** 8 × 2 dil = **16 yeni indexlenebilir sayfa**, hepsi long-tail düzen sorgularını hedefliyor, hepsi aracı besliyor. Araç "tek bir sayfa" olmaktan çıkıp 16 giriş kapısı kazanıyor.

Bu, aracı öne çıkarmanın en yüksek getirili yolu.

---

## Fırsat 2 — Paylaşılan tasarımların önizlemesi jenerik marka kartı

`src/lib/share.ts:115-119`:

```js
export function buildShareURL(encoded: string): string {
  const { origin, pathname } = window.location;
  return `${origin}${pathname}#s=${encoded}`;
}
```

Hash fragment sunucuya **hiç gitmiyor**. Dolayısıyla biri duvarını WhatsApp / Pinterest / Instagram'da paylaştığında önizlemede kendi tasarımı değil, jenerik "opendigitalgallery" kartı çıkıyor. Görsel bir üründe bu ciddi bir kayıp — paylaşım, aracın doğal viral yüzeyi.

### Kolay görünen çözüm işe yaramaz

`#s=` → `?s=` taşıması **mümkün değil**: payload içinde 600px / JPEG q0.6 data URI'leri var (`share.ts:25-26`, `compressImage`), LZ sıkıştırma sonrası bile birkaç yüz KB'a çıkıyor. URL'e sığmaz.

### Gerçek çözüm

Kısa bir share ID'yi sunucuda saklamak (`/w/{id}`), sonra `opengraph-image.tsx` ile o tasarımın görselini sunucuda üretmek. Bu bir tweak değil, gerçek bir feature — ama tavanı en yüksek olan iş, ve `/w/{id}` sayfaları indexlenebilir de olur.

**Dikkat — bilinçli verilmesi gereken taviz:** payload'ı hash'te tutmak şu an kullanıcı tasarımlarının sunucu loglarına ve analytics'e düşmemesini sağlıyor. Sunucuda saklamaya geçerken bu gizlilik değiş-tokuşu açıkça kabul edilmeli.

---

## Fırsat 3 — Ana sayfa H1'i hedef terimi içermiyor

```
title: "Free Gallery Wall Designer — Plan Your Wall Online"
H1:    "Design your gallery wall. Curate here. Hang it later."
H2:    "Gallery wall designer"     ← terim sadece burada
```

Title ile H1 aynı niyeti taşımıyor. H1'i marka tonunu koruyacak şekilde hedef terimi içerecek biçimde yeniden yazmak birkaç dakikalık iş.

Ayrıca 427 kelime bu rekabette ince. Aracın altına "nasıl çalışır / neden tarayıcıda çalışıyor / ne export ediyor" bölümleri eklemek hem içerik derinliği hem dönüşüm kazandırır.

---

## Fırsat 4 — `/app` içerik kümesine bağlanmıyor

Header'daki "Wall Designer" linki 122 sayfanın hepsinden `/app`'e gidiyor, ama `/app` yalnızca ana sayfa ve `/posters`'a link veriyor — guides / ideas / styles kümesine hiç çıkış yok.

`noindex, follow` olduğu için link akışı devam ediyor; sorun kullanıcı tarafında: editörden çıkan kişi içeriğe değil boşluğa düşüyor. Editör içine ya da çıkışına "duvarını nasıl asarsın" tipi 2-3 içerik linki koymak hem UX'i hem iç link grafiğini besler.

---

## Önerilen sıra

| # | İş | Getiri | Efor |
|---|---|---|---|
| 1 | 8 düzen için ayrı sayfalar + `?template=` girişi | 16 yeni indexlenebilir sayfa, aracın 16 giriş kapısı | 1–2 gün |
| 2 | Ana sayfa H1 + araç altı içerik derinliği | Mevcut sıralama yüzeyini güçlendirir | ~2 saat |
| 3 | `/app`'ten içerik kümesine çıkışlar | UX + iç link | ~1 saat |
| 4 | Kalıcı share ID + dinamik OG (`/w/{id}`) | En yüksek tavan; paylaşım viralitesi | 3–5 gün |

`/app` bu planda **`noindex` kalıyor** — öne çıkan şey sayfa değil, aracın kendisi oluyor.

---

## Referans — incelenen kod noktaları

| Dosya | Satır | Bulgu |
|---|---|---|
| `src/app/[lang]/app/page.tsx` | 28 | `robots: { index: false, follow: true }` |
| `src/components/landing/Landing.tsx` | 19-20 | `EmbeddedApp` `ssr: false` ile dinamik import |
| `src/components/App.tsx` | 99-114 | `?template={slug}` deep-link tüketimi |
| `src/app/[lang]/templates/gallery-wall-layouts/page.tsx` | 589 | Tek tüketici: `/?template=${slug}#tool` |
| `src/lib/share.ts` | 115-119 | Share URL `#s=` hash fragment |
| `src/lib/share.ts` | 25-26 | `MAX_IMAGE_DIM = 600`, `JPEG_QUALITY = 0.6` |
| `src/lib/layouts.ts` | 222-275 | 8 hazır düzen tanımı |
