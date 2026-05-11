import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Living room gallery wall — sizing, 5 layouts that anchor" },
  description:
    "How to plan a gallery wall that anchors a living room: pick the focal wall, size to the dominant furniture, manage lighting, and copy five proven layouts.",
  alternates: { canonical: "/ideas/living-room-gallery-wall" },
  openGraph: {
    title:
      "Living room gallery wall — sizing, 5 layouts that anchor",
    description:
      "Pick the focal wall, size to the dominant furniture, manage lighting, and copy five proven living-room layouts.",
    url: "/ideas/living-room-gallery-wall",
    type: "article",
    publishedTime: "2026-05-07T00:00:00.000Z",
    modifiedTime: "2026-05-11T00:00:00.000Z",
    authors: ["Ömer İlhan"],
    images: [
      {
        url: "/seo/living-room-gallery-wall-og.jpg",
        width: 1200,
        height: 630,
        alt: "A modern living room gallery wall: ten mixed-size frames in natural oak with two slim black accents, generous cream mats, contents blending coastal landscape photography with a muted abstract painting and small minimalist typographic prints; a low cream linen sofa visible along the bottom edge.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Living room gallery wall — sizing, 5 layouts that anchor",
    description:
      "Pick the focal wall, size to the dominant furniture, manage lighting, and copy five proven living-room layouts.",
  },
};

const PUBLISHED = "2026-05-07";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Living room gallery wall — sizing, 5 layouts that anchor",
  description:
    "A practical guide to planning a living room gallery wall: choosing the focal wall, sizing relative to the dominant furniture, managing lighting interactions, and five proven layouts.",
  datePublished: "2026-05-07",
  dateModified: "2026-05-11",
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
    "@id": "https://opendigitalgallery.com/ideas/living-room-gallery-wall",
  },
  image: "https://opendigitalgallery.com/seo/living-room-gallery-wall.jpg",
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Ideas", href: "/ideas/living-room-gallery-wall" },
  { name: "Living room gallery wall" },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Which living room wall is best for a gallery?",
    answer:
      "The wall above the main sofa wins ~70% of the time because the sofa defines the room and the wall above it is the eye's natural anchor when seated. Other workable options: the wall opposite the sofa (when uninterrupted), the walls flanking a fireplace, or the TV wall (only if the TV is recessed or flush). Pick exactly one — a second living-room gallery halves the impact of the first.",
  },
  {
    question: "How big should a living room gallery wall be?",
    answer:
      "Size to the dominant furniture, not the wall. Above a sofa, the gallery spans roughly two-thirds of the sofa width. Above a console table or credenza, it should match the furniture width and never exceed it. On a standalone wall, occupy half to two-thirds of the wall, centered. Going edge-to-edge on a standalone wall reads as wallpaper, not as a composition.",
  },
  {
    question: "Can I put a gallery wall above the TV?",
    answer:
      "Only if the TV is recessed into the wall or mounted flush, with the gallery composed around it. Otherwise the TV reads as a black void in the middle of a busy composition. A safer alternative: hang a single large statement piece above the TV instead of a multi-frame gallery.",
  },
  {
    question: "What's the best gallery wall layout for a living room?",
    answer:
      "Five layouts solve most living rooms: tight grid (3×2) for safe modern, asymmetric anchor for dynamic compositions, salon-style cluster for maximalist rooms, horizontal triptych for calm architectural reads, and spotlight (single oversized piece) when one strong piece is enough. The tight grid is the safest first choice.",
  },
  {
    question: "How do I avoid glare on living room gallery art?",
    answer:
      "Direct sunlight on glass causes glare for part of the day. Either accept it and pick lower-glare glazing (acrylic museum glass — expensive but solves it), or move the gallery to a perpendicular wall. The simplest fix is to plan around natural light: place the gallery on a wall that doesn't directly face the largest window during high-use hours.",
  },
  {
    question: "Should living room gallery wall frames match the room's furniture?",
    answer:
      "Match the largest fabric tone, not contrast it. Cream upholstery wants warm gold or natural-wood frames; gray upholstery wants matte-black or dark-wood frames. Hold to two frame finishes maximum across the gallery — three or more reads as noise in a living room because the room already has many other textures (rug, throws, cushions).",
  },
];

export default function LivingRoomPage() {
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
              Living room
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              Living room gallery wall — composition, sizing, and 5 layouts that
              anchor the room.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 11, 2026 · 10 min read
            </p>

            <figure className="mt-10 -mx-4 md:-mx-6 lg:mx-0 lg:rounded-lg overflow-hidden bg-surface">
              <Image
                src="/seo/living-room-gallery-wall.jpg"
                alt="A modern living room gallery wall: ten mixed-size frames in natural oak with two slim black accents, generous cream mats, contents blending coastal landscape photography with a muted abstract painting and small minimalist typographic prints; a low cream linen sofa visible along the bottom edge."
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="w-full h-auto"
              />
            </figure>

            <p className="mt-10 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              The living room gallery wall is the one most people get wrong, and
              the one most people see. It anchors the most-used room in the
              house, sits at the height every guest scans within their first
              minute on the sofa, and competes with the TV, the fireplace, and
              the largest piece of furniture in the home for visual control of
              the space. The design problem is real and the rules are
              unforgiving. Here is how to think about composition, sizing, and
              the five layouts that solve more living-room walls than the rest
              put together.
            </p>

            <Section title="Pick the focal wall first">
              <p>
                Most living rooms have only one wall that can carry a gallery
                without fighting another focal point. Identify it before you
                think about composition. The candidates, in order of how often
                they win:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    The wall above the main sofa.
                  </strong>{" "}
                  The default for ~70% of living rooms, because the sofa
                  defines the room and the wall above it is the eye&apos;s
                  natural anchor when seated.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    The wall opposite the main sofa.
                  </strong>{" "}
                  Works when the opposite wall is uninterrupted (no doors,
                  windows, TV) and the room is symmetric. Reads as a
                  cross-room conversation between sofa and art.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    The wall flanking the fireplace.
                  </strong>{" "}
                  Two galleries, one on each side of the fireplace. High effort,
                  high payoff. Avoid putting a gallery directly above a
                  fireplace — a single statement piece reads stronger there.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    The TV wall.
                  </strong>{" "}
                  Only works if the TV is recessed into the wall or mounted
                  flush, with the gallery composed around it. Otherwise the TV
                  reads as a black void in the middle of a busy composition.
                </li>
              </ul>
              <p className="mt-3">
                Pick exactly one. A second living-room gallery wall halves the
                impact of the first.
              </p>
            </Section>

            <Section title="Size to the dominant furniture, not the wall">
              <p>
                The most common sizing mistake is to size a gallery to the
                wall&apos;s width. The wall is usually larger than the room
                wants the gallery to be. Size it to the dominant piece of
                furniture below it instead.
              </p>
              <p className="mt-3">
                Above a sofa: the gallery spans roughly two-thirds of the sofa
                width. A 220 cm sofa wants a gallery 145–165 cm wide. We
                covered the full math in the{" "}
                <Link
                  href="/ideas/gallery-wall-above-couch"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  above-the-couch guide
                </Link>
                .
              </p>
              <p className="mt-3">
                Above a console table or credenza: gallery width should match
                the furniture width, not exceed it. A 120 cm console wants a
                120 cm-wide gallery. Wider reads cluttered; narrower reads
                timid.
              </p>
              <p className="mt-3">
                Standalone wall (no furniture below): the gallery should occupy
                roughly half to two-thirds of the wall&apos;s width, centered
                horizontally. Going edge-to-edge on a standalone wall reads as
                wallpaper, not as a composition.
              </p>
            </Section>

            <Section title="Manage the lighting interaction">
              <p>
                Living rooms get the most varied lighting in the house: morning
                sun, evening lamps, ceiling fixtures, screen glow from the TV.
                Each interacts with framed art differently, and the
                interactions are easy to miss in the planning phase.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Direct sunlight on glass:
                  </strong>{" "}
                  any gallery on a wall opposite a large window will glare for
                  part of the day. Either accept the glare and pick lower-glare
                  glazing (acrylic museum glass — expensive but solves it), or
                  move the gallery to a perpendicular wall.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Lamp light direction:
                  </strong>{" "}
                  table lamps next to a sofa cast their light upward at the
                  gallery wall. Plan the gallery&apos;s vertical center to
                  align with the brightest lamp arc, so the lighting actually
                  lifts the composition at night rather than washing out the
                  bottom edge.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    TV screen glow:
                  </strong>{" "}
                  if the gallery sits on a wall adjacent to the TV, dark prints
                  read as black voids when the TV is on. Lighter-tone work or
                  matted prints handle this much better than dark heavy art.
                </li>
              </ul>
            </Section>

            <Section title="Five living-room layouts that work">
              <p>
                These are the five compositions we keep returning to in living
                rooms. Each assumes a 200–230 cm sofa or a 120–150 cm console
                table as the dominant furniture below the wall.
              </p>

              <Layout
                name="01 — Tight grid (3×2)"
                summary="Six identical 30×40 cm framed prints in two rows of three, 5 cm gaps."
                detail="The safest living-room gallery. Reads modern, calm, and almost architectural. Use a single subject family — botanicals, photography, abstract — to keep the grid disciplined. Over a 220 cm sofa: gallery spans ~95 cm wide × 80 cm tall, sits 22 cm above couch back."
              />
              <Layout
                name="02 — Asymmetric anchor"
                summary="One 60×80 cm hero piece offset to the left; three 30×40 cm satellites stacked to the right."
                detail="Reads dynamic and intentional. Best for rooms where the sofa is offset against the wall (one armrest closer to a corner). The asymmetry mirrors the room's geometry. Anchor's vertical center sits at gallery eye level (165–180 cm from floor)."
              />
              <Layout
                name="03 — Salon-style cluster"
                summary="One 50×70 cm anchor surrounded by 6–8 mixed pieces in three sizes, packed at 3 cm spacing."
                detail="The maximalist option. Reads collected, intentional, requires more confidence. Best for rooms with strong existing visual vocabulary — bold rugs, mixed-era furniture. Avoid in minimalist rooms; the cluster will feel out of place."
              />
              <Layout
                name="04 — Horizontal triptych"
                summary="Three 40×30 cm landscape-oriented prints in a single row, 5 cm gaps."
                detail="The calmest layout. Echoes the horizontal line of the sofa or console below. Reads almost like architectural detail — a frieze of art. Total span ~140 cm, fits a 180–220 cm sofa cleanly."
              />
              <Layout
                name="05 — Spotlight (single oversized piece)"
                summary="One 100×140 cm statement piece, centered above the sofa with deliberate negative space."
                detail="The cheapest layout if the piece carries weight. Best for rooms with a strong existing color story — the single piece becomes the room's visual exclamation point. Hangs at 30 cm above couch back to maintain presence without dominating the lower half of the room."
              />
            </Section>

            <Section title="Color stories and frame mixing for living rooms">
              <p>
                A living room gallery sits in conversation with the most
                pieces of furniture, fabric, and decor of any wall in the
                house. The frame and color choices matter more here than they
                do in a bedroom or hallway.
              </p>
              <p className="mt-3">
                Three patterns that work consistently:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Frames echo the largest fabric tone.
                  </strong>{" "}
                  Cream upholstery wants warm gold or natural-wood frames. Gray
                  upholstery wants matte-black or dark-wood frames. Direct
                  match, not contrast.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Two-finish ceiling.
                  </strong>{" "}
                  Hold the gallery to two frame finishes maximum. Three or more
                  reads as noise in a living room because the room already has
                  many other textures (rug, throws, cushions).
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Color story matches one room accent.
                  </strong>{" "}
                  Pick a single accent color from the room (a cushion, the rug
                  border, a ceramic) and bias the gallery&apos;s art selection
                  toward that color. Creates intentional harmony without being
                  literal.
                </li>
              </ul>
            </Section>

            <Section title="Mock the layout before you commit">
              <p>
                Living rooms are where commitment matters most. The wall you
                hang on is the one that gets photographed, the one that gets
                rearranged when you swap a sofa, the one that anchors the room
                until you move. Mock the layout — paper templates or a digital
                planner — before you drive a single nail.
              </p>
              <p className="mt-3">
                <Link
                  href="/"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  Our free designer
                </Link>{" "}
                lets you set the wall to your sofa&apos;s width, drag prints
                into place, frame them per piece, and preview at real
                centimeters before you commit. Faster than paper for any
                composition with more than three frames, and you can iterate
                in seconds rather than untaping templates and starting over.
              </p>
            </Section>

            <FaqSection items={FAQ_ITEMS} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Plan your living room gallery on screen.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Set the wall to your sofa&apos;s width, drag prints into
                place, frame them per piece, and preview at real centimeters
                before you commit.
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
                Want a designer to plan your living-room wall?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Send your wall photo and the furniture sitting in front of
                it. Two custom layouts, a measured hanging-guide PDF, and a
                vendor-neutral frame list — delivered in 3–5 business days.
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
                  href="/ideas/bedroom-gallery-wall"
                  eyebrow="Bedroom"
                  title="Calm compositions, headboard rules, and 5 layouts"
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
