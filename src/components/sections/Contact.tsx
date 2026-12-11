"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { site } from "@/content/site";
import type { Dict } from "@/lib/i18n";

// Borrador del formulario: si recargas o te vas sin querer, lo escrito sigue ahí.
const DRAFT_KEY = "contact-draft";

const field =
  "mt-2 w-full rounded-lg border border-line bg-bg-2 px-3.5 py-3 text-fg placeholder:text-fg-3 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

export function Contact({ t }: { t: Dict["contact"] }) {
  const [topic, setTopic] = useState(0);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);
  const ids = useId();

  useEffect(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
      if (draft && nameRef.current && msgRef.current) {
        nameRef.current.value = draft.name ?? "";
        msgRef.current.value = draft.message ?? "";
      }
    } catch {}
  }, []);

  const saveDraft = () => {
    const draft = { name: nameRef.current?.value ?? "", message: msgRef.current?.value ?? "" };
    if (draft.name || draft.message) localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    else localStorage.removeItem(DRAFT_KEY);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = nameRef.current?.value.trim() ?? "";
    const message = msgRef.current?.value ?? "";
    if (message.trim().length < 10) {
      setError(t.error);
      msgRef.current?.focus();
      return;
    }
    setError("");
    localStorage.removeItem(DRAFT_KEY);
    const subject = encodeURIComponent(`${t.topics[topic]}${name ? ` (${name})` : ""}`);
    const body = encodeURIComponent(`${message}${name ? `\n\n${name}` : ""}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <div>
          <h2 id="contacto-title" className="text-balance text-[clamp(2.5rem,6vw,4.6rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
            {t.heading}
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-fg-2">{t.sub}</p>

          <div className="mt-10 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${site.email}`}
                className="py-2 text-[clamp(1.15rem,2.4vw,1.6rem)] font-medium text-fg underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent"
              >
                {site.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line px-3 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={copied ? "y" : "n"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="flex items-center gap-1.5">
                    {copied ? <Check className="size-3.5 text-ok" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                    {copied ? t.copied : t.copy}
                  </motion.span>
                </AnimatePresence>
              </button>
              <span role="status" className="sr-only">
                {copied ? t.copied : ""}
              </span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {[
                { href: site.github, label: "GitHub", file: "github" },
                { href: site.linkedin, label: "LinkedIn", file: null },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-fg-2 transition-colors hover:text-fg"
                  >
                    {l.file ? (
                      <span className="logo-mask size-4" style={{ ["--logo" as string]: `url(/logos/${l.file}.svg)` }} />
                    ) : (
                      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                      </svg>
                    )}
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="rounded-xl border border-line bg-surface-solid">
            <div className="space-y-6 p-5 md:p-7">
              <fieldset>
                <legend className="text-sm font-medium text-fg">{t.legend}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.topics.map((tp, i) => (
                    <label
                      key={tp}
                      className={`inline-flex min-h-11 items-center rounded-md border px-3 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                        topic === i ? "border-accent bg-accent/10 text-fg" : "border-line text-fg-2 hover:border-line-strong hover:text-fg"
                      }`}
                    >
                      <input type="radio" name="topic" value={i} checked={topic === i} onChange={() => setTopic(i)} className="sr-only" />
                      {tp}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor={`${ids}-name`} className="text-sm font-medium text-fg">
                  {t.nameLabel}
                </label>
                <input ref={nameRef} id={`${ids}-name`} name="name" autoComplete="name" onInput={saveDraft} placeholder={t.namePh} className={field} />
              </div>
              <div>
                <label htmlFor={`${ids}-msg`} className="text-sm font-medium text-fg">
                  {t.msgLabel}
                </label>
                <textarea
                  id={`${ids}-msg`}
                  name="message"
                  rows={5}
                  ref={msgRef}
                  onInput={() => {
                    saveDraft();
                    if (error) setError("");
                  }}
                  onBlur={(e) => e.target.value && e.target.value.trim().length < 10 && setError(t.error)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={`${ids}-help`}
                  className={`${field} resize-y ${error ? "border-[#ff5d5d]" : ""}`}
                />
                <p id={`${ids}-help`} className={`mt-2 text-sm ${error ? "text-[#ff6b6b]" : "text-fg-3"}`} role={error ? "alert" : undefined}>
                  {error || t.help}
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-accent font-medium text-accent-ink transition-colors hover:bg-accent-strong sm:w-auto sm:px-5"
              >
                {t.send}
              </button>
            </div>
        </form>
      </div>
    </section>
  );
}
