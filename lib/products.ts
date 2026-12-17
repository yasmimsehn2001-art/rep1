import categoryData from "@/content/categories.generated.json";
import productData from "@/content/products.json";
import { parseContent } from "@/types/content-schema";
import type { Category, CategoryId, Product } from "@/types/product";

/**
 * Products come from content/products.json and categories from
 * content/categorias/ (one file each, gathered by scripts/sync-categories.mjs),
 * all edited through the Pages CMS panel (see README). Do not add data here.
 * The content is validated at build time, so a bad edit fails the deploy.
 */
const content = parseContent({ ...productData, categories: categoryData });

export const categories: Category[] = content.categories;
export const products: Product[] = content.products;

export function getCategories(): Category[] {
  return categories;
}

export function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === "string" && categories.some((c) => c.id === value);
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
