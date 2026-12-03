import type { Metadata } from "next";
import Link from "next/link";
import { ModelCard } from "@/components/model-card";
import { ArrowRight } from "@/components/icons";
import { getCatalog } from "@/lib/catalog";
import { formatPrice } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Models",
  description:
    "Compare the three AutoLaundry Pro models — Pro Core, Pro Studio and Pro Atelier. Same footprint, different capacity, finish and features.",
};

export default async function ModelsPage() {
  const catalog = await getCatalog();
  const models = catalog.models;

  const comparison = [
    { label: "Starting price", values: models.map((model) => formatPrice(model.basePrice)) },
    { label: "Wash capacity", values: models.map((model) => model.capacity) },
    { label: "Drum", values: models.map((model) => model.drum) },
    { label: "Cycle time", values: models.map((model) => model.cycleTime) },
    { label: "Dimensions", values: models.map((model) => model.dimensions) },
    {
      label: "Steam Iron Pro",
      values: models.map((model) =>
        catalog.options.find((option) => option.slug === "steam-iron")?.includedInModels.includes(model.slug)
          ? "Included"
          : "Optional",
      ),
    },
    {
      label: "SmartFold 2.0",
      values: models.map((model) =>
        catalog.options.find((option) => option.slug === "smart-fold")?.includedInModels.includes(model.slug)
          ? "Included"
          : "Optional",
      ),
    },
    {
      label: "AutoDose",
      values: models.map((model) =>
        catalog.options.find((option) => option.slug === "autodose")?.includedInModels.includes(model.slug)
          ? "Included"
          : "Optional",
      ),
    },
    {
      label: "Wood panels",
      values: models.map((model) =>
        catalog.options.find((option) => option.slug === "oak")?.includedInModels.includes(model.slug)
          ? "Natural oak included"
          : "Optional",
      ),
    },
    { label: "Energy rating", values: models.map(() => "A+++") },
  ];

  return (
    <div>
      <section className="border-b border-line bg-paper">
        <div className="shell py-12 md:py-16">
          <nav className="flex items-center gap-2 text-[11px] text-muted">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span>/</span>
            <span className="text-ink">Models</span>
          </nav>
          <div className="mt-5 grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
            <div>
              <p className="eyebrow text-[9px] text-muted">The collection</p>
              <h1 className="mt-3 font-serif text-[40px] leading-[1.02] md:text-[56px]">
                Choose your AutoLaundry&nbsp;Pro
              </h1>
            </div>
            <p className="text-[13px] leading-relaxed text-muted">
              All three models wash, steam-iron and fold. The difference is capacity, the finish
              palette and how much comes as standard. Every build ships with free white-glove
              delivery and a 30-day trial.
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {models.map((model) => (
            <ModelCard key={model.slug} model={model} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="shell py-12 md:py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-[9px] text-muted">Side by side</p>
              <h2 className="mt-2 font-serif text-[30px] leading-tight md:text-[38px]">
                Compare the details
              </h2>
            </div>
            <Link href="/configure" className="btn-dark self-start md:self-auto">
              Configure yours <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-y border-line">
                  <th className="py-3 pr-4 text-[10px] tracking-[0.14em] text-muted uppercase">
                    Specification
                  </th>
                  {models.map((model) => (
                    <th key={model.slug} className="px-3 py-3">
                      <span className="block font-serif text-[18px] font-normal">{model.name}</span>
                      <span className="mt-0.5 block text-[10px] tracking-[0.12em] text-muted uppercase">
                        {model.series}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-b border-line/70">
                    <th className="py-3 pr-4 text-left text-[12px] font-normal text-muted">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={`${row.label}-${index}`} className="px-3 py-3 text-[12px]">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td />
                  {models.map((model) => (
                    <td key={`cta-${model.slug}`} className="px-3 py-4">
                      <Link
                        href={`/configure?model=${model.slug}`}
                        className="text-[11px] tracking-[0.12em] uppercase underline underline-offset-4 hover:text-clay"
                      >
                        Build this
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="shell py-14">
        <div className="grid gap-8 border border-line bg-paper p-8 md:grid-cols-3 md:p-10">
          {[
            {
              title: "Not sure which size?",
              copy: "Compact fits a 620 mm alcove. Standard is our most-ordered width. Grand is for four or more people.",
            },
            {
              title: "Undecided on finish?",
              copy: "Order up to four lacquer samples, free. We post them in a linen sleeve within two days.",
            },
            {
              title: "Want to see it fold?",
              copy: "Book a 45-minute demo at the New York showroom, or we bring the machine to you.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="font-serif text-[20px] leading-tight">{item.title}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
