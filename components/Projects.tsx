"use client";

import { useLanguage } from "@/components/LanguageContext";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section border-t border-white/10">
      <Reveal>
        <h2 className="section-title">{t.projects.title}</h2>
      </Reveal>
      <Reveal delay={80}>
        <p className="mt-4 max-w-2xl text-lg text-slate-400">
          {t.projects.subtitle}
        </p>
      </Reveal>

      <div className="mt-12 flex flex-col gap-8">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 120}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
