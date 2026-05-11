import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Gallery wall above the couch — sizing, spacing, 5 layouts" },
  description:
    "How to size and space a gallery wall above a couch: the two-thirds rule, bottom-edge clearance, eye level, and five proven layouts you can copy.",
  alternates: { canonical: "/ideas/gallery-wall-above-couch" },
  openGraph: {
    title: "Gallery wall above the couch — sizing, spacing, 5 layouts",
    description:
      "Two-thirds rule, bottom-edge clearance, eye level, and five proven gallery wall layouts above a couch.",
    url: "/ideas/gallery-wall-above-couch",
    type: "article",
    publishedTime: "2026-05-06T00:00:00.000Z",
    modifiedTime: "2026-05-06T00:00:00.000Z",
    authors: ["Ömer İlhan"],
    images: [
      {
        url: "/seo/gallery-wall-above-couch-og.jpg",
        width: 1200,
        height: 630,
        alt: "A modern gallery wall above a cream bouclé sofa: nine framed pieces in mixed black and natural-wood frames, blending black-and-white photography with minimalist line art",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery wall above the couch — sizing, spacing, 5 layouts",
    description:
      "Two-thirds rule, bottom-edge clearance, eye level, and five proven gallery wall layouts above a couch.",
  },
};

const PUBLISHED = "2026-05-06";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Gallery wall above the couch — sizing, spacing, and 5 layouts that work",
  description:
    "A practical guide to planning a gallery wall above a couch: the two-thirds width rule, bottom-edge clearance, eye-level adjustments, and five copy-paste layouts.",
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
    "@id": "https://opendigitalgallery.com/ideas/gallery-wall-above-couch",
  },
  image: "https://opendigitalgallery.com/seo/gallery-wall-above-couch.jpg",
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Ideas", href: "/ideas/gallery-wall-above-couch" },
  { name: "Gallery wall above the couch" },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How wide should a gallery wall be above a couch?",
    answer:
      "Aim for two-thirds to three-quarters of the couch width. A 220 cm couch wants a gallery roughly 145–165 cm wide. Going wider reads cluttered; going narrower than two-thirds reads timid, like the wall is wearing a too-small hat. The exception is the spotlight layout — a single oversized piece centered with deliberate negative space on both sides.",
  },
  {
    question: "How high should I hang art above a couch?",
    answer:
      "The bottom edge of the lowest frame should sit 20–25 cm above the top of the couch back. Closer than 20 cm and the gallery looks like it's resting on the couch; higher than 25 cm and the gallery and couch feel visually disconnected. Measure from the top of the couch back, not the cushions.",
  },
  {
    question: "What's the best frame size combination above a couch?",
    answer:
      "Pull two or three sizes from a single ladder — either metric (20×25, 30×40, 40×50, 50×70, 60×80 cm) or imperial (8×10, 11×14, 16×20, 18×24, 24×36 in). Mix portrait and landscape orientations within the same layout to break up the rhythm. A wall of only portraits feels like a corridor; only landscapes feels like a panoramic billboard.",
  },
  {
    question: "Can a gallery wall be wider than the couch?",
    answer:
      "Generally no. A gallery wider than the couch reads as visual overflow — the eye finds the gallery edge before it finds the composition. The exception is sectionals or banquettes where the seating extends beyond a typical couch footprint, in which case match the gallery to the seating's full width.",
  },
  {
    question: "Should I center the gallery on the couch or on the wall?",
    answer:
      "Center on the couch, not the wall. The couch is the visual anchor of the room; the wall is just the surface behind it. If your couch sits off-center against the wall (because of a window or door constraint), the gallery follows the couch.",
  },
  {
    question: "How much spacing should I leave between frames above a couch?",
    answer:
      "5 cm (2 in) gaps between every pair of frames is the default sweet spot. Tighter (3 cm) reads as one composition — good for salon-style. Wider (8 cm or more) reads as separate pieces sharing a wall — fine for spotlight, wrong for a grid. Whatever you pick, hold it across every gap. Inconsistency is what readers notice.",
  },
];

export default function AboveCouchPage() {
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
              Above the couch
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              Gallery wall above the couch — sizing, spacing, and 5 layouts that
              work.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 6, 2026 · 9 min read
            </p>

            <figure className="mt-10 -mx-4 md:-mx-6 lg:mx-0 lg:rounded-lg overflow-hidden bg-surface">
              <Image
                src="/seo/gallery-wall-above-couch.jpg"
                alt="A modern gallery wall above a cream bouclé sofa: nine framed pieces in mixed black and natural-wood frames, blending black-and-white photography with minimalist line art"
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="w-full h-auto"
              />
            </figure>

            <p className="mt-10 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              The wall above a couch is the highest-stakes wall in most living
              rooms. It&apos;s the first thing a guest sees, the backdrop of
              every couch photo, and — because it sits at exactly the height
              that magnifies mistakes — also the wall most likely to feel
              wrong even after you&apos;ve hung something. The fix is almost
              always sizing or clearance, not the art itself. Here is the
              short version of what works and the longer version of why.
            </p>

            <Section title="The two-thirds rule (and the rare exceptions)">
              <p>
                The total width of the gallery should sit between two-thirds
                and three-quarters of the couch&apos;s width. A 220 cm couch
                wants a gallery roughly 145–165 cm wide. Going wider than the
                couch reads chaotic; going narrower than two-thirds reads
                timid, like the wall is wearing a too-small hat.
              </p>
              <p className="mt-3">
                The exception is the spotlight layout: a single oversized
                piece (typically 90–110 cm wide for a 220 cm couch) deliberately
                centered with breathing room on both sides. The negative space
                does the same job that fill pieces would do in a wider
                gallery — it frames the composition.
              </p>
            </Section>

            <Section title="Bottom-edge clearance is the silent killer">
              <p>
                The lowest frame in the gallery should sit{" "}
                <strong className="font-semibold text-text">
                  20–25 cm above the top of the couch back
                </strong>
                . Closer than 20 cm and the gallery looks like it&apos;s
                resting on the couch (and gets bumped every time someone sits
                down). Higher than 25 cm and the gallery and the couch feel
                like strangers — visually disconnected, like two unrelated
                room features.
              </p>
              <p className="mt-3">
                Measure from the top of the couch back, not the cushions. If
                your couch has a low or sloping back, raise the clearance to
                25–30 cm so the gallery doesn&apos;t feel like it&apos;s
                hovering at lap level.
              </p>
            </Section>

            <Section title="Forget eye level — couches change the rule">
              <p>
                The standard 145–155 cm-from-floor gallery eye-level rule
                assumes a piece hung on an unobstructed wall. A couch raises
                that rule. Once you set the bottom edge of the lowest frame
                at 20–25 cm above the couch back, the eye-level rule is
                already taken care of — the gallery&apos;s vertical center
                lands at roughly 165–180 cm, which reads correct because the
                viewer&apos;s eye orients to the couch first, then drifts up.
              </p>
              <p className="mt-3">
                Trying to enforce a 145 cm-from-floor rule above a couch is
                what produces the floating-mid-air look. Trust the
                couch-relative measurement, not the floor-relative one.
              </p>
            </Section>

            <Section title="Five layouts that work above a couch">
              <p>
                These are the five compositions we keep returning to. All
                assume a 200–230 cm couch, which is the most common
                three-seater range. Scale up or down proportionally for a
                wider sectional or a narrower loveseat.
              </p>

              <Layout
                name="01 — Tight grid (3×2)"
                summary="Six identical 28×36 cm frames in two rows of three."
                detail="Calm, modern, very forgiving. Use a 5 cm gap between every frame. The whole composition spans about 100 cm wide and 80 cm tall — sized for a 160 cm couch. Scale frames to 30×40 cm for a 200+ cm couch."
              />
              <Layout
                name="02 — Asymmetric anchor"
                summary="One 60×80 cm anchor, two 30×40 cm satellites stacked beside it."
                detail="The anchor sits to the left, slightly below center; the satellites stack vertically to the right with a 5 cm gap between them and 8 cm between the stack and the anchor. Reads dynamic, intentional, works in awkward bays."
              />
              <Layout
                name="03 — Salon-style cluster (7 pieces)"
                summary="One 50×70 anchor, two 40×50, two 30×40, two 20×25 — packed."
                detail="Tightest spacing in the cluster (3 cm gaps). Anchor offset slightly left of center. Smaller pieces fill the perimeter. Asymmetry is deliberate — perfect symmetry kills the salon feel."
              />
              <Layout
                name="04 — Spotlight (single oversized piece)"
                summary="One 100×140 cm piece, centered, with deliberate negative space."
                detail="The cheapest layout if the piece carries weight. Works best with a strong photograph, abstract, or vintage poster. Sits at 30 cm above the couch back to maintain visual presence without dominating the room."
              />
              <Layout
                name="05 — Horizontal triptych"
                summary="Three landscape-oriented 40×30 cm prints in a row."
                detail="A 5 cm gap between each frame. Total span ~140 cm — fits a 180–200 cm couch perfectly. The horizontal orientation echoes the couch line and reads calm, almost architectural."
              />
            </Section>

            <Section title="Frame size combinations that compose well">
              <p>
                The fastest way to make any of the layouts above feel
                considered is to pull frame sizes from a single ladder rather
                than improvising. Two safe ladders:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Metric ladder:
                  </strong>{" "}
                  20×25, 30×40, 40×50, 50×70, 60×80 cm. Pick three sizes from
                  this list for any multi-piece layout.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Imperial ladder:
                  </strong>{" "}
                  8×10, 11×14, 16×20, 18×24, 24×36 inches. Same logic.
                </li>
              </ul>
              <p className="mt-3">
                Mix portrait and landscape orientations within the same layout
                — at least one of each — to break up the rhythm. A wall of
                only portraits feels like a corridor; only landscapes feels
                like a panoramic billboard.
              </p>
            </Section>

            <Section title="Mock the layout before you commit">
              <p>
                The cost of getting it wrong above a couch is high — drywall
                holes are visible, and rehanging usually means a fresh round
                of touch-up paint. Use one of two mock-up methods before you
                drive a single nail.
              </p>
              <p className="mt-3">
                <strong className="font-semibold text-text">
                  Paper templates:
                </strong>{" "}
                cut kraft paper to the exact dimensions of each frame, tape
                them to the wall with painter&apos;s tape, live with the
                composition for a day. Cheap, slow, accurate.
              </p>
              <p className="mt-3">
                <strong className="font-semibold text-text">
                  Digital planner:
                </strong>{" "}
                use a tool that previews frames at real wall scale on your
                screen.{" "}
                <Link
                  href="/"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  Ours is free
                </Link>{" "}
                and runs entirely in your browser — drop the couch dimensions
                in, drag your prints into place, and export the layout. Faster
                than paper for any composition with more than three frames.
              </p>
            </Section>

            <FaqSection items={FAQ_ITEMS} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Plan your above-the-couch wall on screen.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Set the wall to your couch&apos;s width, drag prints into
                place, frame them, and see the composition at real centimeters
                before you touch a nail. Free, no signup.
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
                Want a designer to plan your above-couch wall?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Send your wall photo and couch width. We design two layouts
                sized to two-thirds of the couch, plus a measured
                hanging-guide PDF and a curated frame list. Free 20-minute
                consult, no commitment.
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
                  href="/ideas/staircase-gallery-wall"
                  eyebrow="Staircase"
                  title="Slope math, spacing, and ascending layouts"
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
