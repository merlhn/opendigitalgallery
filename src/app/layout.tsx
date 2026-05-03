import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://opendigitalgallery.com"),
  title: "opendigitalgallery",
  description: "A visual playground for your wall",
  openGraph: {
    title: "opendigitalgallery",
    description: "A visual playground for your wall",
    url: "https://opendigitalgallery.com",
    siteName: "opendigitalgallery",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "opendigitalgallery",
    description: "A visual playground for your wall",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} min-h-full`}>
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
      <GoogleAnalytics gaId="G-Y5N639T7N8" />
    </html>
  );
}
