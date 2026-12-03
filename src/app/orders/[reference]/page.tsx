import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Shield, Truck } from "@/components/icons";
import { getOrderByReference } from "@/lib/catalog";
import { formatPrice } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Reservation confirmed",
  description: "Your AutoLaundry Pro reservation details.",
};

const timelines = [
  { label: "Reserved", copy: "Build slot held", done: true },
  { label: "In build", copy: "Assembled to order", done: false },
  { label: "Quality check", copy: "48-point inspection", done: false },
  { label: "Delivery", copy: "Installed by our team", done: false },
];

export default async function OrderPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  const order = await getOrderByReference(decodeURIComponent(reference));

  if (!order) notFound();

  const placed = new Date(order.createdAt);
  const eta = new Date(placed.getTime() + 28 * 24 * 60 * 60 * 1000);
  const dateFormat = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="shell py-12 md:py-16">
      <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper">
              <Check className="h-4 w-4" />
            </span>
            <p className="eyebrow text-[9px] text-muted">Reservation confirmed</p>
          </div>
          <h1 className="mt-4 font-serif text-[36px] leading-[1.04] md:text-[48px]">
            Your AutoLaundry Pro is reserved.
          </h1>
          <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-muted">
            Thank you, {order.customer.name.split(" ")[0] || "there"}. We&apos;ve emailed a
            confirmation to {order.customer.email}. Your build slot is held for 72 hours and no
            payment has been taken.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-line py-4">
            <div>
              <p className="text-[9px] tracking-[0.16em] text-muted uppercase">Reference</p>
              <p className="mt-1 font-mono text-[14px] tracking-[0.06em]">{order.reference}</p>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.16em] text-muted uppercase">Reserved</p>
              <p className="mt-1 text-[13px]">{dateFormat.format(placed)}</p>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.16em] text-muted uppercase">Est. delivery</p>
              <p className="mt-1 text-[13px]">{dateFormat.format(eta)}</p>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.16em] text-muted uppercase">Status</p>
              <p className="mt-1 text-[13px] capitalize">{order.status}</p>
            </div>
          </div>

          <div className="mt-8">
            <p className="eyebrow text-[9px] text-muted">Your build</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {order.items.map((item) => (
                <li key={item.configurationId} className="flex gap-4 py-5">
                  <div className="relative h-[120px] w-[96px] shrink-0 overflow-hidden border border-line bg-mist">
                    <Image
                      src={item.image}
                      alt={item.modelName}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="eyebrow text-[9px] text-muted">
                      {item.sizeName} · {item.finishName}
                    </p>
                    <h2 className="mt-1 font-serif text-[22px] leading-none">{item.modelName}</h2>
                    <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[10.5px] text-muted">
                      {item.summary
                        .filter((row) => row.label !== "Model" && row.label !== "Body finish")
                        .map((row) => (
                          <li key={row.label}>
                            <span className="text-muted/70">{row.label}:</span> {row.value}
                          </li>
                        ))}
                    </ul>
                  </div>
                  <div className="text-right text-[12px]">
                    <p className="tabular-nums">{formatPrice(item.lineTotal)}</p>
                    <p className="mt-0.5 text-[10px] text-muted">Qty {item.quantity}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex items-baseline justify-between border-b border-line py-3 text-[12.5px]">
              <span className="text-muted">Delivery & install</span>
              <span className="text-clay">Complimentary</span>
            </div>
            <div className="flex items-baseline justify-between py-4">
              <span className="eyebrow text-[10px]">Total at delivery</span>
              <span className="font-serif text-[26px] tabular-nums">{formatPrice(order.total)}</span>
            </div>
          </div>

          <div className="mt-4 border border-line bg-paper p-5">
            <p className="eyebrow text-[9px] text-muted">What happens next</p>
            <ol className="mt-4 grid gap-4 sm:grid-cols-4">
              {timelines.map((stage, index) => (
                <li key={stage.label}>
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                        stage.done ? "border-ink bg-ink text-paper" : "border-line text-muted"
                      }`}
                    >
                      {stage.done ? <Check className="h-3 w-3" /> : index + 1}
                    </span>
                    <span className="text-[11.5px] font-medium">{stage.label}</span>
                  </div>
                  <p className="mt-1 text-[10.5px] leading-snug text-muted">{stage.copy}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/configure" className="btn-dark">
              Build another <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/models" className="btn-light">
              Back to models
            </Link>
          </div>
        </div>

        <aside className="lg:sticky lg:top-[124px] lg:self-start">
          <div className="border border-line bg-paper p-6">
            <p className="eyebrow text-[9px] text-muted">Delivery details</p>
            <address className="mt-3 text-[12.5px] leading-relaxed not-italic">
              {order.customer.name}
              <br />
              {order.customer.address}
              <br />
              {[order.customer.city, order.customer.region, order.customer.postalCode]
                .filter(Boolean)
                .join(", ")}
              <br />
              {order.customer.country}
              {order.customer.phone ? (
                <>
                  <br />
                  {order.customer.phone}
                </>
              ) : null}
            </address>
            {order.customer.notes ? (
              <div className="mt-4 border-t border-line pt-3">
                <p className="text-[9px] tracking-[0.14em] text-muted uppercase">Your notes</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                  {order.customer.notes}
                </p>
              </div>
            ) : null}
            <ul className="mt-5 space-y-2.5 border-t border-line pt-4 text-[11.5px] text-muted">
              <li className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-clay" /> Two-person delivery and levelling
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-clay" /> 2-year warranty included
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-clay" /> Cancel free within 72 hours
              </li>
            </ul>
            <div className="mt-5 border-t border-line pt-4 text-[11px] leading-relaxed text-muted">
              Need to change something? Reply to your confirmation email or call{" "}
              <a href="tel:+18005550142" className="text-ink underline underline-offset-2">
                +1 (800) 555-0142
              </a>
              .
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
