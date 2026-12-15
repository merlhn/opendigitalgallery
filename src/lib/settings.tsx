"use client";

import { createContext, useContext } from "react";
import {
  DEFAULT_LOCALE,
  getTranslator,
  type Locale,
  type TranslationKey,
} from "@/lib/i18n";

export type { Locale, TranslationKey };

// Locale is supplied by the [lang] route layout (a server param) down into
// this client context, so every "use client" component below the provider can
// translate without prop-drilling. Defaults to Turkish when no provider is
// present (e.g. isolated component tests).
const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useT() {
  const locale = useContext(LocaleContext);
  return getTranslator(locale);
}
