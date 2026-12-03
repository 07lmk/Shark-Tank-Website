import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DemoForm } from "@/components/demo-form";
import { ArrowRight, Check } from "@/components/icons";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "AutoLaundry Labs is building the appliance that washes, steam-irons and folds. Read the story behind AutoLaundry Pro and what we are pitching.",
};

const stats = [
  { value: "5.2 hrs", label: "lost to laundry every week", note: "Average across our 40-home pilot" },
  { value: "3", label: "machines replaced by one", note: "Washer, dryer and ironing setup" },
  { value: "43 L", label: "water per wash", note: "A+++ rated, no separate dryer cycle" },
];

const timeline = [
  {
    year: "2022",
    title: "A broken Sunday",
    copy: "Mara and Theo measured their own laundry routine for eight weeks. Five hours a week, three machines, one hallway blocked by drying racks.",
  },
  {
    year: "2024",
    title: "First folding prototype",
    copy: "A vision-guided arm folded a shirt in 71 seconds. It took another 14 months to get that under 20 seconds per garment.",
  },
  {
    year: "2025",
    title: "40-home pilot",
    copy: "Pilot households ran 1,100 cycles. The steam chamber and the fold drawer were the two features they refused to give up.",
  },
  {
    year: "2026",
    title: "Open for reservations",
    copy: "Three models, assembled to order in our New York workshop, delivered and installed by our own team.",
  },
];

export default function StoryPage() {
  return (
    <div>
      <section className="border-b border-line bg-paper">
        <div className="shell grid gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center md:py-20">
          <div>
            <p className="eyebrow text-[9px] text-muted">Our story</p>
            <h1 className="mt-3 font-serif text-[40px] leading-[1.02] md:text-[58px]">
              We are giving back the Sunday.
            </h1>
            <p className="mt-5 max-w-lg text-[13.5px] leading-relaxed text-muted">
              AutoLaundry Labs was founded in 2022 on a simple observation: the appliances in the
              laundry room have not changed shape in fifty years, but the way we live has. We build
              one machine that finishes the whole job.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/configure" className="btn-dark">
                Configure yours <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/technology" className="btn-light">
                See the engineering
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-line bg-mist">
            <Image
              src="/images/lifestyle-room.jpg"
              alt="AutoLaundry Pro at home"
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 620px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="shell py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="border-t border-ink pt-4">
              <p className="font-serif text-[42px] leading-none">{stat.value}</p>
              <p className="mt-2 text-[12.5px] font-medium">{stat.label}</p>
              <p className="mt-1 text-[11px] text-muted">{stat.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-[9px] text-muted">The problem</p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight md:text-[38px]">
              A chore split across three boxes.
            </h2>
          </div>
          <div className="text-[13px] leading-relaxed text-muted">
            <p>
              Washing is not the hard part. The hard part is the handoff: wet clothes into the dryer,
              dry clothes onto a rack, then an hour with an iron and a folding table. Every handoff
              costs time, floor space and attention.
            </p>
            <p className="mt-4">
              AutoLaundry Pro removes the handoffs. Load it once and the machine sequences wash,
              steam iron and fold into a single cycle that ends with a drawer of finished laundry.
              One footprint instead of three, and no drying rack in the hallway.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {[
                "No wet-to-dry transfer",
                "No ironing board",
                "No drying rack",
                "No second appliance to buy or service",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[12px] text-ink/80">
                  <Check className="h-3.5 w-3.5 text-clay" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="shell py-14 md:py-20">
          <p className="eyebrow text-[9px] text-muted">How we got here</p>
          <h2 className="mt-2 font-serif text-[30px] leading-tight md:text-[38px]">
            Four years, four milestones.
          </h2>
          <div className="mt-8 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
            {timeline.map((entry) => (
              <div key={entry.year} className="bg-paper p-5">
                <p className="font-mono text-[12px] tracking-[0.08em] text-clay">{entry.year}</p>
                <h3 className="mt-4 text-[13.5px] font-medium">{entry.title}</h3>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">{entry.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night text-bone">
        <div className="shell grid gap-10 py-14 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-[9px] text-bone/50">The pitch</p>
            <h2 className="mt-2 font-serif text-[32px] leading-tight md:text-[42px]">
              One product, three price points, a clear upgrade path.
            </h2>
            <blockquote className="mt-6 border-l border-bone/25 pl-4 font-serif text-[19px] leading-[1.5] text-bone/80">
              &ldquo;We are not asking households to spend more on laundry. We are asking them to
              replace three purchases with one, and buy back their Sunday.&rdquo;
              <footer className="mt-3 font-sans text-[10px] tracking-[0.16em] text-bone/45 uppercase not-italic">
                Mara Ellison · Co-founder & CEO
              </footer>
            </blockquote>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Assembled to order",
                copy: "Build slots rather than inventory. 3–5 week lead time, configuration locked at order.",
              },
              {
                title: "Attach revenue built in",
                copy: "CarePlus service, PureAir filters and wood panel upgrades create repeat revenue after the sale.",
              },
              {
                title: "Premium entry point",
                copy: "Pro Core at $2,499 opens the category; Pro Atelier at $4,199 carries the margin.",
              },
              {
                title: "Defensible mechanics",
                copy: "Folding vision, steam sequencing and the output drawer are patented and hard to copy cheaply.",
              },
            ].map((card) => (
              <div key={card.title} className="border border-bone/15 p-5">
                <h3 className="text-[13px] font-medium">{card.title}</h3>
                <p className="mt-2 text-[11.5px] leading-relaxed text-bone/60">{card.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow text-[9px] text-muted">Come and see it</p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight md:text-[38px]">
              We&apos;d rather show you than tell you.
            </h2>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
              Book a demo at our New York showroom, or we will bring a machine to your home. Bring
              the shirt you never iron.
            </p>
            <div className="mt-6 space-y-2 text-[12px] text-muted">
              <p>AutoLaundry Labs · 42 Foundry Street, Brooklyn, NY</p>
              <p>hello@autolaundry.co · +1 (800) 555-0142</p>
            </div>
          </div>
          <DemoForm />
        </div>
      </section>
    </div>
  );
}
