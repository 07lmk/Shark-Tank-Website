export type SpecRow = { label: string; value: string };

export type OptionGroup = {
  slug: string;
  name: string;
  hint: string;
  required: boolean;
  multiple: boolean;
  sortOrder: number;
};

export type CatalogOption = {
  slug: string;
  groupSlug: string;
  name: string;
  description: string;
  priceDelta: number;
  swatch: string | null;
  image: string | null;
  availableModels: string[];
  includedInModels: string[];
  sortOrder: number;
};

export type CatalogModel = {
  slug: string;
  name: string;
  series: string;
  tagline: string;
  description: string;
  basePrice: number;
  image: string;
  badge: string | null;
  capacity: string;
  drum: string;
  cycleTime: string;
  dimensions: string;
  defaultSize: string;
  defaultFinish: string;
  highlights: string[];
  specs: SpecRow[];
  sortOrder: number;
};

export type Catalog = {
  models: CatalogModel[];
  groups: OptionGroup[];
  options: CatalogOption[];
};

export type Selections = {
  size: string;
  finish: string;
  wood: string;
  features: string[];
};

export type QuoteLine = {
  groupSlug: string;
  group: string;
  label: string;
  amount: number;
  note: string | null;
};

export type Quote = {
  lines: QuoteLine[];
  total: number;
  summary: { label: string; value: string }[];
};

export type ConfigurationRecord = {
  id: string;
  modelSlug: string;
  modelName: string;
  image: string;
  unitPrice: number;
  selections: Selections;
  quote: Quote;
  createdAt: string;
};

export type CartItem = {
  configurationId: string;
  modelName: string;
  modelSlug: string;
  image: string;
  finishName: string;
  sizeName: string;
  unitPrice: number;
  quantity: number;
  summary: { label: string; value: string }[];
};

export type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  notes: string;
};

export type OrderItem = Omit<CartItem, "configurationId"> & {
  configurationId: string;
  lineTotal: number;
};

export type OrderRecord = {
  reference: string;
  customer: Customer;
  items: OrderItem[];
  subtotal: number;
  delivery: number;
  total: number;
  status: string;
  createdAt: string;
};
