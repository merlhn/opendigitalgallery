import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";

export const metadata: Metadata = {
  title: { absolute: "Gallery wall layouts — 8 templates you can copy" },
  description:
    "Eight gallery wall layout templates with sizing and spacing specs — grids, salon-style, asymmetric, spotlights, triptychs, staircase.",
  alternates: { canonical: "/templates/gallery-wall-layouts" },
  openGraph: {
    title: "Gallery wall layouts — 8 templates you can copy",
    description:
      "Eight gallery wall layout templates with sizing and spacing specs.",
    url: "/templates/gallery-wall-layouts",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery wall layouts — 8 templates you can copy",
    description:
      "Eight gallery wall layout templates with sizing and spacing specs.",
  },
};

const PUBLISHED = "2026-05-07";
const SITE_URL = "https://opendigitalgallery.com";

type Template = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  detail: string;
  spans: string;
  bestFor: string;
};

const TEMPLATES: Template[] = [
  {
    slug: "tight-grid-2x3",
    name: "Tight grid (2 × 3)",
    category: "Grid",
    summary:
      "Six identical frames in two rows of three, equal spacing on every gap.",
    detail:
      "The safest first gallery wall. Use 30 × 40 cm frames with 5 cm gaps for a composition spanning ~95 × 80 cm — sized for a 200–220 cm sofa or queen headboard. Pull all six prints from a single subject family (botanicals, photography, abstract) for maximum calm.",
    spans: "~95 × 80 cm · 6 frames · 5 cm gaps",
    bestFor: "First gallery wall · modern living rooms · over a couch",
  },
  {
    slug: "tight-grid-3x3",
    name: "Tight grid (3 × 3)",
    category: "Grid",
    summary:
      "Nine identical frames in three rows of three, equal spacing throughout.",
    detail:
      "Reads architectural, almost wallpaper-grade in its discipline. Best in entryways and over wide consoles where the wall can carry a square composition. 28 × 36 cm frames with 4 cm gaps span roughly 92 × 124 cm.",
    spans: "~92 × 124 cm · 9 frames · 4 cm gaps",
    bestFor: "Entryways · wide consoles · square wall sections",
  },
  {
    slug: "salon-style",
    name: "Salon-style cluster",
    category: "Cluster",
    summary:
      "One anchor with 6–8 mixed-size pieces packed at tight spacing.",
    detail:
      "The maximalist composition. One 50 × 70 cm anchor surrounded by 3 medium and 3 small pieces at 3 cm spacing. Asymmetric anchor placement is deliberate — perfect symmetry kills the salon feel. Best in vintage rooms or spaces with strong visual character.",
    spans: "~150 × 130 cm · 7–9 frames · 3 cm gaps",
    bestFor: "Vintage rooms · maximalist spaces · over a chesterfield",
  },
  {
    slug: "asymmetric-anchor",
    name: "Asymmetric anchor",
    category: "Asymmetric",
    summary:
      "One large anchor offset to one side, smaller satellites stacked on the other.",
    detail:
      "Reads dynamic, intentional, and works in awkward bays. One 60 × 80 cm anchor 15–20 cm off-center, three 30 × 40 cm satellites stacked vertically beside it. Anchor's vertical center sits at gallery eye level (165–180 cm from floor).",
    spans: "~135 × 100 cm · 4 frames · 5 cm gaps",
    bestFor: "Off-center sofas · narrow walls · doorway-adjacent compositions",
  },
  {
    slug: "spotlight",
    name: "Spotlight",
    category: "Single",
    summary:
      "One oversized statement piece with deliberate negative space around it.",
    detail:
      "The cheapest layout if the piece carries weight. A 100 × 140 cm anchor centered over the dominant furniture with breathing room on both sides. Best for strong photography, abstracts, or vintage posters. Hangs 30 cm above couch back.",
    spans: "100 × 140 cm · 1 piece · n/a",
    bestFor: "Statement art · minimalist rooms · low-effort high-impact",
  },
  {
    slug: "horizontal-triptych",
    name: "Horizontal triptych",
    category: "Triptych",
    summary:
      "Three landscape-oriented prints in a single row, equal spacing.",
    detail:
      "The calmest option. Three 40 × 30 cm landscape prints with 5 cm gaps span ~140 cm. Echoes the horizontal line of a sofa or console below. Reads almost architectural — a frieze of art rather than a gallery.",
    spans: "~140 × 30 cm · 3 frames · 5 cm gaps",
    bestFor: "Above wide sofas · long consoles · narrow horizontal walls",
  },
  {
    slug: "two-line-stagger",
    name: "Two-line stagger (staircase)",
    category: "Staircase",
    summary:
      "Two parallel lines of frames climbing the staircase slope, offset vertically.",
    detail:
      "For taller staircase walls. A primary line of 40 × 50 cm frames climbs the slope; a parallel secondary line of 25 × 35 cm frames sits 30 cm above, also climbing. Both lines stay parallel — same slope ratio as the stairs themselves.",
    spans: "Spans the staircase · 8–12 frames · 35 cm horizontal between centers",
    bestFor: "Staircases with tall walls · high ceilings · two-story landings",
  },
  {
    slug: "single-line-ascending",
    name: "Single-line ascending (staircase)",
    category: "Staircase",
    summary:
      "One line of frames climbing the staircase slope at consistent center spacing.",
    detail:
      "The simplest staircase composition. Six 28 × 36 cm portraits, all identical, climbing the slope at 35 cm horizontal spacing between centers. Each frame center sits 145 cm above its own tread. Reads almost like a printed handrail.",
    spans: "Spans the staircase · 6 frames · 35 cm horizontal between centers",
    bestFor: "Staircases · ascending photo series · single-artist hangs",
  },
];

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Gallery wall layouts",
  description:
    "Eight gallery wall layout templates with sizing and spacing specs, covering grids, salon-style clusters, asymmetric anchors, spotlights, triptychs, and staircase variants.",
  numberOfItems: TEMPLATES.length,
  itemListElement: TEMPLATES.map((t, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: t.name,
    description: t.summary,
    url: `${SITE_URL}/templates/gallery-wall-layouts#${t.slug}`,
  })),
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Templates", href: "/templates/gallery-wall-layouts" },
  { name: "Gallery wall layouts" },
];

export default function TemplatesPage() {
  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <article className="max-w-6xl w-full mx-auto px-4 md:px-6 py-12 md:py-20">
            <Breadcrumb items={breadcrumbItems} />

            <p className="mt-8 text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
              Gallery wall templates
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              Gallery wall layouts — 8 templates you can copy.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 7, 2026 · 6 min read
            </p>

            <p className="mt-8 max-w-3xl text-[16px] md:text-[17px] leading-relaxed text-text/90">
              Eight layouts that solve more gallery wall compositions than the
              rest combined. Each one is sized to specific furniture and
              wall conditions, with spacing and frame dimensions you can copy
              directly. Open any template in the designer to mock it up at
              real scale before you commit to nails. Pick the one whose
              shape matches your wall and the dominant furniture below it.
            </p>

            <section className="mt-12 grid gap-5 md:gap-6 md:grid-cols-2">
              {TEMPLATES.map((template, idx) => (
                <TemplateCard
                  key={template.slug}
                  template={template}
                  number={String(idx + 1).padStart(2, "0")}
                />
              ))}
            </section>

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Mock the layout before you commit.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed max-w-2xl">
                The free gallery wall designer previews every template at
                real wall-scale centimeters in your browser. Set the wall
                dimensions, drop in your prints, and adjust frame and mat
                width per piece. No signup, runs entirely in your browser.
              </p>
              <Link
                href="/"
                className="mt-6 inline-flex items-center gap-2 h-[36px] px-6 rounded-full bg-text hover:bg-text/85 text-bg text-sm font-bold transition-colors"
              >
                Open the gallery wall designer
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </section>

            <section className="mt-16 max-w-3xl">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Picking the right template
              </h2>
              <div className="mt-4 text-[15px] md:text-[16px] leading-relaxed text-text/90">
                <p>
                  The template that works best on your wall is determined
                  more by what sits below the wall than by personal taste.
                  Three quick filters:
                </p>
                <ul className="mt-3 list-disc pl-5 space-y-2">
                  <li>
                    <strong className="font-semibold text-text">
                      Above a sofa or console:
                    </strong>{" "}
                    tight grid, asymmetric anchor, horizontal triptych, or
                    spotlight. Width should sit at roughly two-thirds of
                    the furniture below.
                  </li>
                  <li>
                    <strong className="font-semibold text-text">
                      On a tall standalone wall:
                    </strong>{" "}
                    tight grid 3×3 or salon-style cluster. The composition
                    fills more vertical space and reads as a focal element
                    in its own right.
                  </li>
                  <li>
                    <strong className="font-semibold text-text">
                      Climbing a staircase:
                    </strong>{" "}
                    single-line ascending or two-line stagger. Both follow
                    the slope, not horizontal lines, and avoid the
                    stair-stepped frame anti-pattern.
                  </li>
                </ul>
                <p className="mt-3">
                  If you&apos;re unsure, default to the tight grid (2×3).
                  It&apos;s the safest first gallery wall and the easiest
                  to evolve into something more complex later.
                </p>
              </div>
            </section>

            <section className="mt-12 rounded-xl border border-border bg-surface p-8 md:p-10">
              <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
                Custom design service
              </p>
              <h2 className="mt-3 text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Want a designer to adapt a template to your wall?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Pick the template you like; we re-scale it to your wall in
                centimeters, swap pieces to match your prints, and deliver a
                measured hanging-guide PDF with the frame list.
              </p>
              <Link
                href="/services/gallery-wall-design"
                className="mt-6 inline-flex items-center gap-2 h-[36px] px-6 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-sm font-bold transition-colors"
              >
                See the design service
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </section>

            <section className="mt-16">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Keep planning
              </h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-3">
                <RelatedLink
                  href="/guides/how-to-plan-a-gallery-wall"
                  eyebrow="Full guide"
                  title="How to plan a gallery wall — start to finish"
                />
                <RelatedLink
                  href="/guides/gallery-wall-frames"
                  eyebrow="Frames guide"
                  title="Sizes, mat depth, mixing, and a buying guide"
                />
                <RelatedLink
                  href="/ideas/gallery-wall-above-couch"
                  eyebrow="Above the couch"
                  title="Sizing, spacing, and 5 layouts that work"
                />
              </ul>
            </section>

            <p className="mt-12 text-[12px] text-text-muted">
              Published {PUBLISHED}. Updated {PUBLISHED}.
            </p>
          </article>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

function TemplateCard({
  template,
  number,
}: {
  template: Template;
  number: string;
}) {
  return (
    <article
      id={template.slug}
      className="rounded-lg border border-border bg-surface p-6 flex flex-col"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/seo/layouts/${template.slug}.svg`}
        alt={`${template.name} — schematic of frame positions and sizes on a 400 × 250 cm wall`}
        width={400}
        height={250}
        className="w-full h-auto rounded border border-border bg-bg mb-5"
      />
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[13px] font-bold tracking-wider text-text-muted">
          {number}
        </span>
        <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
          {template.category}
        </p>
      </div>
      <h2 className="mt-2 text-[20px] md:text-[22px] font-bold tracking-tight leading-tight text-text">
        {template.name}
      </h2>
      <p className="mt-2 text-[14px] font-semibold text-text leading-snug">
        {template.summary}
      </p>
      <p className="mt-3 text-[14px] leading-relaxed text-text/80">
        {template.detail}
      </p>
      <dl className="mt-4 space-y-1.5 text-[12px] text-text-muted">
        <div className="flex items-baseline gap-2">
          <dt className="shrink-0 font-bold uppercase tracking-[0.12em]">
            Spans
          </dt>
          <dd className="text-text/80">{template.spans}</dd>
        </div>
        <div className="flex items-baseline gap-2">
          <dt className="shrink-0 font-bold uppercase tracking-[0.12em]">
            Best for
          </dt>
          <dd className="text-text/80">{template.bestFor}</dd>
        </div>
      </dl>
      <Link
        href={`/?template=${template.slug}#tool`}
        className="mt-5 inline-flex items-center gap-2 h-[32px] px-5 rounded-full bg-text hover:bg-text/85 text-bg text-[12px] font-bold transition-colors self-start"
      >
        Try this layout in the designer
        <svg
          viewBox="0 0 16 16"
          className="h-3 w-3"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </Link>
    </article>
  );
}

function RelatedLink({
  href,
  eyebrow,
  title,
}: {
  href: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className="block h-full rounded-lg border border-border bg-bg p-5 hover:border-text transition-colors"
      >
        <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
          {eyebrow}
        </p>
        <p className="mt-2 text-[15px] font-bold text-text leading-snug">
          {title}
        </p>
      </Link>
    </li>
  );
}
