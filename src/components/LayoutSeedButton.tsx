"use client";

import { useRouter } from "next/navigation";
import type { LayoutSeed } from "@/lib/layouts";

// Single-purpose client island: stuff a layout seed into the same
// sessionStorage slot the landing → /app transfer uses, then navigate
// to /app. The /app shell already knows how to pick this up via
// loadDesign, so the layout lands as fully editable empty frames.
export default function LayoutSeedButton({
  seed,
  className,
  children,
}: {
  seed: LayoutSeed;
  className?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const onClick = () => {
    try {
      sessionStorage.setItem(
        "design-wall:transfer",
        JSON.stringify(seed)
      );
    } catch {
      // sessionStorage can throw in privacy-mode browsers; we still
      // navigate so the user lands in /app even if seeding failed.
    }
    router.push("/app");
  };
  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}
