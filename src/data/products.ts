// Static catalog data — only structural fields (id/category/specs) live here.
// All display copy (name, description, category labels, spec labels) lives
// in messages/*.json under the `catalog` namespace, keyed by product id, so
// the catalog stays fully translatable without touching this file. Spec
// *values* (dimensions, units) are locale-agnostic and stored here directly.
export const PRODUCT_CATEGORIES = ["all", "films", "bags", "stretch"] as const;
export type ProductCategoryId = (typeof PRODUCT_CATEGORIES)[number];

export const SPEC_KEYS = [
  "width",
  "thickness",
  "flexoPrinting",
  "length",
  "recycle",
  "gusset",
  "microPerforated",
  "colorAdditives",
  "flexibility",
] as const;
export type SpecKey = (typeof SPEC_KEYS)[number];

export interface ProductSpec {
  key: SpecKey;
  value: string;
}

export interface Product {
  id: string;
  category: Exclude<ProductCategoryId, "all">;
  // Optional path under /public (e.g. "/products/shrink-films.jpg").
  // Falls back to a category-tinted placeholder in ProductCard when unset.
  image?: string;
  specs: ProductSpec[];
}

export const PRODUCTS: Product[] = [
  {
    id: "shrink-films",
    category: "films",
    specs: [
      { key: "width", value: "10cm - 340cm" },
      { key: "thickness", value: "25 - 200 micron" },
      { key: "flexoPrinting", value: "Printed / Unprinted" },
      { key: "length", value: "Optional" },
    ],
  },
  {
    id: "pallet-covers",
    category: "films",
    specs: [
      { key: "width", value: "100cm - 255cm" },
      { key: "thickness", value: "30 - 200 micron" },
      { key: "flexoPrinting", value: "Printed / Unprinted" },
      { key: "length", value: "Optional" },
      { key: "gusset", value: "Optional" },
      { key: "microPerforated", value: "Optional" },
    ],
  },
  {
    id: "mulch-films",
    category: "films",
    specs: [
      { key: "width", value: "80cm - 240cm" },
      { key: "thickness", value: "15 - 60 micron" },
      { key: "flexoPrinting", value: "Unprinted" },
      { key: "length", value: "Optional" },
    ],
  },
  {
    id: "silage-films",
    category: "films",
    specs: [
      { key: "width", value: "100cm - 250cm" },
      { key: "thickness", value: "40 - 180 micron" },
      { key: "flexoPrinting", value: "Printed / Unprinted" },
      { key: "length", value: "Optional" },
    ],
  },
  {
    id: "non-flammable-nylon",
    category: "films",
    specs: [
      { key: "width", value: "10cm - 300cm" },
      { key: "thickness", value: "30 - 200 micron" },
      { key: "flexoPrinting", value: "Printed / Unprinted" },
      { key: "length", value: "Optional" },
    ],
  },
  {
    id: "perforated-bags",
    category: "bags",
    specs: [
      { key: "width", value: "50cm - 250cm" },
      { key: "thickness", value: "30 - 200 micron" },
      { key: "flexoPrinting", value: "Printed / Unprinted" },
      { key: "length", value: "Optional" },
      { key: "recycle", value: "Optional" },
    ],
  },
  {
    id: "trash-bags",
    category: "bags",
    specs: [
      { key: "width", value: "25cm - 300cm" },
      { key: "thickness", value: "25 - 200 micron" },
      { key: "flexoPrinting", value: "Printed / Unprinted" },
      { key: "length", value: "Optional" },
    ],
  },
  {
    id: "ffs-heavy-bags",
    category: "bags",
    specs: [
      { key: "width", value: "20cm - 120cm" },
      { key: "thickness", value: "40 - 250 micron" },
      { key: "flexoPrinting", value: "Printed / Unprinted" },
      { key: "length", value: "Optional" },
    ],
  },
  {
    id: "stretch-manual",
    category: "stretch",
    specs: [
      { key: "width", value: "10cm - 50cm" },
      { key: "thickness", value: "17 and 50 micron" },
      { key: "colorAdditives", value: "Clear, Black, White, Blue, Custom, UV" },
      { key: "flexibility", value: "100% - 300%" },
      { key: "length", value: "Optional" },
    ],
  },
  {
    id: "stretch-machine",
    category: "stretch",
    specs: [
      { key: "width", value: "25 - 50 - 100 - 125 - 150 and 200cm" },
      { key: "thickness", value: "17 - 23 - 30 - 46 and 50 micron" },
      { key: "colorAdditives", value: "Clear, Black, White, Blue, Custom, UV" },
      { key: "flexibility", value: "100% - 300%" },
      { key: "length", value: "Optional" },
    ],
  },
  {
    id: "stretch-super",
    category: "stretch",
    specs: [
      { key: "width", value: "10cm - 150cm" },
      { key: "thickness", value: "8 - 40 micron" },
      { key: "colorAdditives", value: "Clear, Black, White, Blue, Custom, UV" },
      { key: "flexibility", value: "100% - 600%" },
      { key: "length", value: "Optional" },
    ],
  },
];
