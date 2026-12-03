import { sql } from "drizzle-orm";
import { db } from "@/db";
import { catalogOptions, optionGroups, productModels } from "@/db/schema";
import { CATALOG_MODELS, CATALOG_OPTIONS, OPTION_GROUPS } from "@/lib/catalog-data";

const DDL = [
  `create table if not exists product_models (
    id serial primary key,
    slug text not null unique,
    name text not null,
    series text not null,
    tagline text not null,
    description text not null,
    base_price integer not null,
    image text not null,
    badge text,
    capacity text not null,
    drum text not null,
    cycle_time text not null,
    dimensions text not null,
    default_size text not null,
    default_finish text not null,
    highlights jsonb not null default '[]'::jsonb,
    specs jsonb not null default '[]'::jsonb,
    sort_order integer not null default 0
  )`,
  `create table if not exists option_groups (
    id serial primary key,
    slug text not null unique,
    name text not null,
    hint text not null,
    required boolean not null default true,
    multiple boolean not null default false,
    sort_order integer not null default 0
  )`,
  `create table if not exists catalog_options (
    id serial primary key,
    slug text not null unique,
    group_slug text not null,
    name text not null,
    description text not null,
    price_delta integer not null default 0,
    swatch text,
    image text,
    available_models jsonb not null default '[]'::jsonb,
    included_in_models jsonb not null default '[]'::jsonb,
    sort_order integer not null default 0
  )`,
  `create table if not exists configurations (
    id text primary key,
    model_slug text not null,
    model_name text not null,
    image text not null,
    unit_price integer not null,
    selections jsonb not null,
    quote jsonb not null,
    created_at timestamptz not null default now()
  )`,
  `create table if not exists orders (
    id serial primary key,
    reference text not null unique,
    customer jsonb not null,
    items jsonb not null,
    subtotal integer not null,
    delivery integer not null default 0,
    total integer not null,
    status text not null default 'reserved',
    created_at timestamptz not null default now()
  )`,
  `create table if not exists enquiries (
    id serial primary key,
    name text not null,
    email text not null,
    city text not null default '',
    message text not null default '',
    kind text not null default 'demo',
    created_at timestamptz not null default now()
  )`,
];

async function runSeed(): Promise<void> {
  for (const statement of DDL) {
    await db.execute(sql.raw(statement));
  }

  for (const model of CATALOG_MODELS) {
    await db
      .insert(productModels)
      .values(model)
      .onConflictDoUpdate({
        target: productModels.slug,
        set: {
          name: model.name,
          series: model.series,
          tagline: model.tagline,
          description: model.description,
          basePrice: model.basePrice,
          image: model.image,
          badge: model.badge,
          capacity: model.capacity,
          drum: model.drum,
          cycleTime: model.cycleTime,
          dimensions: model.dimensions,
          defaultSize: model.defaultSize,
          defaultFinish: model.defaultFinish,
          highlights: model.highlights,
          specs: model.specs,
          sortOrder: model.sortOrder,
        },
      });
  }

  for (const group of OPTION_GROUPS) {
    await db
      .insert(optionGroups)
      .values(group)
      .onConflictDoUpdate({
        target: optionGroups.slug,
        set: {
          name: group.name,
          hint: group.hint,
          required: group.required,
          multiple: group.multiple,
          sortOrder: group.sortOrder,
        },
      });
  }

  for (const option of CATALOG_OPTIONS) {
    await db
      .insert(catalogOptions)
      .values(option)
      .onConflictDoUpdate({
        target: catalogOptions.slug,
        set: {
          groupSlug: option.groupSlug,
          name: option.name,
          description: option.description,
          priceDelta: option.priceDelta,
          swatch: option.swatch,
          image: option.image,
          availableModels: option.availableModels,
          includedInModels: option.includedInModels,
          sortOrder: option.sortOrder,
        },
      });
  }
}

let seedPromise: Promise<void> | null = null;

export function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}
