import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How opendigitalgallery handles your data. Short version: your images and designs stay in your browser; we only collect anonymous usage analytics.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-6 py-12 md:py-20 text-[15px] leading-relaxed text-text">
          <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
            Privacy Policy
          </p>
          <h1 className="mt-2 text-[32px] md:text-[40px] font-bold leading-tight tracking-tight">
            Your wall, your data.
          </h1>
          <p className="mt-3 text-text-muted text-[13px]">
            Last updated: May 6, 2026
          </p>

          <Section title="The short version">
            <p>
              opendigitalgallery is a free, browser-based tool. The images you
              upload and the designs you build never leave your browser. We
              don&apos;t require an account. We collect only anonymous usage
              analytics so we can see which features people use.
            </p>
          </Section>

          <Section title="What stays in your browser">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Every image you upload is read locally by your browser. It is
                not transmitted to our servers, and we never see it.
              </li>
              <li>
                Your in-progress design (which images, where they sit, which
                frames they have) lives in your browser&apos;s memory and local
                storage. It is not synced anywhere.
              </li>
              <li>
                When you create a share link, the entire design is encoded into
                the URL itself. We do not store the link or its contents on a
                server. Whoever has the link can view that design — that is the
                only way it travels.
              </li>
            </ul>
          </Section>

          <Section title="What we do collect">
            <p>
              We use Google Analytics 4 to understand aggregate usage — page
              views, button clicks, browser type, approximate location at the
              country/region level, and similar non-identifying signals. Google
              Analytics may set cookies in your browser for this purpose.
            </p>
            <p className="mt-3">
              We do not collect names, email addresses, or any account data,
              because there are no accounts. We do not sell, rent, or share
              data with advertisers. We do not run third-party ad trackers.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              The only cookies set by this site come from Google Analytics. You
              can block them through your browser settings or a cookie blocker
              without affecting how the tool works.
            </p>
          </Section>

          <Section title="Children">
            <p>
              opendigitalgallery is a general-audience design tool and is not
              directed at children under 13. We do not knowingly collect data
              from children.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              If we change how the tool handles data, we will update this page
              and revise the &ldquo;last updated&rdquo; date above. Material
              changes will be announced on the homepage.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions, requests, or anything else, write to{" "}
              <a
                href="mailto:opendigitalgallery@gmail.com"
                className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
              >
                opendigitalgallery@gmail.com
              </a>
              .
            </p>
          </Section>

          <p className="mt-10 text-text-muted text-[13px]">
            See also:{" "}
            <Link
              href="/terms"
              className="underline decoration-text-muted/40 underline-offset-4 hover:decoration-text hover:text-text"
            >
              Terms of Use
            </Link>
            .
          </p>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-[18px] font-bold leading-tight">{title}</h2>
      <div className="mt-3 text-text/90">{children}</div>
    </section>
  );
}
