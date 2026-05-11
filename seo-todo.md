# SEO TODO

**Today:** 2026-05-11. Single active action list with target ship dates. Consolidates and replaces former `seo_backlog.md` + `seo-audit-2026-05-08.md` (both deleted 2026-05-11).

Companion docs (not deleted): `seo-90day-plan-2026-05.md` (strategy), `seo-roadmap.md` (long-term plan), `seo/wall-design-service-brief.md` + `seo/wall-design-service-audit.md` (services landing).

Effort: S (≤2 h), M (half-day–day), L (multi-day). Impact: H / M / L.

---

## Durum snapshot — 2026-05-11

**Bugün ship:** 16 kalem (kronolojik DONE log altta). **Production:** 7 commit `main`'e push'landı (HEAD `da93180`); Posters surface ek commit'le push'lanacak.
- ✅ IndexNow auto-submit + key verification (key file 05-10'da committed)
- ✅ GSC indexing: 10/10 spoke URL submitted
- ✅ Twitter cards (10 spoke) + title/desc trim (9 + 5 page) + absolute-title pattern + & → comma fix
- ✅ /privacy + /terms noindex
- ✅ Logo + Footer SVG `aria-hidden` + FramedItem `alt={item.name}` fallback
- ✅ Phase 2d: living-room / above-bed / bedroom / mirror heroes + OG (1600×900 + 1200×630)
- ✅ Frames page OG-only (text-heavy reference, no in-body hero)
- ✅ Templates 8 schematic SVG tile (route handler from `LAYOUTS` source-of-truth)
- ✅ Templates master OG composite (Next 16 file convention, `ImageResponse` 8 schematic'in 2×4 grid'i)
- ✅ Designer `?template={slug}` deep-linking (/app + / mount handlers, templates CTA → `<Link>`, `LayoutSeedButton` orphan deleted)
- ✅ Brand SERP collision: `Organization` JSON-LD `sameAs` array'i 3 owned URL ile genişletildi (Instagram 8.5k + Pinterest TR + Ekşisözlük entry; GitHub'a ek). Etsy (banlandı), Facebook (kullanılmıyor), Trendyol (kapandı), Behance (aktif değil) dahil edilmedi. Google Knowledge Graph'a brand consolidation sinyali, 8.5k IG follower authority akacak.
- ✅ Posters surface (`/posters` listing + `/posters/[slug]` detail) — CollectionPage + ItemList + Product + BreadcrumbList JSON-LD, interactive customizer (Digital/Print/Framed + frame/mat), low-DPI anti-piracy hero, nav + sitemap entries. Detay altta "Posters surface" bölümünde.

**Açık P0 (bu hafta, son tarih 2026-05-17):** 3 item + 1 check
1. Pinterest domain claim + Rich Pins (~15 dk, token bekliyor)
2. Rich Results Test validation (manuel 12 URL — `sameAs` doğrulaması da dahil)
3. Templates anchored inline links from spokes (anchors zaten var, sadece in-content link)
4. GSC indexing follow-up check (2026-05-13–15)

**Açık P1 (bu ay, son tarih 2026-05-31):** 8 item
- Mobile internal-link collapse (Footer responsive)
- Bedroom ↔ above-bed cannibalization fix
- Vintage ↔ frames cannibalization fix
- Hub guide eksik 3 internal link
- Article schema (hub + templates)
- Spoke→spoke Related grid rotation
- /app desktop visually-hidden H1
- Per-spoke keyword H2/H3 batch (6 ek)

---

## Posters surface — 2026-05-11 shipped + açık SEO işleri

**Bugün ship olan altyapı:**
- `/posters` listing page — `CollectionPage` + `ItemList` JSON-LD, indexable, sitemap entry priority 0.8, nav'a "Posters" link'i (4. sıra).
- `/posters/[slug]` detail page — Next 16 `generateStaticParams` ile static prerender, `Product` + `BreadcrumbList` JSON-LD, dynamic `generateMetadata` (title + description + OG image per poster).
- `src/lib/posters.ts` data-driven catalog (`Poster` type + `POSTERS` array + `getPoster(slug)` helper). Sitemap + nav + ItemList otomatik yeni poster eklendiğinde extend olur.
- Per-poster image variants `public/posters/{slug}/`: `tile.jpg` (600×900 listing thumbnail) + `hero.jpg` (1378×2063 detail preview, anti-piracy 200 DPI altında print kalitesi) + `og.jpg` (1200×630 social card).
- `Poster` master PNG (133 MB) `/Poster/` altında, `.gitignore`'a alındı — repo'ya gitmez, local'de kalır.
- Detail page `PosterCustomizer.tsx` interactive island: Digital / Print / Framed seçimi, frame/mat customization (FRAME_PALETTE 4 ton + MAT_PALETTE 1 ton + 0-10 cm slider'lar), wall-designer ile aynı depth recipe (bevel + 4-layer shadow + mat inset + inner well + glass reflection), bidirectional type↔chrome cascade (no-frame click → Print, mat/frame swatch click → Framed seed). Mailto CTA full config'i subject + body'sine işliyor.

### [P1, S, M] Posters listing master OG image
- **Target:** 2026-05-22
- Şu an `/posters` root `opengraph-image.tsx`'e fallback ediyor (generic brand card). Templates page'inde olduğu gibi listing'e özel composite OG yararlı olur — sergilenen poster tile'larından grid composite (Next 16 file convention `src/app/posters/opengraph-image.tsx`, `ImageResponse` + `POSTERS[].slug` üzerinden tile'ları çek).
- Tek poster varken bile bir branded card ürettirir; catalog büyüdükçe otomatik 4-6 tile grid'e dönüşür.

### [P1, S, M] Internal linking → /posters
- **Target:** 2026-05-26
- Nav'da "Posters" var, ama Footer'da yok. Footer columns'a "Shop / Posters" entry ekle.
- Landing'de "Try the planner" CTA bandı yanına "Browse posters" secondary CTA — landing'in conversion path'ini genişletir.
- Spokes'ta organik atıf — örn. `/ideas/living-room-gallery-wall` "anchor piece" bahsi geçen yerde Winter People kartı veya `/posters` link'i (in-context, spammy değil).
- Hub guide içeriği posters surface'ini referans verebilir (planlama sonrası asıl print/file satın alma noktası).

### [P2, M, M] Poster catalog scaling
- **Target:** Q3 2026 (programmatic SEO scaling iş paketiyle birlikte)
- Mevcut catalog: 1 poster (Winter People). Her yeni poster = yeni indexable URL + long-tail keyword fırsatı.
- Slug naming: descriptive + keyword-relevant (örn. `winter-people-aerial-ski`, `mountain-sunset-poster`). Title/description her birinde unique.
- Image üretim workflow per poster: source PNG → `sips` ile tile (600×900 ~80 KB) + hero (1378×2063 ~1 MB, low DPI anti-piracy) + og (1200×630 ~280 KB). Repo'ya tile + hero + og gönderilir; master PNG local kalır.
- Hard cap dikkat: programmatic poster sayfaları da Phase 3'teki "~25 total content pages" hard cap'ine sayılır. Catalog 20+ poster olursa düşünülmesi gerek.

### [P2, when commerce ships] Product schema with Offer + AggregateRating
- **Target:** Commerce flow shipped olduktan sonra (currently inquire-only mailto)
- Detail page `Product` schema şu an `offers` field'ı yok — pricing belirsiz. Stripe/external shop ship olunca:
  - `offers: { "@type": "Offer", price, priceCurrency: "USD", availability: "https://schema.org/InStock", url }`
  - `aggregateRating: { ratingValue, reviewCount }` — sadece review'lar geldikten sonra, fake yok.
- Rich Results Test'te "Eligible for Product rich results" alır, SERP'te price + rating görünür.

### [P2, S, L] Twitter Card validation (posters surface)
- **Target:** Listing + detail için Twitter Card Validator + Facebook Sharing Debugger'da kontrol — `tile.jpg` ve `og.jpg` doğru çekiliyor mu, image dim'leri 1200×630'a düzgün render ediyor mu.
- Twitter `summary_large_image` zaten metadata'da set.

---

## Bu hafta — son tarih 2026-05-17

### [P0, S, H] Brand SERP collision — DONE 2026-05-11
- **Karar:** kullanıcı doğruladı — site'ye ait olan URL'ler:
  - Instagram (`@opendigitalgallery`, 8.5k follower)
  - Pinterest TR (`tr.pinterest.com/opendigitalgallery/`)
  - Ekşisözlük entry (`open-digital-gallery--7237519`)
- **Ait olmayan / dahil edilmeyen:** Etsy shop banlandı, Trendyol mağazası kapandı, Facebook page kullanılmıyor, Behance aktif değil. Hiçbiri `sameAs`'a eklenmedi.
- `src/app/page.tsx:24-29` `Organization` JSON-LD `sameAs` array'i 3 owned URL ile genişletildi (GitHub'a ek):
  - `https://www.instagram.com/opendigitalgallery/`
  - `https://tr.pinterest.com/opendigitalgallery/`
  - `https://eksisozluk.com/open-digital-gallery--7237519`
- **Beklenen etki:** Google Knowledge Graph'a brand consolidation sinyali; 8.5k IG follower authority sinyali siteye akmaya başlayabilir; "opendigitalgallery" araması artık dağılmış sonuçlardan tek-marka panelide birleşmeye doğru gider (Google'ın `sameAs` graph'ı consume etmesi 2-6 hafta).
- **Post-deploy verify:** [Rich Results Test](https://search.google.com/test/rich-results) → `https://opendigitalgallery.com/` → "Detected items" altında `Organization` + `sameAs` 4 URL listeleniyor, error yok.
- **Not:** Etsy shop banlandığı için brand SERP'inde hâlâ görünebilir; reset için Etsy'ye `shop closed` page-update başvurusu ayrı bir task (low priority — banlı shop zaten kendiliğinden de silinir).

### [P0, S, M] Pinterest domain claim + Rich Pins (~15 dk)
- **Target:** 2026-05-13
- `/ideas/*` site'taki en yüksek Pinterest-affinity içerik; OG metadata zaten yerinde, Article Rich Pins claim sonrası otomatik aktive olur.
- **Adımlar:** Pinterest Business → Claimed accounts → Claim website → meta tag → verify
- **Kod:** `src/app/layout.tsx` `metadata`'ya `verification: { other: { 'p:domain_verify': '<token>' } }`
- **Doğrulama:** [Rich Pins Validator](https://developers.pinterest.com/tools/url-debugger/) bir `/ideas/*` URL'ine çek

### [P0, S, M] Rich Results Test validation
- **Target:** 2026-05-14
- Her 12 sitemap URL'ini [Rich Results Test](https://search.google.com/test/rich-results)'e paste'le, error/warning fix'le.
- **Beklenen:** FAQ + Article + Breadcrumbs hepsi "Eligible"; hero'lu spokes "Article image valid".

### [P0, S, M] Templates page anchored inline links from spokes
- **Target:** 2026-05-15
- **Anchor'lar zaten var:** `TemplateCard` her kartta `id={template.slug}` set ediyor (templates page'inde 8 layout slug'ı navigable). Doğrulama 2026-05-11 (deep-linking iş paketinde gözlemlendi).
- **Kalan iş:** her spoke içeriğinde layout adı geçen yerde matching anchor'a inline link ekle. Örnek: couch page metninde "salon-style" → `/templates/gallery-wall-layouts#salon-style`. Above-couch / above-bed / bedroom / living-room / mirror / vintage / hub guide içinde layout name geçen yerleri tara.
- Templates orphan-ish'ten richly inbound'a geçer.

### [check] GSC indexing follow-up
- **Target:** 2026-05-13 → 2026-05-15
- GSC → URL Inspection `/services/gallery-wall-design` → "URL is on Google"?
- GSC → Links → Internal links → service URL 10+ source page'e ulaştı mı?
- `site:opendigitalgallery.com` Google search → indexed sayısı 2 baseline'dan büyüdü mü?

---

## Bu ay — son tarih 2026-05-31

### [P1, M-L, H] Designer `?template={slug}` deep-linking — DONE 2026-05-11
- `App.tsx` useEffect'inde URL `?template={slug}` handler en yüksek priority (sessionStorage transfer ve share-hash'ten önce) — geçerli slug ise `loadDesign(LAYOUTS[slug])`, sonra `history.replaceState` ile URL temizleniyor (share-hash pattern). Geçersiz slug → fallback (boş wall + default seed).
- `EmbeddedApp.tsx` default seed effect'i URL handler ile birleştirildi: URL `?template` varsa o yükleniyor, yoksa landing'in mevcut 5-frame curated composition'ı. `items.length > 0` guard'ı korundu (upstream share-hash override etmesin).
- Templates page CTA: `LayoutSeedButton` (sessionStorage-tabanlı, URL üretmiyordu) → `<Link href="/?template={slug}#tool">`. 8 slug için doğru hrefler emit ediliyor (`tight-grid-2x3`, `tight-grid-3x3`, `salon-style`, `asymmetric-anchor`, `spotlight`, `horizontal-triptych`, `two-line-stagger`, `single-line-ascending`). `#tool` anchor landing'in `<section id="tool">`'una scroll'luyor (Landing.tsx:179), kullanıcı pre-populated editor'a doğrudan iniyor.
- `LayoutSeedButton.tsx` silindi (orphan).
- Smoke test 2026-05-11: `/app?template=salon-style` 200, `/?template=spotlight` 200, `/app?template=does-not-exist` 200 (graceful), CTA hrefs doğru.
- **SEO yan etkisi:** `/?template={slug}` artık 8 ayrı external-link-edilebilir URL — Show HN / Reddit / "best gallery wall planner" listeleri spesifik template'e link verebilir. /app noindex olduğu için bu indexable yüzey landing variant'larında yaşıyor.
- **Post-deploy verify:** curl ile templates page'inden 1 CTA'yı izle, browser'da template'in gerçekten pre-populated geldiğini gözle gör.

### [P1, M, H] Phase 2d — spoke hero görselleri (P0 og:image gap'i) — DONE 2026-05-11
- **Living-room** (10k combined): hero + OG, `<figure>` shipped — `public/seo/living-room-gallery-wall.jpg` + `-og.jpg`.
- **Above-bed** (10k combined): hero + OG, `<figure>` shipped — `public/seo/gallery-wall-above-bed.jpg` + `-og.jpg`.
- **Bedroom** (5k): hero + OG, `<figure>` shipped — `public/seo/bedroom-gallery-wall.jpg` + `-og.jpg`.
- **Mirror** (5k): hero + OG, `<figure>` shipped — `public/seo/mirror-gallery-wall.jpg` + `-og.jpg`.
- **Frames** (50k target, text-heavy reference): **sadece OG** shipped (in-body `<figure>` skip — reference content) — `public/seo/gallery-wall-frames-og.jpg`. `articleJsonLd.image` da bu OG'yi işaret ediyor.
- **Templates 8 tile**: schematic SVG yolu seçildi (photographic değil). `src/app/seo/layouts/[slug]/route.ts` `force-static` route handler `LAYOUTS` source-of-truth'tan SVG render ediyor; `TemplateCard` `<img src="/seo/layouts/{slug}">` ile gösteriyor; sitemap 8'ini `images: [...]`'te listeliyor. Endpoint smoke test 8/8 200 OK, 274–1243 bytes/svg.
- **Templates master OG** (ayrı entry altta): file convention shipped — `og:image` Next 16 tarafından otomatik wire'lanıyor. Tüm og:image gap kapandı.

### [P1, S, M] Templates page master OG image — DONE 2026-05-11
- `src/app/templates/gallery-wall-layouts/opengraph-image.tsx` shipped — Next 16 file convention. `ImageResponse` ile branded backdrop (logo + wordmark + page title + subtitle) üstünde `LAYOUTS`'tan render edilen 8 schematic'in 2×4 grid composite'i. Çıktı 1200×630 PNG, ~34 KB.
- `og:image` meta'sı Next file convention ile otomatik wire'lanıyor — `metadata.openGraph.images` set etmeye gerek yok. Twitter `summary_large_image` da aynı dosyaya fallback.
- Smoke test 2026-05-11: 200 OK, `Content-Type: image/png`, doğru dims, gözle render temiz (her 8 layout slug'ı tek bakışta ayırt edilebilir — spotlight, triptych, staircase, vs.).
- **Post-deploy verify:** Twitter Card Validator + Facebook Sharing Debugger ile `/templates/gallery-wall-layouts` URL'i kontrol edilsin; her ikisinde de yeni grid kart görünmeli.

**Phase 2d og:image gap tamamen kapandı.** Tüm 10 spoke + hub + templates artık social card render ediyor.

### [P1, M, H] Mobile internal-link collapse
- **Target:** 2026-05-26
- `Footer.tsx:57` `hidden md:block` → mobile-first indexing'de Googlebot-Mobile `/`'da spoke graph'ı sıfır görüyor. PageRank distribution problem.
- **Options (önerilen #1):**
  1. Footer'ı responsive yap (`hidden md:block`'u kaldır, mobil için yeniden stylele)
  2. Mobile-only "Browse guides" sheet `SiteHeader`'da
  3. Landing'de Footer CTA üstüne 4-tile "From the gallery wall guides" section (hem mobil hem desktop)

### [P1, S, M] Bedroom ↔ above-bed cannibalization
- **Target:** 2026-05-27
- İki spoke'ta da "How high above the headboard should art hang?" FAQ aynı 15–20 cm cevabıyla — `bedroom gallery wall` (5k/mo) ve `wall art above bed` (5k/mo) için Google yanlış sayfayı seçebilir.
- **Fix:** bedroom = "calm composition / colour / no-faces" angle. Above-bed = "headboard clearance / safety / glazing" angle. Her sayfadan duplicate Q'yu çıkar, yerine one-line cross-link.

### [P1, S, M] Vintage ↔ frames cannibalization
- **Target:** 2026-05-27
- Her ikisinde de "Three-finish mixing rule" (50/30/20) verbatim duplicate.
- **Fix:** frames guide canonical (`gallery wall frames` 50k/mo target) → kuralı tut. Vintage page (`vintage gallery wall` 5k/mo) → bir paragrafa kısalt + `#three-finish-rule` anchor'a cross-link. Anchor'ı frames page'de ekle.

### [P1, S, M] Hub guide eksik internal link'ler
- **Target:** 2026-05-28
- `/guides/how-to-plan-a-gallery-wall` "Related guides" footer (`page.tsx:444-465`) 8 spoke'tan 3'ünü linkliyor.
- **Ekle:** `/guides/gallery-wall-frames`, `/styles/mirror-gallery-wall`, `/templates/gallery-wall-layouts`.

### [P1, S, M] Article schema — hub + templates
- **Target:** 2026-05-28
- `/guides/how-to-plan-a-gallery-wall` bugün HowTo + BreadcrumbList ama Article wrapper yok. Google late-2023'te non-DIY HowTo rich-result eligibility'sini kesti — Article artık primary signal. HowTo'yu Article graph'ının `mainEntity`'si olarak wrap'lemek mümkün.
- `/templates/gallery-wall-layouts` bugün ItemList + BreadcrumbList ama 1,200+ kelime editorial scaffolding'e rağmen Article yok.

### [P1, S, M] Landing'de `gallery wall` head term için editorial paragraf — DONE (commit `7949211`)
- `WhatIsAGalleryWall()` bileşeni `Landing.tsx:308-336` mount'lu (line 35'te `<Hero />` yani embedded editor altında, marketing section'larından önce).
- Copy `settings.tsx:198-211`'de: H2 "How to design a gallery wall" + 2 paragraf definition + design-before-hang argumanı + H3 "Three rules cover most gallery walls" + 3-rule list + ürün CTA paragrafı.
- Toplam ~290 kelime — `gallery wall` head term (50k/mo) kapsamında.
- Live HTML'de render ediliyor (`curl ... | grep "How to design a gallery wall"` doğrulandı).
- 2026-05-11 audit: bu item seo-todo'da açık görünüyordu çünkü iş `seo-audit-2026-05-08.md` yazılmadan ship olmuştu. Stale entry kapatıldı.

### [P1, S, M] Spoke→spoke Related grid rotation
- **Target:** 2026-05-30
- Her spoke'un Related grid'i hard-coded aynı 2-3 kartı (couch / staircase / vintage) gösteriyor. Bedroom ↔ above-bed birbirini linklemiyor.
- **Fix:** her spoke ≥4 sibling'e link versin (8 hand-edit).

### [P1, S, L] `/app` desktop visually-hidden H1
- **Target:** 2026-05-31
- `App.tsx` desktop'ta `<h1>` yok (sadece `MobileBlock` içinde). `/app` `noindex` ama accessibility + Google noindex hint'i ignore edebilir.
- **Fix:** `<h1 className="sr-only">Gallery Wall Designer</h1>` desktop `<main>`'e.

### [P1, S, M] Per-spoke keyword H2/H3 ekleri (batch)
- **Target:** 2026-05-31
- Living-room: H2 **"Gallery wall ideas for the living room"** — `living room gallery wall ideas` + `gallery wall living room` (10k combined)
- Above-bed: H2 **"Wall art above bed by mattress size"** (5k) + H2 **"Over-the-bed décor: art alternatives"** (5k)
- Staircase: H2 **"Staircase wall design with art"** (`staircase wall design` 500/mo High)
- Mirror: H2 **"Asymmetrical mirror walls"** (`asymmetrical wall mirror` 500/mo)
- Frames: H3 **"Black gallery wall frames"** + image (`black gallery wall frames` 500/mo)
- Landing CTA: aynı "Open the gallery wall designer" cümlesi 8x — varyantlar: "Try the planner", "Plan it on screen first" — exact-match anchor density dağıt

---

## Haziran 2026 — yeni spokes & teknik temizlik

### [P2, M, M] `/ideas/family-gallery-wall`
- **Target:** 2026-06-10
- `family wall decor` **5k/mo High** + perfect intent (uploading family photos = canonical tool use case). Audit'in eklediği yeni keyword — orijinal programmatic listede yoktu, mudroom/dorm-room'dan daha değerli.
- Fully original (800+ unique kelime, room-specific dimension rules, fixture interactions). Boilerplate Helpful Content Update penalty riski.

### [P2, M, M] `/styles/black-and-white-gallery-wall`
- **Target:** 2026-06-17
- `black and white gallery wall` 500/mo + `black gallery wall frames` 500/mo. Frames guide içeriği zaten yarısını cover ediyor.

### [P2, M, M] `/styles/modern-gallery-wall`
- **Target:** 2026-06-24
- `modern gallery wall` 500/mo. Original programmatic listesinde zaten.

### [P2, M, M] `/templates/gallery-wall-frame-sets` *veya* mevcut sayfada H2 expansion
- **Target:** 2026-06-26
- `gallery wall frame set` **5k/mo High** + `gallery wall sets` 500. Frames guide zaten `page.tsx:300-347`'de comparison içerikli — `#sets-vs-pieces` anchor ekle, TOC'tan link.

### [P2, M, L] IndexNow incremental upgrade (opsiyonel)
- **Target:** 2026-06 (yeni page eklenirse)
- `scripts/notify-indexnow.mjs` bugün her deploy'da tüm 12 URL'i POST'luyor (IndexNow handle ediyor, penalize yok ama inefficient).
- Upgrade: GitHub Action `git diff` ile değişen URL'leri çıkarsın, sadece onları POST'lasın.

### [P2, S, L] www → apex 301 (Vercel)
- **Target:** 2026-06-28
- Bugün 308 (Vercel default, technically "temporary"); 301 SEO weight transfer için preferred.
- Fix: Vercel dashboard → Domains → "Permanent Redirect"; veya `next.config.ts` `redirects()`.

### [P2, S, L] Inline logo SVG accessibility — DONE 2026-05-11
- `Logo.tsx:14` + `Footer.tsx:63` logo SVG'lerine `aria-hidden="true"` eklendi. (`aria-label="opendigitalgallery"` yanlış olurdu — her iki kullanım yerinde de yanlarında zaten visible `<span>opendigitalgallery</span>` brand text var; screen reader marka adını çift okuyacaktı.)
- `Landing.tsx:62-86` referansı eski/yanlıştı — Landing'de logo SVG yok (o satırlar bugün `aria-hidden` gradient backdrop).
- Ek: `FramedItem.tsx:401` `alt=""` → `alt={item.name ?? ""}`. Kullanıcı `UploadNameModal`'da isim verdiyse screen reader okusun; isimsiz frame'ler decorative kalır.
- Lighthouse 2026-05-11 informational note ("Informative elements should aim for short, descriptive alternate text") bu fix ile karşılandı.

---

## Q3 2026 (Temmuz–Eylül) — outreach + content depth + features

### Outreach / backlinks (sıra: Jul → Aug)
- **Show HN** — Tue–Thu morning ET. Hook: "Show HN: Free gallery wall designer at real cm scale, no signup, open source."
- **Product Hunt** — Sunday-night scheduled, maker comment ready.
- **GitHub** — repo PR'lı: `awesome-design-tools`, `awesome-self-hosted`, `awesome-css-tools`. Topics: `gallery-wall`, `interior-design`, `design-tool`.
- **Reddit** — `r/SideProject` + `r/InternetIsBeautiful` (mod-tolerant) önce. Sonra `r/InteriorDesign`, `r/HomeDecorating`, `r/HomeImprovement`.
- **Apartment Therapy / The Spruce / HGTV / Real Simple** — "Best free gallery wall planning tools 2026" roundup outreach.
- **YouTube** — 60–90s "Plan a gallery wall in 2 minutes" demo, planner URL in description.
- **CSS-Tricks / Smashing Magazine** — open-source Next 16 + Canvas write-up.

### Content depth
- Hub guide 2k → 4k kelime (derin section'lar, embed video).
- Hub FAQ 5–7 → 12–15 Q.
- "Real user designs" gallery — opt-in showcase, social proof + indexable content.

### Features (competitive parity — competitor analiz audit'te detaylı)
- **Hanging-guide / shopping-list PDF export (L, M)** — gallery-planner.com parity. Frame size, gap measurement, hanging order. Pure feature work + shareable artifact → inbound links.
- **AI auto-layout suggestion (M, M)** — gallery-planner Smart Fill / pixa.com parity. N upload → 8 mevcut template'ten birini öner. "Suggest layout" button, template'ler zaten var, cheap to ship.

### Schema additions (önkoşullar var olunca)
- **VideoObject** on landing — demo video shipped olduktan sonra.
- **aggregateRating** on `SoftwareApplication` — Show HN / Product Hunt feedback geldikten sonra real review counts ile. Fake yok.
- **GA4 ↔ GSC link** — Admin → Property Settings → Search Console links. Query-level data GA4 içinde.

### Programmatic SEO scaling (Phase 2b spokes prove olduktan sonra)
- **Hard cap ~25 total content pages.** Üstü templated farming sinyali.
- **Rooms** (after family + Phase 2b'nin 5'i): kitchen, bathroom, hallway, dining-room, office, nursery, entryway, mudroom, basement, dorm-room. Her biri fully original, 800+ unique kelime — boilerplate Helpful Content Update penalty.
- **Styles** (after modern + B&W): eclectic, bohemian, minimalist, scandinavian, mid-century.

---

## Karar bekleyen (tarihsiz — kullanıcı input'u gerekli)

- **PDF lead magnet** — "no signup" pozisyonunu çelmez mi? Karar gerekiyor ship etmeden önce.
- **Programmatic spokes hard cap (~25 total)** — Phase 3'te geçilmemesi gereken sınır; teyit.

---

## Son 30 günde DONE log

- **2026-05-11** — Posters surface ship: `/posters` listing (CollectionPage + ItemList JSON-LD, indexable, sitemap priority 0.8) + `/posters/[slug]` detail (Product + BreadcrumbList JSON-LD, `generateStaticParams` static prerender). Catalog `src/lib/posters.ts` data-driven (Poster type + POSTERS array + getPoster helper) — yeni poster eklemek sitemap + nav + ItemList'i otomatik genişletir. Interactive `PosterCustomizer.tsx` client island: Digital/Print/Framed + 4 frame colour + 1 mat colour + 0-10 cm slider'lar + wall-designer ile bit-identical depth recipe + bidirectional type↔chrome cascade + mailto inquiry CTA. Per-poster `tile.jpg` + `hero.jpg` (low-DPI anti-piracy, <200 DPI tüm print size'larda) + `og.jpg` variants. Master PNG `/Poster/` .gitignore'da, repo dışında kalır.
- **2026-05-11** — Brand SERP collision: `Organization` JSON-LD `sameAs` array'i (`src/app/page.tsx:24-29`) GitHub'a ek 3 owned URL ile genişletildi. İlk commit (`9f78980`) Etsy + Facebook + IG + Pinterest www. dahil etti; kullanıcı daha sonra Etsy'nin banlandığını, FB/Behance/Trendyol'un kullanılmadığını netleştirdi. Düzeltme commit'i (`da93180`) `sameAs`'ı sadece sahip olunan 3 URL'e indirdi: Instagram (`@opendigitalgallery` 8.5k), Pinterest TR (`tr.pinterest.com/opendigitalgallery/`), Ekşisözlük entry (`open-digital-gallery--7237519`). Post-deploy verify: Rich Results Test → Organization detection + 4-URL `sameAs` array + URL'lerin profile resolve etmesi. Google'ın Knowledge Graph'ta brand consolidation'ı tipik 2-6 hafta sürer.
- **2026-05-11** — Designer `?template={slug}` deep-linking: `App.tsx` + `EmbeddedApp.tsx` mount'larda URL handler en yüksek priority (load → URL clean, share-hash pattern); templates kart CTA'ları `LayoutSeedButton`'dan `<Link href="/?template={slug}#tool">`'a; `LayoutSeedButton.tsx` orphan silindi. 8 deep-link URL artık external-linkable.
- **2026-05-11** — Templates master OG image: `src/app/templates/gallery-wall-layouts/opengraph-image.tsx` (Next 16 file convention). `ImageResponse` branded backdrop + `LAYOUTS`'tan 8 schematic'in 2×4 grid composite'i. 1200×630 PNG ~34 KB; `og:image` meta auto-wired. Tüm og:image gap kapandı.
- **2026-05-11** — Templates 8 schematic SVG tile: `src/app/seo/layouts/[slug]/route.ts` `force-static` + `generateStaticParams`, `LAYOUTS`'tan SVG render. `TemplateCard` her layout'u tile olarak gösteriyor; sitemap 8 URL'i `images: [...]`'te. Endpoint test 8/8 200 OK, 274–1243 B/svg, toplam ~6.6 KB.
- **2026-05-11** — Phase 2d hero ship'leri: living-room + above-bed + bedroom + mirror tam hero (1600×900 + 1200×630 OG); frames OG-only (text-heavy reference, no in-body figure). 5 sitemap entry'sine `images: [...]`; 5 `articleJsonLd.image`; 4 in-body `<figure>` Phase 2a pattern aynısı. dateModified hepsi 2026-05-11'e bump'landı.
- **2026-05-11** — Inline logo SVG + frame alt accessibility: `Logo.tsx:14` + `Footer.tsx:63` `aria-hidden="true"` (yanında brand text var, decorative). `FramedItem.tsx:401` `alt=""` → `alt={item.name ?? ""}`. Lighthouse 2026-05-11 informational note karşılandı.
- **2026-05-11** — IndexNow auto-submit shipped: `scripts/notify-indexnow.mjs` + `postbuild` gate (sadece `VERCEL_ENV=production`'da çalışıyor); smoke test 200 OK / 12 URL.
- **2026-05-11** — GSC indexing: tüm 10 spoke URL Request Indexing'e gönderildi (8 → 2026-05-10, kalan 2 → 2026-05-11).
- **2026-05-11** — Twitter cards: 10 spoke'a `metadata.twitter` block. Couch/staircase/vintage `openGraph.images`'ten miras; diğer 7 text-only (Phase 2d hero'lara gated; artık tümünde OG var). Commits: `88641b2`.
- **2026-05-11** — Spoke title trim (9 page) + meta description trim (5 page: frames 172→135, templates 178→133, above-bed 161→137, vintage 169→128, mirror 159→143). Absolute title pattern ile site suffix drop. Final `<title>` char count'lar: hub 52, frames 52, templates 47, couch 57, staircase 53, living-room 56, bedroom 51, above-bed 50, vintage 54, mirror 55 — hepsi ≤60. Commits: `88641b2`, `4e3864c`, `e099bd4`.
- **2026-05-10** — `/privacy` + `/terms` noindex (`robots: { index: false, follow: true }`) + sitemap'ten kaldırıldı. Footer link'leri `follow: true` ile PageRank akmaya devam ediyor.
- **2026-05-10** — IndexNow key verified: `public/c332db8348b74bb49a16da5ee45f86a1.txt`.

---

## Skipped — bilerek pas

- **Lighthouse "Legacy JavaScript" finding (14 KiB savings claim) — skip.** Diagnostic 2026-05-11: polyfill kaynağı Next 16'nın `client/index.js` + `client/app-globals.js`'in unconditional `require("../build/polyfills/polyfill-module")` import'u. `polyfill-module.js` 1.38 KiB minified (3 polyfill: `Array.prototype.at`, `Array.prototype.flat`, `Promise.prototype.finally`). Browserslist / SWC target / next.config flag'leri etkisiz — hardcoded import. Lighthouse'un 14 KiB rakamı yanıltıcı; etrafındaki runtime byte'larını dahil ediyor. Gerçek savings ≤2 KiB. Çözüm rotaları: (1) skip, (2) patch-package ile node_modules'ı boşalt — her `next` upgrade'inde patlar, (3) upstream issue. Perf 96 baseline'da bu maddeyi tekrar açmaya değmiyor.
- **Lighthouse "Network dependency tree" (322 ms) — skip.** Critical path zaten kabul edilebilir; same-origin asset, preconnect kandidat'ı yok.
- **Lighthouse "Render blocking CSS" (50 ms) — skip.** 50 ms gerçek duration negligible; critical CSS inline optimize-için-optimize.

---

## Reference

- **Lighthouse desktop baseline (2026-05-08):** Perf 96 / LCP 1.24s / CLS 0.002 / TBT 0ms.
- **Sitemap:** 12 public URL (`/services/gallery-wall-design` priority 0.9 dahil).
- **Keyword data:** `Keyword Stats 2026-05-06 at 22_04_14.csv` — UTF-16 LE, tab-delimited, 7,149 row, US Google Ads Keyword Planner export. Monthly columns 15-26 boş; sadece 12-month avg dolu (seasonality analizi yapılamaz).
- **IndexNow key:** `c332db8348b74bb49a16da5ee45f86a1` (verified). Key location: `https://opendigitalgallery.com/c332db8348b74bb49a16da5ee45f86a1.txt`.
- **Anchor IDs that need to exist** (P0 + P1 fix'lerinin bağımlısı): templates page'de 8 layout slug'ı, frames guide'da `#three-finish-rule`, frames guide'da `#sets-vs-pieces`.
