import type { Metadata } from "next";
import Link from "next/link";
import { Configurator } from "@/components/configurator";
import { getCatalog } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Configure your AutoLaundry Pro",
  description:
    "Build your AutoLaundry Pro: model, size and footprint, body finish, wood panels and features. Live pricing, free white-glove delivery.",
};

export default async function ConfigurePage({
  searchParams,
}: {
  searchParams: Promise<{ model?: string }>;
}) {
  const [catalog, params] = await Promise.all([getCatalog(), searchParams]);

  return (
    <div>
      <section className="border-b border-line bg-paper">
        <div className="shell py-10 md:py-14">
          <nav className="flex items-center gap-2 text-[11px] text-muted">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span>/</span>
            <span className="text-ink">Configurator</span>
          </nav>
          <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-[9px] text-muted">Build yours</p>
              <h1 className="mt-2 max-w-2xl font-serif text-[38px] leading-[1.04] md:text-[52px]">
                Configure your AutoLaundry&nbsp;Pro
              </h1>
              <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted">
                Six steps. Live pricing. Everything is assembled to order in our workshop, then
                delivered and levelled by our own team.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-sage" /> Free delivery & install
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-sage" /> 30-day at-home trial
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-sage" /> Reserve with no payment
              </span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <Configurator catalog={catalog} initialModel={params.model} />
      </section>

      <section className="border-t border-line bg-paper">
        <div className="shell grid gap-8 py-12 md:grid-cols-3">
          {[
            {
              title: "Assembled to order",
              copy: "Every configuration is built in our New York workshop in 3–5 weeks. You get a build date and photos before dispatch.",
            },
            {
              title: "Delivered by our team",
              copy: "Two-person white-glove delivery, levelling, plumbing and a full walkthrough of the touchscreen — included.",
            },
            {
              title: "Change your mind",
              copy: "Try it for 30 days at home. If it does not earn its footprint, we collect it and refund in full.",
            },
          ].map((item, index) => (
            <div key={item.title} className="border-t border-ink pt-4">
              <p className="eyebrow text-[9px] text-muted">0{index + 1}</p>
              <h3 className="mt-2 text-[14px] font-medium">{item.title}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
