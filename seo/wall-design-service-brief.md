# SEO Brief — Wall Design Service Landing Page

**Page purpose:** Done-for-you, human-designed gallery wall service. Visitor lands → understands a real designer will personally lay out their wall → books a free consultation (Google Calendar) **or** messages on WhatsApp. Free consult, paid deliverable; pricing not committed on-page.
**Market:** Google US, English only.
**Status:** New page, not yet built.

---

## 1. Keyword Research Summary

Source: `/Users/omerilhan/Desktop/design_wall/Keyword Stats 2026-05-06 at 22_04_14.csv` (UTF-16 LE, tab-delimited; decode with `iconv -f UTF-16 -t UTF-8`).
Note on volumes: Keyword Planner reports bucketed monthly searches (50, 500, 5K, 50K…). Treat as order of magnitude.

### Primary keyword

**`gallery wall designer`** — Avg. monthly searches: **500**, Competition: High (100), Top-of-page bid: $31.19–$128.44 (CSV row matched on filter `gallery wall designer`).

Why this one over alternatives:
- It is the **only keyword in the entire 7,149-row CSV** that pairs the brand-relevant head term `gallery wall` with a service/role modifier (`designer`). All other `gallery wall + X` variants are product/idea queries (`frames`, `art`, `prints`, `sets`, `living room`, `above couch`).
- High top-of-page bid ($31–$128) confirms commercial intent: advertisers are paying for booked-service traffic, not just print sales.
- 500/mo is bucketed; true range is ~200–999. Even the floor is enough volume for a niche service page if we capture top-3.
- The competing SERP is **service-flavored**, not product-flavored (see competitor scan below) — so a service landing page is the right format. Etsy/Wayfair are NOT in the top 10.

### Supporting keywords (secondary targets in body copy / H2s)

| Keyword | Vol | Comp | Use on page |
|---|---|---|---|
| `gallery wall design service` | not in CSV (zero-volume Planner bucket, but ranks the exact-phrase SERP — see Framebridge, Artifact Uprising titles) | — | Use verbatim in H1 + meta title; long-tail exact-match |
| `custom gallery wall design` | not in CSV; semantic variant covered by competitor pages | — | H2 / portfolio section heading |
| `gallery wall consultation` | not in CSV; Framebridge ranks for it on a dedicated URL | — | "How it works" step 1 + FAQ |
| `gallery wall above couch` | 500 | High (100) | Use cases / examples section ("we design walls above couches, above beds, staircases, dining rooms") |
| `staircase wall design` | 500 | High (97) | Same use-cases section; we own `/ideas/staircase-gallery-wall` already |
| `wall design ideas` | 5000 | High (100) | Body mention; broad, low value but useful internal linking term |
| `gallery wall frames` | 50000 | High (100) | Mention only — DO NOT target. Product-intent SERP (Pottery Barn, Amazon, Target). Use as internal link anchor pointing to `/guides/gallery-wall-frames`. |

### SERP intent verification for primary keyword

WebSearch on `gallery wall designer service custom design` and `custom gallery wall design service online consultation` (US locale, May 2026):

**Top organic results are service landing pages, not product listings:**

1. [Artifact Uprising — Gallery Wall Design Service](https://www.artifactuprising.com/frames/gallery-wall-design-service) — Questionnaire + designer creates two 2D mock-ups; ties to their print/frame purchase. Angle: print-bundled service.
2. [Framebridge — Gallery Wall Design Service](https://www.framebridge.com/pages/gallery-wall-design-service) — Starts at **$99**, 1-on-1 designer, unlimited revisions, PDF hanging guide. Angle: premium/branded; price-anchored.
3. [Framebridge — Custom Gallery Wall Designer (consultation)](https://www.framebridge.com/pages/gallery-wall-consultation) — Same brand owns two pages, indicates intent split.
4. [Little Gold Pixel — Gallery Wall Consultations](https://littlegoldpixel.com/gallery-wall-consultations/) — Solo designer; interactive PDF deliverable in 4–5 days, measured to the inch. Angle: indie/personal; closest competitor in tone to us.
5. [Billie Claire — Gallery Wall Interior Design Services](https://www.billieclaire.com/gallery-wall-design) — Full-service curation + install team. Angle: high-touch/local-leaning.
6. [Gallery Walls Made Easy](https://www.gallerywallsmadeeasy.com/) — Productized template service, includes hanging guide. Angle: cheapest, kit-style.
7. [WHCC Gallery Wall Designer](https://www.whcc.com/resources/gallery-wall-designer/) — Pro-photographer focused tool. Angle: B2B tool, not really a service.

**Verdict:** The SERP is genuinely contestable. Top players are 5 service pages, 1 productized kit, 1 B2B tool. There is **no Etsy/Wayfair domination** on this query. Our open-source + free-tool authority can support a service page on the same domain without intent mismatch. **Recommend targeting "gallery wall design service" as the visible H1/title phrase**, while letting "gallery wall designer" rank via natural mentions and URL variations.

### Differentiation angles (use these to avoid being a Framebridge clone)

1. **You already have a free designer tool** — frame the service as "for people who want a human to do it for them, not a self-serve tool." Tool exists at `/app`; service is an upgrade path.
2. **No print bundling.** Framebridge/Artifact lock you to their frames; we are vendor-neutral. The deliverable is a layout PDF + shoppable list with whatever vendor the client prefers.
3. **Real-cm scale baked in.** Our tool's selling point — true wall-scale planning — is also the service's QA edge: every client gets a to-the-millimeter mockup, not eyeballed.
4. **Free consultation.** Most competitors charge from $99. Free consult lowers the booking bar.
5. **Async + WhatsApp-friendly.** Many competitors are email-only; WhatsApp is a meaningful CTA in the US for design-service buyers under 40.

---

## 2. URL Slug Recommendation

**Recommended:** `/services/gallery-wall-design`

**Rationale:**
- Existing app routes use **plural topical folders**: `/guides/<slug>`, `/ideas/<slug>`, `/styles/<slug>`, `/templates/<slug>`. A new `/services/<slug>` folder is consistent with that convention and signals a new content type cleanly to Google and to internal-link anchor planning.
- `gallery-wall-design` (vs. `wall-design`) keeps the head term `gallery wall` in the URL — matches our brand, our existing slugs (`gallery-wall-above-couch`, `gallery-wall-frames`, etc.), and the highest-intent query cluster.
- Avoid `/wall-design-service`: drops `gallery` and competes against unrelated SERPs (interior wall paint, accent walls — see CSV rows `wall design ideas`, `bedroom wall design`, `accent wall designs`, all painting/panel intent).
- Avoid `/design-service`: too generic; no head-term match.
- Folder leaves room for future siblings: `/services/wall-installation`, `/services/art-curation`, etc., without renaming.

Confirmed against `src/app/` directory structure: existing folders are `app`, `guides`, `ideas`, `privacy`, `styles`, `templates`, `terms`. `services` is new and non-conflicting.

---

## 3. On-Page Metadata

**`<title>`** (60 chars max — currently **57**):
`Gallery Wall Design Service — Custom Layouts by a Designer`

**`<meta name="description">`** (155 chars max — currently **154**):
`Free consultation, custom gallery wall layout designed for your room. Real-cm scale, vendor-neutral frame picks, delivered in days. Book or WhatsApp us.`

**Open Graph title** (can be slightly longer than `<title>`):
`A real designer plans your gallery wall — book a free consult`

**Open Graph description**:
`Skip the trial-and-error. Send your wall photo and dimensions; get a measured, to-scale layout designed for your room. Free 20-min consult, no signup.`

**H1** (distinct from `<title>`, benefit-led, doesn't repeat the title verbatim):
`Have a designer plan your gallery wall — to the centimeter`

> Why this H1: leads with outcome ("have a designer plan"), not the keyword phrase. The keyword `gallery wall designer / gallery wall design service` shows up in `<title>`, in the H2 below the hero, in the breadcrumb, and in body copy — that is sufficient for ranking without keyword-stuffing the H1.

**Twitter card:** inherit from OG; ensure `summary_large_image` matches the layout's existing convention in `src/app/layout.tsx`.

**Canonical:** `https://opendigitalgallery.com/services/gallery-wall-design`

---

## 4. Page Section Outline

Order matters. Sections 1–3 must fit above the fold on a 13" laptop without scrolling past the second CTA.

### Section 1 — Hero (above the fold)
- **H1** (as above).
- **Sub-headline (1 sentence):** Communicate that this is a human-designed service (not the free DIY tool), delivered as a measured layout PDF you can hang from. Mention "free consultation, paid design."
- **Two equal-weight CTAs side by side, identical visual weight:**
  - `Book a free consult` → opens Google Calendar booking link in new tab. (Use a `<a target="_blank" rel="noopener">` button; no embed here — keep hero light.)
  - `Message on WhatsApp` → `https://wa.me/<NUMBER>?text=Hi%20—%20I%27d%20like%20a%20gallery%20wall%20design`.
- **Trust bar under CTAs (small text, single line):** something like "100% free to talk. Pricing shared after we see your wall." (Avoid exact dollar amounts — competitors anchor at $99; our open-ended pricing is a pro and a con. We'll let consult convert it.)
- **Hero visual:** use `vintage.png` (warm, finished-looking layout) at right side of hero. See section 7 for alt text.

### Section 2 — How it works (3 steps)
- **H2:** `How a custom gallery wall design works`
- **Purpose:** Reassure the visitor about the process before they book. Reduce anxiety about "what am I committing to?"
- **Copy direction:** Three numbered cards. Step 1 = book the free consult or WhatsApp us; we ask about your wall, room, vibe, photos you want to feature. Step 2 = designer drafts a to-scale mockup using our own real-cm tool, with vendor-neutral frame picks; you get 2 layout options. Step 3 = you approve, we deliver a hanging guide PDF (measured, to the inch) and a shoppable frame list. Mention revisions are included.
- **CTA at end of section:** ghost button `Book the free consult` (Calendar link). No WhatsApp here — keep this CTA single to avoid choice fatigue mid-flow.

### Section 3 — What you get / What's included
- **H2:** `What's included`
- **Purpose:** Itemize the deliverable so the visitor can compare us against Framebridge/Artifact Uprising.
- **Copy direction:** Bulleted list of concrete artifacts: (a) two custom layout options, to-scale; (b) measured hanging guide PDF (cm + inches); (c) shoppable frame list with sizes and where to buy (vendor-neutral); (d) revisions until you approve; (e) optional follow-up after install. Tone: specific, no fluff. Visually distinct from the 3-step section — use a list/table, not cards.

### Section 4 — Examples / Portfolio
- **H2:** `Walls we've designed`
- **Purpose:** Trust signal + use-case coverage. Also where supporting keywords (`gallery wall above couch`, `staircase wall design`) earn their on-page mention.
- **Copy direction:** 3–4 example cards, each with a finished wall image + 2-line caption: room type, wall dimensions in cm/in, what the brief asked for, what we delivered. Use `above couch.png`, `staircase wall design.png`, `vintage.png`. If we don't have a 4th, omit — never use stock.
- **Caveat — risk flag:** if these aren't actually client work, **do not call them "client projects."** Frame them honestly as "example designs" or "concepts our team produced." Misrepresenting demos as client work is a trust killer and a Google E-E-A-T flag. (See Risks section.)

### Section 5 — Why us (differentiation)
- **H2:** `Why work with us`
- **Purpose:** Convert the visitor who is comparing us to Framebridge / Artifact Uprising / Little Gold Pixel.
- **Copy direction:** 4 short points covering the differentiators identified in section 1: real-cm scale; vendor-neutral (no print upsell); we built the open-source tool other people use to plan their own walls (link to the GitHub repo via the `Organization.sameAs` already in the homepage JSON-LD); free consult before any commitment. Keep each point 2 sentences max.

### Section 6 — FAQ
- **H2:** `Frequently asked questions`
- **Purpose:** Capture long-tail intent + earn `FAQPage` schema (see section 6).
- **Copy direction:** 6–8 Q&As. Must include:
  1. How much does the design service cost? *(answer: shared after the free consult, depends on wall size and number of frames — be honest about why we don't list a flat fee)*
  2. Is the consultation really free?
  3. How long does it take to receive my design?
  4. Do I have to buy frames from you? *(no — vendor-neutral; this is a differentiator)*
  5. What do you need from me to design the wall? *(photo, dimensions, vibe, photos/art you want to feature)*
  6. Can you design walls other than gallery walls? *(above-couch, above-bed, staircase — name them; this picks up CSV keywords `gallery wall above couch`, `staircase wall design`)*
  7. Can I just use the free tool myself? *(yes — link to `/app`; honest answer increases trust)*
  8. What if I don't like the design? *(revisions included)*
- **Important:** copy of these answers must be visible in HTML (not collapsed-only via JS) for `FAQPage` schema to be valid in 2026.

### Section 7 — Booking section (the actual booking surface)
- **H2:** `Book your free consult`
- **Purpose:** This is where the Google Calendar **embed** (not just a link) goes. The hero CTA scrolls here as a fallback.
- **Copy direction:** One-paragraph reassurance ("20 minutes, no commitment, we'll ask about your wall and tell you whether we're a fit"). Embed Google Calendar appointment scheduling iframe directly. To the right of the embed (or below it on mobile), a parallel WhatsApp block: "Prefer to message? Here's our WhatsApp →" with a large WhatsApp button. **This is the only place on the page where Calendar and WhatsApp appear in the same visual unit at full size** — gives users who don't want to use Calendar a clean second path.

### Section 8 — Final CTA strip + footer link bank
- **Purpose:** Last conversion attempt + internal-linking surface.
- **Copy direction:** Single-sentence headline ("Ready to stop second-guessing your wall?") with both CTAs (Book / WhatsApp) restored to equal weight, mirroring the hero. Below that, a small linked text block: "Or explore on your own — [free designer tool], [layout templates], [how to plan a gallery wall]." See internal-linking plan.

---

## 5. Internal Linking Plan

All target pages confirmed to exist in `/Users/omerilhan/Desktop/design_wall/src/app/`.

### Inbound links → `/services/gallery-wall-design`

| From page | Where in the page | Anchor text |
|---|---|---|
| `/` (Landing, `src/app/page.tsx` → `Landing` component) | Add a small "Want a designer to do it for you?" line near or under the primary CTA. | `Have a designer plan it for you` |
| `/guides/how-to-plan-a-gallery-wall` | End-of-article callout box. | `Skip the planning — book a custom gallery wall design service` |
| `/guides/gallery-wall-frames` | After frame-selection section. | `Have a designer pick the frames for you` |
| `/ideas/gallery-wall-above-couch` | Conclusion / "next step" callout. | `Have us design your above-couch gallery wall` |
| `/ideas/staircase-gallery-wall` | Conclusion / "next step" callout. | `Custom staircase gallery wall design` |
| `/templates/gallery-wall-layouts` | "Want one designed for your exact wall?" footer-of-article. | `Get a custom layout designed for you` |

### Outbound links from `/services/gallery-wall-design`

| To page | Where in the page | Anchor text |
|---|---|---|
| `/app` | Hero sub-headline + final CTA strip + FAQ #7. | `free gallery wall designer tool` |
| `/guides/how-to-plan-a-gallery-wall` | Final CTA strip + FAQ. | `how to plan a gallery wall` |
| `/templates/gallery-wall-layouts` | Examples section + final CTA strip. | `gallery wall layout templates` |
| `/ideas/gallery-wall-above-couch` | Examples / use-cases section. | `above-couch gallery walls` |
| `/ideas/staircase-gallery-wall` | Examples / use-cases section. | `staircase gallery walls` |
| `/guides/gallery-wall-frames` | "What's included" → frame-list bullet. | `vendor-neutral frame guide` |

Do **not** add this page to `Footer.tsx` site-wide nav until it has live booking + at least 2 real client examples; until then, it's an in-funnel page only.

### Sitemap.ts update

Add to `/Users/omerilhan/Desktop/design_wall/src/app/sitemap.ts`:
```ts
{
  url: `${SITE_URL}/services/gallery-wall-design`,
  lastModified,
  changeFrequency: "monthly",
  priority: 0.9, // higher than guides/ideas — this is a money page
}
```

---

## 6. Schema Markup

Three JSON-LD blocks. Embed them the same way `src/app/page.tsx` does (single `<script type="application/ld+json">` with `@graph` array, served from a server component, with `<` escaped). Keep this file's existing `Organization` / `WebSite` graph in `layout.tsx` unmodified — no need to duplicate.

### Block 1 — `Service` (primary)

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://opendigitalgallery.com/services/gallery-wall-design#service",
  "serviceType": "Gallery Wall Design Service",
  "name": "Custom Gallery Wall Design Service",
  "description": "A real designer plans your gallery wall to the centimeter. Free 20-minute consultation, custom to-scale layout, hanging guide PDF, and a vendor-neutral frame list.",
  "provider": {
    "@type": "Organization",
    "@id": "https://opendigitalgallery.com/#organization"
  },
  "areaServed": {
    "@type": "Country",
    "name": "United States"
  },
  "url": "https://opendigitalgallery.com/services/gallery-wall-design",
  "offers": {
    "@type": "Offer",
    "priceSpecification": {
      "@type": "PriceSpecification",
      "priceCurrency": "USD",
      "price": "FILL_OR_REMOVE_IF_NOT_DISCLOSING",
      "description": "Pricing confirmed after free consultation."
    },
    "availability": "https://schema.org/InStock",
    "url": "FILL_GOOGLE_CALENDAR_BOOKING_URL"
  },
  "audience": {
    "@type": "Audience",
    "audienceType": "Homeowners and renters planning a gallery wall"
  },
  "termsOfService": "https://opendigitalgallery.com/terms",
  "potentialAction": {
    "@type": "ReserveAction",
    "target": "FILL_GOOGLE_CALENDAR_BOOKING_URL",
    "result": {
      "@type": "Reservation",
      "name": "Free gallery wall design consultation"
    }
  }
}
```

> **Pricing field decision:** if you genuinely don't disclose a price anywhere on the page, **omit the `price` field entirely** rather than fabricate one. Schema lying is a manual-action risk. If you eventually publish a "starts at $X" anchor, fill it then.

### Block 2 — `FAQPage` (only if FAQ answers are visible in initial HTML)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://opendigitalgallery.com/services/gallery-wall-design#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much does the gallery wall design service cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "FILL — exact text of the visible answer on the page."
      }
    },
    {
      "@type": "Question",
      "name": "Is the consultation really free?",
      "acceptedAnswer": { "@type": "Answer", "text": "FILL" }
    },
    {
      "@type": "Question",
      "name": "How long does it take to receive my design?",
      "acceptedAnswer": { "@type": "Answer", "text": "FILL" }
    },
    {
      "@type": "Question",
      "name": "Do I have to buy frames from you?",
      "acceptedAnswer": { "@type": "Answer", "text": "FILL" }
    },
    {
      "@type": "Question",
      "name": "What do you need from me to start?",
      "acceptedAnswer": { "@type": "Answer", "text": "FILL" }
    },
    {
      "@type": "Question",
      "name": "Can you design walls other than gallery walls?",
      "acceptedAnswer": { "@type": "Answer", "text": "FILL" }
    },
    {
      "@type": "Question",
      "name": "Can I just use the free tool myself?",
      "acceptedAnswer": { "@type": "Answer", "text": "FILL" }
    }
  ]
}
```

### Block 3 — `BreadcrumbList`

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://opendigitalgallery.com/services/gallery-wall-design#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://opendigitalgallery.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://opendigitalgallery.com/services"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Gallery Wall Design",
      "item": "https://opendigitalgallery.com/services/gallery-wall-design"
    }
  ]
}
```

> Note: position 2 (`/services`) currently does not exist as a route. Either build a thin `/services` index page (recommended once you add a 2nd service) or remove that breadcrumb level for now and link Home → Gallery Wall Design directly. Pointing breadcrumbs at a 404 will trigger Search Console errors.

### Schema NOT to use

- **`LocalBusiness`** — only if you want to target a specific US metro and have a verifiable local address. As a remote-design service for the whole US, `Service` with `areaServed: Country` is the right choice. Adding `LocalBusiness` without a real local address invites spam-policy issues.
- **`SoftwareApplication`** — already on the homepage; this page is the service, not the tool.
- **`Product`** — wrong type for a service.

---

## 7. Image / Asset Notes

Three images exist at the repo root. Move them into `/public/seo/services/` (consistent with existing `/public/seo/` paths in `sitemap.ts`) and re-export at 1200×900 hero size + 800×600 thumbnail size.

| File | Section | Suggested alt text |
|---|---|---|
| `vintage.png` | Hero (right side) | `Custom gallery wall layout designed for a living room — twelve framed pieces in mixed wood and gold frames over a vintage credenza, designed to centimeter scale` |
| `above couch.png` | Examples — card 1 | `Above-couch gallery wall designed for a 240 cm sofa — six frames balanced asymmetrically with two-thirds-of-couch-width sizing` |
| `staircase wall design.png` | Examples — card 2 | `Staircase gallery wall designed along a 14-step rise — frames stepped at 12 cm gaps, scaled to follow the slope` |

A 4th example slot (e.g. above-bed bedroom wall) is **not yet covered by any image in the repo** — leave that card out rather than ship a stock placeholder.

**OG image:** generate a dedicated `/seo/services/gallery-wall-design-og.jpg` at 1200×630 using `vintage.png` as the base + service H1 text overlay. Reference it in the page's `openGraph.images` metadata. Do NOT reuse the homepage OG image; a service page sharing the same OG asset hurts CTR from social and from Google Discover.

**Image alt text rule:** every alt must mention either room type or wall dimension to reinforce the topical entities (above-couch, staircase, vintage, real-cm scale). Avoid generic "gallery wall" alts.

---

## 8. Risks & Open Questions

### Risks ranked by likely impact on ranking / conversion

1. **No real client portfolio yet.** Top-3 SERP competitors (Little Gold Pixel, Billie Claire, Framebridge) all show real client work. If our "Examples" section is concept work labeled as client projects, that's an E-E-A-T trust violation and a long-term reputation risk. **Resolution:** label honestly as "example designs" until we have at least 3 paid-client wins, then swap in real ones with first-name attribution.
2. **No reviews / testimonials.** Service pages rank partly on perceived trust signals; competitors all show testimonials. We start with zero. **Resolution:** ship the page anyway, add a "Reviews" section as soon as the first 3 consults convert; collect a 1-line + first-name testimonial from each.
3. **Pricing opacity.** Framebridge wins long-tail "framebridge gallery wall service cost" by being explicit at $99. Our "shared after consult" approach is intentionally a moat against price-shoppers but it WILL hurt CTR from comparison-shopping queries. **Resolution:** accept the trade-off; pricing transparency is a separate decision from this brief.
4. **Cannibalization risk with `/app` and `/templates/gallery-wall-layouts`.** Both target users with planner intent. The service page must clearly position itself as "for people who want it done for them, not who want to do it themselves." If copy is fuzzy on this, Google may consolidate ranking into the wrong URL. **Resolution:** the H1 ("Have a designer plan...") and FAQ #7 ("Can I just use the free tool myself?") explicitly draw the line.
5. **Thin-content risk on launch.** A bare hero + 3 steps + a Calendar embed reads as a thin landing page. Aim for **~900–1,300 words of unique on-page text** including the FAQ. The spec above gets there if FAQ answers are 2–3 sentences each.
6. **`/services` breadcrumb pointing at a non-existent index page.** Schema validators will not flag a 404 link inside `BreadcrumbList`, but Search Console will eventually surface it as a soft issue. **Resolution:** either build a stub `/services` index or omit position 2 from breadcrumbs.
7. **WhatsApp CTA may underperform vs Calendar in US for older buyers (45+).** Most direct competitors don't use WhatsApp at all. If analytics show WhatsApp under-converts, demote it to a secondary text link in hero (still equal-weight in the booking section, where decided buyers land). **Resolution:** measure for 30 days post-launch.
8. **Open-source / GitHub angle is a double-edged sword.** It earns credibility with a tech-savvy minority and confuses interior-design buyers in the majority. **Resolution:** mention "we built the open-source tool" only in "Why us" section, not in hero — it's a tiebreaker, not a top-of-funnel hook.

### Open questions for the user

1. **Pricing range:** Even if we don't publish a flat price, what's the target range so the consultant can quote consistently? ("starts at $X" anchor would meaningfully help conversion against Framebridge's $99.)
2. **Google Calendar booking URL:** Need the exact URL to embed (Calendar appointment scheduling page) and the WhatsApp number for `wa.me/<NUMBER>`.
3. **Designer name(s):** Single solo designer or team? Affects whether the "Why us" / About author block uses `Person` vs. `Organization` schema and a real face/photo (which lifts CTR ~10% on service pages).
4. **Service area:** US only as briefed, or open to international? Affects `areaServed` field and whether to bother with `hreflang` later.
5. **Real client examples:** Do we have *any* paid past projects we can reference (even pre-launch friend-of-friend work)? If yes, names/photos/permission status?
6. **Revisions limit:** Spec says "revisions included" — is that unlimited (Framebridge-equivalent) or capped (e.g. 2 rounds)? Affects FAQ answer #4.
7. **Turnaround time:** Spec says "delivered in days" — what's the actual SLA? FAQ needs a real number.

---

## Source citations (CSV row references)

All keyword data validated against `/Users/omerilhan/Desktop/design_wall/Keyword Stats 2026-05-06 at 22_04_14.csv`:

- `gallery wall designer` — vol 500, comp High (100), bid $31.19–$128.44
- `gallery wall above couch` — vol 500, comp High (100), bid $18.08–$68.78
- `staircase wall design` — vol 500, comp High (97), bid $3.24–$43.56
- `gallery wall frames` — vol 50,000, comp High (100), bid $21.85–$102.90 (mention only; not target)
- `wall design` — vol 5,000, comp High (100), bid $15.23–$112.63 (head term, too broad to target alone)
- `wall design ideas` — vol 5,000, comp High (100), bid $14.07–$66.60 (informational; not target)

`gallery wall design service`, `custom gallery wall design`, and `gallery wall consultation` are **not present** in the CSV (likely sub-50 volume bucket so Planner doesn't surface them). Their existence in the live SERP top-10 is verified via WebSearch on May 2026, US locale.
