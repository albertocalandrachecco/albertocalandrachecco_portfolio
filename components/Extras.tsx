"use client";

import { useLanguage } from "@/components/LanguageContext";
import Reveal from "@/components/Reveal";

function PrinterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <path d="M6 3.5h12v6H6z" />
      <path d="M4 15.5h16" />
      <path d="M7 9.5v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8" />
      <path d="M9 20.5h6" />
    </svg>
  );
}

function DroneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9.5 10.5 5 6" />
      <path d="M14.5 10.5 19 6" />
      <path d="M9.5 13.5 5 18" />
      <path d="M14.5 13.5 19 18" />
      <circle cx="4" cy="5" r="1.6" />
      <circle cx="20" cy="5" r="1.6" />
      <circle cx="4" cy="19" r="1.6" />
      <circle cx="20" cy="19" r="1.6" />
    </svg>
  );
}

const icons: Record<string, () => JSX.Element> = {
  printer: PrinterIcon,
  drone: DroneIcon,
};

export default function Extras() {
  const { t } = useLanguage();

  return (
    <section className="section border-t border-white/10">
      <Reveal>
        <h2 className="section-title">{t.extras.title}</h2>
      </Reveal>
      <Reveal delay={80}>
        <p className="mt-4 max-w-2xl text-lg text-slate-400">
          {t.extras.subtitle}
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {t.extras.items.map((item, i) => {
          const Icon = icons[item.icon] ?? PrinterIcon;
          const accentColor = i % 2 === 0 ? "text-accent" : "text-accent2";
          return (
            <Reveal key={item.title} delay={140 + i * 100}>
              <div className="glass-panel h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-8">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] ${accentColor}`}
                >
                  <Icon />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <span
                  className={`badge mt-3 ${
                    i % 2 === 0 ? "badge-beta" : "badge-done"
                  }`}
                >
                  {item.badge}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
