# SEO Backlog

Open items deferred from Phase 2 work. Each item targets a specific SEO surface or roadmap milestone that wasn't blocking the main path.

---

## Pending GSC Request Indexing (quota carry-over)

Daily Request Indexing quota (~10–12/property) was hit on 2026-05-07. Three URLs still need to be submitted manually after the UTC 00:00 reset (next attempt earliest 2026-05-08):

- `https://opendigitalgallery.com/styles/mirror-gallery-wall`
- `https://opendigitalgallery.com/guides/gallery-wall-frames`
- `https://opendigitalgallery.com/templates/gallery-wall-layouts`

GSC → URL Inspection → paste URL → Test live URL → Request Indexing. Sitemap-driven discovery still picks these up over time, but manual indexing collapses the lag from days to hours.

---

## Phase 2d — Hero images for Phase 2b spokes

Six new spokes deployed in Phase 2b ship text-only. Hero image integration follows the Phase 2a pattern (1600×900 article hero JPG + 1200×630 OG variant cropped from same source) once images are sourced.

**Pages awaiting image integration:**

| Slug | Image needed |
|---|---|
| `/ideas/living-room-gallery-wall` | 1 hero (room scene) |
| `/ideas/bedroom-gallery-wall` | 1 hero (over-headboard scene) |
| `/ideas/gallery-wall-above-bed` | 1 hero (different angle than bedroom — close to headboard, lighter frames) |
| `/styles/mirror-gallery-wall` | 1 hero (mirror-and-frame mixed wall) |
| `/guides/gallery-wall-frames` | 1 hero (frame ladder display, optional — text-heavy guide) |
| `/templates/gallery-wall-layouts` | 8 small template visualizations (~600×600 each), one per template card. **Different shape** than spoke heroes. |

**Per spoke integration steps (re-applies the Phase 2a pattern):**

1. Convert source PNG → article hero JPG:
   ```
   sips -Z 1600 source.png --out public/seo/{slug}.jpg -s format jpeg -s formatOptions 85
   ```
2. Generate cropped 1200×630 OG variant:
   ```
   sips -Z 1200 source.png -c 630 1200 --out public/seo/{slug}-og.jpg -s format jpeg -s formatOptions 88
   ```
3. Page TSX:
   - `import Image from "next/image"` at top
   - `<figure className="mt-10 -mx-4 md:-mx-6 lg:mx-0 lg:rounded-2xl overflow-hidden bg-surface">` between byline and intro paragraph
   - `<Image src="/seo/{slug}.jpg" alt="..." width={1600} height={900} priority sizes="(max-width: 1024px) 100vw, 768px" className="w-full h-auto" />`
4. `articleJsonLd.image = "https://opendigitalgallery.com/seo/{slug}.jpg"`
5. `metadata.openGraph.images = [{ url: "/seo/{slug}-og.jpg", width: 1200, height: 630, alt: "..." }]`
6. `sitemap.ts` entry: `images: [`${SITE_URL}/seo/{slug}.jpg`]`

**Templates page is different.** It needs 8 small per-template visualizations (~600×600 each), not one hero. Cards in the existing `<Layout>` component slot above the summary text. Sitemap can list all 8 in `images: [...]`.

---

## Designer query-param deep-linking

`/templates/gallery-wall-layouts` cards currently link to landing `/`. Designer doesn't yet accept a `?template={slug}` query param to pre-load a layout. Once supported, the template page becomes much higher-value (one click → layout in editor).

**Required designer changes:**

- `/app` and landing `/` both handle `?template={slug}` query param on mount
- Pre-populate the wall state with the matching template's frame positions/sizes
- Surface the template name in the UI (so the user knows which template loaded)
- Falls back gracefully if slug is unknown (just loads empty wall, no error)

**Template slugs the designer should support:**

```
tight-grid-2x3
tight-grid-3x3
salon-style
asymmetric-anchor
spotlight
horizontal-triptych
two-line-stagger
single-line-ascending
```

Once shipped, update template card hrefs from `/` to `/?template={slug}` and the cards' anchor text becomes the conversion driver.

---

## Phase 3 candidates (90-day plan items)

These are content/outreach items from the original SEO roadmap that haven't been started.

### Outreach / backlinks

- **Show HN** — "Show HN: Free gallery wall designer at real cm scale, no signup, open source." Tue–Thu morning ET launch.
- **Product Hunt** — scheduled Sunday-night launch with maker comment ready.
- **GitHub** — repo PR'd to `awesome-design-tools`, `awesome-self-hosted`, `awesome-css-tools`. Add topics: `gallery-wall`, `interior-design`, `design-tool`.
- **Reddit** — `r/SideProject` and `r/InternetIsBeautiful` first (mod-tolerant). Then `r/InteriorDesign`, `r/HomeDecorating`, `r/HomeImprovement`.
- **Apartment Therapy / The Spruce / HGTV / Real Simple** — outreach for "Best free gallery wall planning tools 2026" roundup mentions.
- **Pinterest Business** — claim domain, 5–10 vertical pins per `/ideas/*` page (1000×1500), Rich Pins via existing OG metadata.
- **YouTube** — 60–90s "Plan a gallery wall in 2 minutes" demo, planner URL in description.
- **CSS-Tricks / Smashing Magazine** — open-source Next 16 + Canvas implementation write-up.

### Programmatic SEO scaling

Once Phase 2b's 4 room spokes (above-couch, staircase, living-room, bedroom, above-bed) prove out, expand `/ideas/{room}-gallery-wall` with 9 more rooms:

```
kitchen / bathroom / hallway / dining-room / office / nursery / entryway / mudroom / basement / dorm-room
```

Each must be **fully original** (room-specific dimension rules, fixture interactions, 800+ unique words). Boilerplate triggers Helpful Content Update penalties.

`/styles/{style}-gallery-wall` expansion: 7 more styles after Phase 2b's vintage + mirror:

```
modern / eclectic / bohemian / minimalist / scandinavian / mid-century / black-and-white
```

Hard cap programmatic SEO at ~25 total content pages. Beyond that signals templated farming.

### Content depth

- Hub guide expand 2.000 → 4.000 words (deeper sections, embed video).
- Hub FAQ depth 5–7 → 12–15 Qs.
- Downloadable PDF template (lead magnet — but conflicts with "no signup" positioning, decide carefully).
- "Real user designs" gallery — opt-in showcase of shared designs as social proof + indexable content.

### Technical SEO follow-ups

- **www → apex 301 redirect** at Vercel Domains panel (currently both serve same content, canonical meta handles it but infra-level redirect is cleaner).
- **VideoObject schema** on landing once demo video exists.
- **Review/Rating schema** once user reviews start coming in (Show HN / Product Hunt / Twitter feedback).
- **Pinterest verified domain** + Rich Pins enablement (Article meta tags already in place).
- **GA4 ↔ GSC link** (Admin → Property Settings → Search Console links) — surface query-level data inside GA4.
