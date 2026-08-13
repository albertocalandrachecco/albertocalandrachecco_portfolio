"use client";

import { useLanguage } from "@/components/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-content flex-col gap-2 px-6 py-10 font-mono text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {year} Alberto Calandra Checco. {t.footer.rights}
        </p>
        <p>{t.footer.builtWith}</p>
      </div>
    </footer>
  );
}
