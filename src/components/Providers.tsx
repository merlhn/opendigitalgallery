"use client";

import { SettingsProvider } from "@/lib/settings";

// Client-side providers shared by every route. Lives at the layout level so
// navigating between / and /app doesn't unmount these contexts — that
// remount was causing a brief flash where lang state momentarily reset to
// the default before the useEffect re-read localStorage.
export default function Providers({ children }: { children: React.ReactNode }) {
  return <SettingsProvider>{children}</SettingsProvider>;
}
