"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { site } from "@/content/site";
import type { Dict } from "@/lib/i18n";

const field =
  "mt-2 w-full rounded-lg border border-line bg-bg-2 px-3.5 py-3 text-fg placeholder:text-fg-3 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

export function Contact({ t }: { t: Dict["contact"] }) {
  const [topic, setTopic] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const ids = useId();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 10) {
      setError(t.error);
      return;
    }
    setError("");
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
          <h2 id="contacto-title" className="text-balance text-[clamp(2.5rem,6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            {t.heading}
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-fg-2">{t.sub}</p>

          <div className="mt-10 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${site.email}`}
                className="text-[clamp(1.15rem,2.4vw,1.6rem)] font-medium text-fg underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent"
              >
                {site.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line px-3 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={copied ? "y" : "n"} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="flex items-center gap-1.5">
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
                    className="inline-flex items-center gap-2 py-1 text-fg-2 transition-colors hover:text-fg"
                  >
                    {l.file ? (
                      <span className="logo-mask size-4" style={{ ["--logo" as string]: `url(/logos/${l.file}.svg)` }} />
                    ) : (
                      <span className="grid size-4 place-items-center rounded-[3px] bg-current">
                        <span className="text-[9px] font-bold leading-none text-bg">in</span>
                      </span>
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
                      className={`cursor-pointer rounded-md border px-3 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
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
                <input id={`${ids}-name`} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePh} className={field} />
              </div>
              <div>
                <label htmlFor={`${ids}-msg`} className="text-sm font-medium text-fg">
                  {t.msgLabel}
                </label>
                <textarea
                  id={`${ids}-msg`}
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => message && message.trim().length < 10 && setError(t.error)}
                  placeholder={t.msgPh}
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
