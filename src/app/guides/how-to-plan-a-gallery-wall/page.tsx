import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";

export const metadata: Metadata = {
  title: { absolute: "How to plan a gallery wall — a step-by-step playbook" },
  description:
    "A step-by-step gallery wall planning guide: measure, compose, frame, space, mock up, and hang. Free, opinionated, with real numbers and no fluff.",
  alternates: { canonical: "/guides/how-to-plan-a-gallery-wall" },
  openGraph: {
    title: "How to plan a gallery wall — a step-by-step playbook",
    description:
      "Measure, compose, frame, space, mock up, and hang. A complete gallery wall planning guide with concrete numbers and zero fluff.",
    url: "/guides/how-to-plan-a-gallery-wall",
    type: "article",
    publishedTime: "2026-05-06T00:00:00.000Z",
    modifiedTime: "2026-05-06T00:00:00.000Z",
    authors: ["Ömer İlhan"],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to plan a gallery wall — a step-by-step playbook",
    description:
      "Measure, compose, frame, space, mock up, and hang. A complete gallery wall planning guide with concrete numbers and zero fluff.",
  },
};

const PUBLISHED = "2026-05-06";

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to plan a gallery wall",
  description:
    "A step-by-step gallery wall planning guide: measure the wall, pick a composition style, choose frame sizes, decide spacing, mock the layout at real scale, anchor with the largest piece, mind the room context, and adjust before committing.",
  totalTime: "PT2H",
  author: {
    "@type": "Person",
    name: "Ömer İlhan",
  },
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Measure your wall",
      text: "Measure the available wall in centimeters or inches. Note any obstructions (vents, switches, sconces). Mark the horizontal center with a light pencil tick — every layout decision orbits this point.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Pick a composition style",
      text: "Choose one of four base styles before you place a single frame: tight grid (rigid, modern), salon-style (dense, eclectic), asymmetric anchor (a hero piece offset by smaller satellites), or spotlight (one statement frame in a sea of negative space).",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Choose frame sizes that compose well together",
      text: "Stick to two or three sizes from a standard ladder (8x10, 11x14, 16x20, 18x24, 24x36 in inches). Mixing too many sizes reads as noise; mixing too few reads as a furniture catalog.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Decide spacing — and stick to it",
      text: "Use 5 cm (2 in) as your default gap between frames. Tighter (3 cm) reads as one composition; wider (8 cm) reads as separate pieces. Consistency matters more than the specific number — pick one and hold it.",
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Mock the layout at real scale",
      text: "Either tape paper templates the size of each frame onto the wall, or use a digital gallery wall planner that previews the layout at room scale. The mock-up step is where 80% of mistakes get caught for free.",
    },
    {
      "@type": "HowToStep",
      position: 6,
      name: "Anchor with the largest piece",
      text: "Place the largest frame first, slightly off-center if you're going asymmetric, and build outward. Anchoring prevents the layout from drifting upward as you add pieces — a common rookie failure.",
    },
    {
      "@type": "HowToStep",
      position: 7,
      name: "Mind the room context",
      text: "Above a couch, the gallery should span roughly two-thirds of the couch width, with 20–25 cm of breathing room above the couch back. Above a bed, stay 15–20 cm above the headboard. On a staircase, follow the slope, not the eye-level rule.",
    },
    {
      "@type": "HowToStep",
      position: 8,
      name: "Step back, photograph, then commit to nails",
      text: "Stand 3 m back. Take a photo on your phone — the camera flattens the composition the way the eye does at distance and exposes any imbalance the in-person view hides. Adjust, then drive your nails.",
    },
  ],
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Guides", href: "/guides/how-to-plan-a-gallery-wall" },
  { name: "How to plan a gallery wall" },
];

export default function HowToPlanAGalleryWallPage() {
  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <article className="max-w-3xl w-full mx-auto px-4 md:px-6 py-12 md:py-20">
            <Breadcrumb items={breadcrumbItems} />

            <p className="mt-8 text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
              Gallery Wall Guide
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              How to plan a gallery wall — a free, room-by-room playbook.
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">
              By Ömer İlhan · Updated May 6, 2026 · 12 min read
            </p>

            <p className="mt-8 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              A gallery wall fails for two reasons: the math is wrong, or the
              math is right but you only checked once you&apos;d already
              hammered nails into drywall. The whole job — measuring,
              composing, framing, spacing, mocking up, hanging — takes about
              two hours of focused work and saves the gut-punch of a finished
              wall that just feels{" "}
              <em className="not-italic font-medium text-text">off</em>. This
              guide walks you through it end to end. No softening, no padding,
              and a free planner you can mock the whole layout in before you
              touch a hammer.
            </p>

            <Step
              number="01"
              title="Measure your wall (in real numbers, not guesses)"
            >
              <p>
                Pull a tape measure across the full available wall — from one
                hard edge to the other (a corner, a door frame, a window
                trim). Write down the width and the height in centimeters and
                inches. Then mark the obstructions: light switches, thermostats,
                vents, sconces, the top of the couch back, the height of the
                headboard. These are the things that constrain your composition
                later, and they are easier to draw on a notepad than to
                rediscover with a stud finder at 11pm.
              </p>
              <p className="mt-3">
                Find the horizontal center of the usable wall and mark it with a
                light pencil tick. Almost every composition style — symmetric,
                asymmetric, even chaotic salon-style — orients itself relative
                to a center point. If you skip this step, your layout will
                drift, and you&apos;ll end up rehanging.
              </p>
            </Step>

            <Step number="02" title="Pick a composition style before you place a frame">
              <p>
                There are four base styles. Pick one before you start, because
                the style controls every downstream decision: how many pieces,
                what sizes, what spacing.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">Tight grid.</strong>{" "}
                  Identical frame sizes, identical spacing, in a 2x3 or 3x3
                  arrangement. Reads modern, calm, slightly editorial. The
                  hardest one to mess up.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Salon-style.
                  </strong>{" "}
                  Dense, eclectic, mixed sizes. Frames almost touch. Reads
                  collected, gallery-like, a bit maximalist. The hardest one
                  to get right.
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Asymmetric anchor.
                  </strong>{" "}
                  One large piece offset to one side, two or three smaller
                  pieces on the other. Reads dynamic, intentional, and works
                  in awkward spaces (next to a doorway, around a window).
                </li>
                <li>
                  <strong className="font-semibold text-text">Spotlight.</strong>{" "}
                  A single statement piece, oversized, with deliberate
                  negative space around it. Reads confident. Cheapest if the
                  piece carries weight on its own.
                </li>
              </ul>
              <p className="mt-3">
                If you&apos;re unsure, default to the tight grid. It&apos;s the
                safest first gallery wall and the easiest to evolve later.
              </p>
            </Step>

            <Step number="03" title="Choose frame sizes that compose well together">
              <p>
                The standard print ladder is 8x10, 11x14, 16x20, 18x24, and
                24x36 inches (roughly 20x25, 28x36, 41x51, 46x61, and 61x91
                cm). Stick to two or three sizes pulled from this ladder.
                Mixing five or six sizes reads as noise. Using only one size
                reads as a furniture-store print pack.
              </p>
              <p className="mt-3">
                A workable starter: one 24x36 as your anchor, two 16x20 as
                supporting pieces, and three 11x14 as filler. That&apos;s six
                pieces, three sizes, and enough variety to feel composed.
              </p>
              <p className="mt-3">
                Aspect ratios matter more than absolute size. Mixing tall
                portraits (2:3) with wide landscapes (3:2) and squares (1:1) is
                the single fastest way to make any layout feel intentional,
                even before the frames are chosen.
              </p>
            </Step>

            <Step number="04" title="Decide spacing — and hold it">
              <p>
                Use a 5 cm (2 in) gap between every pair of frames as your
                default. This is the sweet spot: tight enough that the wall
                reads as one composition, loose enough that each frame still
                gets its own breathing room.
              </p>
              <p className="mt-3">
                Tighter spacing (3 cm) reads as a single dense composition —
                good for salon-style. Wider spacing (8 cm or more) reads as
                separate pieces sharing a wall — fine for spotlight, wrong for
                a grid. Whatever you pick, hold it across every gap. The
                inconsistency is what readers notice, not the specific
                centimeters.
              </p>
              <p className="mt-3">
                Measure spacing center-to-center on the frames, not edge-to-edge.
                Edge-to-edge looks correct on the wall and wrong in a
                photograph because frames have visual weight beyond their
                physical edge.
              </p>
            </Step>

            <Step number="05" title="Mock the layout at real scale">
              <p>
                You have two real options. The first is to cut paper templates
                — kraft paper or newspaper, sized exactly to each frame —
                and tape them to the wall with painter&apos;s tape. Move them
                around for an hour. Live with the layout overnight. This is
                the time-honored approach and it works.
              </p>
              <p className="mt-3">
                The second is to use a free digital gallery wall planner — one
                that previews the layout at real centimeters on your screen, so
                a 60 cm-wide print on the screen is actually 60 cm wide on the
                wall. You can drag, swap, and reframe in seconds, then export
                a layout to follow when you hang.{" "}
                <Link
                  href="/"
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  We built one
                </Link>{" "}
                because the paper-template approach took us a full afternoon
                every time and we kept eyeballing the spacing.
              </p>
              <p className="mt-3">
                Whichever route you choose, mock the layout before you touch
                drywall. This single step prevents 80% of regret-driven
                rehangs.
              </p>
            </Step>

            <Step number="06" title="Anchor with the largest piece, then build outward">
              <p>
                Place the largest frame first. If you&apos;re going symmetric,
                center it on the horizontal center mark you made in Step 1. If
                you&apos;re going asymmetric, place it 15–20 cm off-center on
                the side that has more usable wall.
              </p>
              <p className="mt-3">
                Build the rest of the layout outward from the anchor. Add the
                second-largest pieces next, balanced across the anchor. Fill in
                with the smallest pieces last. This order is what stops the
                layout from drifting upward — the most common mistake when
                people start small and add larger pieces over time.
              </p>
              <p className="mt-3">
                The anchor&apos;s vertical center should sit at roughly 145–155
                cm from the floor — gallery eye level. If the wall sits behind
                a sofa or bed, the anchor moves up to clear the furniture (see
                Step 7).
              </p>
            </Step>

            <Step number="07" title="Mind the room context">
              <p>
                A gallery wall is never just a gallery wall — it&apos;s a
                gallery wall above a sofa, above a bed, climbing a staircase,
                lining a hallway. Each of those rooms has its own ratio rules.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    Above a couch:
                  </strong>{" "}
                  the gallery should span roughly two-thirds of the couch
                  width. The bottom edge of the lowest frame should sit 20–25
                  cm above the couch back, no higher. Going wider than the
                  couch reads cluttered; going narrower reads timid.{" "}
                  <Link
                    href="/ideas/gallery-wall-above-couch"
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    Full above-the-couch guide
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    Above a bed:
                  </strong>{" "}
                  stay 15–20 cm above the headboard. Width matches the bed,
                  never overhangs. Use canvas or acrylic glazing, not heavy
                  glass — earthquakes and headboards have an unfortunate
                  history.{" "}
                  <Link
                    href="/ideas/gallery-wall-above-bed"
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    Full above-the-bed guide
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    In a bedroom (side walls):
                  </strong>{" "}
                  hang lower than the standard gallery rule because viewing
                  happens from sitting up in bed. Bias the palette warm and
                  low-saturation — the brain reads bright color even at low
                  attention.{" "}
                  <Link
                    href="/ideas/bedroom-gallery-wall"
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    Full bedroom guide
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    In a living room:
                  </strong>{" "}
                  pick exactly one focal wall (above-sofa is the default
                  ~70% of the time), size to the dominant furniture rather
                  than the wall, and plan around the room&apos;s lighting
                  shifts.{" "}
                  <Link
                    href="/ideas/living-room-gallery-wall"
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    Full living-room guide
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    On a staircase:
                  </strong>{" "}
                  ignore the eye-level rule. Frame centers follow the slope of
                  the stairs, not a horizontal line. Each frame center sits
                  roughly 145 cm above its own tread.{" "}
                  <Link
                    href="/ideas/staircase-gallery-wall"
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    Full staircase guide
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    In a hallway:
                  </strong>{" "}
                  hang slightly higher than gallery eye-level (155–165 cm),
                  because most viewers walk past rather than stand still. The
                  pieces need to read at a glance.
                </li>
              </ul>
            </Step>

            <Step
              number="08"
              title="Step back, photograph, then commit to nails"
            >
              <p>
                Once the mock-up looks right at arm&apos;s length, walk back 3
                meters and look again. The eye reads the composition very
                differently at distance than up close. A gap that looked tight
                from a meter away can read as a hole from across the room.
              </p>
              <p className="mt-3">
                Take a photo of the wall with your phone. The camera flattens
                the composition the way the eye does at distance, and exposes
                imbalances the in-person view forgives. Look at the photo on a
                small screen. If something feels heavy on one side, it is.
              </p>
              <p className="mt-3">
                Adjust. Take another photo. When the photo looks right, commit
                to the nails. This is the last cheap moment in the process —
                everything after this involves drywall.
              </p>
            </Step>

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                Plan it on screen before you commit.
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                Our free gallery wall designer previews the layout at real
                wall-scale centimeters in your browser. Upload your prints,
                drag them into place, frame them, and export a layout you can
                hang from. No signup, runs entirely in your browser.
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
                Don&apos;t want to plan it yourself?
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                A real designer takes your brief, photo, and dimensions and
                ships two to-scale layouts with a measured hanging-guide PDF
                and a curated frame list. Free 20-minute consult before any
                commitment.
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
                Related guides
              </h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-3">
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

function Step({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 md:mt-16">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[14px] font-bold tracking-wider text-text-muted">
          {number}
        </span>
        <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight text-text">
          {title}
        </h2>
      </div>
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
