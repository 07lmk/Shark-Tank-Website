"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { ArrowRight, Check, Shield, Truck } from "@/components/icons";
import { formatPrice } from "@/lib/pricing";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  region: "",
  postalCode: "",
  country: "United States",
  notes: "",
};

export function CheckoutView() {
  const router = useRouter();
  const { items, subtotal, ready, clear } = useCart();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const update =
    (key: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((current) => ({ ...current, [key]: event.target.value }));

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) return;
    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            configurationId: item.configurationId,
            quantity: item.quantity,
          })),
          customer: form,
        }),
      });
      const data = (await response.json()) as { reference?: string; error?: string };
      if (!response.ok || !data.reference) {
        throw new Error(data.error ?? "Could not place your reservation.");
      }
      clear();
      router.push(`/orders/${data.reference}`);
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Could not place your reservation.",
      );
      setStatus("error");
    }
  }

  if (!ready) {
    return (
      <div className="shell py-20">
        <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Preparing checkout…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="shell py-20 md:py-28">
        <div className="mx-auto max-w-lg border border-line bg-paper p-8 text-center md:p-12">
          <p className="eyebrow text-[9px] text-muted">Checkout</p>
          <h1 className="mt-3 font-serif text-[30px] leading-tight">Your cart is empty.</h1>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            Build a configuration first — it only takes a minute, and reserving is free.
          </p>
          <Link href="/configure" className="btn-dark mt-7">
            Open configurator <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="shell py-12 md:py-16">
      <div>
        <p className="eyebrow text-[9px] text-muted">Reserve</p>
        <h1 className="mt-2 font-serif text-[34px] leading-tight md:text-[44px]">
          Where should we deliver?
        </h1>
        <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-muted">
          No payment is taken today. We hold your build slot for 72 hours and confirm by email, then
          schedule the delivery window with you.
        </p>
      </div>

      <form
        id="checkout-form"
        onSubmit={submit}
        className="mt-9 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14"
      >
        <div className="space-y-9">
          <fieldset>
            <legend className="eyebrow text-[10px]">01 — Contact</legend>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-[10px] tracking-[0.12em] text-muted uppercase">Full name</span>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  className="field mt-1"
                  placeholder="Alex Rivera"
                  autoComplete="name"
                />
              </label>
              <label className="block">
                <span className="text-[10px] tracking-[0.12em] text-muted uppercase">Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  className="field mt-1"
                  placeholder="alex@email.com"
                  autoComplete="email"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[10px] tracking-[0.12em] text-muted uppercase">
                  Phone (for delivery)
                </span>
                <input
                  value={form.phone}
                  onChange={update("phone")}
                  className="field mt-1"
                  placeholder="+1 (555) 012-3456"
                  autoComplete="tel"
                />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="eyebrow text-[10px]">02 — Delivery address</legend>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="text-[10px] tracking-[0.12em] text-muted uppercase">Address</span>
                <input
                  required
                  value={form.address}
                  onChange={update("address")}
                  className="field mt-1"
                  placeholder="42 Foundry Street, Apt 3"
                  autoComplete="street-address"
                />
              </label>
              <label className="block">
                <span className="text-[10px] tracking-[0.12em] text-muted uppercase">City</span>
                <input
                  required
                  value={form.city}
                  onChange={update("city")}
                  className="field mt-1"
                  placeholder="Brooklyn"
                  autoComplete="address-level2"
                />
              </label>
              <div className="grid grid-cols-2 gap-5">
                <label className="block">
                  <span className="text-[10px] tracking-[0.12em] text-muted uppercase">
                    State
                  </span>
                  <input
                    value={form.region}
                    onChange={update("region")}
                    className="field mt-1"
                    placeholder="NY"
                    autoComplete="address-level1"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] tracking-[0.12em] text-muted uppercase">ZIP</span>
                  <input
                    value={form.postalCode}
                    onChange={update("postalCode")}
                    className="field mt-1"
                    placeholder="11201"
                    autoComplete="postal-code"
                  />
                </label>
              </div>
              <label className="block sm:col-span-2">
                <span className="text-[10px] tracking-[0.12em] text-muted uppercase">Country</span>
                <input
                  value={form.country}
                  onChange={update("country")}
                  className="field mt-1"
                  autoComplete="country-name"
                />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="eyebrow text-[10px]">03 — Anything we should know?</legend>
            <label className="mt-4 block">
              <textarea
                value={form.notes}
                onChange={update("notes")}
                rows={3}
                className="field resize-none"
                placeholder="Stair access, preferred delivery window, alcove dimensions…"
              />
            </label>
          </fieldset>
        </div>

        <aside className="lg:sticky lg:top-[124px] lg:self-start">
          <div className="border border-line bg-paper p-6">
            <p className="eyebrow text-[9px] text-muted">Your build</p>
            <ul className="mt-4 space-y-4">
              {items.map((item) => (
                <li key={item.configurationId} className="flex gap-3">
                  <div className="relative h-[86px] w-[68px] shrink-0 overflow-hidden border border-line bg-mist">
                    <Image
                      src={item.image}
                      alt={item.modelName}
                      fill
                      sizes="68px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-medium">{item.modelName}</p>
                    <p className="text-[10.5px] text-muted">
                      {item.sizeName} · {item.finishName}
                    </p>
                    <p className="mt-1 text-[10.5px] text-muted">Qty {item.quantity}</p>
                  </div>
                  <p className="text-[12px] tabular-nums">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2 border-t border-line pt-4 text-[12.5px]">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery & install</dt>
                <dd className="text-clay">Complimentary</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="eyebrow text-[10px]">Due today</span>
              <span className="font-serif text-[26px]">$0</span>
            </div>
            <div className="mt-1 flex items-baseline justify-between text-[11px] text-muted">
              <span>Total at delivery</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </div>

            <button type="submit" disabled={status === "sending"} className="btn-dark mt-5 w-full">
              {status === "sending" ? "Reserving…" : "Reserve my build"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            {error ? (
              <p className="mt-3 border border-clay/40 bg-clay/5 p-3 text-[11.5px] text-clay">
                {error}
              </p>
            ) : null}
            <p className="mt-3 text-center text-[10.5px] leading-relaxed text-muted">
              You will receive a confirmation and an indicative delivery date by email.
            </p>

            <ul className="mt-5 space-y-2 border-t border-line pt-4 text-[11px] text-muted">
              <li className="flex items-center gap-2">
                <Truck className="h-3.5 w-3.5 text-clay" /> Two-person delivery & levelling
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-3.5 w-3.5 text-clay" /> 30-day at-home trial
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-clay" /> Cancel free within 72 hours
              </li>
            </ul>
          </div>
        </aside>
      </form>
    </div>
  );
}
