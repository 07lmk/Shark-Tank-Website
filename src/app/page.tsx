import Image from "next/image";
import Link from "next/link";
import { DemoForm } from "@/components/demo-form";
import { ModelCard } from "@/components/model-card";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Fold,
  Iron,
  Leaf,
  Shield,
  Spark,
  Truck,
  Wash,
} from "@/components/icons";
import { getModels } from "@/lib/catalog";
import { formatPrice } from "@/lib/pricing";

export const dynamic = "force-dynamic";

const finishes = [
  { name: "Pearl White", image: "/images/hero-pearl.jpg", note: "Satin lacquer" },
  { name: "Sage", image: "/images/model-sage.jpg", note: "Natural oak" },
  { name: "Terracotta", image: "/images/model-atelier.jpg", note: "Smoked walnut" },
  { name: "Midnight", image: "/images/model-midnight.jpg", note: "Black ash" },
];

const steps = [
  {
    title: "Load",
    copy: "Drop in a mixed load. The drum reads weight and fabric mix automatically.",
    icon: Wash,
  },
  {
    title: "Wash",
    copy: "AutoDose detergent and a 34–46 L wash, tuned to the load.",
    icon: Spark,
  },
  {
    title: "Steam iron",
    copy: "A heated plate and steam chamber lift creases without pressing.",
    icon: Iron,
  },
  {
    title: "Fold",
    copy: "Vision-guided arms fold shirts, trousers, towels and bedding.",
    icon: Fold,
  },
  {
    title: "Collect",
    copy: "The drawer slides out with everything stacked, ready for the wardrobe.",
    icon: Check,
  },
];

const engineeringSpecs = [
  ["Dimensions (W × D × H)", "600–700 × 650 × 850 mm"],
  ["Wash capacity", "6 / 8 / 10 kg"],
  ["Ironing method", "Steam + heated plate"],
  ["Folding speed", "≈ 1 min per load"],
  ["Water consumption", "≈ 34–46 L per wash"],
  ["Power supply", "220–240 V · 50/60 Hz"],
  ["Energy rating", "A+++"],
];

const engineeringFeatures = [
  "Fully automatic: wash, iron and fold",
  "Steam ironing chamber",
  "Smart folding mechanism",
  "Large 8 kg capacity",
  "Touchscreen control",
  "Energy efficient",
  "Compact, modern design",
];

export default async function HomePage() {
  const models = await getModels();
  const hero = models[1] ?? models[0];
  const startingPrice = models.length
    ? Math.min(...models.map((model) => model.basePrice))
    : 249900;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="shell grid items-stretch gap-0 py-0 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="flex flex-col justify-center py-12 pr-0 lg:py-20 lg:pr-14">
            <p className="eyebrow flex items-center gap-2 text-[9px] text-muted">
              <span className="h-1 w-1 rounded-full bg-clay" />
              AutoLaundry Pro™ · Wash · Iron · Fold
            </p>
            <h1 className="mt-5 font-serif text-[50px] leading-[1.02] tracking-[-0.01em] sm:text-[68px] lg:text-[84px]">
              Laundry,
              <br />
              <span className="italic text-clay">finished.</span>
            </h1>
            <p className="mt-6 max-w-md text-[14.5px] leading-[1.75] text-muted">
              One appliance that washes, steam-irons and folds. Three machines&apos; worth of work,
              finished in under an hour — in a footprint no wider than a dishwasher.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/configure" className="btn-dark">
                Build yours <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/models" className="btn-light">
                Explore the models
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-muted">
              <span>From {formatPrice(startingPrice)}</span>
              <span className="h-3 w-px bg-line" />
              <span>Free white-glove delivery</span>
              <span className="h-3 w-px bg-line" />
              <span>Reserve with no payment</span>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-2 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
              {[
                ["850", "mm tall"],
                ["8", "kg capacity"],
                ["A+++", "energy"],
                ["52", "dB quiet"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-serif text-[24px] leading-none">{value}</dt>
                  <dd className="mt-1 text-[10px] tracking-[0.14em] text-muted uppercase">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative border-line bg-gradient-to-b from-mist/70 to-bone lg:border-l">
            <div className="relative aspect-[10/13] w-full overflow-hidden bg-mist">
              <Image
                src="/images/hero-pearl.jpg"
                alt="AutoLaundry Pro in pearl white with the fold drawer open"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute top-4 left-4 bg-paper/90 px-2.5 py-1.5 text-[9px] tracking-[0.18em] uppercase backdrop-blur">
                Pro Studio · Pearl White
              </span>
              <span className="absolute top-4 right-4 bg-ink/85 px-2.5 py-1.5 text-[9px] tracking-[0.18em] text-bone uppercase backdrop-blur">
                600 × 650 × 850 mm
              </span>
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 bg-paper/92 p-3.5 backdrop-blur">
                <div>
                  <p className="text-[10px] tracking-[0.14em] text-muted uppercase">Smart output</p>
                  <p className="mt-0.5 text-[13px]">Folded, stacked, done.</p>
                </div>
                {hero ? (
                  <Link
                    href={`/models/${hero.slug}`}
                    className="flex items-center gap-1.5 text-[10.5px] tracking-[0.12em] uppercase underline underline-offset-4"
                  >
                    View model <ArrowUpRight className="h-3 w-3" />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden border-b border-line bg-paper py-4">
        <div className="marquee-track flex items-center gap-10 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10" aria-hidden={copy === 1}>
              {[
                "Smart. Fast. Effortless.",
                "Wash · Iron · Fold",
                "Designed for real homes",
                "Assembled in New York",
                "The future of laundry",
              ].map((phrase) => (
                <span
                  key={`${copy}-${phrase}`}
                  className="flex items-center gap-10 font-serif text-[15px] tracking-[0.02em] text-ink/70"
                >
                  {phrase}
                  <span className="h-1 w-1 rounded-full bg-clay/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* PROMISES */}
      <section className="border-b border-line">
        <div className="shell grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {[
            { icon: Truck, title: "White-glove delivery", copy: "Delivered, levelled and connected" },
            { icon: Shield, title: "2-year warranty", copy: "CarePlus 5-year available" },
            { icon: Spark, title: "30-day trial", copy: "Full refund, we collect" },
            { icon: Leaf, title: "A+++ efficiency", copy: "≈ 43 L of water per load" },
          ].map((item, index) => (
            <div
              key={item.title}
              className={`flex items-start gap-3 py-6 lg:py-7 ${
                index > 0 ? "lg:border-l lg:border-line lg:pl-7" : ""
              }`}
            >
              <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
              <div>
                <p className="text-[12.5px] font-medium">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-muted">{item.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODELS */}
      <section className="shell py-16 md:py-24" id="models">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-[9px] text-muted">01 — The lineup</p>
            <h2 className="mt-3 max-w-xl font-serif text-[34px] leading-[1.06] md:text-[46px]">
              Three builds. One quiet footprint.
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <p className="max-w-xs text-[12.5px] leading-relaxed text-muted">
              Same touchscreen, steam chamber and folding engine. Choose capacity, finish and how
              far you want to go.
            </p>
            <Link
              href="/models"
              className="hidden shrink-0 items-center gap-2 border-b border-ink pb-1 text-[11px] tracking-[0.14em] uppercase md:inline-flex"
            >
              Compare all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {models.map((model) => (
            <ModelCard key={model.slug} model={model} />
          ))}
        </div>
      </section>

      {/* CONFIGURATOR TEASER */}
      <section className="border-y border-line bg-paper">
        <div className="shell grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 md:py-24">
          <div>
            <p className="eyebrow text-[9px] text-muted">02 — Make it yours</p>
            <h2 className="mt-3 font-serif text-[34px] leading-[1.06] md:text-[46px]">
              Built around your room, not ours.
            </h2>
            <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-muted">
              Choose the footprint, then the finish. Add solid wood side panels, and decide which
              features you actually want. Pricing updates as you go.
            </p>

            <ol className="mt-8 space-y-4">
              {[
                ["Model", "Pro Core, Pro Studio or Pro Atelier"],
                ["Size", "Compact 600 mm, Standard 650 mm, Grand 700 mm"],
                ["Finish & wood", "Five lacquers, four panel options"],
                ["Features", "Steam Iron Pro, AutoDose, SmartFold 2.0 and more"],
              ].map(([title, copy], index) => (
                <li key={title} className="flex gap-4 border-t border-line pt-3.5">
                  <span className="mt-0.5 text-[10px] tracking-[0.14em] text-muted">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-[13px] font-medium">{title}</p>
                    <p className="mt-0.5 text-[11.5px] text-muted">{copy}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Link href="/configure" className="btn-dark mt-8">
              Open the configurator <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {finishes.map((finish) => (
              <Link
                key={finish.name}
                href="/configure"
                className="group relative aspect-[4/5] overflow-hidden border border-line bg-mist"
              >
                <Image
                  src={finish.image}
                  alt={`AutoLaundry Pro in ${finish.name}`}
                  fill
                  sizes="(max-width: 640px) 45vw, 300px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/70 to-transparent p-3 text-paper">
                  <span>
                    <span className="block text-[11px] tracking-[0.1em] uppercase">
                      {finish.name}
                    </span>
                    <span className="block text-[9.5px] text-paper/70">{finish.note}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="shell py-16 md:py-24" id="how-it-works">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-[9px] text-muted">03 — How it works</p>
            <h2 className="mt-3 font-serif text-[34px] leading-[1.06] md:text-[46px]">
              Five steps. Zero transfers.
            </h2>
          </div>
          <p className="max-w-sm text-[12.5px] leading-relaxed text-muted">
            No moving wet clothes between machines. Load once in the morning, collect folded laundry
            before lunch.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step.title} className="flex flex-col bg-paper p-5">
              <div className="flex items-center justify-between">
                <step.icon className="h-5 w-5 text-clay" />
                <span className="text-[10px] tracking-[0.14em] text-muted">0{index + 1}</span>
              </div>
              <h3 className="mt-8 text-[14px] font-medium">{step.title}</h3>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">{step.copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="relative aspect-[16/9] overflow-hidden border border-line bg-mist">
            <Image
              src="/images/detail-drawer.jpg"
              alt="Fold drawer with stacked linens"
              fill
              sizes="(max-width: 640px) 92vw, 50vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-paper/90 px-2 py-1 text-[10px] tracking-[0.12em] uppercase">
              Smart output drawer
            </span>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden border border-line bg-mist">
            <Image
              src="/images/detail-panel.jpg"
              alt="Touchscreen control panel"
              fill
              sizes="(max-width: 640px) 92vw, 50vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-paper/90 px-2 py-1 text-[10px] tracking-[0.12em] uppercase">
              One-touch control
            </span>
          </div>
        </div>
      </section>

      {/* ENGINEERING */}
      <section className="bg-night text-bone" id="technology">
        <div className="shell py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="eyebrow text-[9px] text-bone/50">04 — Inside the machine</p>
              <h2 className="mt-3 max-w-lg font-serif text-[34px] leading-[1.06] md:text-[46px]">
                Three machines of engineering. One body.
              </h2>
              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-bone/60">
                A 430–520 mm stainless drum, a steam ironing chamber and a vision-guided folding
                mechanism, packed into 650 mm of depth.
              </p>

              <div className="relative mt-8 aspect-[16/11] overflow-hidden border border-bone/15">
                <Image
                  src="/images/blueprint.jpg"
                  alt="AutoLaundry Pro engineering blueprint"
                  fill
                  sizes="(max-width: 1024px) 92vw, 620px"
                  className="object-contain"
                />
                <span className="absolute top-3 left-3 bg-night/70 px-2 py-1 text-[9px] tracking-[0.18em] text-bone/80 uppercase">
                  Section · front · side · top
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:gap-8">
                <div>
                  <p className="eyebrow text-[9px] text-bone/50">Key features</p>
                  <ul className="mt-4 space-y-2.5">
                    {engineeringFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[12.5px]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" />
                        <span className="text-bone/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow text-[9px] text-bone/50">Specifications</p>
                  <dl className="mt-4 divide-y divide-bone/10 border-y border-bone/10">
                    {engineeringSpecs.map(([label, value]) => (
                      <div key={label} className="flex items-baseline justify-between gap-4 py-2">
                        <dt className="text-[11px] text-bone/50">{label}</dt>
                        <dd className="text-[11.5px] text-bone/85">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <Link
                href="/technology"
                className="mt-8 inline-flex items-center gap-2 self-start border-b border-bone/30 pb-1 text-[11px] tracking-[0.14em] uppercase transition-colors hover:border-bone"
              >
                See the engineering <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="border-b border-line">
        <div className="shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 md:py-24">
          <div className="relative aspect-[4/3] overflow-hidden border border-line bg-mist">
            <Image
              src="/images/lifestyle-room.jpg"
              alt="AutoLaundry Pro in a minimal laundry room"
              fill
              sizes="(max-width: 1024px) 92vw, 640px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow text-[9px] text-muted">05 — Why we built it</p>
            <h2 className="mt-3 font-serif text-[34px] leading-[1.06] md:text-[44px]">
              Laundry is three chores pretending to be one.
            </h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
              We measured it: the average household spends five hours a week washing, drying,
              ironing and folding — and owns three machines to do it. AutoLaundry Pro collapses
              that into one 43-minute cycle and a single drawer.
            </p>
            <blockquote className="mt-6 border-l border-clay pl-4 font-serif text-[19px] leading-[1.5] text-ink/85">
              &ldquo;We are not selling a washing machine. We are selling the two hours back on a
              Sunday.&rdquo;
              <footer className="mt-3 font-sans text-[10px] tracking-[0.16em] text-muted uppercase not-italic">
                Mara Ellison · Co-founder, AutoLaundry Labs
              </footer>
            </blockquote>
            <Link
              href="/story"
              className="mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-[11px] tracking-[0.14em] uppercase"
            >
              Read our story <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="border-y border-line bg-paper">
        <div className="shell py-14 md:py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-[9px] text-muted">From pilot households</p>
              <h2 className="mt-2 font-serif text-[30px] leading-tight md:text-[38px]">
                4.8 out of 5, after 1,100 cycles.
              </h2>
            </div>
            <p className="text-[11px] tracking-[0.12em] text-muted uppercase">
              126 verified pilot homes · 2025
            </p>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {[
              {
                quote:
                  "I stopped owning an ironing board. The shirts come out of the bottom drawer better than my dry cleaner managed.",
                name: "Priya N.",
                detail: "Pro Studio · Brooklyn",
              },
              {
                quote:
                  "It earns its space. We removed a dryer and a drying rack from a very small utility room and gained a counter.",
                name: "Daniel & Ola",
                detail: "Pro Core · Chicago",
              },
              {
                quote:
                  "Quieter than our old washer, and the oak panels mean it does not look like an appliance at all.",
                name: "Marguerite L.",
                detail: "Pro Atelier · Austin",
              },
            ].map((review) => (
              <figure key={review.name} className="flex flex-col bg-paper p-6">
                <div className="flex gap-1 text-clay" aria-label="5 out of 5">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <span key={star} aria-hidden>
                      <Spark className="h-3 w-3" />
                    </span>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-serif text-[17px] leading-[1.5] text-ink/85">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-line pt-3 text-[11px]">
                  <span className="block font-medium">{review.name}</span>
                  <span className="mt-0.5 block text-muted">{review.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO */}
      <section id="demo" className="shell scroll-mt-28 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow text-[9px] text-muted">06 — See it fold</p>
            <h2 className="mt-3 font-serif text-[34px] leading-[1.06] md:text-[44px]">
              Book a private demo.
            </h2>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-muted">
              We bring a working AutoLaundry Pro to your home or meet you at our New York showroom.
              Bring your most stubborn shirt.
            </p>
            <ul className="mt-8 space-y-3 border-t border-line pt-5 text-[12px] text-muted">
              {[
                "45 minutes, no obligation",
                "See a full wash–iron–fold cycle",
                "Bring your own garment",
                "Showroom: 42 Foundry St, NYC",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="h-3.5 w-3.5 text-clay" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <DemoForm />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-line bg-paper">
        <div className="shell flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-[9px] text-muted">Ready when you are</p>
            <h2 className="mt-2 max-w-xl font-serif text-[30px] leading-tight md:text-[38px]">
              Build the one that fits your home.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/configure" className="btn-dark">
              Configure yours <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/models" className="btn-light">
              Compare models
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
