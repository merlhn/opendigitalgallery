import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Vintage gallery wall — frame mixing and a starter mood" },
  description:
    "What makes a gallery wall read vintage: frame mixing rules, mat depth as the unifier, color stories, and a 6-piece starter mood.",
  alternates: { canonical: "/styles/vintage-gallery-wall" },
  openGraph: {
    title:
      "Vintage gallery wall — frame mixing and a starter mood",
    description:
      "Frame mixing rules, mat depth as the unifier, color stories, sourcing, and a 6-piece starter mood.",
    url: "/styles/vintage-gallery-wall",
    type: "article",
    publishedTime: "2026-05-06T00:00:00.000Z",
    modifiedTime: "2026-05-06T00:00:00.000Z",
    authors: ["Ömer İlhan"],
    images: [
      {
        url: "/seo/vintage-gallery-wall-og.jpg",
        width: 1200,
        height: 630,
        alt: "A vintage gallery wall above a leather chesterfield sofa, packed with gilt-framed botanical prints, oil portraits, antique maps, and a small oval mirror",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vintage gallery wall — frame mixing and a starter mood",
    description:
      "Frame mixing rules, mat depth as the unifier, color stories, sourcing, and a 6-piece starter mood.",
  },
};

const PUBLISHED = "2026-05-06";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Vintage gallery wall — frame mixing and a starter mood",
  description:
    "A practical guide to a vintage gallery wall: what reads as vintage, frame mixing rules, mat depth as the unifier, color stories, sourcing, and a six-piece starter mood.",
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
    "@id": "https://opendigitalgallery.com/styles/vintage-gallery-wall",
  },
  image: "https://opendigitalgallery.com/seo/vintage-gallery-wall.jpg",
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Styles", href: "/styles/vintage-gallery-wall" },
  { name: "Vintage gallery wall" },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What frames make a gallery wall look vintage?",
    answer:
      "Three frame finishes carry the vintage signal: warm metallics (antique gold, burnished brass, aged brown), distressed wood, and chipped paint. Modern matte-black or chrome frames break the spell instantly. Mat treatment matters too — off-white, cream, or warm beige mats with generous depth (5–8 cm) signal craft and age the way bright white mats can't.",
  },
  {
    question: "How do I mix vintage frame finishes without it looking chaotic?",
    answer:
      "Hold to three finishes maximum across the entire wall: a dominant finish on roughly 50% of pieces (typically antique gold), a supporting finish on 30% (distressed dark wood), and an accent finish on 20% (off-white painted, often chipped). Within each finish, mix profiles freely — ornate carved gilt next to flat gilt, plain dark wood next to deeply molded dark wood. Variety inside one finish reads as a collection; variety across finishes reads as chaos.",
  },
  {
    question: "What mat color should I use for a vintage gallery wall?",
    answer:
      "Off-white, cream, or warm beige — never bright white. The same color across every framed piece. Mat depth should be generous (5–8 cm), which signals craft and age. The continuous off-white border the eye sees around every piece is what unifies a wall of mismatched frames into one composition.",
  },
  {
    question: "Where can I source authentic vintage frames?",
    answer:
      "Estate sales are the cheapest source — you buy frames as a lot and walk away with most of what you need at one stop. Thrift stores require patience but yield $5–20 ornate gilt frames. Antique malls are curated and marked up ($25–80 per frame). Etsy and eBay are slowest but most predictable. If the hunt isn't your hobby, IKEA's Knoppäng line in dark wood plus a few thrift-store gilt frames will pass for vintage at half the cost.",
  },
  {
    question: "How many vintage frames make a gallery wall?",
    answer:
      "Six is the sweet spot for a starter vintage cluster. One large anchor (40×50 cm), two medium secondaries (30×40), and three small fillers (15–25 cm) give enough variety to feel composed without overwhelming the wall. Anything over ten pieces requires confidence and a deliberate salon-style approach.",
  },
  {
    question: "Can I mix vintage and modern art in a vintage gallery wall?",
    answer:
      "Yes, as long as the color palette stays warm and faded. The frames carry the vintage signal; the art inside them can be modern. The constraint is palette: warm neutrals, muted golds, dusty greens, faded sepia, soft burgundy. Saturated primaries and electric blues read contemporary and break the vintage mood, regardless of what frame they sit in.",
  },
];

export default function VintagePage() {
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
          <article className="max-w-6xl w-full mx-auto px-4 md:px-6 py-12 md:py-20">
            <Breadcrumb items={breadcrumbItems} />

            <p className="mt-8 text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
              Vintage style
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              Vintage gallery wall — frame mixing, mat depth, and a 6-piece
              starter mood.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 6, 2026 · 9 min read
            </p>

            <figure className="mt-10 -mx-4 md:-mx-6 lg:mx-0 lg:rounded-lg overflow-hidden bg-surface">
              <Image
                src="/seo/vintage-gallery-wall.jpg"
                alt="A vintage gallery wall above a leather chesterfield sofa, packed with gilt-framed botanical prints, oil portraits, antique maps, and a small oval mirror"
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="w-full h-auto"
              />
            </figure>

            <p className="mt-10 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              A vintage gallery wall is the easiest style to want and the
              hardest style to execute. The reference photos on Pinterest
              all show clusters of mismatched gilded frames, faded
              botanicals, and dusty oils — beautiful, casually composed,
              and apparently effortless. They are not effortless. There is
              real geometry and a small set of unifying decisions hiding
              under the casual look. Get those right and a vintage gallery
              wall comes together in an afternoon. Skip them and you end
              up with a thrift-store wall that just looks confused.
            </p>

            <Section title="What actually reads as vintage">
              <p>
                Three signals do most of the work, in order of importance:
                frame finish, mat treatment, and color story.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Frame finish:
                  </strong>{" "}
                  warm metallics (antique gold, burnished brass, aged
                  brown), distressed wood, or chipped paint. Modern
                  matte-black or chrome frames break the spell instantly.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Mat treatment:
                  </strong>{" "}
                  off-white, cream, or warm beige mats — never bright
                  white. Mat depth is generous (5–8 cm), which signals
                  craft and age.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Color story:
                  </strong>{" "}
                  warm neutrals, muted golds, faded sepia, dusty greens,
                  burgundy, navy. Saturated primaries and cool blues read
                  contemporary and break the mood.
                </li>
              </ul>
              <p className="mt-3">
                If your reference image looks vintage but you can&apos;t
                place why, look at those three first.
              </p>
            </Section>

            <Section title="Frame mixing rules — three finishes, no more">
              <p>
                The defining mistake people make with vintage gallery walls
                is collecting too many frame finishes. The wall reads as
                noise instead of as a curated collection. The fix is a
                hard limit: three finishes maximum across the entire
                composition.
              </p>
              <p className="mt-3">
                A workable trio:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Antique gold (gilded):
                  </strong>{" "}
                  the dominant finish, used on the largest pieces. Carries
                  the room.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Distressed dark wood:
                  </strong>{" "}
                  the supporting finish, used on medium pieces. Grounds
                  the gold.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Off-white painted (chipped):
                  </strong>{" "}
                  the accent finish, used on the smallest pieces. Lifts
                  the composition and breaks up density.
                </li>
              </ul>
              <p className="mt-3">
                Roughly 50% of the frames carry the dominant finish, 30%
                the supporting, and 20% the accent. Hold this ratio even
                as you swap individual pieces.
              </p>
              <p className="mt-3">
                Within each finish, mix profiles freely — ornate carved
                gilt next to flat gilt, plain dark wood next to deeply
                molded dark wood. Variety inside one finish reads as a
                collection; variety across finishes reads as chaos.
              </p>
            </Section>

            <Section title="Mat depth as the unifier">
              <p>
                The single fastest way to make a vintage gallery wall
                cohere is to give every framed piece a deep mat — 5–8 cm
                wide, in off-white or warm cream. The mat does three
                things at once.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  Visually expands smaller pieces so they hold their own
                  next to the anchors.
                </li>
                <li>
                  Creates a continuous off-white border around every
                  piece, which the eye reads as a unifying element across
                  mismatched frames.
                </li>
                <li>
                  Signals craft. Deep mats are expensive and time-consuming
                  in real life, so the eye reads them as &ldquo;this was
                  curated.&rdquo;
                </li>
              </ul>
              <p className="mt-3">
                Use the same mat color across every framed piece.
                Variation in mat color across the wall defeats the
                unifying effect entirely.
              </p>
            </Section>

            <Section title="Color story — warm and faded, not bright">
              <p>
                The color palette is the third leg. Vintage prints,
                photographs, and oils all share a faded, slightly warm
                quality — the kind of color shift that a hundred years of
                light exposure produces naturally. Modern prints in
                vintage frames break the mood unless the color palette
                cooperates.
              </p>
              <p className="mt-3">
                The palette to stay inside:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>Warm neutrals: cream, ivory, oat, bone.</li>
                <li>Muted metals: dull gold, brass, copper, bronze.</li>
                <li>Faded sepia and warm browns.</li>
                <li>
                  Dusty greens, faded burgundy, muted navy, soft
                  terracotta.
                </li>
              </ul>
              <p className="mt-3">
                Avoid: pure black, pure white, electric blue, hot pink,
                any high-saturation color. One warning sign: if the
                palette would look at home in a 1970s color sample card,
                you&apos;re in the right place. If it would look at home
                in a 2020s phone case, you&apos;re not.
              </p>
            </Section>

            <Section title="Where to source vintage frames">
              <p>
                Authentic vintage frames come from four reliable sources,
                roughly in order of cost.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Estate sales:
                  </strong>{" "}
                  the cheapest source. You buy frames as a lot, get most
                  of what you need at one stop, and walk away with a
                  story for each frame.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Thrift stores:
                  </strong>{" "}
                  patient hunting required. Look for ornate gilt frames
                  hung high or in the housewares back-corner. Most are
                  $5–20.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Antique malls:
                  </strong>{" "}
                  curated, marked up, faster. Expect $25–80 per frame
                  depending on the booth.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Etsy / eBay:
                  </strong>{" "}
                  the slowest but most predictable. Filter by &ldquo;antique
                  picture frame&rdquo; and sort by lowest price. Shipping
                  is the tax.
                </li>
              </ul>
              <p className="mt-3">
                If the vintage hunt isn&apos;t your hobby, IKEA&apos;s
                Knoppäng line in dark wood plus a few thrift-store gilt
                frames will pass for a vintage wall at half the cost and
                a tenth of the time.
              </p>
            </Section>

            <Section title="A 6-piece starter mood">
              <p>
                Here is a specific six-piece composition we keep
                recommending as a first vintage gallery wall. Total span
                ~120 cm wide × 90 cm tall. Works above a console table or
                a low credenza, or as the right half of a salon-style
                cluster.
              </p>

              <Layout
                name="01 — Anchor"
                summary="40×50 cm framed botanical print, antique gold ornate frame, 7 cm cream mat."
                detail="Centered slightly low-left in the composition. Carries the visual weight."
              />
              <Layout
                name="02 — Secondary"
                summary="30×40 cm vintage map (faded sepia), distressed dark wood frame, 5 cm cream mat."
                detail="Upper right of the anchor. Different finish, similar color story."
              />
              <Layout
                name="03 — Secondary"
                summary="30×40 cm faded portrait or figure study, antique gold flat frame, 5 cm cream mat."
                detail="Upper left, balancing the map. Same finish family as the anchor, simpler profile."
              />
              <Layout
                name="04 — Filler"
                summary="20×25 cm pressed flower or botanical detail, off-white painted frame (chipped), 4 cm cream mat."
                detail="Lower right. The accent finish enters here."
              />
              <Layout
                name="05 — Filler"
                summary="20×25 cm vintage postcard or illustration, antique gold thin frame, 4 cm cream mat."
                detail="Lower left. Returns to the dominant finish to ground the bottom edge."
              />
              <Layout
                name="06 — Filler"
                summary="15×20 cm ornament — small framed mirror, oval gilt frame, no mat."
                detail="Tucked into the composition, breaks the rectangular rhythm. Mirror catches room light, adds depth."
              />
            </Section>

            <Section title="Mock it before you commit">
              <p>
                Vintage gallery walls reward patience and punish guesses.
                Frame profiles are heavier than modern frames, mat depths
                vary, and the composition takes time to settle. Mock the
                whole layout at scale — paper templates on the wall, or a
                digital planner that previews at real centimeters — before
                you commit to nail holes.
              </p>
              <p className="mt-3">
                <Link
                  href="/"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  Our free designer
                </Link>{" "}
                lets you set the wall dimensions, drag every framed piece
                into place, and adjust frame and mat width per piece. It
                runs entirely in your browser, no signup, and we built it
                because mocking up a six-frame vintage cluster on paper
                takes a full afternoon.
              </p>
            </Section>

            <FaqSection items={FAQ_ITEMS} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Plan your vintage cluster on screen.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Set the wall dimensions, drag each framed piece into
                place, set frame width and mat depth per piece, and
                preview at real centimeters before you commit.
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
                Want a designer to plan your vintage wall?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Vintage walls need careful frame-mixing and tight spacing
                math. Send the prints; we design two layouts, deliver a
                measured hanging-guide PDF, and a vendor-neutral frame list.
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
                  href="/ideas/staircase-gallery-wall"
                  eyebrow="Staircase"
                  title="Slope math, spacing, and ascending layouts"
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
