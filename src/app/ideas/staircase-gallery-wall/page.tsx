import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Staircase gallery wall — slope math, spacing, layouts" },
  description:
    "How to plan a gallery wall along a staircase: stair slope math, per-step eye level, consistent spacing, and four ascending layouts that work in real homes.",
  alternates: { canonical: "/ideas/staircase-gallery-wall" },
  openGraph: {
    title:
      "Staircase gallery wall — slope math, spacing, layouts",
    description:
      "Stair slope math, per-step eye level, consistent spacing, and four ascending layouts.",
    url: "/ideas/staircase-gallery-wall",
    type: "article",
    publishedTime: "2026-05-06T00:00:00.000Z",
    modifiedTime: "2026-05-06T00:00:00.000Z",
    authors: ["Ömer İlhan"],
    images: [
      {
        url: "/seo/staircase-gallery-wall-og.jpg",
        width: 1200,
        height: 630,
        alt: "A staircase gallery wall with a dense salon-style cluster on the landing wall transitioning into a single ascending line of smaller frames",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Staircase gallery wall — slope math, spacing, layouts",
    description:
      "Stair slope math, per-step eye level, consistent spacing, and four ascending layouts.",
  },
};

const PUBLISHED = "2026-05-06";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Staircase gallery wall — slope math, spacing, layouts",
  description:
    "A practical guide to planning a gallery wall along a staircase: stair slope math, per-step eye level, consistent center-to-center spacing, and four ascending layouts.",
  datePublished: "2026-05-06",
  dateModified: "2026-05-06",
  author: {
    "@type": "Person",
    name: "Ömer İlhan",
  },
  publisher: {
    "@type": "Organization",
    name: "opendigitalgallery",
    url: "https://opendigitalgallery.com",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://opendigitalgallery.com/ideas/staircase-gallery-wall",
  },
  image: "https://opendigitalgallery.com/seo/staircase-gallery-wall.jpg",
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Ideas", href: "/ideas/staircase-gallery-wall" },
  { name: "Staircase gallery wall" },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I hang frames on a sloped staircase wall?",
    answer:
      "Frame centers should follow the slope of the stairs, not horizontal lines. Measure the rise and run of three steps, divide rise by run to get your slope ratio (commonly around 0.64), and use that ratio to plot every frame center on a single diagonal line. Don't try to hang frames horizontally up a staircase — they fight the architecture.",
  },
  {
    question: "What spacing should I use between staircase gallery frames?",
    answer:
      "Measure the horizontal distance between frame centers — not edges — and keep it constant. A common workable spacing is 35–40 cm horizontal between adjacent frame centers. The vertical offset takes care of itself because each adjacent frame center sits on the same slope line.",
  },
  {
    question: "Should staircase gallery frames be the same size?",
    answer:
      "Either works. Identical sizes (a single repeated frame size like 28×36 cm) read calm and architectural. Mixed sizes (alternating between 30×40 and 40×50 cm) read more dynamic. The shared slope line keeps mixed sizes ordered. Place larger sizes at the climb and descent ends; smaller ones in the middle.",
  },
  {
    question: "How high should each frame sit on a staircase?",
    answer:
      "Each frame center sits roughly 145 cm above the tread directly below it. The 145–155 cm-from-floor rule that governs flat-wall hanging breaks down on a staircase because there's no single floor. Per-step eye level keeps the composition reading correctly from inside the staircase.",
  },
  {
    question: "What's the stair-stepped frame anti-pattern?",
    answer:
      "Frames hung in literal stair-step shapes — each frame sitting at a fixed vertical and horizontal offset from the next, mimicking the steps below. It looks intentional in a sketch and clumsy on a wall. Follow the slope of the stairs, not the steps. Frame centers should sit on a smooth diagonal line, continuous, not stepped.",
  },
  {
    question: "Can I mix frame sizes on a staircase wall?",
    answer:
      "Yes — and it often reads more dynamic than identical sizes. The rule is to keep all frame centers on the same slope line. Two safe approaches: alternate between two sizes (30×40 and 40×50 cm) at consistent spacing, or place a salon-style cluster on the landing wall and a single ascending line on the climb.",
  },
];

export default function StaircasePage() {
  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <article className="max-w-3xl w-full mx-auto px-4 md:px-6 py-12 md:py-20">
            <Breadcrumb items={breadcrumbItems} />

            <p className="mt-8 text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
              Staircase
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              Staircase gallery wall — slope math, spacing, and ascending
              layouts.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 6, 2026 · 10 min read
            </p>

            <figure className="mt-10 -mx-4 md:-mx-6 lg:mx-0 lg:rounded-lg overflow-hidden bg-surface">
              <Image
                src="/seo/staircase-gallery-wall.jpg"
                alt="A staircase gallery wall with a dense salon-style cluster on the landing wall transitioning into a single ascending line of smaller frames along the climb"
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="w-full h-auto"
              />
            </figure>

            <p className="mt-10 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              A staircase gallery wall fights every rule the rest of the
              house follows. There is no flat floor below it, the eye level
              changes with every step, and the wall itself is usually long,
              skinny, and visible from two rooms at once. Get the geometry
              right and it becomes the most photogenic wall in the home. Get
              the geometry wrong and the frames look like they&apos;re
              sliding down the stairs. The trick is one piece of math, two
              non-negotiables, and a little patience with painter&apos;s
              tape.
            </p>

            <Section title="The one piece of math: stair rise over run">
              <p>
                Every staircase has a slope, defined by the rise (vertical
                height of one step) over the run (horizontal depth of one
                step). For most US residential stairs, that&apos;s roughly
                18–20 cm of rise over 25–28 cm of run — a slope of about
                35–40 degrees from horizontal.
              </p>
              <p className="mt-3">
                That slope is the line your gallery wall has to follow.
                Don&apos;t try to hang frames horizontally up a staircase —
                they&apos;ll fight the architecture. The frame centers should
                rise step-by-step at the same angle as the stairs themselves.
              </p>
              <p className="mt-3">
                Practical version: measure the rise and run on three steps,
                divide rise by run, and you have your slope ratio. A common
                example is 18 ÷ 28 = 0.64. Every horizontal centimeter of
                wall, your frame centers should climb 0.64 cm vertically.
                That&apos;s your line.
              </p>
            </Section>

            <Section title="Forget eye level — use per-step eye level">
              <p>
                The 145–155 cm-from-floor rule that governs flat-wall gallery
                hanging breaks down on a staircase, because there is no
                single floor. The fix: each frame center sits roughly 145 cm
                above the tread directly below it.
              </p>
              <p className="mt-3">
                In practice this means as you climb the stairs, you stand at
                a constant relative height to each frame as you pass it. The
                composition reads correctly from inside the staircase, where
                you&apos;ll spend most of your time looking at it.
              </p>
              <p className="mt-3">
                The exception is two-story landings — flat sections that
                interrupt the stairs. Treat each landing as its own flat-wall
                segment with the standard 145–155 cm-from-floor rule. The
                slope rule resumes at the next step.
              </p>
            </Section>

            <Section title="Consistent center-to-center spacing">
              <p>
                On a flat wall you can get away with eyeballing spacing
                between frames. On a staircase you can&apos;t — the slope
                amplifies any inconsistency, because every frame either
                looks aligned to the slope or it doesn&apos;t.
              </p>
              <p className="mt-3">
                The rule: measure the horizontal distance between frame
                centers (not edges), and keep it constant. A common workable
                spacing is 35–40 cm horizontal between adjacent frame
                centers. The vertical offset takes care of itself, because
                each adjacent frame center sits on the same slope line.
              </p>
              <p className="mt-3">
                Edge-to-edge spacing is what fails on staircases. Frames of
                different sizes have different edges; their centers are the
                only consistent reference. Use a tape measure across the
                wall horizontally between centers, not diagonally between
                corners.
              </p>
            </Section>

            <Section title="Four ascending layouts that work">
              <p>
                These four are the staircase compositions we keep using.
                They span 6–10 stairs and assume a wall depth of about 70–90
                cm available alongside the staircase.
              </p>

              <Layout
                name="01 — Single line, identical sizes"
                summary="Six 28×36 cm portraits, all identical, climbing the slope at 35 cm horizontal spacing."
                detail="The simplest, calmest staircase gallery. Reads architectural, almost like a printed handrail. Best for photography series, botanical prints, or a single artist's prints. Most forgiving of measurement errors."
              />
              <Layout
                name="02 — Single line, mixed sizes"
                summary="Five frames alternating between 30×40 and 40×50 cm, all centers on the same slope line."
                detail="More dynamic than identical sizes. The size variation creates rhythm; the shared slope line keeps it ordered. Place the larger sizes at the climb and descent ends; smaller ones in the middle."
              />
              <Layout
                name="03 — Two-line stagger"
                summary="A primary line of larger frames, a parallel secondary line of smaller frames offset 30 cm above."
                detail="For taller staircase walls. The two lines create a band that follows the slope, doubling the visual weight without making any single frame larger. Keep both slope lines parallel — they should rise at the same rate."
              />
              <Layout
                name="04 — Cluster at the landing, line on the climb"
                summary="A salon-style cluster of 5–7 frames on the landing wall, transitioning into a single ascending line."
                detail="Best for staircases with a generous landing wall. The cluster gives the eye a destination at the top; the line draws the viewer up. The transition between cluster and line should sit at the start of the steps, not mid-climb."
              />
            </Section>

            <Section title="Avoid the stair-stepped frame cliché">
              <p>
                There is a mistake every staircase gallery tutorial seems to
                propagate: frames hung in literal stair-step shapes, where
                each frame sits a fixed vertical and horizontal offset from
                the next, mimicking the steps below. It looks intentional in
                a sketch and clumsy on a wall.
              </p>
              <p className="mt-3">
                The fix is to follow the slope of the stairs, not the steps.
                Frame centers should sit on a smooth diagonal line —
                continuous, not stepped. The architecture below already
                steps; the wall above doesn&apos;t need to.
              </p>
            </Section>

            <Section title="Test on the wall first — twice">
              <p>
                Staircase gallery walls are the hardest gallery walls to
                rehang, because nail holes on a sloped wall are visible from
                multiple angles and a misjudged spacing means visible holes
                between every pair of frames. Mock the layout twice before
                committing.
              </p>
              <p className="mt-3">
                <strong className="font-semibold text-text">
                  Painter&apos;s tape:
                </strong>{" "}
                stretch a long piece of low-tack painter&apos;s tape along
                the slope line at frame-center height. Mark each frame
                center on the tape. Check the line from the bottom of the
                stairs and from the top — both views matter.
              </p>
              <p className="mt-3">
                <strong className="font-semibold text-text">
                  Digital planner:
                </strong>{" "}
                use a tool that lets you preview the layout at real wall
                scale.{" "}
                <Link
                  href="/"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  Ours is free
                </Link>{" "}
                — drop in the wall dimensions, drag your prints onto the
                slope line, and export the spacing measurements before you
                touch a hammer.
              </p>
              <p className="mt-3">
                Then live with the painter&apos;s-tape mock-up overnight.
                Walk up and down the stairs a few times. Anything that
                looks wrong will reveal itself before drywall is involved.
              </p>
            </Section>

            <FaqSection items={FAQ_ITEMS} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Plan your staircase gallery on screen.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Set the wall dimensions, drag prints onto the slope line,
                preview at real centimeters, and export the spacing
                measurements. Free, no signup, runs entirely in your
                browser.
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

            <section className="mt-12 rounded-xl border border-border bg-surface p-8 md:p-10">
              <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
                Custom design service
              </p>
              <h2 className="mt-3 text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Want a designer to plan your staircase wall?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Stair walls are the trickiest to measure. Send a photo and
                your tread/riser dimensions; we design a step-aligned layout
                to the centimeter, with a measured hanging-guide PDF and a
                vendor-neutral frame list.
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
                  href="/ideas/gallery-wall-above-couch"
                  eyebrow="Above the couch"
                  title="Sizing, spacing, and 5 layouts that work"
                />
                <RelatedLink
                  href="/styles/vintage-gallery-wall"
                  eyebrow="Vintage"
                  title="Frame mixing, mat depth, and a 6-piece starter mood"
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

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 md:mt-16">
      <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight text-text">
        {title}
      </h2>
      <div className="mt-4 text-[15px] md:text-[16px] leading-relaxed text-text/90">
        {children}
      </div>
    </section>
  );
}

function Layout({
  name,
  summary,
  detail,
}: {
  name: string;
  summary: string;
  detail: string;
}) {
  return (
    <div className="mt-5 rounded-lg border border-border bg-surface p-5">
      <p className="text-[13px] uppercase tracking-[0.14em] font-bold text-text-muted">
        {name}
      </p>
      <p className="mt-2 text-[15px] font-semibold text-text leading-snug">
        {summary}
      </p>
      <p className="mt-2 text-[14px] leading-relaxed text-text/80">{detail}</p>
    </div>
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
