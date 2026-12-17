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
  return category ? products.filter((p) => p.category === category) : products;
}

/** Other products of the same category. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return getProducts(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, limit);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
