"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { ArrowRight, Check, Plus, Shield, Truck } from "@/components/icons";
import {
  computeQuote,
  findOption,
  formatPrice,
  isIncluded,
  normalizeSelections,
  optionPrice,
  optionsForGroup,
  selectionNames,
  widthForSize,
} from "@/lib/pricing";
import type { Catalog, CatalogModel, Selections } from "@/lib/types";

type Props = {
  catalog: Catalog;
  initialModel?: string;
};

type AddState = "idle" | "saving" | "added" | "error";

export function Configurator({ catalog, initialModel }: Props) {
  const { add } = useCart();
  const { models, groups, options } = catalog;

  const startModel =
    models.find((model) => model.slug === initialModel) ?? models[0] ?? catalog.models[0];

  const [modelSlug, setModelSlug] = useState(startModel?.slug ?? "");
  const [selections, setSelections] = useState<Selections>(() =>
    startModel
      ? normalizeSelections(startModel, groups, options)
      : { size: "", finish: "", wood: "", features: [] },
  );
  const [step, setStep] = useState(0);
  const [addState, setAddState] = useState<AddState>("idle");
  const [error, setError] = useState<string | null>(null);

  const model: CatalogModel | undefined =
    models.find((entry) => entry.slug === modelSlug) ?? models[0];
  const featureGroup = groups.find((group) => group.multiple);

  const steps = useMemo(
    () => [
      { key: "model", label: "Model", caption: "Choose your series" },
      ...groups
        .slice()
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((group) => ({ key: group.slug, label: group.name, caption: group.hint })),
      { key: "review", label: "Summary", caption: "Review and reserve" },
    ],
    [groups],
  );

  const quote = useMemo(
    () => (model ? computeQuote(model, groups, options, selections) : null),
    [model, groups, options, selections],
  );

  if (!model || !quote) {
    return <p className="py-20 text-center text-muted">The catalogue is temporarily unavailable.</p>;
  }

  const finishOption = findOption(options, "finish", selections.finish);
  const previewImage = finishOption?.image ?? model.image;
  const names = selectionNames(options, selections);
  const woodOption = findOption(options, "wood", selections.wood);
  const width = widthForSize(selections.size);
  const availableFeatures = optionsForGroup(options, featureGroup?.slug ?? "features", model.slug);

  const resetAdd = () => {
    setAddState("idle");
    setError(null);
  };

  const selectModel = (next: CatalogModel) => {
    setModelSlug(next.slug);
    setSelections((current) =>
      normalizeSelections(next, groups, options, {
        finish: current.finish,
        features: current.features,
      }),
    );
    resetAdd();
  };

  const updateSelection = (patch: Partial<Selections>) => {
    setSelections((current) => ({ ...current, ...patch }));
    resetAdd();
  };

  const toggleFeature = (slug: string) => {
    const option = findOption(options, featureGroup?.slug ?? "features", slug);
    if (!option || isIncluded(option, model.slug)) return;
    setSelections((current) => ({
      ...current,
      features: current.features.includes(slug)
        ? current.features.filter((entry) => entry !== slug)
        : [...current.features, slug],
    }));
    resetAdd();
  };

  const resetAll = () => {
    const first = models[0];
    if (!first) return;
    setModelSlug(first.slug);
    setSelections(normalizeSelections(first, groups, options));
    setStep(0);
    resetAdd();
  };

  const addToCart = async () => {
    setAddState("saving");
    setError(null);
    try {
      const response = await fetch("/api/configurations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modelSlug: model.slug, selections }),
      });
      const data = (await response.json()) as {
        configuration?: {
          id: string;
          unitPrice: number;
          quote: { summary: { label: string; value: string }[] };
        };
        error?: string;
      };

      if (!response.ok || !data.configuration) {
        throw new Error(data.error ?? "Could not save your configuration.");
      }

      add({
        configurationId: data.configuration.id,
        modelName: model.name,
        modelSlug: model.slug,
        image: previewImage,
        finishName: names.finishName,
        sizeName: names.sizeName,
        unitPrice: data.configuration.unitPrice,
        quantity: 1,
        summary: data.configuration.quote.summary,
      });
      setAddState("added");
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : "Could not save your configuration.",
      );
      setAddState("error");
    }
  }

  const isLast = step === steps.length - 1;
  const activeKey = steps[step]?.key ?? "model";

  return (
    <div>
      {/* Steps */}
      <div className="border-y border-line bg-paper/60">
        <div className="no-scrollbar flex overflow-x-auto">
          {steps.map((entry, index) => {
            const done = index < step;
            const active = index === step;
            return (
              <button
                key={entry.key}
                type="button"
                onClick={() => setStep(index)}
                className={`group relative flex min-w-[168px] flex-1 flex-col gap-1 border-r border-line/70 px-5 py-4 text-left transition-colors last:border-r-0 ${
                  active ? "bg-bone" : "hover:bg-bone/60"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                      done
                        ? "border-ink bg-ink text-paper"
                        : active
                          ? "border-ink text-ink"
                          : "border-line text-muted"
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" /> : index + 1}
                  </span>
                  <span
                    className={`eyebrow text-[9px] ${active ? "text-ink" : "text-muted"}`}
                  >
                    {entry.label}
                  </span>
                </span>
                <span className="hidden truncate text-[11px] text-muted sm:block">
                  {entry.caption}
                </span>
                <span
                  className={`absolute inset-x-0 bottom-0 h-px bg-ink transition-transform ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="shell grid gap-10 pt-8 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-14 lg:pt-10">
        <div className="min-w-0">
          {/* MODEL */}
          {activeKey === "model" ? (
            <section>
              <StepHeading
                index={1}
                title="Choose your model"
                copy="Three builds share the same touchscreen, steam chamber and folding engine. You are choosing capacity and trim."
              />
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {models.map((entry) => {
                  const selected = entry.slug === model.slug;
                  return (
                    <button
                      key={entry.slug}
                      type="button"
                      onClick={() => selectModel(entry)}
                      aria-pressed={selected}
                      className={`group flex flex-col border text-left transition-all ${
                        selected
                          ? "border-ink bg-paper shadow-[0_1px_0_0_#17170f]"
                          : "border-line bg-paper/60 hover:border-ink/40"
                      }`}
                    >
                      <div className="relative aspect-[5/4] w-full overflow-hidden bg-mist">
                        <Image
                          src={entry.image}
                          alt={entry.name}
                          fill
                          sizes="(max-width: 640px) 90vw, 320px"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        {entry.badge ? (
                          <span className="absolute top-3 left-3 bg-ink px-2 py-1 text-[9px] tracking-[0.16em] text-bone uppercase">
                            {entry.badge}
                          </span>
                        ) : null}
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="eyebrow text-[9px] text-muted">{entry.series}</p>
                            <h3 className="mt-1 text-[15px] font-medium">{entry.name}</h3>
                          </div>
                          <span
                            className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              selected ? "border-ink bg-ink" : "border-line"
                            }`}
                          >
                            {selected ? <Check className="h-2.5 w-2.5 text-paper" /> : null}
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 text-[12px] leading-[1.5] text-muted">
                          {entry.tagline}
                        </p>
                        <div className="mt-3 flex items-baseline justify-between border-t border-line/70 pt-3">
                          <span className="text-[11px] text-muted">{entry.capacity}</span>
                          <span className="font-serif text-[17px]">
                            {formatPrice(entry.basePrice)}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-5 text-[12px] leading-relaxed text-muted">
                Prices shown are starting prices before finish, wood and optional services.
                Complimentary white-glove delivery and levelling on every model.
              </p>
            </section>
          ) : null}

          {/* SIZE */}
          {activeKey === "size" ? (
            <section>
              <StepHeading
                index={2}
                title="Size & footprint"
                copy={groups.find((group) => group.slug === "size")?.hint ?? ""}
              />
              <div className="mt-6 space-y-3">
                {optionsForGroup(options, "size", model.slug).map((option) => {
                  const selected = selections.size === option.slug;
                  const included = isIncluded(option, model.slug);
                  const widthMm = widthForSize(option.slug);
                  return (
                    <button
                      key={option.slug}
                      type="button"
                      onClick={() => updateSelection({ size: option.slug })}
                      aria-pressed={selected}
                      className={`flex w-full items-center gap-5 border p-4 text-left transition-colors ${
                        selected
                          ? "border-ink bg-paper"
                          : "border-line bg-paper/50 hover:border-ink/40"
                      }`}
                    >
                      <span className="relative flex h-16 w-16 shrink-0 items-center justify-center border border-line bg-bone">
                        <span
                          className="block h-11 border border-ink/60 bg-mist"
                          style={{ width: `${(Number(widthMm) / 700) * 46}px` }}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-[14px] font-medium">{option.name}</span>
                          <span className="text-[12px] text-muted">{widthMm} mm wide</span>
                        </span>
                        <span className="mt-1 block text-[12px] text-muted">
                          {option.description}
                        </span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block text-[12px]">
                          {included ? "Included" : `+ ${formatPrice(option.priceDelta)}`}
                        </span>
                        {selected ? (
                          <span className="mt-1 flex items-center justify-end gap-1 text-[10px] tracking-[0.14em] text-clay uppercase">
                            <Check className="h-3 w-3" /> Selected
                          </span>
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 border border-line bg-paper/60 p-4 text-[12px] leading-relaxed text-muted">
                Dimensions stay consistent at 650 mm deep and 850 mm high, so any model slots into
                the same alcove. Grand adds 50 mm of width for its 10 kg drum.
              </div>
            </section>
          ) : null}

          {/* FINISH */}
          {activeKey === "finish" ? (
            <section>
              <StepHeading
                index={3}
                title="Body finish"
                copy={groups.find((group) => group.slug === "finish")?.hint ?? ""}
              />
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {optionsForGroup(options, "finish").map((option) => {
                  const selected = selections.finish === option.slug;
                  const included = isIncluded(option, model.slug);
                  return (
                    <button
                      key={option.slug}
                      type="button"
                      onClick={() => updateSelection({ finish: option.slug })}
                      aria-pressed={selected}
                      className={`flex items-center gap-4 border p-3.5 text-left transition-colors ${
                        selected
                          ? "border-ink bg-paper"
                          : "border-line bg-paper/50 hover:border-ink/40"
                      }`}
                    >
                      <span
                        className={`relative h-11 w-11 shrink-0 rounded-full border ${
                          selected ? "ring-1 ring-ink ring-offset-2 ring-offset-paper" : ""
                        }`}
                        style={{ backgroundColor: option.swatch ?? "#d9d4c8" }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14px] font-medium">{option.name}</span>
                        <span className="mt-0.5 block truncate text-[11.5px] text-muted">
                          {included ? "Included with this model" : option.description}
                        </span>
                      </span>
                      <span className="shrink-0 text-[12px]">
                        {included ? "—" : `+ ${formatPrice(option.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden border border-line bg-mist">
                  <Image
                    src="/images/detail-panel.jpg"
                    alt="Touchscreen detail"
                    fill
                    sizes="(max-width: 640px) 90vw, 320px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2 left-2 bg-paper/90 px-2 py-1 text-[10px] tracking-[0.12em] uppercase">
                    Touchscreen
                  </span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden border border-line bg-mist">
                  <Image
                    src="/images/detail-wood.jpg"
                    alt="Wood panel detail"
                    fill
                    sizes="(max-width: 640px) 90vw, 320px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2 left-2 bg-paper/90 px-2 py-1 text-[10px] tracking-[0.12em] uppercase">
                    Panel detail
                  </span>
                </div>
              </div>
            </section>
          ) : null}

          {/* WOOD */}
          {activeKey === "wood" ? (
            <section>
              <StepHeading
                index={4}
                title="Wood panels"
                copy={groups.find((group) => group.slug === "wood")?.hint ?? ""}
              />
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {optionsForGroup(options, "wood").map((option) => {
                  const selected = selections.wood === option.slug;
                  const included = isIncluded(option, model.slug);
                  return (
                    <button
                      key={option.slug}
                      type="button"
                      onClick={() => updateSelection({ wood: option.slug })}
                      aria-pressed={selected}
                      className={`border text-left transition-colors ${
                        selected
                          ? "border-ink bg-paper"
                          : "border-line bg-paper/50 hover:border-ink/40"
                      }`}
                    >
                      <span
                        className="flex h-24 w-full items-end justify-between p-3"
                        style={{
                          background: option.swatch
                            ? `linear-gradient(115deg, ${option.swatch} 0%, ${option.swatch} 55%, rgba(23,23,15,0.35) 100%)`
                            : "repeating-linear-gradient(135deg, #f4f1ea, #f4f1ea 8px, #eae6dd 8px, #eae6dd 9px)",
                        }}
                      >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-paper">
                          {selected ? <Check className="h-3 w-3" /> : null}
                        </span>
                        <span className="bg-paper/85 px-1.5 py-0.5 text-[9px] tracking-[0.14em] uppercase">
                          {included ? "Included" : formatPrice(option.priceDelta)}
                        </span>
                      </span>
                      <span className="block border-t border-line p-3.5">
                        <span className="block text-[14px] font-medium">{option.name}</span>
                        <span className="mt-1 block text-[11.5px] leading-snug text-muted">
                          {option.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 border border-line bg-paper/60 p-4 text-[12px] leading-relaxed text-muted">
                Panels are cut from a single board per order so the grain matches across the sides
                and lid. Sealed twice for steam and humidity.
              </div>
            </section>
          ) : null}

          {/* FEATURES */}
          {activeKey === "features" ? (
            <section>
              <StepHeading
                index={5}
                title="Features & services"
                copy={groups.find((group) => group.slug === "features")?.hint ?? ""}
              />
              <div className="mt-6 divide-y divide-line border border-line bg-paper/60">
                {availableFeatures.map((option) => {
                  const included = isIncluded(option, model.slug);
                  const checked = included || selections.features.includes(option.slug);
                  return (
                    <button
                      key={option.slug}
                      type="button"
                      onClick={() => toggleFeature(option.slug)}
                      disabled={included}
                      aria-pressed={checked}
                      className={`flex w-full items-start gap-4 px-4 py-4 text-left transition-colors ${
                        included ? "cursor-default" : "hover:bg-bone"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                          checked ? "border-ink bg-ink text-paper" : "border-ink/25 bg-paper"
                        }`}
                      >
                        {checked ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3 opacity-40" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-[14px] font-medium">{option.name}</span>
                          {included ? (
                            <span className="bg-mist px-1.5 py-0.5 text-[9px] tracking-[0.14em] text-ink uppercase">
                              Included
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-1 block text-[12px] leading-snug text-muted">
                          {option.description}
                        </span>
                      </span>
                      <span className="shrink-0 text-[12px]">
                        {included ? "—" : `+ ${formatPrice(option.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 flex items-center gap-2 text-[11.5px] text-muted">
                <Shield className="h-4 w-4" /> Every build includes a 2-year warranty and a 30-day
                at-home trial.
              </p>
            </section>
          ) : null}

          {/* REVIEW */}
          {activeKey === "review" ? (
            <section>
              <StepHeading
                index={6}
                title="Your AutoLaundry Pro"
                copy="One last look. You can still edit any step before reserving."
              />
              <div className="mt-6 border border-line bg-paper">
                <div className="grid gap-5 p-5 sm:grid-cols-[160px_1fr]">
                  <div className="relative aspect-square overflow-hidden border border-line bg-mist">
                    <Image
                      src={previewImage}
                      alt={`${model.name} in ${names.finishName}`}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="eyebrow text-[9px] text-muted">{model.series} series</p>
                    <h3 className="mt-1 font-serif text-[26px] leading-none">{model.name}</h3>
                    <p className="mt-2 text-[12.5px] text-muted">{model.tagline}</p>
                    <dl className="mt-4 grid gap-x-6 gap-y-2 text-[12px] sm:grid-cols-2">
                      {quote.summary.map((row) => (
                        <div key={row.label} className="flex flex-col">
                          <dt className="text-[10px] tracking-[0.14em] text-muted uppercase">
                            {row.label}
                          </dt>
                          <dd className="mt-0.5">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
                <div className="border-t border-line">
                  {quote.lines.map((line, index) => (
                    <div
                      key={`${line.label}-${index}`}
                      className="flex items-baseline justify-between gap-4 border-b border-line/60 px-5 py-2.5 text-[12.5px] last:border-b-0"
                    >
                      <span>
                        {line.label}
                        {line.note ? (
                          <span className="ml-2 text-[10px] tracking-[0.1em] text-muted uppercase">
                            {line.note}
                          </span>
                        ) : null}
                      </span>
                      <span className="tabular-nums text-muted">
                        {line.amount === 0 ? "—" : formatPrice(line.amount)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-line px-5 py-4">
                  <span className="eyebrow text-[10px]">Total, delivered</span>
                  <span className="font-serif text-[24px]">{formatPrice(quote.total)}</span>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: Truck, title: "White-glove", copy: "Delivery and install" },
                  { icon: Shield, title: "30-day trial", copy: "Return it, we collect" },
                  { icon: Check, title: "Reserve free", copy: "Pay on delivery" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-2.5 border border-line p-3">
                    <item.icon className="mt-0.5 h-4 w-4 text-clay" />
                    <span>
                      <span className="block text-[12px] font-medium">{item.title}</span>
                      <span className="block text-[11px] text-muted">{item.copy}</span>
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <button
              type="button"
              onClick={resetAll}
              className="text-[11px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-ink"
            >
              Start over
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0}
                className="text-[11px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-ink disabled:opacity-30"
              >
                Back
              </button>
              {!isLast ? (
                <button
                  type="button"
                  onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))}
                  className="btn-light"
                >
                  Next step <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* SUMMARY */}
        <aside className="lg:sticky lg:top-[124px] lg:self-start">
          <div className="border border-line bg-paper">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-mist to-bone">
              <Image
                key={previewImage}
                src={previewImage}
                alt={`${model.name} in ${names.finishName}`}
                fill
                sizes="(max-width: 1024px) 92vw, 420px"
                priority
                className="object-cover"
              />
              <div className="absolute top-3 left-3 flex flex-col gap-1">
                <span className="bg-paper/90 px-2 py-1 text-[9px] tracking-[0.16em] uppercase backdrop-blur">
                  {model.series} · {model.capacity}
                </span>
              </div>
              <div className="absolute top-3 right-3 bg-ink/85 px-2 py-1 text-[9px] tracking-[0.16em] text-bone uppercase backdrop-blur">
                {names.finishName}
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/55 to-transparent p-3 text-paper">
                <span className="text-[10px] tracking-[0.14em] uppercase">
                  W {width} · D 650 · H 850 mm
                </span>
                <span className="text-[10px] tracking-[0.14em] uppercase">{model.cycleTime}</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3">
              <span className="eyebrow text-[9px] text-muted">Finish</span>
              <div className="flex items-center gap-2">
                {optionsForGroup(options, "finish").map((option) => (
                  <button
                    key={option.slug}
                    type="button"
                    aria-label={`Finish: ${option.name}`}
                    aria-pressed={selections.finish === option.slug}
                    title={option.name}
                    onClick={() => updateSelection({ finish: option.slug })}
                    className={`h-5 w-5 rounded-full border transition-transform hover:scale-110 ${
                      selections.finish === option.slug
                        ? "border-transparent ring-1 ring-ink ring-offset-2 ring-offset-paper"
                        : "border-ink/15"
                    }`}
                    style={{ backgroundColor: option.swatch ?? "#ddd8cc" }}
                  />
                ))}
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow text-[9px] text-muted">{model.series} series</p>
                  <h2 className="mt-1 font-serif text-[25px] leading-none">{model.name}</h2>
                </div>
                <div className="text-right">
                  <p className="eyebrow text-[9px] text-muted">Total</p>
                  <p className="font-serif text-[25px] leading-none tabular-nums">
                    {formatPrice(quote.total)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {[
                  names.sizeName,
                  names.finishName,
                  woodOption ? woodOption.name : null,
                  `${selections.features.length} features`,
                ]
                  .filter(Boolean)
                  .map((chip) => (
                    <span
                      key={chip}
                      className="border border-line bg-bone px-2 py-1 text-[10px] tracking-[0.04em] text-muted"
                    >
                      {chip}
                    </span>
                  ))}
              </div>

              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  onClick={addToCart}
                  disabled={addState === "saving"}
                  className="btn-dark w-full"
                >
                  {addState === "saving"
                    ? "Reserving…"
                    : isLast
                      ? `Add to cart · ${formatPrice(quote.total)}`
                      : "Add to cart"}
                </button>
                {!isLast ? (
                  <button
                    type="button"
                    onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))}
                    className="btn-light w-full"
                  >
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <Link href="/cart" className="btn-light w-full">
                    View cart
                  </Link>
                )}
              </div>

              {addState === "added" ? (
                <div className="mt-3 border border-sage/50 bg-sage/10 p-3 text-[11.5px] leading-snug">
                  <p className="flex items-center gap-1.5 font-medium">
                    <Check className="h-3.5 w-3.5" /> Added to your cart
                  </p>
                  <p className="mt-1 text-muted">
                    Your spec is saved.{" "}
                    <Link href="/cart" className="underline underline-offset-2">
                      Review cart
                    </Link>{" "}
                    or{" "}
                    <Link href="/checkout" className="underline underline-offset-2">
                      reserve now
                    </Link>
                    .
                  </p>
                </div>
              ) : null}
              {addState === "error" ? (
                <p className="mt-3 border border-clay/40 bg-clay/5 p-3 text-[11.5px] text-clay">
                  {error ?? "Something went wrong. Please try again."}
                </p>
              ) : null}

              <p className="mt-3 text-center text-[10.5px] leading-relaxed text-muted">
                Free reservation — no payment today. Delivery in 3–5 weeks.
              </p>

              <details className="group mt-4 border-t border-line pt-3">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] tracking-[0.14em] text-muted uppercase">
                  <span>Price breakdown</span>
                  <span className="text-[13px] leading-none group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <div className="mt-3 space-y-1.5">
                  {quote.lines.map((line, index) => (
                    <div
                      key={`${line.label}-side-${index}`}
                      className="flex items-baseline justify-between gap-3 text-[11px]"
                    >
                      <span className="truncate text-muted">
                        {line.label}
                        {line.note ? (
                          <span className="ml-1.5 text-[9px] tracking-[0.1em] text-clay uppercase">
                            {line.note}
                          </span>
                        ) : null}
                      </span>
                      <span className="tabular-nums">
                        {line.amount === 0 ? "—" : formatPrice(line.amount)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between border-t border-line pt-2 text-[11px] text-muted">
                    <span>Delivery & install</span>
                    <span className="text-ink">Complimentary</span>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </aside>
      </div>

      <div className="sticky bottom-0 z-40 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[9px] tracking-[0.14em] text-muted uppercase">
              {model.name} · {names.finishName}
            </p>
            <p className="font-serif text-[21px] leading-none tabular-nums">
              {formatPrice(quote.total)}
            </p>
          </div>
          <button
            type="button"
            onClick={addToCart}
            disabled={addState === "saving"}
            className="btn-dark max-w-[240px] flex-1 !py-3"
          >
            {addState === "saving" ? "Reserving…" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

function StepHeading({
  index,
  title,
  copy,
}: {
  index: number;
  title: string;
  copy: string;
}) {
  return (
    <div>
      <p className="eyebrow text-[9px] text-muted">Step {String(index).padStart(2, "0")}</p>
      <h2 className="mt-2 font-serif text-[30px] leading-[1.1] md:text-[34px]">{title}</h2>
      <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted">{copy}</p>
    </div>
  );
}
