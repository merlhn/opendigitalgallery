import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Mirror gallery wall — light, depth, mixed-frame layouts" },
  description:
    "How to plan a mirror gallery wall: the one-per-four mirror density rule, finish coordination, room applications, and five mixed-mirror layouts.",
  alternates: { canonical: "/styles/mirror-gallery-wall" },
  openGraph: {
    title:
      "Mirror gallery wall — light, depth, mixed-frame layouts",
    description:
      "The mirror density rule, finish coordination, room-specific applications, and five mixed-mirror layouts.",
    url: "/styles/mirror-gallery-wall",
    type: "article",
    publishedTime: "2026-05-07T00:00:00.000Z",
    modifiedTime: "2026-05-11T00:00:00.000Z",
    authors: ["Ömer İlhan"],
    images: [
      {
        url: "/seo/mirror-gallery-wall-og.jpg",
        width: 1200,
        height: 630,
        alt: "A modern entryway console wall with an asymmetric mirror gallery: a single arched brass-rimmed wall mirror as the off-center anchor flanked by six framed pieces in mixed natural oak, slim warm brass, walnut, and one matte-black finish with generous light cream mats; contents are muted landscape photography, delicate botanical line-art, and soft neutral abstract paintings; the mirror reflects a calm cream wall and a sliver of daylight from a side window; a pale natural-oak console table below holds a ceramic vase of dried branches.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mirror gallery wall — light, depth, mixed-frame layouts",
    description:
      "The mirror density rule, finish coordination, room-specific applications, and five mixed-mirror layouts.",
  },
};

const PUBLISHED = "2026-05-07";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Mirror gallery wall — light, depth, mixed-frame layouts",
  description:
    "A practical guide to a mirror gallery wall: what mirrors do for a room, the one-mirror-per-four-frames density rule, finish coordination, room-specific applications, and five mixed-mirror layouts.",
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
    "@id": "https://opendigitalgallery.com/styles/mirror-gallery-wall",
  },
  image: "https://opendigitalgallery.com/seo/mirror-gallery-wall.jpg",
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Styles", href: "/styles/mirror-gallery-wall" },
  { name: "Mirror gallery wall" },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How many mirrors should be on a gallery wall?",
    answer:
      "The mirror-to-frame ratio should sit at roughly 1:4 or sparser. One mirror in a six-piece composition reads as an accent. Two mirrors read as a deliberate pair. Three or more mirrors on the same wall read as a fitting room or hotel lobby. The mirror should be one of the two largest pieces in the composition.",
  },
  {
    question: "What rooms work best for a mirror gallery wall?",
    answer:
      "Entryways are highest-impact (the mirror doubles as a useful object). Dining rooms benefit from mirrors opposite windows that reflect candlelight or pendant fixtures. Long narrow hallways gain perceived width from spaced mirrors. Living rooms work cautiously when the mirror sits opposite a window. Bedrooms work on side walls but not above the bed (a mirror reflecting your face during sleep is a personal-preference call).",
  },
  {
    question: "Should mirror frames match the picture frames?",
    answer:
      "They need to belong to the same finish family. Three approaches work: match exactly (mirror frame and at least one art frame share an identical finish), echo within a family (mirror in antique gold, frames in burnished brass or aged wood), or use a frameless mirror that disappears into the wall. Avoid contrasting finishes across mirror and frames — matte black mirror + gold frames pulls the eye to the mirror as a separate element.",
  },
  {
    question: "Where should I place a mirror in a gallery wall?",
    answer:
      "The mirror should be one of the two largest pieces in the composition, anchored at adult eye height (155–165 cm from floor) when the wall is for entryways or dining rooms. In asymmetric compositions, offset the mirror to one side and let smaller frames balance against it. Walk in front of the wall before hanging — whatever the mirror reflects becomes a permanent visible part of the composition.",
  },
  {
    question: "Can I have only mirrors on a gallery wall?",
    answer:
      "Technically yes — three to five mirrors of varying shapes and sizes can compose a deliberate mirror-only wall. But that's a different design exercise from a mirror gallery wall, which by definition mixes mirrors with framed art. Mirror-only walls work best in entryways and powder rooms; mixed-mirror compositions are more flexible across rooms.",
  },
  {
    question: "Does a mirror gallery wall make a room look bigger?",
    answer:
      "Yes, when placed correctly. A mirror across from a window doubles the apparent brightness of a room. A mirror cluster on the long wall of a narrow room makes the room read as wider. The reflection extends visual depth perpendicular to the wall. Mirrors angled at a window or doorway can pull a view from another part of the room into the composition.",
  },
];

export default function MirrorPage() {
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
              Mirror style
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              Mirror gallery wall — light, depth, and a mixed-frame approach
              that works.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 11, 2026 · 9 min read
            </p>

            <figure className="mt-10 -mx-4 md:-mx-6 lg:mx-0 lg:rounded-lg overflow-hidden bg-surface">
              <Image
                src="/seo/mirror-gallery-wall.jpg"
                alt="A modern entryway console wall with an asymmetric mirror gallery: a single arched brass-rimmed wall mirror as the off-center anchor flanked by six framed pieces in mixed natural oak, slim warm brass, walnut, and one matte-black finish with generous light cream mats; contents are muted landscape photography, delicate botanical line-art, and soft neutral abstract paintings; the mirror reflects a calm cream wall and a sliver of daylight from a side window; a pale natural-oak console table below holds a ceramic vase of dried branches."
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="w-full h-auto"
              />
            </figure>

            <p className="mt-10 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              A mirror gallery wall is one of the most under-used compositions
              in interior design. Done right, mirrors do three things at once
              that no other gallery element can: they bounce real light into
              dim corners, they read as art without committing to a subject,
              and they create the illusion of a room twice the actual size.
              Done badly, mirrors fight the rest of the wall — too many
              mirrors and the composition reads as a fitting room. The
              difference is one rule and a small set of finish decisions.
            </p>

            <Section title="What a mirror gallery wall does for a room">
              <p>
                Mirrors solve specific room problems. Knowing which problem
                you&apos;re solving determines the layout.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Bouncing light:
                  </strong>{" "}
                  a mirror across from a window doubles the apparent
                  brightness of a room. In a dim corner, a single
                  well-placed mirror can change the perceived light level
                  more than three new lamps.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Faking square footage:
                  </strong>{" "}
                  a mirror cluster on a long wall in a narrow room makes the
                  room read as wider. The reflection extends the visual depth
                  perpendicular to the wall.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Pulling in views:
                  </strong>{" "}
                  a mirror angled at a window or doorway captures the view in
                  another part of the room and re-frames it on a different
                  wall. Underrated trick — works especially well for
                  compositions opposite a kitchen window or a doorway with
                  a view.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Adding depth without adding subject:
                  </strong>{" "}
                  in a room with too many decisions already (busy fabric,
                  bold rug, strong color), mirrors add visual interest
                  without piling on more subject matter. The reflection
                  becomes the content.
                </li>
              </ul>
            </Section>

            <Section title="The mirror density rule (one per four frames)">
              <p>
                The single most useful rule for a mirror gallery wall: the
                ratio of mirrors to framed pieces should sit at roughly 1:4
                or sparser. One mirror in a six-piece composition reads as
                an accent. Two mirrors read as a deliberate pair. Three or
                more mirrors on the same wall read as a fitting room or a
                hotel lobby.
              </p>
              <p className="mt-3">
                The 1:4 ratio holds across composition styles. Tight grids,
                salon clusters, asymmetric arrangements all follow it. The
                exception is a composition built explicitly around mirrors —
                three to five mirrors of varying shapes and sizes with no
                framed pieces — but that&apos;s a different design exercise
                from a mirror gallery wall, which by definition mixes
                mirrors with framed art.
              </p>
              <p className="mt-3">
                The mirror should be one of the two largest pieces in the
                composition. A small accent mirror in a sea of large frames
                reads as an afterthought; a large mirror among small frames
                reads as the anchor it&apos;s meant to be.
              </p>
            </Section>

            <Section title="Frame finish coordination across mirror and frames">
              <p>
                The mirror frame and the framed-art frames need to belong to
                the same finish family or the wall reads as two unrelated
                galleries. Three approaches that work consistently:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Match exactly.
                  </strong>{" "}
                  Mirror frame and at least one framed-art frame share an
                  identical finish (both gold, both matte black, both
                  natural wood). Reads intentional, almost matched-set.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Echo within a family.
                  </strong>{" "}
                  Mirror in antique gold, frames in burnished brass or aged
                  wood — different exact finishes but same warm/cool
                  family. Reads as collected over time.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Frameless mirror as accent.
                  </strong>{" "}
                  A frameless or thin-edge mirror reads as a window, not as
                  a competing frame. The mirror disappears into the wall
                  while reflecting the room. Works in modern compositions
                  where ornate framing would clash.
                </li>
              </ul>
              <p className="mt-3">
                The mistake to avoid: contrasting finishes across mirror and
                frames (matte black mirror + gold frames, for example). The
                contrast pulls the eye to the mirror as a separate element
                and the gallery loses cohesion.
              </p>
            </Section>

            <Section title="Room-specific applications">
              <p>
                Mirror galleries work better in some rooms than others.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Entryway:
                  </strong>{" "}
                  the highest-impact room for a mirror gallery. The mirror
                  doubles as a useful object (last-look check before leaving
                  the house). Compose with 3–4 small framed pieces and one
                  mid-sized mirror at face height.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Dining room:
                  </strong>{" "}
                  mirror across from a window reflects candlelight or
                  pendant fixtures during meals. Use one large mirror as the
                  anchor; framed art surrounds it.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Hallway:
                  </strong>{" "}
                  long narrow hallways benefit from mirrors that visually
                  widen the space. Two mirrors spaced along the hallway,
                  paired with framed art between them.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Living room:
                  </strong>{" "}
                  cautious yes — works best when the mirror sits opposite a
                  window so the reflection doubles natural light. Avoid if
                  the mirror would reflect a TV.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Bedroom:
                  </strong>{" "}
                  cautious no for above-bed. A mirror reflecting your face
                  while you sleep is a personal-preference call (some
                  cultures and superstitions advise against it; others
                  don&apos;t care). Side walls are safer.
                </li>
              </ul>
            </Section>

            <Section title="Five mixed-mirror layouts that work">
              <p>
                These are the five compositions we keep returning to in
                mixed-mirror walls. Each holds the 1:4 mirror-to-frame
                density.
              </p>

              <Layout
                name="01 — Mirror anchor, four frame satellites"
                summary="One 60×80 cm mirror centered, four 30×40 cm framed prints arranged around it."
                detail="The classic mirror-gallery composition. Mirror is the anchor; frames orbit. Best for entryways and dining rooms. Mirror sits at adult eye height (155–165 cm from floor)."
              />
              <Layout
                name="02 — Asymmetric trio with offset mirror"
                summary="One 50×70 cm mirror offset to one side, three 30×40 cm frames stacked on the other."
                detail="Reads dynamic, intentional. Best for narrow walls or compositions that need to balance against an architectural feature (doorway, window). Mirror's reflection captures whatever sits at the offset side of the room."
              />
              <Layout
                name="03 — Tall narrow mirror flanked by two columns of frames"
                summary="One 40×120 cm leaner-style mirror centered, two columns of three 25×35 cm frames flanking."
                detail="Reads architectural, formal. Best for entryways and dining rooms with high ceilings. The vertical mirror counters the horizontal pull of the framed columns."
              />
              <Layout
                name="04 — Round mirror in salon-style cluster"
                summary="One 50 cm-diameter round mirror as the anchor, surrounded by 6–8 mixed-size framed pieces at salon-style density (3 cm gaps)."
                detail="Reads vintage, collected, eclectic. The round mirror breaks the rectangular rhythm of the salon cluster. Best for vintage gallery walls and rooms with strong existing visual character."
              />
              <Layout
                name="05 — Sunburst mirror centerpiece"
                summary="One 60 cm sunburst or starburst mirror centered, four 25×30 cm framed prints in a cross pattern around it."
                detail="The most decorative option. Reads warm, mid-century, deliberately styled. Best for rooms with mid-century furniture or warm metallic palettes. Skip if the room is otherwise minimalist."
              />
            </Section>

            <Section title="Common mirror gallery mistakes">
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Too many mirrors.
                  </strong>{" "}
                  More than one in a six-piece composition; more than two in
                  any composition. Hard cap.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Mirror reflects something ugly.
                  </strong>{" "}
                  Walk in front of the wall before hanging the mirror.
                  Whatever the mirror reflects becomes a visible part of the
                  composition. A mirror reflecting a TV, a radiator, or a
                  cluttered shelf is a permanent design flaw.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Frame-finish mismatch.
                  </strong>{" "}
                  Mirror and frames in completely different finishes (matte
                  black mirror + gold frames). Stick to one finish family.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Mirror too small.
                  </strong>{" "}
                  A 30×40 cm mirror in a wall full of 50×70 frames reads as
                  an oversight. The mirror should be one of the two largest
                  pieces.
                </li>
              </ul>
            </Section>

            <Section title="Mock the layout before you commit">
              <p>
                Mirrors are heavier than frames at equivalent size, which
                makes them less forgiving to rehang. Mock the composition
                before committing.
              </p>
              <p className="mt-3">
                <Link
                  href="/"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  Our free designer
                </Link>{" "}
                lets you set the wall, drag mirrors and frames into place,
                and preview the composition at real wall scale before you
                touch a hammer. Faster than tape templates, especially for
                heavy-mirror layouts.
              </p>
            </Section>

            <FaqSection items={FAQ_ITEMS} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Plan your mirror gallery on screen.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Set the wall, drag mirrors and frames into place, and
                preview the composition at real centimeters before you
                drive a single nail.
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
                Want a designer to plan your mirror wall?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Mirror walls live or die on weight, eye-line, and reflection
                angles. We design the layout to the centimeter and deliver a
                measured hanging-guide PDF — free 20-minute consult first.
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
                  href="/ideas/living-room-gallery-wall"
                  eyebrow="Living room"
                  title="Composition, sizing, and 5 layouts that anchor the room"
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
