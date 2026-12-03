import { randomUUID } from "node:crypto";
import { asc, desc, eq, inArray } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { catalogOptions, configurations, enquiries, optionGroups, orders, productModels } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { FALLBACK_CATALOG } from "@/lib/catalog-data";
import { computeQuote, normalizeSelections, selectionNames } from "@/lib/pricing";
import type {
  Catalog,
  CatalogModel,
  CatalogOption,
  ConfigurationRecord,
  Customer,
  OptionGroup,
  OrderItem,
  OrderRecord,
  Selections,
} from "@/lib/types";

export const getCatalog = cache(async (): Promise<Catalog> => {
  try {
    await ensureSeeded();
    const [modelRows, groupRows, optionRows] = await Promise.all([
      db.select().from(productModels).orderBy(asc(productModels.sortOrder)),
      db.select().from(optionGroups).orderBy(asc(optionGroups.sortOrder)),
      db.select().from(catalogOptions).orderBy(asc(catalogOptions.sortOrder)),
    ]);

    if (modelRows.length === 0 || optionRows.length === 0) {
      return FALLBACK_CATALOG;
    }

    const models: CatalogModel[] = modelRows.map((row) => ({
      slug: row.slug,
      name: row.name,
      series: row.series,
      tagline: row.tagline,
      description: row.description,
      basePrice: row.basePrice,
      image: row.image,
      badge: row.badge,
      capacity: row.capacity,
      drum: row.drum,
      cycleTime: row.cycleTime,
      dimensions: row.dimensions,
      defaultSize: row.defaultSize,
      defaultFinish: row.defaultFinish,
      highlights: row.highlights ?? [],
      specs: row.specs ?? [],
      sortOrder: row.sortOrder,
    }));

    const groups: OptionGroup[] = groupRows.map((row) => ({
      slug: row.slug,
      name: row.name,
      hint: row.hint,
      required: row.required,
      multiple: row.multiple,
      sortOrder: row.sortOrder,
    }));

    const options: CatalogOption[] = optionRows.map((row) => ({
      slug: row.slug,
      groupSlug: row.groupSlug,
      name: row.name,
      description: row.description,
      priceDelta: row.priceDelta,
      swatch: row.swatch,
      image: row.image,
      availableModels: row.availableModels ?? [],
      includedInModels: row.includedInModels ?? [],
      sortOrder: row.sortOrder,
    }));

    return { models, groups, options };
  } catch (error) {
    console.error("[catalog] falling back to static catalogue", error);
    return FALLBACK_CATALOG;
  }
});

export async function getModel(slug: string): Promise<CatalogModel | undefined> {
  const catalog = await getCatalog();
  return catalog.models.find((model) => model.slug === slug);
}

export async function getModels(): Promise<CatalogModel[]> {
  const catalog = await getCatalog();
  return catalog.models;
}

export async function createConfiguration(
  modelSlug: string,
  incoming: Partial<Selections>,
): Promise<ConfigurationRecord | null> {
  const catalog = await getCatalog();
  const model = catalog.models.find((entry) => entry.slug === modelSlug);
  if (!model) return null;

  const selections = normalizeSelections(model, catalog.groups, catalog.options, incoming);
  const quote = computeQuote(model, catalog.groups, catalog.options, selections);
  const id = `cfg_${randomUUID().replace(/-/g, "").slice(0, 18)}`;

  try {
    await db.insert(configurations).values({
      id,
      modelSlug: model.slug,
      modelName: model.name,
      image: model.image,
      unitPrice: quote.total,
      selections,
      quote,
    });
  } catch (error) {
    console.error("[configurations] could not persist configuration", error);
  }

  return {
    id,
    modelSlug: model.slug,
    modelName: model.name,
    image: model.image,
    unitPrice: quote.total,
    selections,
    quote,
    createdAt: new Date().toISOString(),
  };
}

function makeReference(): string {
  return `ALP-${randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}

export async function createOrder(input: {
  items: { configurationId: string; quantity: number }[];
  customer: Customer;
}): Promise<OrderRecord> {
  const catalog = await getCatalog();
  const ids = input.items.map((item) => item.configurationId);
  const rows = await db.select().from(configurations).where(inArray(configurations.id, ids));

  if (rows.length === 0) {
    throw new Error("EMPTY_ORDER");
  }

  const items: OrderItem[] = [];
  for (const requested of input.items) {
    const row = rows.find((entry) => entry.id === requested.configurationId);
    if (!row) continue;
    const quantity = Math.min(10, Math.max(1, Math.round(requested.quantity)));
    const names = selectionNames(catalog.options, row.selections);
    items.push({
      configurationId: row.id,
      modelName: row.modelName,
      modelSlug: row.modelSlug,
      image: row.image,
      finishName: names.finishName,
      sizeName: names.sizeName,
      unitPrice: row.unitPrice,
      quantity,
      lineTotal: row.unitPrice * quantity,
      summary: row.quote.summary,
    });
  }

  if (items.length === 0) {
    throw new Error("EMPTY_ORDER");
  }

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const order: OrderRecord = {
    reference: makeReference(),
    customer: input.customer,
    items,
    subtotal,
    delivery: 0,
    total: subtotal,
    status: "reserved",
    createdAt: new Date().toISOString(),
  };

  await db.insert(orders).values({
    reference: order.reference,
    customer: order.customer,
    items: order.items,
    subtotal: order.subtotal,
    delivery: order.delivery,
    total: order.total,
    status: order.status,
  });

  return order;
}

export async function getOrderByReference(reference: string): Promise<OrderRecord | null> {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(orders)
      .where(eq(orders.reference, reference))
      .orderBy(desc(orders.createdAt))
      .limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      reference: row.reference,
      customer: row.customer,
      items: row.items,
      subtotal: row.subtotal,
      delivery: row.delivery,
      total: row.total,
      status: row.status,
      createdAt: row.createdAt.toISOString(),
    };
  } catch (error) {
    console.error("[orders] lookup failed", error);
    return null;
  }
}

export async function createEnquiry(input: {
  name: string;
  email: string;
  city?: string;
  message?: string;
  kind?: string;
}): Promise<boolean> {
  try {
    await ensureSeeded();
    await db.insert(enquiries).values({
      name: input.name,
      email: input.email,
      city: input.city ?? "",
      message: input.message ?? "",
      kind: input.kind ?? "demo",
    });
    return true;
  } catch (error) {
    console.error("[enquiries] insert failed", error);
    return false;
  }
}
