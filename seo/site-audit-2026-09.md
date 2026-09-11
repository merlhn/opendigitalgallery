# Teknik SEO Audit — opendigitalgallery

**Tarih:** 2026-09-07
**Kapsam:** Tüm site, `next dev` üzerinde localhost:3000
**Yöntem:** sitemap.xml'deki 100 URL + sitemap dışı 22 route (kategori sayfaları, /app, /privacy, /terms) → 122 sayfa tarandı. Her sayfada head metadata, hreflang, JSON-LD, başlık hiyerarşisi, img alt, iç link grafiği çıkarıldı. Ayrıca `robots.ts`, `sitemap.ts`, `next.config.ts`, `Footer.tsx`, `Breadcrumb.tsx` kaynak incelemesi.

**Not:** Bu audit, design service sayfasının silinmesinden *sonraki* durumu yansıtıyor.

---

## Özet

| | |
|---|---|
| Taranan sayfa | 122 (hepsi 200) |
| Kırık iç link | **0** |
| alt'sız görsel | **0** |
| canonical eksik | **0** |
| H1 sayısı ≠ 1 olan sayfa | **0** |
| noindex | 6 (`/app`, `/privacy`, `/terms` × 2 dil) — kasıtlı |
| Sitemap'te olmayan indexlenebilir sayfa | **16** |

Temel hijyen iyi durumda. Sorunlar üç yerde yoğunlaşıyor: **Türkçe içeriğin iç linklerle beslenmemesi**, **kategori sayfalarının sitemap dışı kalması** ve **structured data tutarsızlıkları**.

---

## P0 — Önce bunlar

### 1. Footer linkleri dil duyarsız → tüm TR sayfaları EN'e link veriyor

`src/components/Footer.tsx` `localePath()` kullanmıyor; link listeleri sabit EN path'leri (`/styles/mirror-gallery-wall` vb.). Footer her sayfada render edildiği için **62 TR sayfasının tamamı** iç link ağırlığını EN karşılıklarına akıtıyor.

Kanıtlanmış sonuç — iç link grafiğinde:

```
/tr/styles/mirror-gallery-wall     → 0 inbound iç link  (orphan)
/tr/templates/gallery-wall-layouts → 1
/tr/guides/gallery-wall-frames     → 1
/tr/privacy, /tr/terms             → 1
```

EN karşılığı `/styles/mirror-gallery-wall` ise **122 inbound link** alıyor. TR kümesi pratikte Google'a "bağlantısız" görünüyor.

**Düzeltme:** `Footer.tsx`'e `useLocale()` ekleyip her `href`'i `localePath(locale, href)`'ten geçirmek. Tek dosya, ~5 satır. `SiteHeader.tsx` bunu zaten doğru yapıyor — desen orada.

**Etki:** TR tarafında crawl derinliği ve link equity. Site genelindeki en yüksek getirili tek düzeltme.

---

### 2. 16 kategori sayfası sitemap'te yok

`/posters/c/{film-posters, music, cities-travel, sports, abstract-art, illustration, culture, typography}` (× EN/TR) indexlenebilir, `CollectionPage` şeması taşıyor ve **76 poster sayfasının breadcrumb'ının 3. seviyesi** — ama `sitemap.ts` bunları hiç üretmiyor.

**Düzeltme:** `sitemap.ts`'e `POSTER_CATEGORY_ORDER` üzerinden `bilingual()` girdileri eklemek (priority 0.7, changefreq monthly). Poster hub'ının lastmod mantığı yeniden kullanılabilir.

---

### 3. Poster sayfalarında çift BreadcrumbList JSON-LD

76 poster sayfasının her biri **iki** `BreadcrumbList` bloğu yayınlıyor ve ikisi çelişiyor:

```
page.tsx:141        Home → item: "https://opendigitalgallery.com"    (slash yok)
Breadcrumb.tsx:11   Home → item: "https://opendigitalgallery.com/"   (slash var)
```

`src/app/[lang]/posters/[slug]/page.tsx` kendi breadcrumb JSON-LD'sini elle basıyor, ayrıca `<Breadcrumb items={...} />` render ediyor — o bileşen de kendi JSON-LD'sini basıyor.

**Düzeltme:** `page.tsx:141-178` arasındaki elle yazılmış `breadcrumbJsonLd` bloğunu silmek; `<Breadcrumb>` zaten hallediyor.

---

## P1 — Yakında

### 4. Breadcrumb 2. seviyesi kendine link veriyor + hub sayfaları yok

16 içerik sayfasının tamamında (ideas / guides / styles / templates):

```
Home[/] > Ideas[/ideas/bedroom-gallery-wall] > Bedroom gallery wall
              ↑ 3. seviyenin URL'siyle aynı
```

Sebep: `/ideas`, `/guides`, `/styles`, `/templates` route'ları **yok (404)**, dolayısıyla 2. seviyeye sayfanın kendi URL'si konmuş.

**İki seçenek:**
- **a)** Hub sayfaları açmak (`/ideas`, `/guides`, `/styles`) — topical cluster oluşturur, TR/EN 8 yeni indexlenebilir sayfa, iç linkleme problemini de kısmen çözer. Önerilen.
- **b)** Kısa yol: 2. seviyeyi `href`'siz bırakmak (Breadcrumb bileşeni `item` alanını atlıyor, şema geçerli kalıyor).

---

### 5. og:image 20 sayfada, og:locale + og:site_name 114 sayfada eksik

Eksik `og:image`: `/posters`, `/guides/how-to-plan-a-gallery-wall` ve 16 kategori sayfası (× dil).

**Kök neden:** Bu sayfalar `generateMetadata`'da kendi `openGraph: {...}` nesnesini tanımlıyor; bu, layout'tan miras gelen `locale`/`siteName`'i ve `[lang]/opengraph-image.tsx` dosya-tabanlı OG görselini eziyor. Ana sayfa kendi `openGraph`'ını tanımlamadığı için doğru çalışıyor.

**Düzeltme:** İlgili sayfaların `openGraph` nesnesine `images`, `siteName`, `locale` alanlarını açıkça eklemek — ya da bunu üreten ortak bir helper (`src/lib/seo.ts`) yazıp tüm sayfaları oradan beslemek.

---

### 6. Product şemasında `offers` yok

76 poster sayfasının `Product` JSON-LD'si `name`, `description`, `image`, `brand`, `additionalProperty` içeriyor ama **`offers` yok**. Google Product rich result için `offers` zorunlu → Search Console'da 76 sayfada "Missing field offers", SERP'te fiyat/stok göstergesi yok.

Satış WhatsApp üzerinden gittiği için fiyat açık değilse `offers.priceSpecification` yerine en azından:

```json
"offers": {
  "@type": "Offer",
  "priceCurrency": "TRY",
  "price": "...",
  "availability": "https://schema.org/InStock",
  "url": "https://opendigitalgallery.com/posters/{slug}"
}
```

Fiyat gerçekten yayınlanamıyorsa `Product` yerine `CreativeWork`/`VisualArtwork` kullanmak daha dürüst ve GSC hatası üretmez.

---

### 7. hreflang `x-default` yok

122 sayfanın tamamında `en` ve `tr` alternate'leri doğru, ama `x-default` hiç yok. Çok dilli sitelerde Google'ın dil/bölge eşleşmeyen ziyaretçi için hangi sürümü göstereceğini belirtir.

**Düzeltme:** `src/lib/i18n.ts` içindeki `hreflangFor()` helper'ına `"x-default": enUrl` eklemek — tek noktadan 122 sayfayı düzeltir. Aynı şeyi `sitemap.ts`'teki `bilingual()`'ın `languages` nesnesine de eklemek gerekir.

---

## P2 — Temizlik

### 8. Meta description uzunlukları

| Aralık | Sayfa |
|---|---|
| < 70 karakter | 5 |
| 70–160 (ideal) | 56 |
| 161–200 | 23 |
| **> 200** | **38** |

En uzunlar: `/tr/posters/colorful-energy` (381), `/tr/posters/tragedy-of-macbeth` (324), `/tr/posters/madrid-1982` (319). SERP'te ~155–160 karakterde kesiliyor.

Kök neden: poster açıklamaları `posters.ts`'teki editoryal `description` alanından doğrudan meta'ya geçiyor. Ayrı bir `metaDescription` alanı ya da ilk cümleye kırpma gerekiyor.

### 9. Title > 60 karakter — 6 sayfa

```
72  /posters/killing-of-a-sacred-deer-alt
74  /tr/posters/killing-of-a-sacred-deer-alt
73  /tr/guides/gallery-wall-frames
62  /tr/styles/mirror-gallery-wall
62  /tr  (ana sayfa)
61  /tr/ideas/living-room-gallery-wall
```

### 10. `/posters` hub'ında LCP görseli lazy yükleniyor

38 görselin **38'i** `loading="lazy"`, hiçbirinde `priority`/`fetchpriority="high"` yok. Ekranın üstündeki ilk sıra (mobilde 2, masaüstünde 4 kart) `priority` almalı — aksi halde LCP, lazy-load tetiklenene kadar bekliyor.

### 11. Kaynak görsel ağırlıkları

`public/` toplam **51 MB**; 25 poster `hero.jpg` 500 KB üstü, en büyüğü `city-on-the-move/hero.jpg` **2.3 MB**. `next/image` runtime'da optimize ediyor (servis edilen sürüm sorun değil), ama soğuk cache'te ilk optimizasyon yavaş ve deploy artifact'i şişiyor. Kaynakları 1600px genişliğe / ~300 KB'a indirmek yeterli.

Ayrıca `next.config.ts`'te `images` konfigürasyonu yok — `formats: ["image/avif", "image/webp"]` eklemek ~%25 ek tasarruf sağlar.

### 12. Ana sayfada trailing slash tutarsızlığı

```
canonical:  https://opendigitalgallery.com     (slash yok)
sitemap:    https://opendigitalgallery.com/    (slash var)
breadcrumb: https://opendigitalgallery.com/    (slash var)
```

Üçünün birebir aynı olması gerekir.

### 13. Footer mobilde tamamen gizli

`<footer className="hidden md:block">` — mobilde footer hiç görünmüyor. Linkler DOM'da olduğu için Google onları görüyor, ancak mobile-first indexing'de `display:none` içerik daha düşük ağırlıklandırılıyor. Aynı zamanda mobil kullanıcı için hiç ikincil navigasyon yok.

### 14. `<GoogleAnalytics>` `<body>` dışında

`src/app/[lang]/layout.tsx:78` — `<GoogleAnalytics />` `</body>` ile `</html>` arasında. HTML'de `<html>`'in yalnızca `<head>` ve `<body>` çocuğu olabilir. React hoist ediyor ama markup geçersiz; `</body>`'nin içine almak doğrusu.

### 15. HowTo şeması artık rich result üretmiyor

`/guides/how-to-plan-a-gallery-wall` `HowTo` JSON-LD taşıyor. Google HowTo rich result'ları Ağustos 2023'te kaldırdı. Zararlı değil, ama SERP'te bir karşılığı yok — bakım yükü olarak görülebilir.

### 16. FAQ bölümleri var, FAQPage şeması yok

8 içerik sayfasında FAQ bölümü var ama `FAQPage` şeması yok. Google FAQ rich result'ları da 2023'te kısıtladı (yalnız gov/health), dolayısıyla SERP kazancı yok — ancak AI Overviews / LLM alıntıları ve Bing için hâlâ değerli. Düşük öncelik.

---

## Doğru çalışan taraflar

- **Kırık iç link yok** (122 sayfa, tüm `<a href>` hedefleri denetlendi).
- **alt'sız görsel yok.**
- **canonical %100 kapsam**, hepsi mutlak URL ve self-referencing.
- **hreflang en/tr çiftleri doğru ve karşılıklı** (yalnız x-default eksik).
- **Host-aware `robots.ts`** — staging, `tr.` subdomain ve `*.vercel.app` preview'ları `Disallow: /` alıyor; crawl budget israfı ve staging index riski kapatılmış. İyi bir çözüm.
- **Sitemap `lastmod`'ları `git log`'dan** geliyor, build zamanından değil — gerçek değişiklik sinyali.
- **Article şeması eksiksiz** (author, publisher, datePublished, dateModified, mainEntityOfPage, image).
- **`/app`, `/privacy`, `/terms` noindex + follow** — ana sayfa zaten aracı gömdüğü için `/app`'in noindex olması duplicate'i önlüyor, bilinçli görünüyor.
- **`<html lang>` her sayfada doğru.**
- **Görsellerde width/height/sizes eksiksiz** → CLS riski yok.
- Poster ve kategori sayfalarında `Product` / `CollectionPage` / `ItemList` şeması mevcut.

---

## Önerilen sıra

| # | İş | Dosya | Efor |
|---|---|---|---|
| 1 | Footer'ı locale-aware yap | `Footer.tsx` | ~5 dk |
| 2 | Kategori sayfalarını sitemap'e ekle | `sitemap.ts` | ~10 dk |
| 3 | Poster sayfasındaki çift breadcrumb JSON-LD'yi sil | `posters/[slug]/page.tsx` | ~5 dk |
| 4 | `x-default` hreflang | `i18n.ts` + `sitemap.ts` | ~10 dk |
| 5 | og:image / og:locale mirasını düzelt | ilgili `generateMetadata`'lar | ~30 dk |
| 6 | Breadcrumb 2. seviye + hub sayfaları | yeni route'lar | 2–4 saat |
| 7 | Product `offers` (veya şema değişimi) | `posters/[slug]/page.tsx` | ~30 dk |
| 8 | Meta description kırpma | `posters.ts` | ~1 saat |
| 9 | LCP `priority` + kaynak görsel küçültme | `posters/page.tsx`, `public/` | ~1 saat |

---

## Kapsam dışı bırakılanlar

- **Core Web Vitals ölçümü** — `next dev` (Turbopack, HMR, sourcemap) üzerindeki sayılar prod'u temsil etmez. Gerçek CWV için `next build && next start` ya da canlı domain üzerinden Lighthouse/CrUX gerekir. Repo'daki `lighthouse-after.report.json` güncel olmayabilir.
- **Off-page** — backlink profili, Search Console/GA verisi, rakip analizi. Bunlar `seo/wall-design-service-brief.md` ve `seo-90day-plan-2026-05.md` kapsamında.
- **İçerik/keyword derinliği** — bu audit teknik katmanla sınırlı; `Keyword Stats 2026-05-06.csv` üzerinden ayrı bir içerik gap analizi yapılabilir.
- **`seo/` klasöründeki eski dokümanlar** — `wall-design-service-audit.md` ve `wall-design-service-brief.md` artık silinmiş bir sayfayı anlatıyor; arşivlenmeli ya da silinmeli.
