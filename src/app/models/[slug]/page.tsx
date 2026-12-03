import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ModelCard } from "@/components/model-card";
import { ModelGallery } from "@/components/model-gallery";
import { ArrowRight, Check, Shield, Truck } from "@/components/icons";
import { getCatalog } from "@/lib/catalog";
import { formatPrice, optionsForGroup } from "@/lib/pricing";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const catalog = await getCatalog();
  const model = catalog.models.find((entry) => entry.slug === slug);
  if (!model) return { title: "Model not found" };
  return {
    title: model.name,
    description: `${model.tagline} ${model.description}`,
  };
}

export default async function ModelPage({ params }: PageProps) {
  const { slug } = await params;
  const catalog = await getCatalog();
  const model = catalog.models.find((entry) => entry.slug === slug);

  if (!model) notFound();

  const defaultFinish = catalog.options.find((option) => option.slug === model.defaultFinish);
  const finishes = optionsForGroup(catalog.options, "finish");
  const includedFeatures = catalog.options.filter(
    (option) => option.groupSlug === "features" && option.includedInModels.includes(model.slug),
  );
  const optionalFeatures = catalog.options.filter(
    (option) => option.groupSlug === "features" && !option.includedInModels.includes(model.slug),
  );
  const sizes = optionsForGroup(catalog.options, "size", model.slug);
  const others = catalog.models.filter((entry) => entry.slug !== model.slug);

  const gallery = [
    { src: model.image, label: `${defaultFinish?.name ?? "Standard"} finish` },
    { src: "/images/detail-panel.jpg", label: "Touchscreen control" },
    { src: "/images/detail-drawer.jpg", label: "Smart output drawer" },
    { src: "/images/detail-wood.jpg", label: "Wood panels" },
  ];

  return (
    <div>
      <div className="shell py-6">
        <nav className="flex items-center gap-2 text-[11px] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <Link href="/models" className="hover:text-ink">
            Models
          </Link>
          <span>/</span>
          <span className="text-ink">{model.name}</span>
        </nav>
      </div>

      <section className="shell grid gap-10 pb-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <ModelGallery images={gallery} name={model.name} />

        <div className="lg:pt-2">
          <div className="flex items-center gap-3">
            <p className="eyebrow text-[9px] text-muted">{model.series} series</p>
            {model.badge ? (
              <span className="bg-ink px-2 py-1 text-[9px] tracking-[0.16em] text-bone uppercase">
                {model.badge}
              </span>
            ) : null}
          </div>
          <h1 className="mt-3 font-serif text-[42px] leading-[1.02] md:text-[54px]">
            {model.name}
          </h1>
          <p className="mt-3 font-serif text-[20px] leading-snug text-clay">{model.tagline}</p>
          <p className="mt-4 max-w-lg text-[13.5px] leading-relaxed text-muted">
            {model.description}
          </p>

          <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2 border-y border-line py-4">
            <div>
              <p className="text-[10px] tracking-[0.14em] text-muted uppercase">From</p>
              <p className="font-serif text-[30px] leading-none">{formatPrice(model.basePrice)}</p>
            </div>
            <p className="pb-1 text-[11.5px] text-muted">
              incl. delivery, install · {model.capacity} capacity
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`/configure?model=${model.slug}`} className="btn-dark flex-1">
              Configure this model <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/models" className="btn-light">
              Compare
            </Link>
          </div>

          <ul className="mt-6 space-y-2">
            {model.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5 text-[12.5px]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-2 text-[11px] text-muted sm:grid-cols-2">
            <p className="flex items-center gap-2 border border-line p-2.5">
              <Truck className="h-4 w-4 text-clay" /> Free white-glove delivery
            </p>
            <p className="flex items-center gap-2 border border-line p-2.5">
              <Shield className="h-4 w-4 text-clay" /> 30-day at-home trial
            </p>
          </div>

          <div className="mt-6">
            <p className="eyebrow text-[9px] text-muted">Finishes</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {finishes.map((finish) => (
                <span
                  key={finish.slug}
                  className="flex items-center gap-2 border border-line bg-paper px-2.5 py-1.5 text-[11px]"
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
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="shell grid gap-10 py-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-[9px] text-muted">Included on {model.name}</p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight">Standard specification</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {includedFeatures.map((feature) => (
                <li key={feature.slug} className="flex items-start gap-3 py-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <span>
                    <span className="block text-[12.5px] font-medium">{feature.name}</span>
                    <span className="mt-0.5 block text-[11.5px] text-muted">
                      {feature.description}
                    </span>
                  </span>
                </li>
              ))}
              {includedFeatures.length === 0 ? (
                <li className="py-3 text-[12px] text-muted">
                  This model starts with the core wash, iron and fold engine. Add features in the
                  configurator.
                </li>
              ) : null}
            </ul>

            <p className="eyebrow mt-8 text-[9px] text-muted">Optional extras</p>
            <ul className="mt-3 space-y-2">
              {optionalFeatures.map((feature) => (
                <li
                  key={feature.slug}
                  className="flex items-baseline justify-between gap-4 text-[12px]"
                >
                  <span className="text-muted">{feature.name}</span>
                  <span>+ {formatPrice(feature.priceDelta)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-[9px] text-muted">Specifications</p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight">Measured, not estimated</h2>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {model.specs.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-6 py-2.5">
                  <dt className="text-[11.5px] text-muted">{row.label}</dt>
                  <dd className="text-right text-[12px]">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5">
              <p className="eyebrow text-[9px] text-muted">Available footprints</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <span
                    key={size.slug}
                    className="border border-line px-2.5 py-1.5 text-[11px] text-muted"
                  >
                    {size.name} · {size.description.split(" · ")[0]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-14 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-[9px] text-muted">Keep looking</p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight md:text-[38px]">
              The rest of the lineup
            </h2>
          </div>
          <Link
            href="/configure"
            className="inline-flex items-center gap-2 border-b border-ink pb-1 text-[11px] tracking-[0.14em] uppercase"
          >
            Open configurator <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {others.map((entry) => (
            <ModelCard key={entry.slug} model={entry} />
          ))}
        </div>
      </section>
    </div>
  );
}
