import data from "@/content/products.json";
import { parseContent } from "@/types/content-schema";
import type { Category, CategoryId, Product } from "@/types/product";

/**
 * Products and categories come from content/products.json, edited through the
 * Pages CMS panel (see README). Do not add data here: edit the JSON instead.
 * The file is validated at build time, so a bad edit fails the deploy.
 */
const content = parseContent(data);

export const categories: Category[] = content.categories;
export const products: Product[] = content.products;

export function getCategories(): Category[] {
  return categories;
}

export function getCategory(id: CategoryId): Category {
  const category = categories.find((c) => c.id === id);
  if (!category) throw new Error(`Categoria desconhecida: ${id}`);
  return category;
}

export function getProducts(category?: CategoryId): Product[] {
  return category ? products.filter((p) => p.categories.includes(category)) : products;
}

/** All categories of a product, the main one (first) first. */
export function getProductCategories(product: Product): Category[] {
  return product.categories.map(getCategory);
}

/** Other products sharing at least one category, those sharing the main one first. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const [main] = product.categories;
  return products
    .filter((p) => p.slug !== product.slug && p.categories.some((id) => product.categories.includes(id)))
    .sort((a, b) => Number(b.categories.includes(main)) - Number(a.categories.includes(main)))
    .slice(0, limit);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
