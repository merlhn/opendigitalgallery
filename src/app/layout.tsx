import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://opendigitalgallery.com";
const SITE_NAME = "opendigitalgallery";
const DEFAULT_TITLE = "Free Gallery Wall Designer — Plan Your Wall Online";
const DEFAULT_DESCRIPTION =
  "Free gallery wall designer. Upload prints, set room scale, drag frames into place, and share — runs entirely in your browser, no signup.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: DEFAULT_TITLE,
    template: "%s — opendigitalgallery",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "gallery wall designer",
    "gallery wall planner",
    "design a gallery wall online",
    "plan gallery wall layout",
    "picture wall designer",
    "wall art planner",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} min-h-full`}>
      <body className="min-h-full">{children}</body>
      <GoogleAnalytics gaId="G-Y5N639T7N8" />
    </html>
  );
}
