"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { site } from "@/content/site";
import type { Dict } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";

const field =
  "mt-2 w-full rounded-lg border border-line bg-bg-2 px-3.5 py-3 text-fg placeholder:text-fg-3 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-[rgb(var(--glow)/0.25)]";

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
    <section id="contacto" aria-labelledby="contacto-title" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs text-fg-3">
            <span className="text-accent">05</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="uppercase tracking-[0.18em]">{t.eyebrow}</span>
          </p>
          <h2 id="contacto-title" className="text-balance text-[clamp(2.5rem,6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            {t.heading}
          </h2>
          <p className="mt-6 max-w-[36ch] text-xl text-fg-2">{t.sub}</p>

          <div className="mt-10 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-2 text-[clamp(1.15rem,2.4vw,1.6rem)] font-medium text-fg underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent"
              >
                {site.email}
                <ArrowUpRight className="size-5 text-fg-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 font-mono text-xs text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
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
            <ul className="mt-4 flex flex-wrap gap-2 font-mono text-sm">
              {[
                { href: site.github, label: "GitHub", file: "github" },
                { href: site.linkedin, label: "LinkedIn", file: null },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2.5 text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
                  >
                    {l.file ? (
                      <span className="logo-mask size-4" style={{ ["--logo" as string]: `url(/logos/${l.file}.svg)` }} />
                    ) : (
                      <span className="grid size-4 place-items-center rounded-[3px] bg-current">
                        <span className="text-[9px] font-bold leading-none text-bg">in</span>
                      </span>
                    )}
                    {l.label}
                    <ArrowUpRight className="size-3.5 text-fg-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={submit} noValidate className="panel overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-[11px] text-fg-3">
              <span>
                <span className="text-accent">~/</span>contacto
              </span>
              <span>mail.compose()</span>
            </div>
            <div className="space-y-6 p-5 md:p-6">
              <fieldset>
                <legend className="text-sm font-medium text-fg">{t.legend}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.topics.map((tp, i) => (
                    <label
                      key={tp}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                        topic === i ? "border-accent bg-[rgb(var(--glow)/0.12)] text-fg" : "border-line text-fg-2 hover:border-line-strong hover:text-fg"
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
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent font-medium text-accent-ink transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.99] sm:w-auto sm:px-6"
              >
                {t.send}
                <Send className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
