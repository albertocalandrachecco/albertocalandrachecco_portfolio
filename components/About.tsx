"use client";

import { useLanguage } from "@/components/LanguageContext";
import Reveal from "@/components/Reveal";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section border-t border-white/10">
      <Reveal>
        <h2 className="section-title">{t.about.title}</h2>
      </Reveal>
      <Reveal delay={80}>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
          {t.about.body}
        </p>
      </Reveal>

      <div className="mt-12">
        <Reveal delay={140}>
          <h3 className="kicker mb-5">{t.about.skillsTitle}</h3>
        </Reveal>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.about.skills.map((skill, i) => (
            <Reveal key={skill} delay={180 + i * 40}>
              <div className="glass-panel flex items-center gap-3 px-4 py-3 text-sm text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:text-white">
                <span className="font-mono text-accent">{">"}</span>
                {skill}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
