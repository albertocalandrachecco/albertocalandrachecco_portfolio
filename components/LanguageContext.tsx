"use client";

import { createContext, useContext, useMemo, useState } from "react";
import it from "@/dictionaries/it";
import en from "@/dictionaries/en";
import type { Dictionary } from "@/dictionaries/it";

type Lang = "it" | "en";

type LanguageContextValue = {
  lang: Lang;
  t: Dictionary;
  toggleLang: () => void;
};

const dictionaries: Record<Lang, Dictionary> = { it, en };

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("it");

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: dictionaries[lang],
      toggleLang: () => setLang((prev) => (prev === "it" ? "en" : "it")),
    }),
    [lang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
