import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply when you use opendigitalgallery. Free, no account, provided as is.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 py-12 md:py-20 text-[15px] leading-relaxed text-text">
          <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
            Terms of Use
          </p>
          <h1 className="mt-2 text-[32px] md:text-[40px] font-bold leading-tight tracking-tight">
            Plain rules for a free tool.
          </h1>
          <p className="mt-3 text-text-muted text-[13px]">
            Last updated: May 6, 2026
          </p>

          <Section title="What this is">
            <p>
              opendigitalgallery is a free, browser-based gallery wall designer
              available at opendigitalgallery.com. By using the tool you agree
              to the terms on this page. If you do not agree, please do not use
              the tool.
            </p>
          </Section>

          <Section title="Your content">
            <p>
              You keep every right to the images you upload. We don&apos;t
              claim ownership over them, and we don&apos;t see them — they
              never leave your browser. You are responsible for making sure you
              have the right to use the images you upload.
            </p>
            <p className="mt-3">
              When you generate a share link, the full design is encoded in the
              link itself. Anyone you send the link to can view the design.
              Treat share links the way you would treat any link you post or
              forward.
            </p>
          </Section>

          <Section title="Acceptable use">
            <p>You agree not to use opendigitalgallery to:</p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>upload or share images you don&apos;t have the right to use;</li>
              <li>upload illegal content, including content that depicts minors;</li>
              <li>
                attempt to break, abuse, or interfere with the service or other
                people&apos;s use of it.
              </li>
            </ul>
          </Section>

          <Section title="No warranty">
            <p>
              The tool is provided &ldquo;as is,&rdquo; without warranties of
              any kind, express or implied. We don&apos;t promise that it will
              be free of bugs, available without interruption, or fit for any
              particular purpose. Use it at your own discretion, especially
              when planning real purchases or installations.
            </p>
          </Section>

          <Section title="Limitation of liability">
            <p>
              To the fullest extent permitted by law, opendigitalgallery and
              the people who maintain it are not liable for any indirect,
              incidental, or consequential damages arising from your use of the
              tool. Our total liability for any direct damages is limited to
              the amount you paid to use the tool, which is zero.
            </p>
          </Section>

          <Section title="Changes to the tool">
            <p>
              We may add, change, or remove features at any time, and we may
              discontinue the tool altogether. Where reasonably possible, we
              will give notice on the homepage before making large changes.
            </p>
          </Section>

          <Section title="Changes to these terms">
            <p>
              We may update these terms from time to time. If we do, we will
              update the &ldquo;last updated&rdquo; date above. Continued use
              of the tool after changes means you accept the updated terms.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about these terms? Write to{" "}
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
              href="/privacy"
              className="underline decoration-text-muted/40 underline-offset-4 hover:decoration-text hover:text-text"
            >
              Privacy Policy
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
