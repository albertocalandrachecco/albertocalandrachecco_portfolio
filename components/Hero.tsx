"use client";

import { useLanguage } from "@/components/LanguageContext";
import Reveal from "@/components/Reveal";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="mx-auto flex max-w-content flex-col items-start gap-6 px-6 py-28 sm:px-8 sm:py-36"
    >
      <Reveal>
        <span className="kicker">
          {t.hero.kicker}
          <span className="blink-caret text-accent">▍</span>
        </span>
      </Reveal>

      <Reveal delay={80}>
        <h1 className="bg-gradient-to-br from-white via-white to-accent-soft bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl">
          {t.hero.name}
        </h1>
      </Reveal>

      <Reveal delay={160}>
        <p className="max-w-2xl text-xl text-slate-300">{t.hero.role}</p>
      </Reveal>

      <Reveal delay={220}>
        <p className="max-w-2xl text-base text-slate-400">{t.hero.tagline}</p>
      </Reveal>

      <Reveal delay={300}>
        <div className="mt-4 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-glow transition duration-200 hover:scale-[1.03] hover:bg-accent-soft active:scale-[0.98]"
          >
            {t.hero.ctaPrimary}
          </a>
          <a
            href="#contact"
            className="inline-block rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition duration-200 hover:scale-[1.03] hover:border-accent/50 hover:text-accent active:scale-[0.98]"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
