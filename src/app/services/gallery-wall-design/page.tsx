import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import TrackedAnchor from "./TrackedAnchor";

const SITE_URL = "https://opendigitalgallery.com";
const PATH = "/services/gallery-wall-design";

// Hard inputs from the SEO brief — booking surfaces. WhatsApp uses URL-encoded
// em-dash (%E2%80%94) and apostrophe (%27) so the prefilled text renders cleanly.
const CALENDAR_URL = "https://calendar.app.google/6rs2jrKLmbq5VtR18";
const WHATSAPP_URL =
  "https://wa.me/905073202363?text=Hi%20%E2%80%94%20I%27d%20like%20a%20gallery%20wall%20design";

export const metadata: Metadata = {
  // Override the layout's title.template so the SERP shows the full long-tail
  // copy without the brand suffix pushing it past Google's ~60-char clip.
  title: {
    absolute: "Gallery Wall Design Service — Custom Layouts by a Designer",
  },
  description:
    "Free consultation, custom gallery wall layout designed for your room. Real-cm scale, vendor-neutral frame picks, delivered in days. Book or WhatsApp us.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "A real designer plans your gallery wall — book a free consult",
    description:
      "Skip the trial-and-error. Send your wall photo and dimensions; get a measured, to-scale layout designed for your room. Free 20-min consult, no signup.",
    url: PATH,
    type: "website",
    images: [
      {
        url: "/seo/services/vintage.png",
        width: 1672,
        height: 941,
        alt: "Custom gallery wall layout designed for a living room — twelve framed pieces in mixed wood and gold frames over a vintage credenza, designed to centimeter scale",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A real designer plans your gallery wall — book a free consult",
    description:
      "Skip the trial-and-error. Send your wall photo and dimensions; get a measured, to-scale layout designed for your room. Free 20-min consult, no signup.",
    images: ["/seo/services/vintage.png"],
  },
};

// FAQ copy is reused both in visible HTML and in the FAQPage JSON-LD below —
// answers must be identical between the two for the schema to validate.
const FAQS: { q: string; a: string }[] = [
  {
    q: "How much does the gallery wall design service cost?",
    a: "Pricing is shared after the free consultation. Cost depends on wall size, number of frames, and how much sourcing help you need — we quote per project rather than a flat fee so you only pay for what your wall actually needs. The consult itself is always free, and you decide whether to move forward after we send the quote.",
  },
  {
    q: "Is the consultation really free?",
    a: "Yes. The 20-minute consult is genuinely free, with no obligation to book the design afterwards. We use it to understand your wall, room, and the photos or art you want to feature, then send a quote based on what we'd actually deliver.",
  },
  {
    q: "How long does it take to receive my design?",
    a: "Within 3–5 business days of approval. Once you confirm the brief and we have your wall photo and dimensions, our designer drafts two layout options and sends them back inside that window. Revisions add a couple of days each round.",
  },
  {
    q: "Do I have to buy frames from you?",
    a: "No — we are vendor-neutral. The shoppable list we deliver names exact frame sizes and recommends a handful of vendors at different price points, but you buy directly from whichever shop you prefer. We do not mark up frames or earn commission on the sale.",
  },
  {
    q: "What do you need from me to start?",
    a: "A photo of the empty wall, the wall's width and height in cm or inches, the dimensions of any furniture sitting in front of it (couch, bed, credenza), and the photos or art you want to feature. A short note on the vibe you are going for helps too — calm, salon-style, vintage, monochrome.",
  },
  {
    q: "Can you design walls other than gallery walls?",
    a: "Yes. We design above-couch gallery walls, above-bed walls, staircase walls, dining-room walls, hallways, and entryways. Anywhere a multi-piece composition lives, we can plan it. The same to-scale process applies.",
  },
  {
    q: "Can I just use the free tool myself?",
    a: "Absolutely — our free gallery wall designer tool is available at /app and runs entirely in your browser, no signup. Many people use it to plan their own walls. The service is for people who want a designer to do the layout for them, with a measured PDF and a curated frame list at the end.",
  },
  {
    q: "What if I don't like the design?",
    a: "Two rounds of revisions are included with every project, and additional rounds are available on request. You see two layout options in the first round; we iterate from there until you're happy with the composition. We do not charge extra for small tweaks like swapping a frame size or shifting a piece.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}${PATH}#service`,
      serviceType: "Gallery Wall Design Service",
      name: "Custom Gallery Wall Design Service",
      description:
        "A real designer plans your gallery wall to the centimeter. Free 20-minute consultation, custom to-scale layout, hanging guide PDF, and a vendor-neutral frame list.",
      provider: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
      url: `${SITE_URL}${PATH}`,
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        url: CALENDAR_URL,
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "USD",
          description: "Pricing confirmed after free consultation.",
        },
      },
      audience: {
        "@type": "Audience",
        audienceType: "Homeowners and renters planning a gallery wall",
      },
      termsOfService: `${SITE_URL}/terms`,
      potentialAction: {
        "@type": "ReserveAction",
        target: CALENDAR_URL,
        result: {
          "@type": "Reservation",
          name: "Free gallery wall design consultation",
        },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}${PATH}#faq`,
      mainEntity: FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      // Two-position breadcrumb only — there is no /services index page yet,
      // so we skip that level rather than point schema at a 404.
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}${PATH}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Gallery Wall Design",
          item: `${SITE_URL}${PATH}`,
        },
      ],
    },
  ],
};

export default function GalleryWallDesignServicePage() {
  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          {/* ---------- Section 1 — Hero ---------- */}
          <section className="relative pt-12 md:pt-20 pb-12 md:pb-16">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 pointer-events-none"
              style={{
                background:
                  "radial-gradient(80% 60% at 50% 0%, rgba(91,95,233,0.08) 0%, rgba(91,95,233,0) 55%)",
              }}
            />
            <div className="max-w-7xl mx-auto px-4 md:px-6 grid gap-10 lg:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
              <div>
                <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
                  Gallery wall design service
                </p>
                <h1 className="mt-3 text-[40px] md:text-[56px] lg:text-[64px] font-bold tracking-tight leading-[1.05] text-text">
                  Have a designer plan your gallery wall — to the centimeter.
                </h1>
                <p className="mt-5 text-[16px] md:text-[18px] leading-relaxed text-text-muted max-w-xl">
                  We&apos;re the team behind the{" "}
                  <Link
                    href="/app"
                    className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    free gallery wall designer tool
                  </Link>
                  . This is the upgrade: send us your wall photo and
                  dimensions, and a real designer drafts a measured,
                  to-scale layout PDF you can hang from. Free 20-minute
                  consult; pricing shared after we see your wall.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <TrackedAnchor
                    href={CALENDAR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="design_service_book_a_free_consult_click"
                    eventParams={{ cta_location: "hero" }}
                    className="inline-flex items-center justify-center gap-2 h-[44px] px-7 rounded-full bg-text hover:bg-text/85 text-bg text-[14px] font-bold transition-colors"
                  >
                    Book a free consult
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
                  </TrackedAnchor>
                  <TrackedAnchor
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="design_service_whatsapp_click"
                    eventParams={{ cta_location: "hero" }}
                    className="inline-flex items-center justify-center gap-2 h-[44px] px-7 rounded-full border border-border-strong hover:border-text bg-transparent hover:bg-surface text-text text-[14px] font-semibold transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                    </svg>
                    Message on WhatsApp
                  </TrackedAnchor>
                </div>
                <p className="mt-5 text-[13px] text-text-muted">
                  100% free to talk. Pricing shared after we see your wall.
                </p>
              </div>
              <figure className="rounded-xl overflow-hidden border border-border bg-surface">
                <Image
                  src="/seo/services/vintage.png"
                  alt="Custom gallery wall layout designed for a living room — twelve framed pieces in mixed wood and gold frames over a vintage credenza, designed to centimeter scale"
                  width={1672}
                  height={941}
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="w-full h-auto"
                />
              </figure>
            </div>
          </section>

          {/* ---------- Section 2 — How it works ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border bg-surface">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
              <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight max-w-2xl mx-auto">
                How a custom gallery wall design works
              </h2>
              <p className="mt-4 text-center text-text-muted max-w-2xl mx-auto leading-relaxed">
                Three steps from &ldquo;I have an empty wall&rdquo; to a
                measured, to-scale layout you can hang from. No commitment
                until you see the design and the quote.
              </p>
              <ol className="mt-12 grid gap-6 md:grid-cols-3">
                <li className="rounded-lg border border-border bg-bg p-7 flex flex-col gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xl font-bold tracking-wider text-text-muted">
                      01
                    </span>
                    <h3 className="text-xl font-bold text-text tracking-tight">
                      Tell us about the wall
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Book the free 20-minute consult or message us on
                    WhatsApp. We ask about the wall, the room, the vibe
                    you&apos;re after, and the photos or art you want to
                    feature. Send us a wall photo and rough dimensions —
                    that&apos;s enough to start.
                  </p>
                </li>
                <li className="rounded-lg border border-border bg-bg p-7 flex flex-col gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xl font-bold tracking-wider text-text-muted">
                      02
                    </span>
                    <h3 className="text-xl font-bold text-text tracking-tight">
                      We draft two layouts
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Our designer drafts two to-scale layout options using
                    our own real-cm planner. You see exactly how the
                    composition sits on your wall — frame by frame, in
                    centimeters and inches — with vendor-neutral frame
                    picks. Revisions are included.
                  </p>
                </li>
                <li className="rounded-lg border border-border bg-bg p-7 flex flex-col gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xl font-bold tracking-wider text-text-muted">
                      03
                    </span>
                    <h3 className="text-xl font-bold text-text tracking-tight">
                      Hang it with confidence
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    You approve the layout; we deliver a measured hanging
                    guide PDF (cm + inches) and a shoppable frame list with
                    sizes and where to buy. Hang once, no second-guessing,
                    no patch-and-paint do-overs.
                  </p>
                </li>
              </ol>
              <div className="mt-10 flex justify-center">
                <a
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-[40px] px-6 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-[14px] font-semibold transition-colors"
                >
                  Book the free consult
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
                </a>
              </div>
            </div>
          </section>

          {/* ---------- Section 3 — What's included ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border">
            <div className="max-w-3xl mx-auto px-4 md:px-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight">
                What&apos;s included
              </h2>
              <p className="mt-4 text-text-muted leading-relaxed">
                Every project ships with the same set of artifacts. No
                upsells, no tiers — the deliverable is the deliverable.
              </p>
              <ul className="mt-8 divide-y divide-border border-y border-border">
                <IncludedRow
                  title="Two custom layout options, to-scale"
                  body="Two distinct compositions designed for your wall and your photos. Both rendered at real-cm scale so you can see exactly how the gallery sits in the room before you commit."
                />
                <IncludedRow
                  title="Measured hanging guide PDF"
                  body="Every frame placement marked in centimeters and inches, with reference points off the floor, ceiling, and any furniture sitting in front of the wall. Print it; hang from it."
                />
                <IncludedRow
                  title="Shoppable frame list (vendor-neutral)"
                  body="Exact sizes, with a handful of vendor recommendations at different price points. We don't sell frames and don't take commission — buy from whichever shop you prefer. See our vendor-neutral frame guide for the long version."
                />
                <IncludedRow
                  title="Revisions included"
                  body="Two rounds of revisions are included with every project; additional rounds are available on request. We iterate on size, placement, and frame mix until the composition is yours."
                />
                <IncludedRow
                  title="Optional follow-up after install"
                  body="Send us a photo once it's up. We'll flag anything that's a few centimeters off and tell you whether it's worth re-hanging or living with."
                />
              </ul>
              <p className="mt-8 text-text-muted leading-relaxed">
                Want to see the kind of frame logic we apply? Read our{" "}
                <Link
                  href="/guides/gallery-wall-frames"
                  className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  vendor-neutral frame guide
                </Link>
                .
              </p>
            </div>
          </section>

          {/* ---------- Section 4 — Examples ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border bg-surface">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight">
                Walls we&apos;ve designed
              </h2>
              <p className="mt-4 text-text-muted leading-relaxed max-w-2xl">
                A few example designs our team has produced. Each is a
                concept built at real-cm scale to show how we approach a
                room and a brief — they&apos;re here to give you a feel for
                the style, not a portfolio of past clients.
              </p>
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article className="rounded-xl border border-border bg-bg overflow-hidden flex flex-col">
                  <div className="aspect-[16/9] bg-surface">
                    <Image
                      src="/seo/services/above-couch.png"
                      alt="Above-couch gallery wall designed for a 240 cm sofa — six frames balanced asymmetrically with two-thirds-of-couch-width sizing"
                      width={1672}
                      height={941}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
                      Above-couch · 240 cm sofa
                    </p>
                    <h3 className="text-[17px] font-bold text-text tracking-tight leading-snug">
                      Six-piece asymmetric balance
                    </h3>
                    <p className="text-[13px] text-text-muted leading-relaxed">
                      Brief: a calm modern composition that respected the
                      two-thirds rule above a wide sofa. We design gallery
                      wall above couch layouts at every couch width from
                      180–280 cm. Delivered: six frames at three sizes,
                      mixed portrait and landscape, with consistent 5 cm
                      gaps. See more{" "}
                      <Link
                        href="/ideas/gallery-wall-above-couch"
                        className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                      >
                        above-couch gallery walls
                      </Link>
                      .
                    </p>
                  </div>
                </article>
                <article className="rounded-xl border border-border bg-bg overflow-hidden flex flex-col">
                  <div className="aspect-[16/9] bg-surface">
                    <Image
                      src="/seo/services/staircase-wall-design.png"
                      alt="Staircase gallery wall designed along a 14-step rise — frames stepped at 12 cm gaps, scaled to follow the slope"
                      width={1672}
                      height={941}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
                      Staircase · 14-step rise
                    </p>
                    <h3 className="text-[17px] font-bold text-text tracking-tight leading-snug">
                      Stepped layout that follows the slope
                    </h3>
                    <p className="text-[13px] text-text-muted leading-relaxed">
                      Brief: family photos along a tall staircase without
                      crowding the handrail. Delivered: a staircase wall
                      design with frames stepped at 12 cm gaps, parallel
                      to the slope, scaled to keep visual weight even from
                      bottom to top. More on{" "}
                      <Link
                        href="/ideas/staircase-gallery-wall"
                        className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                      >
                        staircase gallery walls
                      </Link>
                      .
                    </p>
                  </div>
                </article>
                <article className="rounded-xl border border-border bg-bg overflow-hidden flex flex-col">
                  <div className="aspect-[16/9] bg-surface">
                    <Image
                      src="/seo/services/vintage.png"
                      alt="Vintage gallery wall designed over a credenza — twelve framed pieces in mixed wood and gold frames, layered for a salon-style feel at centimeter scale"
                      width={1672}
                      height={941}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
                      Vintage · over a credenza
                    </p>
                    <h3 className="text-[17px] font-bold text-text tracking-tight leading-snug">
                      Twelve-piece salon-style cluster
                    </h3>
                    <p className="text-[13px] text-text-muted leading-relaxed">
                      Brief: a warm, lived-in mix of wood and gold frames
                      over a vintage credenza. Delivered: twelve pieces at
                      five sizes, tight 3 cm gaps for the salon feel,
                      anchored slightly left of center. Pairs well with our{" "}
                      <Link
                        href="/templates/gallery-wall-layouts"
                        className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                      >
                        gallery wall layout templates
                      </Link>
                      .
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* ---------- Section 5 — Why us ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight max-w-2xl">
                Why work with us
              </h2>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <WhyCard
                  title="Real-cm scale, every time"
                  body="Every layout is rendered at true wall scale, not eyeballed. Composition decisions get made at the actual centimeter the frame will hang at — not at &ldquo;feels about right&rdquo; resolution."
                />
                <WhyCard
                  title="Vendor-neutral by design"
                  body="We don't sell frames and we don't take commission. The shoppable list points at whichever vendor fits your budget and timeline — Framebridge, IKEA, Etsy, your local framer. Your call."
                />
                <WhyCard
                  title="We built the open-source tool"
                  body="The free gallery wall designer at /app is ours. Thousands of people use it to plan their own walls. The service is what we do for people who'd rather have a designer handle it."
                />
                <WhyCard
                  title="Free consult before any commitment"
                  body="No card on file, no &ldquo;starts at $99&rdquo; anchor. We talk for 20 minutes, look at your wall, and quote based on what your project actually needs. You decide whether to move forward."
                />
              </div>
            </div>
          </section>

          {/* ---------- Section 6 — FAQ ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border bg-surface">
            <div className="max-w-3xl mx-auto px-4 md:px-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight">
                Frequently asked questions
              </h2>
              <dl className="mt-8 divide-y divide-border border-y border-border">
                {FAQS.map((item) => (
                  <div key={item.q} className="py-6">
                    <dt className="text-[16px] md:text-[17px] font-bold text-text leading-snug">
                      {item.q}
                    </dt>
                    <dd className="mt-3 text-[15px] leading-relaxed text-text/85">
                      {item.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* ---------- Section 7 — Booking surface ---------- */}
          <section
            id="book"
            className="py-[48px] md:py-[80px] border-t border-border"
          >
            <div className="max-w-6xl mx-auto px-4 md:px-6">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight">
                  Book your free consult
                </h2>
                <p className="mt-4 text-text-muted leading-relaxed">
                  Your free gallery wall consultation runs about 20
                  minutes, no commitment. We&apos;ll ask about your wall,
                  the room, and what you want to feature, then tell you
                  whether we&apos;re a fit and roughly what the project
                  would look like. Pick a slot below or message us on
                  WhatsApp — both go straight to the designer.
                </p>
              </div>
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                <article className="rounded-2xl border border-border bg-surface p-8 md:p-10 flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center h-10 w-10 rounded-md bg-text/5 text-text shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M3 9h18M8 3v4M16 3v4" />
                      </svg>
                    </span>
                    <h3 className="text-2xl font-bold text-text tracking-tight">
                      Pick a time on Calendar
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Choose a 20-minute slot that works for you. The link
                    opens our Google Calendar booking page in a new tab —
                    you&apos;ll get a confirmation email with a Meet
                    link.
                  </p>
                  <a
                    href={CALENDAR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 h-[48px] px-7 rounded-full bg-text hover:bg-text/85 text-bg text-[14px] font-bold transition-colors"
                  >
                    Open Calendar to book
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
                  </a>
                </article>
                <article className="rounded-2xl border border-border bg-surface p-8 md:p-10 flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center h-10 w-10 rounded-md bg-text/5 text-text shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                      </svg>
                    </span>
                    <h3 className="text-2xl font-bold text-text tracking-tight">
                      Prefer to message?
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Send us a quick WhatsApp — drop a wall photo, tell us
                    what you&apos;re thinking, and we&apos;ll reply with
                    times and what we&apos;d need to scope the project.
                    Same designer, same response time.
                  </p>
                  <TrackedAnchor
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="design_service_whatsapp_click"
                    eventParams={{ cta_location: "section_7" }}
                    className="mt-auto inline-flex items-center justify-center gap-2 h-[48px] px-7 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-[14px] font-semibold transition-colors"
                  >
                    Message on WhatsApp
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
                  </TrackedAnchor>
                </article>
              </div>
            </div>
          </section>

          {/* ---------- Section 8 — Final CTA + link bank ---------- */}
          <section className="py-[48px] md:py-[80px] border-t border-border bg-surface">
            <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-text">
                Ready to stop second-guessing your wall?
              </h2>
              <p className="mt-4 text-base text-text-muted">
                Book the free 20-minute consult or message us on WhatsApp
                — both surfaces reach the designer directly.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center">
                <TrackedAnchor
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="design_service_book_a_free_consult_click"
                  eventParams={{ cta_location: "final_cta" }}
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-7 rounded-full bg-text hover:bg-text/85 text-bg text-[14px] font-bold transition-colors"
                >
                  Book a free consult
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
                </TrackedAnchor>
                <TrackedAnchor
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="design_service_whatsapp_click"
                  eventParams={{ cta_location: "final_cta" }}
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-7 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-[14px] font-semibold transition-colors"
                >
                  Message on WhatsApp
                </TrackedAnchor>
              </div>
              <p className="mt-10 text-[14px] text-text-muted leading-relaxed">
                Or explore on your own —{" "}
                <Link
                  href="/app"
                  className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  free gallery wall designer tool
                </Link>
                ,{" "}
                <Link
                  href="/templates/gallery-wall-layouts"
                  className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  gallery wall layout templates
                </Link>
                ,{" "}
                <Link
                  href="/guides/how-to-plan-a-gallery-wall"
                  className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  how to plan a gallery wall
                </Link>
                .
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

function IncludedRow({ title, body }: { title: string; body: string }) {
  return (
    <li className="py-5 flex gap-4">
      <span className="mt-0.5 grid place-items-center h-6 w-6 rounded-full border border-border-strong text-text shrink-0">
        <svg
          viewBox="0 0 16 16"
          className="h-3 w-3"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8.5l3.5 3L13 5" />
        </svg>
      </span>
      <div>
        <p className="text-[16px] font-bold text-text leading-snug">{title}</p>
        <p className="mt-1.5 text-[14px] leading-relaxed text-text/85">
          {body}
        </p>
      </div>
    </li>
  );
}

function WhyCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-xl border border-border bg-surface p-7 flex flex-col gap-3">
      <h3 className="text-[18px] font-bold text-text tracking-tight leading-snug">
        {title}
      </h3>
      <p className="text-[14px] text-text-muted leading-relaxed">{body}</p>
    </article>
  );
}
