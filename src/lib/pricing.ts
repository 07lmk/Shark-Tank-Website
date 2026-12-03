import type {
  CatalogModel,
  CatalogOption,
  OptionGroup,
  Quote,
  QuoteLine,
  Selections,
} from "@/lib/types";

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(cents / 100));
}

export function optionsForGroup(
  options: CatalogOption[],
  groupSlug: string,
  modelSlug?: string,
): CatalogOption[] {
  return options
    .filter((option) => option.groupSlug === groupSlug)
    .filter(
      (option) =>
        !modelSlug ||
        option.availableModels.length === 0 ||
        option.availableModels.includes(modelSlug),
    )
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function findOption(
  options: CatalogOption[],
  groupSlug: string,
  slug: string,
): CatalogOption | undefined {
  return options.find((option) => option.groupSlug === groupSlug && option.slug === slug);
}

export function isIncluded(option: CatalogOption, modelSlug: string): boolean {
  return option.includedInModels.includes(modelSlug);
}

export function optionPrice(option: CatalogOption, modelSlug: string): number {
  return isIncluded(option, modelSlug) ? 0 : option.priceDelta;
}

export function defaultSelection(
  options: CatalogOption[],
  groupSlug: string,
  modelSlug: string,
): string | null {
  const available = optionsForGroup(options, groupSlug, modelSlug);
  const included = available.find((option) => isIncluded(option, modelSlug));
  return (included ?? available[0])?.slug ?? null;
}

export function normalizeSelections(
  model: CatalogModel,
  groups: OptionGroup[],
  options: CatalogOption[],
  incoming?: Partial<Selections>,
): Selections {
  const pick = (groupSlug: string, candidate: string | undefined, fallback: string) => {
    const available = optionsForGroup(options, groupSlug, model.slug);
    if (candidate && available.some((option) => option.slug === candidate)) return candidate;
    if (available.some((option) => option.slug === fallback)) return fallback;
    return available[0]?.slug ?? fallback;
  };

  const featureGroup = groups.find((group) => group.multiple);
  const featureSlugs = optionsForGroup(options, featureGroup?.slug ?? "features", model.slug).map(
    (option) => option.slug,
  );
  const requestedFeatures = (incoming?.features ?? []).filter((slug) =>
    featureSlugs.includes(slug),
  );
  const standardFeatures = featureSlugs.filter((slug) => {
    const option = findOption(options, featureGroup?.slug ?? "features", slug);
    return option ? isIncluded(option, model.slug) : false;
  });

  return {
    size: pick("size", incoming?.size, model.defaultSize),
    finish: pick("finish", incoming?.finish, model.defaultFinish),
    wood: pick(
      "wood",
      incoming?.wood,
      defaultSelection(options, "wood", model.slug) ?? "none",
    ),
    features: Array.from(new Set([...standardFeatures, ...requestedFeatures])),
  };
}

export function computeQuote(
  model: CatalogModel,
  groups: OptionGroup[],
  options: CatalogOption[],
  selections: Selections,
): Quote {
  const lines: QuoteLine[] = [
    {
      groupSlug: "model",
      group: "Model",
      label: model.name,
      amount: model.basePrice,
      note: `${model.series} series`,
    },
  ];

  const orderedGroups = [...groups].sort((a, b) => a.sortOrder - b.sortOrder);
  const summary: { label: string; value: string }[] = [{ label: "Model", value: model.name }];

  for (const group of orderedGroups) {
    if (group.multiple) {
      const chosen = optionsForGroup(options, group.slug, model.slug).filter((option) =>
        selections.features.includes(option.slug),
      );
      for (const option of chosen) {
        lines.push({
          groupSlug: group.slug,
          group: group.name,
          label: option.name,
          amount: optionPrice(option, model.slug),
          note: isIncluded(option, model.slug) ? "Included" : null,
        });
      }
      summary.push({
        label: "Features",
        value:
          chosen
            .filter((option) => !isIncluded(option, model.slug))
            .map((option) => option.name)
            .join(", ") || "Standard specification",
      });
      continue;
    }

    const selectedSlug = selections[group.slug as "size" | "finish" | "wood"];
    const option =
      findOption(options, group.slug, selectedSlug) ??
      optionsForGroup(options, group.slug, model.slug)[0];

    if (!option) continue;

    lines.push({
      groupSlug: group.slug,
      group: group.name,
      label: option.name,
      amount: optionPrice(option, model.slug),
      note: isIncluded(option, model.slug) ? "Included" : null,
    });
    summary.push({ label: group.name, value: option.name });
  }

  return {
    lines,
    total: lines.reduce((sum, line) => sum + line.amount, 0),
    summary,
  };
}

export function selectionNames(
  options: CatalogOption[],
  selections: Selections,
): { finishName: string; sizeName: string } {
  return {
    finishName: findOption(options, "finish", selections.finish)?.name ?? selections.finish,
    sizeName: findOption(options, "size", selections.size)?.name ?? selections.size,
  };
}

export function widthForSize(sizeSlug: string): string {
  switch (sizeSlug) {
    case "compact":
      return "600";
    case "grand":
      return "700";
    default:
      return "650";
  }
}
