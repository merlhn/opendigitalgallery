import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Gallery wall frames — sizes, mat depth, mixing guide" },
  description:
    "Standard frame sizes (metric and imperial), mat depth rules, the three-finish mixing limit, set-vs-piece buying, and sourcing channels.",
  alternates: { canonical: "/guides/gallery-wall-frames" },
  openGraph: {
    title:
      "Gallery wall frames — sizes, mat depth, mixing guide",
    description:
      "Frame size tables, mat depth rules, the three-finish mixing limit, set vs. mix buying advice, and sourcing channels.",
    url: "/guides/gallery-wall-frames",
    type: "article",
    publishedTime: "2026-05-07T00:00:00.000Z",
    modifiedTime: "2026-05-11T00:00:00.000Z",
    authors: ["Ömer İlhan"],
    images: [
      {
        url: "/seo/gallery-wall-frames-og.jpg",
        width: 1200,
        height: 630,
        alt: "An assortment of seven picture frames leaning on a pale natural-oak console against a cream wall: mixed finishes in natural oak, warm walnut, slim warm brass, and one matte-black frame; four hold quiet content — a delicate botanical line-art print, a small typographic print reading 'breathe be still and know', a muted tonal abstract painting, and two coastal landscape photographs — while three remain empty showing only the cream mat surface; soft late-morning side light casts long shadows on the wall.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery wall frames — sizes, mat depth, mixing guide",
    description:
      "Frame size tables, mat depth rules, the three-finish mixing limit, set vs. mix buying advice, and sourcing channels.",
  },
};

const PUBLISHED = "2026-05-07";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Gallery wall frames — sizes, mat depth, mixing guide",
  description:
    "A practical guide to gallery wall frames: standard sizes in metric and imperial, mat depth rules, the three-finish mixing limit, when to buy a curated set vs. piece by piece, and sourcing channels.",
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
    "@id": "https://opendigitalgallery.com/guides/gallery-wall-frames",
  },
  image: "https://opendigitalgallery.com/seo/gallery-wall-frames-og.jpg",
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Guides", href: "/guides/gallery-wall-frames" },
  { name: "Gallery wall frames" },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What are the standard frame sizes for a gallery wall?",
    answer:
      "Five sizes compose well together across almost every layout: 8×10 in (20×25 cm), 11×14 in (28×36 cm), 16×20 in (41×51 cm), 18×24 in (46×61 cm), and 24×36 in (61×91 cm). Stick to two or three sizes from this ladder per composition. Mixing five or six sizes reads as noise; using only one size reads as a furniture-store print pack.",
  },
  {
    question: "How wide should the mat be on gallery wall frames?",
    answer:
      "Thin (2–3 cm) is the safe default — neat, doesn't draw attention. Medium (4–5 cm) reads gallery-like and gives small prints presence. Deep (6–8 cm) reads vintage, museum, expensive — best for vintage gallery walls and salon clusters. No mat at all reads modern and graphic, best for photography. Pick one mat color and one mat depth across the entire wall.",
  },
  {
    question: "Can I mix frame finishes on a gallery wall?",
    answer:
      "Yes, with a hard limit: three finishes maximum across the entire wall, with one dominant. A workable trio: dominant finish (~50% of frames, typically matte black or antique gold) on the largest pieces, supporting finish (~30%) on medium pieces, accent finish (~20%) on the smallest. Within each finish, mix profiles freely.",
  },
  {
    question: "Should I buy a gallery wall frame set or piece by piece?",
    answer:
      "Sets win for first gallery walls, when speed matters, and when you don't want to make finish decisions — they're guaranteed-to-work compositions and usually cheaper per piece. Piece-by-piece wins when you want vintage or distressed finishes, unusual sizes, or a wall that evolves over time. A reasonable middle path: buy a set as the foundation, add 1–3 piece-by-piece accents.",
  },
  {
    question: "Where can I buy quality gallery wall frames?",
    answer:
      "IKEA's Knoppäng and Ribba lines are the cheapest workable option — quality is acceptable for the price. Estate sales and thrift stores yield $5–25 vintage frames if you have patience. Online framers (Framebridge, Artifact Uprising, Mixtiles) ship at $30–80 per frame with your prints already framed. Antique malls run $25–80 per frame for curated vintage. Custom framing shops cost $80–250 per frame and are the right call for heirloom pieces.",
  },
  {
    question: "Do gallery wall frames need to match the room's wood?",
    answer:
      "Match the largest fabric or wood tone in the room, don't contrast it. A room with natural-oak floors and warm upholstery wants natural-oak or warm-wood frames. A room with dark-walnut furniture wants matte-black or dark-wood frames. Direct match reads cohesive; contrast reads as the gallery fighting the room's existing palette.",
  },
];

export default function FramesGuidePage() {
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
              Frames buying guide
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              Gallery wall frames — sizes, mat depth, mixing, and a buying
              guide.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 7, 2026 · 11 min read
            </p>

            <p className="mt-8 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              Frames are the variable people obsess about least and that
              affects the gallery wall most. The art changes; the frames
              determine whether the wall reads as a curated composition or
              as a picture hung on a wall. This guide covers the actual
              decisions you make when buying gallery wall frames: what sizes
              compose well together, how mat depth changes the look, the
              three-finish rule that keeps a mixed wall from looking
              chaotic, when a pre-made frame set saves time vs. when it
              kills your composition, and where to actually source frames
              that don&apos;t fall apart in two years.
            </p>

            <Section title="The standard frame size ladder">
              <p>
                There are five frame sizes that compose well with each
                other across almost every layout. Stick to two or three of
                them in any single composition.
              </p>

              <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-[14px]">
                  <thead className="bg-surface text-left text-[12px] uppercase tracking-[0.14em] font-bold text-text-muted">
                    <tr>
                      <th className="px-4 py-3">Imperial (in)</th>
                      <th className="px-4 py-3">Metric (cm)</th>
                      <th className="px-4 py-3">Use case</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text/90">
                    <tr>
                      <td className="px-4 py-3 font-semibold text-text">8 × 10</td>
                      <td className="px-4 py-3 font-semibold text-text">20 × 25</td>
                      <td className="px-4 py-3">Filler / accent. Smallest size that reads as a real piece.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-text">11 × 14</td>
                      <td className="px-4 py-3 font-semibold text-text">28 × 36</td>
                      <td className="px-4 py-3">Standard supporting size. Workhorse of most galleries.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-text">16 × 20</td>
                      <td className="px-4 py-3 font-semibold text-text">41 × 51</td>
                      <td className="px-4 py-3">Mid-anchor. Good as the largest in a small composition.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-text">18 × 24</td>
                      <td className="px-4 py-3 font-semibold text-text">46 × 61</td>
                      <td className="px-4 py-3">Strong anchor for a 200 cm couch or queen headboard.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-text">24 × 36</td>
                      <td className="px-4 py-3 font-semibold text-text">61 × 91</td>
                      <td className="px-4 py-3">Statement anchor. Carries a wall on its own.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-5">
                Two patterns work consistently when picking sizes for a
                multi-piece composition:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Skip a step.
                  </strong>{" "}
                  Pick three sizes from the ladder, but not three adjacent
                  ones. 11×14 + 16×20 + 24×36 reads composed; 11×14 + 16×20
                  + 18×24 reads cluttered (the gap between 16×20 and 18×24
                  is too small to register as variety).
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Anchor + double + double.
                  </strong>{" "}
                  One large, two medium, two small. Five pieces, three
                  sizes, classic gallery composition. Doubling at each
                  middle size creates symmetry options.
                </li>
              </ul>
            </Section>

            <Section title="Mat depth — how to choose">
              <p>
                The mat (the off-white border between the print and the
                frame) does three things: visually expands the print,
                signals craft, and unifies a multi-frame wall by giving
                every piece the same continuous border color. The
                decision is how wide.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    No mat:
                  </strong>{" "}
                  the print fills the frame. Reads modern, contemporary,
                  graphic. Best for photography and bold graphic art. Skip
                  if you want a curated-collection feel.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Thin mat (2–3 cm):
                  </strong>{" "}
                  the most common choice. Reads neat, doesn&apos;t draw
                  attention to itself. Safe default if you&apos;re unsure.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Medium mat (4–5 cm):
                  </strong>{" "}
                  reads gallery-like. The mat starts to register as a
                  design element, expanding small prints and giving them
                  presence. Best for prints that would otherwise feel
                  small in their frame.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Deep mat (6–8 cm):
                  </strong>{" "}
                  reads vintage, museum, expensive. The mat becomes the
                  composition&apos;s unifier across mixed-finish frames.
                  Best for vintage gallery walls and salon-style clusters.
                  Costs more and ships slower; many online framers max out
                  at 6 cm without a custom-cut surcharge.
                </li>
              </ul>
              <p className="mt-3">
                Pick one mat color and one mat depth across the entire
                wall. Variations in mat treatment defeat the unifying
                effect.
              </p>
            </Section>

            <Section title="The three-finish mixing rule">
              <p>
                The single defining mistake people make when buying gallery
                wall frames is collecting too many finishes. The wall ends
                up reading as noise rather than as a curated collection.
                The fix is a hard limit: three frame finishes maximum
                across the entire wall, with one of them dominant.
              </p>
              <p className="mt-3">
                A workable trio:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Dominant finish (≈50% of frames):
                  </strong>{" "}
                  the finish on the largest pieces. Carries the room&apos;s
                  visual weight. Most common picks: matte black, natural
                  oak, antique gold.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Supporting finish (≈30%):
                  </strong>{" "}
                  used on medium pieces. Same warm/cool family as the
                  dominant. Burnished walnut next to matte black; aged
                  walnut next to natural oak; brass next to antique gold.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Accent finish (≈20%):
                  </strong>{" "}
                  used on the smallest pieces. Lifts the composition,
                  breaks density. White-painted frames next to matte
                  black; thin black next to natural oak; off-white next
                  to gold.
                </li>
              </ul>
              <p className="mt-3">
                Within each finish, mix profiles freely — flat-edge next to
                ornate, thin next to wide. Variety inside a single finish
                reads as a collection; variety across finishes reads as
                chaos.
              </p>
            </Section>

            <Section title="Buying a curated set vs. piece by piece">
              <p>
                Most gallery wall frame manufacturers now sell pre-made
                &ldquo;gallery sets&rdquo; — 5–9 frames in coordinated
                sizes and finishes, sometimes with a layout diagram for
                hanging. The honest tradeoff:
              </p>

              <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-[14px]">
                  <thead className="bg-surface text-left text-[12px] uppercase tracking-[0.14em] font-bold text-text-muted">
                    <tr>
                      <th className="px-4 py-3">Approach</th>
                      <th className="px-4 py-3">When it wins</th>
                      <th className="px-4 py-3">When it loses</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text/90">
                    <tr>
                      <td className="px-4 py-3 font-semibold text-text align-top">Curated set</td>
                      <td className="px-4 py-3 align-top">
                        First gallery wall ever; you want a guaranteed-to-work composition; speed matters; you don&apos;t want to make finish decisions.
                      </td>
                      <td className="px-4 py-3 align-top">
                        You want any unusual sizes; you want vintage or distressed finishes; the diagram&apos;s layout doesn&apos;t fit your wall geometry.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-text align-top">Piece by piece</td>
                      <td className="px-4 py-3 align-top">
                        You want vintage frames; you have specific size requirements (custom prints, unusual aspect ratios); you want to evolve the wall over time.
                      </td>
                      <td className="px-4 py-3 align-top">
                        You don&apos;t enjoy the hunt; matched-set look is what you actually want; budget is constrained (sets are usually cheaper per piece).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-5">
                A reasonable middle path: buy a curated set as the
                foundation (anchor + supporting pieces) and add 1–3
                piece-by-piece accents (a vintage frame, a custom-sized
                piece, an unusual finish) over time. Best of both
                approaches.
              </p>
            </Section>

            <Section title="Where to source quality frames">
              <p>
                Frame sourcing channels, in rough order of cost (low to
                high):
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    IKEA (Knoppäng, Ribba):
                  </strong>{" "}
                  the cheapest workable option. Quality is acceptable for
                  the price; finishes are limited but cohesive. The Ribba
                  series in oak or black runs the workhorses of most
                  starter galleries. Skip the bottom-tier line — the mat
                  is too thin and the frame edges feel flimsy.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Estate sales / thrift stores:
                  </strong>{" "}
                  cheapest for vintage gilt and ornate frames. Patient
                  hunting required; payoff is high. Look for frames hung
                  high on walls or stacked in housewares back-corners.
                  Most are $5–25.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Online frame retailers (Framebridge, Artifact Uprising,
                    Mixtiles):
                  </strong>{" "}
                  convenient, mid-price ($30–80 per frame), wide finish
                  selection, ships your prints already framed. Best when
                  speed matters and you don&apos;t want to handle frame
                  assembly. Quality varies — Framebridge is the most
                  consistent.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Antique malls:
                  </strong>{" "}
                  curated vintage, marked up. $25–80 per frame. Faster
                  than thrift hunting; the booth owner has already done
                  the curation.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Custom framing shops:
                  </strong>{" "}
                  the highest cost ($80–250 per frame, more for ornate or
                  custom-sized) and the highest quality. The right call
                  for a single statement piece, an heirloom photograph,
                  or any print whose value justifies it. Wrong call for
                  filling out a multi-piece gallery on a budget.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Etsy:
                  </strong>{" "}
                  best for handmade and custom finishes that don&apos;t
                  exist elsewhere. Patience required for shipping; quality
                  varies by seller. Read reviews carefully.
                </li>
              </ul>
            </Section>

            <Section title="Frame width&apos;s effect on composition density">
              <p>
                Frame width — the depth of the actual moulding around the
                print — changes how dense a composition reads more than
                most people expect. Two principles:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Thin frames (1–2 cm wide moulding)
                  </strong>{" "}
                  read modern, gallery-like, less visually heavy. Best for
                  multi-piece compositions where you want the art to read
                  as the focus, not the frames. Tight grids almost always
                  want thin frames.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Wide frames (3–6 cm wide moulding)
                  </strong>{" "}
                  read traditional, formal, more presence. Best for single
                  statement pieces or vintage gallery walls. Wide frames
                  in a tight grid will fight each other; the visual weight
                  doubles up at every gap.
                </li>
              </ul>
              <p className="mt-3">
                The mistake to avoid: mixing thin and wide frames at the
                same size. A 30×40 cm thin frame next to a 30×40 cm wide
                frame reads as a misprint. Mix widths only across size
                categories — wide frames on the largest pieces, thin
                frames on the smallest.
              </p>
            </Section>

            <Section title="Mock the layout before you order">
              <p>
                Frames are the longest-lead item in a gallery wall — most
                online framers ship in 1–3 weeks, custom framing in 2–6
                weeks. Mock the composition before you order so you
                don&apos;t end up rebuying frames in different sizes
                because the layout didn&apos;t actually fit.
              </p>
              <p className="mt-3">
                <Link
                  href="/"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  Our free designer
                </Link>{" "}
                lets you set the wall, drag in framed pieces at real
                centimeters, and adjust frame width and mat depth per
                piece. Decide the sizes and finishes on screen, then place
                the order.
              </p>
            </Section>

            <FaqSection items={FAQ_ITEMS} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Plan the frame mix before you order.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Set the wall dimensions, drag in framed pieces, and adjust
                frame width and mat depth per piece. Decide on screen,
                then order with confidence.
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
                Want a designer to pick the frame mix for you?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Tell us the room and the prints you want to feature; we
                design two layouts and ship a curated, vendor-neutral frame
                list with exact sizes. No commission, no markup, no
                surprises.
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
                  href="/styles/vintage-gallery-wall"
                  eyebrow="Vintage"
                  title="Frame mixing, mat depth, and a 6-piece starter mood"
                />
                <RelatedLink
                  href="/templates/gallery-wall-layouts"
                  eyebrow="Templates"
                  title="Eight gallery wall layouts you can copy"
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
