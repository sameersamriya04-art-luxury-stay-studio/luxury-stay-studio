/**
 * Catalogue service — the single place the UI reads product data from.
 *
 * Today it returns the local demo data. For a production version, replace
 * these functions with calls to a product API / database (e.g. a headless
 * commerce backend or an admin dashboard's REST endpoint). Components only
 * depend on these function signatures, so the swap stays contained here.
 */
import { CATEGORIES, PRODUCTS, type Category, type Product, type CategoryId } from "../data/catalog";

export type { Category, Product, CategoryId };

export const getCategories = (): Category[] => CATEGORIES;
export const getProducts = (): Product[] => PRODUCTS;
export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const getCategory = (id: CategoryId) => CATEGORIES.find((c) => c.id === id);

export const searchCatalog = (query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return { products: [] as Product[], categories: [] as Category[] };
  const products = PRODUCTS.filter((p) =>
    [p.name, p.description, getCategory(p.category)?.title ?? ""].some((s) => s.toLowerCase().includes(q)),
  );
  const categories = CATEGORIES.filter((c) => (c.title + " " + c.description).toLowerCase().includes(q));
  return { products, categories };
};

export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
