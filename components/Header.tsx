"use client";

import { useLanguage } from "@/components/LanguageContext";

export default function Header() {
  const { t, toggleLang } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-bg/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 sm:px-8">
        <a href="#top" className="group flex items-baseline gap-2">
          <span className="font-semibold tracking-tight text-white">
            Alberto Calandra Checco
          </span>
          <span className="hidden font-mono text-[11px] text-accent/70 sm:inline">
            _portfolio
          </span>
        </a>

        <nav className="flex items-center gap-6 text-sm font-medium text-slate-400">
          <a href="#about" className="transition hover:text-white">
            {t.nav.about}
          </a>
          <a href="#projects" className="transition hover:text-white">
            {t.nav.projects}
          </a>
          <a href="#contact" className="transition hover:text-white">
            {t.nav.contact}
          </a>
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Cambia lingua / Switch language"
            className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs font-semibold text-slate-300 transition hover:border-accent/50 hover:text-accent"
          >
            {t.nav.languageSwitch}
          </button>
        </nav>
      </div>
    </header>
  );
}
