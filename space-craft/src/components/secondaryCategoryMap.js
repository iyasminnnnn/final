// src/secondaryCategoryMap.js
//
// Derives "secondary" marketing categories (used by the Home page quick-links:
// Living Furniture, Living Room Furniture, Storage and Organisation, Home Office,
// Shelves, Bedroom Furniture, Side Table, Stool) from a product's existing
// parent/category fields. A product can belong to more than one secondary category.
//
// This is computed on the fly rather than stored per-product, so it can never
// drift out of sync with the underlying catalog data.

export function getSecondaryCategories(product) {
  const parentEn = product?.parent?.en || "";
  const categoryEn = product?.category?.en || "";
  const cats = new Set();

  // Living Furniture: everything under the "Seating" parent
  if (parentEn === "Seating") {
    cats.add("Living Furniture");
  }

  // Living Room Furniture: living-room-oriented tables + display/media storage
  if (
    parentEn === "Tables" &&
    ["Coffee Tables", "Side Tables", "Console Tables", "Nesting Tables"].includes(categoryEn)
  ) {
    cats.add("Living Room Furniture");
  }
  if (
    parentEn === "Storage" &&
    ["TV Stands", "Bookshelves", "Display Cabinets", "Media Units"].includes(categoryEn)
  ) {
    cats.add("Living Room Furniture");
  }

  // Storage and Organisation: all Storage + all Organization items
  if (parentEn === "Storage" || parentEn === "Organization") {
    cats.add("Storage and Organisation");
  }

  // Home Office: all Desks + office/ergonomic/gaming/drafting seating
  if (parentEn === "Desks") {
    cats.add("Home Office");
  }
  if (["Office Chairs", "Ergonomic Chairs", "Gaming Chairs", "Drafting Stools"].includes(categoryEn)) {
    cats.add("Home Office");
  }

  // Shelves: any shelving/bookcase/display-cabinet category
  if (
    ["Bookshelves", "Bookcases", "Wall Shelves", "Low Bookshelves", "Display Cabinets"].includes(categoryEn)
  ) {
    cats.add("Shelves");
  }

  // Bedroom Furniture: Beds, Mattresses, and bedroom storage
  if (parentEn === "Beds" || parentEn === "Mattresses") {
    cats.add("Bedroom Furniture");
  }
  if (
    ["Wardrobes", "Chest of Drawers", "Bedside Tables", "Under-bed Storage"].includes(categoryEn)
  ) {
    cats.add("Bedroom Furniture");
  }

  // Side Table: exact category match
  if (categoryEn === "Side Tables") {
    cats.add("Side Table");
  }

  // Stool: Bar Stools + Drafting Stools
  if (["Bar Stools", "Drafting Stools"].includes(categoryEn)) {
    cats.add("Stool");
  }

  return Array.from(cats);
}