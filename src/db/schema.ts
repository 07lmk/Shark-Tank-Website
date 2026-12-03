import { boolean, integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import type {
  CatalogOption,
  Customer,
  OrderItem,
  Quote,
  Selections,
  SpecRow,
} from "@/lib/types";

export const productModels = pgTable("product_models", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  series: text("series").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  basePrice: integer("base_price").notNull(),
  image: text("image").notNull(),
  badge: text("badge"),
  capacity: text("capacity").notNull(),
  drum: text("drum").notNull(),
  cycleTime: text("cycle_time").notNull(),
  dimensions: text("dimensions").notNull(),
  defaultSize: text("default_size").notNull(),
  defaultFinish: text("default_finish").notNull(),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  specs: jsonb("specs").$type<SpecRow[]>().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const optionGroups = pgTable("option_groups", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  hint: text("hint").notNull(),
  required: boolean("required").notNull().default(true),
  multiple: boolean("multiple").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const catalogOptions = pgTable("catalog_options", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  groupSlug: text("group_slug").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  priceDelta: integer("price_delta").notNull().default(0),
  swatch: text("swatch"),
  image: text("image"),
  availableModels: jsonb("available_models").$type<string[]>().notNull().default([]),
  includedInModels: jsonb("included_in_models").$type<string[]>().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
});

export type CatalogOptionRow = typeof catalogOptions.$inferSelect;
export type OptionGroupRow = typeof optionGroups.$inferSelect;
export type ProductModelRow = typeof productModels.$inferSelect;
export type CatalogOptionSeed = CatalogOption;

export const configurations = pgTable("configurations", {
  id: text("id").primaryKey(),
  modelSlug: text("model_slug").notNull(),
  modelName: text("model_name").notNull(),
  image: text("image").notNull(),
  unitPrice: integer("unit_price").notNull(),
  selections: jsonb("selections").$type<Selections>().notNull(),
  quote: jsonb("quote").$type<Quote>().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  reference: text("reference").notNull().unique(),
  customer: jsonb("customer").$type<Customer>().notNull(),
  items: jsonb("items").$type<OrderItem[]>().notNull(),
  subtotal: integer("subtotal").notNull(),
  delivery: integer("delivery").notNull().default(0),
  total: integer("total").notNull(),
  status: text("status").notNull().default("reserved"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  city: text("city").notNull().default(""),
  message: text("message").notNull().default(""),
  kind: text("kind").notNull().default("demo"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
