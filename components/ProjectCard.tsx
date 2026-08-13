"use client";

import { useLanguage } from "@/components/LanguageContext";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { lang, t } = useLanguage();
  const isBeta = project.kind === "software";

  return (
    <article className="glass-panel overflow-hidden p-8 transition duration-300 hover:border-white/20 sm:p-10">
      <div className="flex flex-wrap items-center gap-3">
        <span className={`badge ${isBeta ? "badge-beta" : "badge-done"}`}>
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isBeta ? "bg-accent" : "bg-accent2"
            }`}
          />
          {project.status[lang]}
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {project.title[lang]}
      </h3>
      <p className="mt-3 max-w-3xl text-base text-accent-soft/90">
        {project.summary[lang]}
      </p>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-base">
        {project.description[lang]}
      </p>

      {project.images && project.images.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.images.map((src) => (
            <div
              key={src}
              className="overflow-hidden rounded-xl border border-white/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={project.title[lang]}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      )}

      {project.stats && project.stats.length > 0 && (
        <div className="mt-8 grid grid-cols-2 gap-4 border-y border-white/10 py-6 sm:grid-cols-3">
          {project.stats.map((stat) => (
            <div key={stat.label[lang]}>
              <div className="font-mono text-2xl font-semibold text-accent sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-slate-400">
                {stat.label[lang]}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8">
        <div className="kicker mb-4">{t.projects.highlightsTitle}</div>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {project.highlights[lang].map((item) => (
            <li key={item} className="flex gap-3 text-sm text-slate-300">
              <span className="mt-0.5 font-mono text-accent">{">"}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.cta && (
          <a
            href={project.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg shadow-glow transition duration-200 hover:scale-[1.03] hover:bg-accent-soft active:scale-[0.98]"
          >
            {project.cta.label[lang]}
          </a>
        )}
      </div>
    </article>
  );
}
