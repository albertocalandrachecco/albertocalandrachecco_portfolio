"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/LanguageContext";
import Reveal from "@/components/Reveal";
import { profile } from "@/data/profile";

type Status = "idle" | "sending" | "success" | "error" | "invalid";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 0-2Z" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export default function ContactForm() {
  const { t, lang } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    // Campo "honeypot": invisibile agli utenti reali, se viene compilato
    // significa che è stato un bot a inviare il form.
    if (formData.get("company")) {
      setStatus("success");
      form.reset();
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section border-t border-white/10">
      <Reveal>
        <h2 className="section-title">{t.contact.title}</h2>
      </Reveal>
      <Reveal delay={80}>
        <p className="mt-4 max-w-2xl text-lg text-slate-400">
          {t.contact.subtitle}
        </p>
      </Reveal>

      <Reveal delay={140}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${profile.email}`}
            className="glass-panel flex items-center gap-3 px-4 py-3 text-sm text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:text-white"
          >
            <span className="text-accent">
              <MailIcon />
            </span>
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phoneHref}`}
            className="glass-panel flex items-center gap-3 px-4 py-3 text-sm text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:text-white"
          >
            <span className="text-accent">
              <PhoneIcon />
            </span>
            {profile.phone}
          </a>
          <div className="glass-panel flex items-center gap-3 px-4 py-3 text-sm text-slate-300">
            <span className="text-accent">
              <PinIcon />
            </span>
            {profile.location[lang]}
          </div>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <form onSubmit={handleSubmit} className="mt-10 max-w-xl space-y-5">
          {/* Honeypot anti-spam: nascosto via CSS, i bot lo compilano comunque */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input
              type="text"
              id="company"
              name="company"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-slate-200"
            >
              {t.contact.nameLabel}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder={t.contact.namePlaceholder}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-slate-200"
            >
              {t.contact.emailLabel}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder={t.contact.emailPlaceholder}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-semibold text-slate-200"
            >
              {t.contact.messageLabel}
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder={t.contact.messagePlaceholder}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-glow transition duration-200 hover:scale-[1.03] hover:bg-accent-soft active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
          >
            {status === "sending" ? t.contact.sending : t.contact.submit}
          </button>

          {status === "success" && (
            <p className="text-sm font-medium text-accent-soft">
              {t.contact.success}
            </p>
          )}
          {status === "error" && (
            <p className="text-sm font-medium text-rose-400">{t.contact.error}</p>
          )}
          {status === "invalid" && (
            <p className="text-sm font-medium text-rose-400">
              {t.contact.invalid}
            </p>
          )}
        </form>
      </Reveal>
    </section>
  );
}
