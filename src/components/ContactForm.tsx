"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
import type { Dict } from "@/lib/i18n";

export function ContactForm({ t }: { t: Dict["contact"] }) {
  const [status, setStatus] = useState<"idle" | "missing" | "sending" | "sent" | "failed">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (![data.name, data.reply, data.message].every((v) => v.trim())) return setStatus("missing");
    setStatus("sending");
    const ok = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.ok, () => false);
    setStatus(ok ? "sent" : "failed");
  }

  if (status === "sent") {
    return (
      <div className="sent" role="status">
        <p>{t.sent}</p>
        <button type="button" className="text-button" onClick={() => setStatus("idle")}>{t.another}</button>
      </div>
    );
  }

  return (
    <form className="contact" onSubmit={submit} noValidate>
      <label>{t.name}<input name="name" autoComplete="name" maxLength={80} required /></label>
      <label>
        {t.reply}
        <input name="reply" autoComplete="email" maxLength={120} required aria-describedby="reply-hint" />
        <small id="reply-hint">{t.replyHint}</small>
      </label>
      <label>{t.message}<textarea name="message" rows={4} maxLength={2000} required /></label>
      {/* Campo trampa: una persona no lo ve, un bot lo rellena */}
      <input name="website" className="sr" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="pill" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send}</button>
      <p role="status" className="form-status">
        {status === "missing" && t.missing}
        {status === "failed" && <>{t.failed} <a href={`mailto:${site.email}`}>{site.email}</a></>}
      </p>
    </form>
  );
}
