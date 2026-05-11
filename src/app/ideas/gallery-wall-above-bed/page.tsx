import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Wall art above the bed — safety, sizing, 5 layouts" },
  description:
    "How to hang wall art over a headboard: glazing, hardware ratings, the 15-20 cm clearance rule, sit-up eye level, and five proven layouts.",
  alternates: { canonical: "/ideas/gallery-wall-above-bed" },
  openGraph: {
    title:
      "Wall art above the bed — safety, sizing, 5 layouts",
    description:
      "Glazing choice, hardware ratings, the 15-20 cm clearance rule, eye level for sit-up viewing, and five proven over-headboard layouts.",
    url: "/ideas/gallery-wall-above-bed",
    type: "article",
    publishedTime: "2026-05-07T00:00:00.000Z",
    modifiedTime: "2026-05-11T00:00:00.000Z",
    authors: ["Ömer İlhan"],
    images: [
      {
        url: "/seo/gallery-wall-above-bed-og.jpg",
        width: 1200,
        height: 630,
        alt: "Wall art above a low natural oak headboard: a tight five-frame cluster of light oak frames with generous cream mats, contents blending muted coastal and meadow landscape photography with a soft tonal abstract painting and a delicate botanical line-art print; crisp white linen pillows visible across the bottom edge with clear breathing space between the headboard and the lowest frame.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wall art above the bed — safety, sizing, 5 layouts",
    description:
      "Glazing choice, hardware ratings, the 15-20 cm clearance rule, eye level for sit-up viewing, and five proven over-headboard layouts.",
  },
};

const PUBLISHED = "2026-05-07";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Wall art above the bed — safety, sizing, 5 layouts",
  description:
    "A practical guide to hanging wall art over a headboard: glazing choice, hardware ratings, the 15-20 cm clearance rule, eye level for sit-up viewing, and five proven over-headboard layouts.",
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
    "@id": "https://opendigitalgallery.com/ideas/gallery-wall-above-bed",
  },
  image: "https://opendigitalgallery.com/seo/gallery-wall-above-bed.jpg",
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Ideas", href: "/ideas/gallery-wall-above-bed" },
  { name: "Wall art above the bed" },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is it safe to hang art above your bed?",
    answer:
      "Under normal conditions a properly hung framed print does not fall off a wall. Under abnormal conditions — minor earthquakes, building shake from heavy traffic, an aggressive headboard bump — anything hung with a single drywall anchor at marginal weight rating can come loose. Mitigate the risk by using acrylic glazing or canvas, hanging on studs (not drywall anchors) for any frame over 30×40 cm, and capping single-piece sizes at 50×70 cm.",
  },
  {
    question: "What's the safest material for over-bed art?",
    answer:
      "Canvas is the safest — no glazing, low weight, even a worst-case fall is bruise-level not cut-level. Second-best: framed prints with acrylic glazing (Plexiglas, museum acrylic, polystyrene). One-third the weight of glass, shatters into large dull pieces rather than shards. Most online framers offer acrylic as a $10–30 upgrade per piece.",
  },
  {
    question: "How wide should art be above a queen bed?",
    answer:
      "For multi-piece compositions: 130–160 cm wide, matching a typical 165 cm queen headboard or sitting slightly inside it. For a single statement piece: aim for two-thirds of headboard width, around 100–110 cm wide. The remaining negative space frames the piece. Never overhang the headboard.",
  },
  {
    question: "How wide should art be above a king bed?",
    answer:
      "For multi-piece compositions: 160–195 cm wide, matching a typical 200 cm king headboard. For a single statement piece: 130–150 cm wide. King headboards can carry larger statement pieces than queens — a 100×150 cm canvas works well centered above a king.",
  },
  {
    question: "How high above the headboard should art hang?",
    answer:
      "The bottom edge of the lowest frame sits 15–20 cm above the top of the headboard. Tighter visually merges art and headboard; wider visually separates them. The 15–20 cm window is the sweet spot. Standard gallery eye-level rules don't apply above a bed because viewing happens lying down or sitting up against the headboard, not standing.",
  },
  {
    question: "What size frames are safe above a bed?",
    answer:
      "Cap single-piece sizes at 50×70 cm. Larger pieces belong on the wall opposite the bed, not above it. For multi-piece compositions, stay within 30×40 to 50×70 cm — large enough to read, small enough that a fall won't cause real damage. Use heavy-duty hardware rated for at least 2× the frame weight, and prefer studs over drywall anchors.",
  },
];

export default function AboveBedPage() {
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
              Above the bed
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              Wall art above the bed — safety, sizing, and 5 layouts that work
              over a headboard.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 11, 2026 · 9 min read
            </p>

            <figure className="mt-10 -mx-4 md:-mx-6 lg:mx-0 lg:rounded-lg overflow-hidden bg-surface">
              <Image
                src="/seo/gallery-wall-above-bed.jpg"
                alt="Wall art above a low natural oak headboard: a tight five-frame cluster of light oak frames with generous cream mats, contents blending muted coastal and meadow landscape photography with a soft tonal abstract painting and a delicate botanical line-art print; crisp white linen pillows visible across the bottom edge with clear breathing space between the headboard and the lowest frame."
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="w-full h-auto"
              />
            </figure>

            <p className="mt-10 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              Of all the gallery walls in a home, the one above the bed is the
              one most worth getting right and most worth approaching
              cautiously. The wall sits over a sleeping head for eight hours
              every night. The materials, the hardware, and the sizing all
              matter more than they would on any other wall. The good news is
              that the rules are short. The bad news is that most popular
              above-bed compositions on Pinterest break at least two of them.
            </p>

            <Section title="The actual risk: glass over a sleeping head">
              <p>
                The honest assessment of risk: under normal conditions a
                properly hung framed print does not fall off a wall. Under
                abnormal conditions — minor earthquakes, building shake from
                heavy traffic, an aggressive headboard bump — anything hung
                with a single drywall anchor at marginal weight rating can
                come loose. When it lands on a sleeping face, glass shards
                are the failure mode that turns a startle into an injury.
              </p>
              <p className="mt-3">
                Mitigation in order of how much risk it actually removes:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Replace glass glazing with acrylic.
                  </strong>{" "}
                  Plexiglas, museum acrylic, or polystyrene glazing weighs a
                  third as much as glass and shatters into large dull pieces
                  rather than shards. Most online framers offer acrylic as a
                  $10–30 upgrade per piece. This is the single highest-leverage
                  decision you can make above a bed.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Use canvas or unframed prints
                  </strong>{" "}
                  for any large piece. Canvas weighs almost nothing, has no
                  glazing, and even a worst-case fall is bruise-level not
                  cut-level.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Hang on studs, not drywall anchors,
                  </strong>{" "}
                  for any frame over 30×40 cm. A stud finder and a 5 cm wood
                  screw take 10 minutes and remove the most common failure
                  point. Drywall anchors are fine for small lightweight
                  frames; they&apos;re a gamble for anything heavier.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Cap frame size at 50×70 cm
                  </strong>{" "}
                  for any single piece directly above the bed. Larger pieces
                  belong on the wall opposite, not above.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Apply museum putty
                  </strong>{" "}
                  to the bottom corners after hanging. The putty stops frames
                  from drifting or tilting forward during routine shake. A
                  $5 box treats the entire room.
                </li>
              </ul>
            </Section>

            <Section title="Sizing relative to the headboard">
              <p>
                Above-bed art has two width rules and one height rule:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Width matches the headboard, never overhangs.
                  </strong>{" "}
                  Queen headboard (typically 165 cm): art spans 130–160 cm.
                  King headboard (typically 200 cm): art spans 160–195 cm.
                  Going wider than the headboard reads as visual overflow.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    For a single piece, aim for two-thirds of headboard width.
                  </strong>{" "}
                  A 165 cm queen headboard wants a 100–110 cm wide single
                  piece. The remaining negative space frames it.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Bottom edge of lowest frame: 15–20 cm above headboard top.
                  </strong>{" "}
                  Tighter visually merges art and headboard; wider visually
                  separates them. The 15–20 cm window is the sweet spot.
                </li>
              </ul>
            </Section>

            <Section title="Eye level for sit-up viewing (different from gallery rule)">
              <p>
                The standard gallery eye-level rule (frame center at 145–155
                cm from floor) assumes a viewer standing in front of the
                wall. Above-bed art is rarely viewed standing up. The viewer
                is usually in bed, sitting up against the headboard, looking
                across the room — not directly above their own head.
              </p>
              <p className="mt-3">
                Practical implication: above-bed art exists primarily for
                guests, for the room&apos;s composition seen from the doorway,
                and for the photograph the room takes when made up. The
                actual occupant rarely looks at it. This frees you from
                strict eye-level constraints — the only rule that matters is
                the 15–20 cm headboard clearance.
              </p>
              <p className="mt-3">
                Side note: if your bed faces a wall (rather than facing the
                door), the wall opposite the bed becomes the higher-impact
                gallery surface — that&apos;s the wall the occupant actually
                sees from bed.
              </p>
            </Section>

            <Section title="Five layouts that work over a headboard">
              <p>
                These are the five compositions we keep returning to over
                headboards. Each assumes a queen (152 cm mattress, 165 cm
                headboard) or king (193 cm mattress, 200 cm headboard).
              </p>

              <Layout
                name="01 — Single statement piece (canvas)"
                summary="One 80×120 cm canvas, centered above the headboard."
                detail="The safest above-bed layout. No glass, no glazing, low weight. Reads confident, modern, hotel-grade. Hangs 18 cm above headboard top. Best for landscape photography, large abstracts, or oversized botanicals."
              />
              <Layout
                name="02 — Pair of acrylic-glazed prints"
                summary="Two 40×50 cm framed prints with acrylic glazing, side by side, 8 cm gap."
                detail="The minimalist symmetric option. Total span ~88 cm, fits a queen cleanly, sits inside a king. Use a matched pair — same subject family, same frame finish. Reads as architecture, not as a gallery."
              />
              <Layout
                name="03 — Horizontal triptych (small canvases)"
                summary="Three 30×40 cm canvases in a single row, 5 cm gaps."
                detail="The calmest gallery option. Total span ~110 cm. Canvas avoids the glass-overhead concern entirely. Use a unified subject family — botanical, monochrome photography — for maximum calm."
              />
              <Layout
                name="04 — Single oversized canvas (king)"
                summary="One 100×150 cm canvas, centered above a king headboard."
                detail="The hotel-grade option for a king bed. Reads luxurious without busy-ness. Choose a horizontal-leaning composition — wide landscape, abstract with strong horizontal line — to echo the headboard width."
              />
              <Layout
                name="05 — Three-piece asymmetric trio (small canvases)"
                summary="One 50×70 cm anchor offset to one side, two 30×40 cm satellites stacked on the other."
                detail="The dynamic option. All canvas, no glass. Anchor's vertical center sits at headboard-top + 30 cm; satellites stack symmetrically beside it. Total span ~125 cm — fits queen, sits inside king."
              />
            </Section>

            <Section title="Spacing and grouping for over-headboard composition">
              <p>
                Above-bed groupings benefit from slightly tighter spacing
                than living-room groupings. The rule of thumb: 5 cm gaps for
                living-room galleries, 4 cm gaps over a bed. The tighter
                spacing helps the composition read as one unit, which the
                room reads as calm.
              </p>
              <p className="mt-3">
                The other above-bed-specific guidance: keep the composition
                centered horizontally on the headboard, not on the wall. If
                your bed sits off-center against the wall (because of a
                window or door constraint), the gallery follows the bed, not
                the wall — the bed is the visual anchor, the wall is just
                the surface.
              </p>
            </Section>

            <Section title="Mock the layout before you commit">
              <p>
                The cost of hanging-and-rehanging above a bed is high — the
                wall sits in your line of sight every morning, drywall
                patches are visible, and rehanging usually means moving the
                bed temporarily. Mock the layout at scale before you commit.
              </p>
              <p className="mt-3">
                <Link
                  href="/"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  Our free designer
                </Link>{" "}
                lets you set the wall to your headboard width, test layouts
                at real centimeters, and export the spacing measurements
                before nails. Faster than tape templates, easier to iterate.
              </p>
            </Section>

            <FaqSection items={FAQ_ITEMS} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Plan your over-headboard art on screen.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Set the wall to your headboard width, test single pieces and
                multi-frame layouts at real scale, and preview the
                composition before you drive a single nail.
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
                Want a designer to plan your above-bed wall?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Send a photo of the wall and your headboard width. We design
                two layouts that respect head clearance, a measured
                hanging-guide PDF, and a vendor-neutral frame list — free
                20-minute consult first.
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
                  href="/ideas/bedroom-gallery-wall"
                  eyebrow="Bedroom"
                  title="Calm compositions, headboard rules, and 5 layouts"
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
