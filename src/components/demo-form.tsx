"use client";

import { useState } from "react";
import { ArrowRight, Check } from "@/components/icons";

export function DemoForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState({ name: "", email: "", city: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError(null);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, kind: "demo" }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Could not send that.");
      setStatus("sent");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not send that.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex h-full flex-col justify-center border border-line bg-paper p-8">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-serif text-[26px] leading-tight">You&apos;re on the list.</h3>
        <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
          A product specialist will email {form.email || "you"} within one working day to arrange a
          45-minute showroom or virtual demo.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setForm({ name: "", email: "", city: "", message: "" });
          }}
          className="mt-6 self-start text-[11px] tracking-[0.14em] text-muted uppercase underline underline-offset-4 hover:text-ink"
        >
          Book another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border border-line bg-paper p-6 md:p-8">
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-5 sm:grid-cols-2"}>
        <label className="block">
          <span className="eyebrow text-[9px] text-muted">Full name</span>
          <input
            required
            value={form.name}
            onChange={update("name")}
            className="field mt-1"
            placeholder="Alex Rivera"
          />
        </label>
        <label className="block">
          <span className="eyebrow text-[9px] text-muted">Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={update("email")}
            className="field mt-1"
            placeholder="alex@email.com"
          />
        </label>
        <label className="block">
          <span className="eyebrow text-[9px] text-muted">City</span>
          <input
            value={form.city}
            onChange={update("city")}
            className="field mt-1"
            placeholder="New York"
          />
        </label>
        <label className="block">
          <span className="eyebrow text-[9px] text-muted">What matters most?</span>
          <input
            value={form.message}
            onChange={update("message")}
            className="field mt-1"
            placeholder="Folding shirts, noise, space…"
          />
        </label>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[16rem] text-[11px] leading-relaxed text-muted">
          No obligation. We&apos;ll bring a working AutoLaundry Pro to you.
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-dark">
          {status === "sending" ? "Sending…" : "Book a private demo"}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      {error ? <p className="mt-3 text-[12px] text-clay">{error}</p> : null}
    </form>
  );
}
