import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Bedroom gallery wall — calm compositions, 5 layouts" },
  description:
    "How to plan a bedroom gallery wall: headboard clearance and width rules, safer materials over a sleeping head, color choices for sleep, and five layouts.",
  alternates: { canonical: "/ideas/bedroom-gallery-wall" },
  openGraph: {
    title:
      "Bedroom gallery wall — calm compositions, 5 layouts",
    description:
      "Headboard clearance and width rules, safer materials over a sleeping head, color choices for sleep, and five proven bedroom layouts.",
    url: "/ideas/bedroom-gallery-wall",
    type: "article",
    publishedTime: "2026-05-07T00:00:00.000Z",
    modifiedTime: "2026-05-11T00:00:00.000Z",
    authors: ["Ömer İlhan"],
    images: [
      {
        url: "/seo/bedroom-gallery-wall-og.jpg",
        width: 1200,
        height: 630,
        alt: "A calm warm-neutral bedroom: a tight two-by-four grid of eight light oak frames above a low natural oak headboard, contents are muted coastal landscape photography, soft tonal abstract paintings, and a delicate botanical line-art print; cream walls, a low ceramic table lamp glowing on a walnut nightstand, sage linen pillows and a muted terracotta lumbar pillow on crisp white bedding.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bedroom gallery wall — calm compositions, 5 layouts",
    description:
      "Headboard clearance and width rules, safer materials over a sleeping head, color choices for sleep, and five proven bedroom layouts.",
  },
};

const PUBLISHED = "2026-05-07";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Bedroom gallery wall — calm compositions, 5 layouts",
  description:
    "A practical guide to planning a bedroom gallery wall: headboard clearance and width rules, safer materials over a sleeping head, color choices for sleep, and five proven bedroom layouts.",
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
    "@id": "https://opendigitalgallery.com/ideas/bedroom-gallery-wall",
  },
  image: "https://opendigitalgallery.com/seo/bedroom-gallery-wall.jpg",
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Ideas", href: "/ideas/bedroom-gallery-wall" },
  { name: "Bedroom gallery wall" },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What's the best gallery wall layout for a bedroom?",
    answer:
      "Calmer layouts win in bedrooms. Five workable options: horizontal triptych (three identical landscape prints), two-piece pair (two matched frames side by side), single statement piece (one large piece centered), tight 2×2 grid (four identical frames), and asymmetric pair (one anchor + one satellite). Skip salon-style clusters — too much visual complexity for a sleep environment.",
  },
  {
    question: "Is it safe to hang art with glass above a bed?",
    answer:
      "It's the rare gallery-wall failure mode that turns into real injury during minor earthquakes or building shake. Replace glass glazing with acrylic (Plexiglas, museum acrylic) — one-third the weight, shatters into dull pieces rather than shards. Most online framers offer it as a $10–30 upgrade per piece. Or use canvas or unframed prints, which sidestep the question entirely.",
  },
  {
    question: "How wide should a bedroom gallery wall be?",
    answer:
      "Match the headboard width or sit slightly inside it. Never overhang the headboard — a gallery wider than the headboard reads as visual overflow. Queen headboard (typically 165 cm): gallery 130–160 cm wide. King headboard (typically 200 cm): 160–195 cm. Without a headboard, treat the mattress width as the headboard width.",
  },
  {
    question: "What colors work best in a bedroom gallery?",
    answer:
      "Lower-saturation art across the board: faded photographs, muted watercolors, ink drawings, line art. Bias warm and earthy — warm neutrals, terracotta, dusty greens, soft browns. Skip electric-blue abstracts, high-contrast graphics, and saturated primaries. The brain reads color even at low conscious attention; calm colors support sleep, busy colors compete with it.",
  },
  {
    question: "Should I avoid faces in bedroom art?",
    answer:
      "Direct eye contact in portraits pulls the brain into social-attention mode. For above-bed art, skip portraits with direct eye contact. Profile portraits, figures looking away, and non-figurative work (landscapes, abstracts, botanicals) all work. Wedding photos and family portraits belong on a dresser, not in a gallery above the bed.",
  },
  {
    question: "How high above the headboard should art hang?",
    answer:
      "The bottom edge of the lowest frame sits 15–20 cm above the top of the headboard. Tighter than 15 cm and the gallery visually collides with the headboard; wider than 20 cm and the headboard and gallery feel disconnected. Measure from the headboard top, not the mattress.",
  },
];

export default function BedroomPage() {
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
              Bedroom
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              Bedroom gallery wall — calm compositions, headboard rules, and 5
              layouts.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 11, 2026 · 9 min read
            </p>

            <figure className="mt-10 -mx-4 md:-mx-6 lg:mx-0 lg:rounded-lg overflow-hidden bg-surface">
              <Image
                src="/seo/bedroom-gallery-wall.jpg"
                alt="A calm warm-neutral bedroom: a tight two-by-four grid of eight light oak frames above a low natural oak headboard, contents are muted coastal landscape photography, soft tonal abstract paintings, and a delicate botanical line-art print; cream walls, a low ceramic table lamp glowing on a walnut nightstand, sage linen pillows and a muted terracotta lumbar pillow on crisp white bedding."
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="w-full h-auto"
              />
            </figure>

            <p className="mt-10 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              The bedroom is the one room a gallery wall has to actively help
              you sleep in. That sounds soft until you remember that your
              brain reads visual complexity even with eyes closed — there&apos;s
              a reason hotel rooms run two muted prints over the bed and
              never a salon-style cluster. The bedroom rules diverge from the
              living-room ones almost completely: composition gets calmer,
              materials get safer, color gets quieter, and the headboard
              dictates everything.
            </p>

            <Section title="The headboard rule (clearance and width)">
              <p>
                Above the bed, the gallery rules are tighter than any other
                room in the house. Two non-negotiables:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Clearance:
                  </strong>{" "}
                  the bottom edge of the lowest frame sits 15–20 cm above the
                  top of the headboard. Tighter than 15 cm and the gallery
                  visually collides with the headboard; wider than 20 cm and
                  the headboard and gallery feel disconnected.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Width:
                  </strong>{" "}
                  the gallery should match the headboard width or sit slightly
                  inside it. Never overhang the headboard. A gallery wider than
                  the headboard reads as visual overflow — the eye finds the
                  edge before it finds the composition.
                </li>
              </ul>
              <p className="mt-3">
                If you don&apos;t have a headboard, treat the mattress width as
                the headboard width. A queen mattress (152 cm) wants a 130–150
                cm wide gallery; a king (193 cm) wants 165–190 cm.
              </p>
            </Section>

            <Section title="Safer materials over a sleeping head">
              <p>
                A framed print falling onto a face during a 3am earthquake or
                building shake is the rare gallery-wall failure mode that
                turns into a real injury. Five mitigations, in order of how
                much risk they remove:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Use canvas or framed prints with acrylic glazing
                  </strong>{" "}
                  (Plexiglas, museum acrylic) instead of framed prints with
                  glass. Acrylic shatters less catastrophically and weighs a
                  third as much. Most online framers offer this as a glazing
                  option for $10–30 extra per piece.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Use heavy-duty hardware
                  </strong>{" "}
                  rated for at least 2× the frame weight. D-rings + wire on
                  studs (not drywall anchors) for anything over 30×40 cm.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Keep frame size modest.
                  </strong>{" "}
                  Above-bed isn&apos;t the place for a 100×140 cm anchor.
                  30×40 to 50×70 is the safe range — large enough to read,
                  small enough that a fall won&apos;t cause real damage.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Use shadow-mount tape
                  </strong>{" "}
                  on the bottom corners after hanging — small museum-grade
                  putty pads keep frames from swinging or tilting forward
                  during minor shakes.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Avoid heavy ornate frames
                  </strong>{" "}
                  in earthquake zones (California, Japan, Turkey, Italy).
                  Lightweight thin-profile frames over the bed; save the
                  ornate gilt for living-room walls.
                </li>
              </ul>
            </Section>

            <Section title="Color and content choices for sleep">
              <p>
                The brain reads color and content even at low conscious
                attention. A bedroom gallery should support sleep, not compete
                with it. Three guidelines that consistently work:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Lower saturation across the board.
                  </strong>{" "}
                  Faded photographs, muted watercolors, ink drawings, line
                  art. Skip electric-blue abstracts and high-contrast
                  graphics — fine for a hallway, wrong for a bedroom.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Avoid faces looking at you.
                  </strong>{" "}
                  Portraits with direct eye contact pull the brain into
                  social-attention mode. Profile portraits, figures looking
                  away, or non-figurative work (landscapes, abstracts,
                  botanicals) all work. Wedding photos go on a dresser, not a
                  gallery above the bed.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Bias warm and earthy.
                  </strong>{" "}
                  Warm neutrals, terracotta, dusty greens, soft browns. The
                  palette of a sunset or a forest, not the palette of a
                  retail store. Cool tones work too if your bedroom is
                  already warm-bias, but warm + cool together feels
                  unresolved.
                </li>
              </ul>
            </Section>

            <Section title="Five bedroom layouts that work">
              <p>
                These are the five compositions we keep returning to in
                bedrooms. Each assumes a queen or king bed with a 150–200 cm
                wide headboard.
              </p>

              <Layout
                name="01 — Horizontal triptych"
                summary="Three 30×40 cm framed prints in a single row, 5 cm gaps."
                detail="The calmest bedroom gallery. Total span ~110 cm, fits a queen headboard cleanly. Use a single subject family — botanical, photography, or watercolor — for maximum calm. Hangs 18 cm above headboard top."
              />
              <Layout
                name="02 — Two-piece pair"
                summary="Two 40×50 cm framed prints, side by side, 8 cm gap."
                detail="The minimalist option. Reads as a pair, not a gallery. Perfect for small bedrooms or for couples who want to split the wall into a his/hers symmetry without it feeling literal. Total span ~88 cm."
              />
              <Layout
                name="03 — Single statement piece"
                summary="One 60×90 cm framed print, centered above the headboard."
                detail="The cheapest bedroom layout if the piece carries weight. Best for landscape photography, minimalist abstracts, or large-format botanicals. Hangs 18 cm above headboard. Confidence over complexity."
              />
              <Layout
                name="04 — Tight grid (2×2)"
                summary="Four identical 30×40 cm framed prints in a 2x2 grid, 5 cm gaps."
                detail="The disciplined option. Reads modern and architectural. Works well over a king bed or against a tall headboard. Total span ~85 cm × 85 cm. Skip if your bedroom already has strong patterns elsewhere — the grid will feel like extra geometry."
              />
              <Layout
                name="05 — Asymmetric pair"
                summary="One 50×70 cm anchor offset to one side, one 30×40 cm satellite stacked above and to the other side."
                detail="The dynamic option. Best for bedrooms where the bed is offset against the wall (one side closer to a corner). The asymmetry mirrors the room's geometry without being chaotic. Anchor's vertical center sits at gallery eye level."
              />
            </Section>

            <Section title="Above-bed vs. side-of-bed walls">
              <p>
                If the wall above your bed is too short, too sloped, or
                otherwise wrong for a gallery, the side walls are an
                underrated alternative. A small gallery on the wall opposite
                the bed becomes the first thing you see when you wake up — a
                role the above-bed wall can&apos;t play (you can&apos;t see
                what&apos;s above you).
              </p>
              <p className="mt-3">
                Side-wall galleries follow the standard gallery eye-level rule
                (145–155 cm from floor). Width matches the wall, not the bed.
                Mount lower than living-room galleries because viewing happens
                from sitting up in bed (eye level ~130 cm) rather than
                standing.
              </p>
            </Section>

            <Section title="Mock the layout before you commit">
              <p>
                Bedrooms are where layout iteration matters most, because the
                space invites you to live with the wall every morning and
                evening. Mock up before nails go in. Either tape paper
                templates to the wall or use a digital planner.
              </p>
              <p className="mt-3">
                <Link
                  href="/"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  Our free designer
                </Link>{" "}
                lets you set the wall to your headboard width, drag prints
                into place at real scale, and preview the composition
                before you commit. No signup, runs in your browser.
              </p>
            </Section>

            <FaqSection items={FAQ_ITEMS} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Plan your bedroom gallery on screen.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Set the wall to your headboard width, drag prints into place,
                and preview the composition at real centimeters before you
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
                Want a designer to plan your bedroom wall instead?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Send your wall photo, headboard width, and the prints you want
                to feature. We deliver two to-scale layouts, a measured
                hanging-guide PDF, and a vendor-neutral frame list. Free
                20-minute consult, no signup.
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
                  href="/ideas/gallery-wall-above-bed"
                  eyebrow="Above the bed"
                  title="Safety, sizing, 5 layouts that work over a headboard"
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
