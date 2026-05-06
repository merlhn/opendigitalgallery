import type { Metadata } from "next";
import App from "@/components/App";

export const metadata: Metadata = {
  title: { absolute: "Wall Designer — opendigitalgallery" },
  description:
    "Open the full-screen gallery wall designer. Upload prints, drag frames into place, and share the layout.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/app" },
};

export default function AppPage() {
  return <App />;
}
