import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Fold, Iron, Leaf, Shield, Wash } from "@/components/icons";
import { getCatalog } from "@/lib/catalog";
import { optionsForGroup } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Inside the AutoLaundry Pro: a stainless wash drum, a steam ironing chamber and a vision-guided folding mechanism in 650 mm of depth.",
};

const subsystems = [
  {
    name: "Wash",
    icon: Wash,
    image: "/images/model-core.jpg",
    copy: "A 430–520 mm stainless drum with load sensing, AutoDose detergent and a low-water rinse. 6, 8 or 10 kg depending on the model.",
    points: [
      "AutoDose to the gram · ~30 loads per reservoir",
      "34–46 L per wash, A+++ rated",
      "Brushless QuietDrive inverter at 52 dB",
      "15-minute refresh cycle for worn-once clothes",
    ],
  },
  {
    name: "Steam iron",
    icon: Iron,
    image: "/images/detail-panel.jpg",
    copy: "Garments pass a heated plate and steam chamber after washing. Creases release before the fabric cools, so nothing is pressed flat.",
    points: [
      "Steam + heated plate, no ironing board",
      "Fabric profiles for cotton, linen, wool and synthetics",
      "Optional PureAir charcoal finishing filter",
      "Works on shirts, trousers, dresses and bedding",
    ],
  },
  {
    name: "Fold",
    icon: Fold,
    image: "/images/detail-drawer.jpg",
    copy: "Vision-guided arms measure each garment, then fold to a stack that fits your drawer. Shirts, trousers, towels and bedding each get their own pattern.",
    points: [
      "≈ 1 minute per load, stack tension adjustable",
      "Recognises garment type and size",
      "Smart output drawer slides out at waist height",
      "SmartFold Lite on Core, SmartFold 2.0 on Studio and Atelier",
    ],
  },
];

export default async function TechnologyPage() {
  const catalog = await getCatalog();
  const finishes = optionsForGroup(catalog.options, "finish");
  const woods = optionsForGroup(catalog.options, "wood");
  const flagship = catalog.models[catalog.models.length - 1];

  return (
    <div>
      <section className="border-b border-line bg-paper">
        <div className="shell grid gap-8 py-12 md:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow text-[9px] text-muted">Engineering</p>
            <h1 className="mt-3 font-serif text-[40px] leading-[1.02] md:text-[56px]">
              One body. Three subsystems.
            </h1>
          </div>
          <p className="text-[13px] leading-relaxed text-muted">
            AutoLaundry Pro does the work of a washer, a steamer and a folding table inside a single
            650 mm-deep cabinet. We designed the mechanism first, then wrapped a room-friendly
            object around it.
          </p>
        </div>
      </section>

      <section className="shell py-10 md:py-14">
        <div className="relative aspect-[16/10] overflow-hidden border border-line bg-night">
          <Image
            src="/images/blueprint.jpg"
            alt="AutoLaundry Pro internal cross-section blueprint"
            fill
            priority
            sizes="100vw"
            className="object-contain"
          />
          <span className="absolute top-4 left-4 bg-night/80 px-2.5 py-1.5 text-[9px] tracking-[0.18em] text-bone/80 uppercase">
            Internal cross-section · front · side · top
          </span>
          <span className="absolute right-4 bottom-4 bg-paper/90 px-2.5 py-1.5 text-[9px] tracking-[0.16em] uppercase">
            600–700 × 650 × 850 mm
          </span>
        </div>
        <div className="mt-3 grid gap-2 text-[10px] tracking-[0.14em] text-muted uppercase sm:grid-cols-4">
          <span>01 Water inlet & detergent</span>
          <span>02 Wash drum</span>
          <span>03 Steam ironing chamber</span>
          <span>04 Folding mechanism & output</span>
        </div>
      </section>

      <section className="shell pb-14">
        <div className="space-y-12 md:space-y-16">
          {subsystems.map((system, index) => (
            <div
              key={system.name}
              className={`grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14 ${
                index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-line bg-mist">
                <Image
                  src={system.image}
                  alt={system.name}
                  fill
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 bg-paper/90 px-2 py-1 text-[9px] tracking-[0.16em] uppercase">
                  0{index + 1} — {system.name}
                </span>
              </div>
              <div>
                <system.icon className="h-6 w-6 text-clay" />
                <h2 className="mt-4 font-serif text-[30px] leading-tight md:text-[38px]">
                  {system.name}
                </h2>
                <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted">{system.copy}</p>
                <ul className="mt-5 space-y-2.5">
                  {system.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[12.5px]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
                      <span className="text-ink/85">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="shell grid gap-10 py-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-[9px] text-muted">Materials</p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight md:text-[38px]">
              Made to be looked at twice.
            </h2>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted">
              Matte lacquer bodies, brushed metal trim and sealed solid-wood panels cut from a single
              board per order, so grain lines run continuously around the cabinet.
            </p>
            <div className="mt-6">
              <p className="text-[10px] tracking-[0.14em] text-muted uppercase">Body finishes</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {finishes.map((finish) => (
                  <span
                    key={finish.slug}
                    className="flex items-center gap-2 border border-line px-2.5 py-1.5 text-[11.5px]"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-ink/10"
                      style={{ backgroundColor: finish.swatch ?? "#ddd8cc" }}
                    />
                    {finish.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <p className="text-[10px] tracking-[0.14em] text-muted uppercase">Panels</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {woods.map((wood) => (
                  <div key={wood.slug} className="border border-line p-3">
                    <p className="flex items-center gap-2 text-[12px] font-medium">
                      {wood.swatch ? (
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-ink/10"
                          style={{ backgroundColor: wood.swatch }}
                        />
                      ) : (
                        <span className="h-3.5 w-3.5 border border-dashed border-ink/25" />
                      )}
                      {wood.name}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-muted">{wood.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-mist">
            <Image
              src="/images/detail-wood.jpg"
              alt="Wood panel and lacquer detail"
              fill
              sizes="(max-width: 1024px) 92vw, 560px"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-paper/90 px-2 py-1 text-[10px] tracking-[0.12em] uppercase">
              Sealed oak, walnut or ash
            </span>
          </div>
        </div>
      </section>

      <section className="bg-night text-bone">
        <div className="shell grid gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-[9px] text-bone/50">Full specification</p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight md:text-[38px]">
              {flagship ? flagship.name : "Pro Atelier"} — measured
            </h2>
            <dl className="mt-6 divide-y divide-bone/10 border-y border-bone/10">
              {(flagship?.specs ?? []).map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-6 py-2.5">
                  <dt className="text-[11px] text-bone/50">{row.label}</dt>
                  <dd className="text-right text-[11.5px] text-bone/85">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col justify-between gap-6">
            <div>
              <p className="eyebrow text-[9px] text-bone/50">Designed to be serviced</p>
              <p className="mt-3 text-[13px] leading-relaxed text-bone/65">
                The wash drum, ironing chamber and folding arms are three independently replaceable
                modules. A technician can swap any of them in under an hour without removing the
                cabinet from your wall.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Modular subsystems, one-hour service",
                  "10-year parts availability",
                  "Over-the-air firmware updates",
                  "Recycled stainless drum, 92% recyclable packaging",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[12px] text-bone/80">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <p className="flex items-center gap-2 border border-bone/15 p-3 text-[11.5px] text-bone/70">
                <Leaf className="h-4 w-4 text-sage" /> A+++ · ≈ 43 L per load
              </p>
              <p className="flex items-center gap-2 border border-bone/15 p-3 text-[11.5px] text-bone/70">
                <Shield className="h-4 w-4 text-sage" /> 2 years + CarePlus 5
              </p>
            </div>
            <Link
              href="/configure"
              className="inline-flex items-center gap-2 self-start border-b border-bone/30 pb-1 text-[11px] tracking-[0.14em] uppercase transition-colors hover:border-bone"
            >
              Configure your build <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
