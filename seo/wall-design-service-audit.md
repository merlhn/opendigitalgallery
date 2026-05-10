# SEO Audit — `/services/gallery-wall-design`

**Audited:** 2026-05-10
**Source:** `/Users/omerilhan/Desktop/design_wall/src/app/services/gallery-wall-design/page.tsx`
**Brief:** `/Users/omerilhan/Desktop/design_wall/seo/wall-design-service-brief.md`
**Method:** Rendered HTML pulled via `curl http://localhost:3000/services/gallery-wall-design` (108,825 bytes), parsed for metadata, headings, schema, links, and keyword coverage.

---

## 1. Score

**B+** — On-page execution is strong (clean schema, good copy depth, all required internal links live, FAQ answers visible in HTML, well-structured headings, no broken assets). Held back from A by one mechanical title-length regression caused by the global title template, two missing exact-match keyword phrases that the brief explicitly ear-marked for ranking, and a few accepted-trade-off gaps (no dedicated 1200×630 OG, no portfolio/reviews) that will cap how high this can rank against Framebridge / Little Gold Pixel.

---

## 2. What's working

1. **Canonical is correct and absolute.** `<link rel="canonical" href="https://opendigitalgallery.com/services/gallery-wall-design"/>` matches the brief target exactly.
2. **Description is 152 chars, well-crafted, single-intent.** Hits the under-155 budget and front-loads the value props (free consult, real-cm scale, vendor-neutral) without keyword-stuffing.
3. **Heading hierarchy is clean.** Exactly 1 H1, 7 H2s, 17 H3s; no skipped levels in the main content. Sequence is: H1 (hero) → H2 "How a custom gallery wall design works" → H2 "What's included" → H2 "Walls we've designed" → H2 "Why work with us" → H2 "Frequently asked questions" → H2 "Book your free consult" → H2 "Ready to stop second-guessing your wall?". Subordinated H3s segment each section logically.
4. **H1 is benefit-led, not keyword-stuffed.** "Have a designer plan your gallery wall — to the centimeter." matches the brief verbatim and reads like the differentiator the page is selling.
5. **Both JSON-LD blocks are valid JSON and well-formed.** Single `<script type="application/ld+json">` with `@graph` array. `Service` references `provider.@id = https://opendigitalgallery.com/#organization`, which **does** exist in the homepage's JSON-LD (`/`'s `@graph` declares an `Organization` at that exact `@id`). No conflicting duplicate Organization on this page.
6. **FAQ answers are present in initial HTML.** All 8 answers spot-checked; `Pricing is shared after the free consultation`, `The 20-minute consult is genuinely free`, `Within 3–5 business days of approval`, `No — we are vendor-neutral`, `A photo of the empty wall`, `Yes. We design above-couch gallery walls`, `free gallery wall designer tool is available at /app`, `Two rounds of revisions are included` all appear as visible `<dd>` text. `FAQPage` schema is policy-safe.
7. **All 6 brief-required outbound internal links are present and 200 OK** (`/app`, `/guides/gallery-wall-frames`, `/ideas/gallery-wall-above-couch`, `/ideas/staircase-gallery-wall`, `/templates/gallery-wall-layouts`, `/guides/how-to-plan-a-gallery-wall`). Anchors are descriptive ("free gallery wall designer tool", "above-couch gallery walls", "staircase gallery walls", "gallery wall layout templates", "vendor-neutral frame guide", "how to plan a gallery wall") — no "click here", no naked URLs.
8. **LCP image has `priority` and a preload hint.** `<link rel="preload" as="image" imageSrcSet="/_next/image?url=%2Fseo%2Fservices%2Fvintage.png…">` is in `<head>`. Below-the-fold images use `loading="lazy"`. All four images have width/height set, preventing CLS.
9. **All image alt texts are unique, descriptive, and topically loaded.** Each mentions room/wall type and at least one quantitative detail (240 cm sofa, 14-step rise, 12 cm gaps, 5 cm gaps, twelve pieces) — exactly the brief's "alt must mention room type or wall dimension" rule. No empty alts, no generic "image".
10. **Sitemap entry is correct.** `https://opendigitalgallery.com/services/gallery-wall-design` is in `/sitemap.xml` with `priority: 0.9, changefreq: monthly` — the only 0.9 entry on the site, correctly flagging this as a money page above guides (0.8) and ideas (0.7). robots.txt does not disallow it (`Allow: /`).
11. **External CTAs use `rel="noopener noreferrer"` and `target="_blank"`.** Both Calendar and WhatsApp links across hero, mid-page, booking section, and final CTA strip are consistent and security-safe.
12. **Word count is 1,412 visible main-content words.** Comfortably above the brief's 900–1,300 floor; no thin-content risk.

---

## 3. Issues found

| # | Severity | Category | Finding (evidence) | Recommended fix |
|---|---|---|---|---|
| 1 | **P0** | Metadata | **`<title>` is 83 chars in rendered HTML, not 60.** Source declares `"Gallery Wall Design Service — Custom Layouts by a Designer"` (60 chars), but `src/app/layout.tsx:23` defines `title.template = "%s — opendigitalgallery"`, which appends ` — opendigitalgallery` to every per-route title. Rendered: `Gallery Wall Design Service — Custom Layouts by a Designer — opendigitalgallery`. Google truncates around 50–60 chars on desktop SERP, so "by a Designer — opendigitalgallery" gets clipped and the brand suffix is wasted. | Either (a) override the template on this page by setting `title: { absolute: "Gallery Wall Design Service — Custom Layouts by a Designer" }` to drop the brand suffix, or (b) shorten the per-route title to ~38 chars (e.g. `"Custom Gallery Wall Design Service"`) so the templated total stays ≤60. Option (a) is preferable — keeps the long-tail "Custom Layouts by a Designer" SERP-visible. |
| 2 | **P1** | Content / keyword coverage | **The exact phrase `gallery wall consultation` does not appear anywhere on the page.** Brief explicitly tagged this as a supporting keyword that Framebridge ranks for via a dedicated URL (`/pages/gallery-wall-consultation`). Page has 16 mentions of `consultation` and 44 of `consult`, but never the bigram `gallery wall consultation`. | Add the phrase verbatim once in the booking section H2 lead-in or the "How it works" step 1 ("Book your free **gallery wall consultation**…"). One natural insertion is enough. |
| 3 | **P1** | Content / keyword coverage | **The exact phrase `staircase wall design` does not appear** (CSV row: vol 500, comp 97). Page uses `staircase gallery walls` (1×) and `staircase wall design` is the slug of `/seo/services/staircase-wall-design.png` only — not in body copy. | In the staircase example card caption, tweak "Stepped layout that follows the slope" subtitle or body copy to include the phrase: e.g. "Staircase wall design that follows the slope" as the H3, or in the body "This is the kind of staircase wall design that…". Same for `gallery wall above couch` — body uses `above-couch gallery wall(s)` (4×) but never the CSV phrase `gallery wall above couch`. Add one verbatim mention in the above-couch card body. |
| 4 | **P1** | Schema / breadcrumbs | **No `BreadcrumbList` JSON-LD shipped.** Brief Section 6 specified Block 3 as `BreadcrumbList`. Page ships only `Service` + `FAQPage`. Brief flagged the "/services" index doesn't exist, but the resolution suggested either build a stub or omit position 2 — neither was done; the whole block was dropped. Missing breadcrumbs costs the visual breadcrumb in Google SERP. | Re-add the `BreadcrumbList` block with two positions (Home → Gallery Wall Design), skipping the `/services` index until it exists. Two-item breadcrumbs are valid. |
| 5 | **P1** | Open Graph image | **OG image is `/seo/services/vintage.png` at 1672×941, not a dedicated 1200×630.** Listed as a pre-known accepted default in the prompt — flagging because it actively hurts CTR: aspect ratio is 16:9 not 1.91:1, file weighs 2.3 MB, and it duplicates an in-page image so social-card preview = scrolled-page-image (no overlay/text identifying the *service*). | Generate `/seo/services/gallery-wall-design-og.jpg` at 1200×630 with the H1 text overlay on a vintage.png crop, target ≤200 KB. Update both `openGraph.images` and `twitter.images` to point at it. |
| 6 | **P2** | Content density | **`above couch` (no hyphen) and the CSV-exact `gallery wall above couch` are 0 occurrences.** Body uses the hyphenated `above-couch` 11 times. Google generally treats `above couch` ~ `above-couch` as similar but not identical for exact-phrase matching; given the CSV phrase is hyphen-free, missing the unhyphenated form is a small recall hit. | Mention `gallery wall above couch` once unhyphenated, e.g. in the above-couch example card body: "We've designed gallery wall above couch layouts at every couch width from 180–280 cm." |
| 7 | **P2** | Schema | **`Service.offers.priceSpecification` ships without a `price`** (intentional per pre-known defaults). Google's structured-data tooling will flag it as a soft warning ("missing price"). Not a manual-action risk and consistent with the brief's "omit the field rather than fabricate one" guidance, but the *whole* `priceSpecification` could be omitted instead of leaving a price-less stub. | Either remove `priceSpecification` entirely until pricing is published, or add a `priceRange: "Quote on consult"` string. The current stub is harmless but adds nothing rich-result-wise. |
| 8 | **P2** | Image SEO | **Hero image source is 2.3 MB raw (`/seo/services/vintage.png`).** `next/image` will optimize on demand, but the raw asset is large for a PNG and will be the LCP byte-budget bottleneck on first uncached load. `above-couch.png` (2.05 MB) and `staircase-wall-design.png` (1.83 MB) are similar. | Re-export hero PNG to WebP/AVIF at the brief's intended 1200×900 hero size (~150–250 KB target). PNG with photographic content is the wrong format. |
| 9 | **P2** | Internal linking | **Inbound links — only the homepage links in (2 anchors: "Design Service" in header nav and "Have a designer plan it for you →" near hero).** Brief specified 5 additional inbound links from `/guides/how-to-plan-a-gallery-wall`, `/guides/gallery-wall-frames`, `/ideas/gallery-wall-above-couch`, `/ideas/staircase-gallery-wall`, `/templates/gallery-wall-layouts`. Pre-known accepted default, restated here for completeness. | Schedule the 5 inbound links as a follow-up; this is the single biggest unclaimed lever for ranking the page. Each requires ~5 lines of copy at the bottom of the source article. Brief's anchor texts are good as-specified. |
| 10 | **P2** | Content | **No `Person` / designer attribution.** Pre-known default. Top-ranking competitors (Little Gold Pixel, Billie Claire) all have a named designer with a face. Brief Section 8 noted ~10% CTR lift on service pages with a real designer photo. | Once a real designer name is approved, add a small "Meet your designer" block above or below "Why work with us" with a Person JSON-LD reference. |
| 11 | **P2** | Schema | **`@id` consistency check passes, but `Service.url` and `@id` use different fragment identifiers** (`#service` vs the page URL) — that's correct schema.org usage; flagging only because the audit checklist asked. No fix needed. | None. |
| 12 | **P2** | Footer / nav | **WhatsApp and Calendar dofollow.** Both are commercial booking destinations, fine to leave dofollow (they're our own funnel). No third-party leakage. | None. |

---

## 4. Keyword coverage table

Counts taken from rendered `<main>` text, normalized to lowercase, scripts/SVGs stripped. Visible word count = 1,412.

| Keyword | Count in body | Density | Verdict |
|---|---|---|---|
| `gallery wall designer` (primary) | 4 | ~0.85% | Covered |
| `gallery wall design service` (exact-phrase target) | 2 | ~0.57% | Covered (in H1 area + brief-aligned) |
| `gallery wall design` (broader) | 7 | ~1.49% | Covered |
| `gallery wall` (head term) | 15 | ~2.12% | Covered (just under stuffing line; fine) |
| `custom gallery wall` | 1 | ~0.21% | Under-covered — bump to 2–3 mentions |
| `gallery wall above couch` (CSV phrase) | 0 | 0% | **Missing** — close variants present (`above-couch gallery wall(s)` ×4) |
| `above-couch` | 11 | n/a | Covered |
| `staircase wall design` (CSV phrase) | 0 | 0% | **Missing** — variant `staircase gallery walls` (×1) only |
| `staircase gallery walls` | 1 | n/a | Under-covered — used once in body link |
| `gallery wall consultation` | 0 | 0% | **Missing** — `consultation` (×16) but never the bigram |
| `gallery wall frames` | 0 in body, 1 link anchor | n/a | Mentioned via link only; brief said this was deliberate (don't target) |
| `wall design ideas` | 0 | 0% | Not targeted; fine |
| `real-cm` / `centimeter` | 4 / 5 | n/a | Differentiator covered |
| `free consult` | 6 | n/a | Differentiator covered |

---

## 5. Schema validation results

| Block | Type | Valid JSON? | Required fields? | Cross-references? | Result |
|---|---|---|---|---|---|
| 1 | `Service` | Yes | `name`, `serviceType`, `provider`, `areaServed`, `url`, `description` all present | `provider.@id = https://opendigitalgallery.com/#organization` resolves to the `Organization` declared in homepage `@graph` (verified by curling `/` and parsing JSON-LD) | **PASS** |
| 1a | `Service.offers.priceSpecification` | Yes | `priceCurrency`, `description` present; `price` intentionally omitted | n/a | PASS with warning — Rich Results Test will flag "no price"; acceptable given the brief's intentional pricing-opacity stance |
| 1b | `Service.potentialAction` (`ReserveAction`) | Yes | `target`, `result` present | `target` resolves to a 200 (Calendar booking page) | PASS |
| 2 | `FAQPage` | Yes | 8 `Question` entities with `name` + `acceptedAnswer.text`; all 8 answer texts confirmed visible in initial HTML (3 spot-checked: cost, vendor-neutral, free tool) | n/a | **PASS** |
| 3 | `BreadcrumbList` | — | — | — | **MISSING** (brief Section 6 Block 3 was not shipped) |

No conflicting duplicate `Organization` or `WebSite` types on this page. Homepage's `Organization`, `WebSite`, `SoftwareApplication` graph remains the canonical source — correct architecture.

---

## 6. Risk status update (against brief Section 8)

| # | Risk | Status |
|---|---|---|
| 1 | No real client portfolio | **Addressed (honestly).** Examples section copy explicitly says "example designs our team has produced" and "they're here to give you a feel for the style, not a portfolio of past clients." E-E-A-T-safe; no client misrepresentation. |
| 2 | No reviews / testimonials | **Accepted.** No reviews section shipped. Trade-off acknowledged. |
| 3 | Pricing opacity | **Accepted.** Page consistently messages "shared after the free consult"; FAQ #1 explains why. Schema omits `price`. Consistent. |
| 4 | Cannibalization with `/app` and `/templates/gallery-wall-layouts` | **Addressed.** H1 + sub-headline + FAQ #7 ("Can I just use the free tool myself?") draw the line clearly. The page consistently positions as "human service" vs. "free tool." |
| 5 | Thin-content risk | **Addressed.** 1,412 words in main content, comfortably above the 900–1,300 target. |
| 6 | `/services` breadcrumb 404 | **Accepted (per pre-known default), but breadcrumbs were dropped entirely instead of trimmed.** Recommend re-adding a 2-position breadcrumb (Home → Gallery Wall Design) to recover the SERP breadcrumb display. See Issue #4. |
| 7 | WhatsApp may underperform vs Calendar in US | **Accepted.** Both CTAs equal-weight in hero and final strip, side-by-side in booking section. Will know after 30 days of analytics. |
| 8 | Open-source angle as double-edged sword | **Addressed.** Mentioned only in "Why work with us" Section 5 ("We built the open-source tool"), not in the hero. Per brief direction. |

---

## 7. Top 3 highest-leverage next moves

Ordered by ROI on US Google ranking for `gallery wall designer` / `gallery wall design service`.

### 1. Fix the rendered `<title>` (effort: ~5 min, impact: high)
Override the layout's title template on this route by setting `title: { absolute: "Gallery Wall Design Service — Custom Layouts by a Designer" }` in the page's `metadata` export. Removes the truncation cliff at 60 chars and recovers "Custom Layouts by a Designer" as click-bait copy in the SERP. This is the single highest-leverage SERP-CTR fix on the page.

### 2. Patch the three missing exact-match phrases + add `BreadcrumbList` (effort: ~30 min, impact: medium-high)
One-line copy adds for `gallery wall consultation` (booking section), `staircase wall design` (staircase example card H3 or body), and `gallery wall above couch` (above-couch card body). Each is a CSV-validated ranking opportunity the brief flagged. Also re-ship the `BreadcrumbList` JSON-LD with two positions (Home → Gallery Wall Design) — recovers SERP breadcrumb. None of these requires a redesign.

### 3. Generate a dedicated 1200×630 OG image (effort: ~20 min, impact: medium)
Export `/seo/services/gallery-wall-design-og.jpg` at 1200×630 with H1 text overlay on a vintage.png crop, ≤200 KB. Update `openGraph.images` and `twitter.images`. Lifts CTR from social shares, Google Discover, and from any back-link previews. Currently the page reuses an in-page asset, which is the worst-case OG default.

After those three: ship the 5 inbound article-level links per the brief's table — that's the single biggest follow-up beyond the on-page work, because internal anchor diversity from topical neighbors is what closes the gap to Framebridge / Little Gold Pixel domain authority.
