"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { ArrowRight, Check, Minus, Plus, Shield, Truck } from "@/components/icons";
import { formatPrice } from "@/lib/pricing";

export function CartView() {
  const { items, subtotal, count, ready, remove, setQuantity } = useCart();

  if (!ready) {
    return (
      <div className="shell py-20">
        <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Loading your cart…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="shell py-20 md:py-28">
        <div className="mx-auto max-w-lg border border-line bg-paper p-8 text-center md:p-12">
          <p className="eyebrow text-[9px] text-muted">Cart</p>
          <h1 className="mt-3 font-serif text-[32px] leading-tight">Nothing reserved yet.</h1>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            Start with a model, then choose size, finish, wood panels and features. You can reserve
            with no payment today.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
            <Link href="/configure" className="btn-dark">
              Open configurator <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/models" className="btn-light">
              Explore models
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shell py-12 md:py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-[9px] text-muted">Your cart</p>
          <h1 className="mt-2 font-serif text-[34px] leading-tight md:text-[42px]">
            {count} {count === 1 ? "configuration" : "configurations"} reserved
          </h1>
        </div>
        <Link
          href="/configure"
          className="hidden border-b border-ink pb-1 text-[11px] tracking-[0.14em] uppercase sm:inline-flex"
        >
          Keep configuring
        </Link>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-[1.45fr_0.55fr] lg:gap-12">
        <ul className="border-t border-line">
          {items.map((item) => (
            <li key={item.configurationId} className="flex gap-4 border-b border-line py-5">
              <Link
                href={`/models/${item.modelSlug}`}
                className="relative h-[132px] w-[104px] shrink-0 overflow-hidden border border-line bg-mist"
              >
                <Image
                  src={item.image}
                  alt={item.modelName}
                  fill
                  sizes="104px"
                  className="object-cover"
                />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow text-[9px] text-muted">
                      {item.sizeName} · {item.finishName}
                    </p>
                    <h2 className="mt-1 font-serif text-[22px] leading-none">{item.modelName}</h2>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] tabular-nums">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted">
                      {item.quantity} × {formatPrice(item.unitPrice)}
                    </p>
                  </div>
                </div>

                <ul className="mt-2 hidden flex-wrap gap-x-3 gap-y-1 text-[10.5px] text-muted sm:flex">
                  {item.summary
                    .filter((row) => row.label !== "Model" && row.label !== "Body finish")
                    .map((row) => (
                      <li key={row.label}>
                        <span className="text-muted/70">{row.label}:</span> {row.value}
                      </li>
                    ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <div className="flex items-center border border-line">
                    <button
                      type="button"
                      onClick={() => setQuantity(item.configurationId, item.quantity - 1)}
                      className="px-2.5 py-1.5 text-muted transition-colors hover:text-ink disabled:opacity-30"
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-7 text-center text-[12px] tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(item.configurationId, item.quantity + 1)}
                      className="px-2.5 py-1.5 text-muted transition-colors hover:text-ink disabled:opacity-30"
                      disabled={item.quantity >= 10}
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.configurationId)}
                    className="text-[10.5px] tracking-[0.1em] text-muted uppercase underline underline-offset-4 transition-colors hover:text-clay"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-[124px] lg:self-start">
          <div className="border border-line bg-paper p-6">
            <p className="eyebrow text-[9px] text-muted">Order summary</p>
            <dl className="mt-4 space-y-2.5 text-[12.5px]">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">White-glove delivery</dt>
                <dd className="text-clay">Complimentary</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">CarePlus 5-year</dt>
                <dd className="text-muted">Optional at checkout</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="eyebrow text-[10px]">Total</span>
              <span className="font-serif text-[26px] tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <Link href="/checkout" className="btn-dark mt-5 w-full">
              Continue to reserve <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <p className="mt-3 text-center text-[10.5px] text-muted">
              No payment today. We confirm your build slot by email.
            </p>
            <ul className="mt-5 space-y-2 border-t border-line pt-4 text-[11px] text-muted">
              <li className="flex items-center gap-2">
                <Truck className="h-3.5 w-3.5 text-clay" /> Delivery in 3–5 weeks
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-3.5 w-3.5 text-clay" /> 30-day at-home trial
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-clay" /> Free returns, we collect
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
