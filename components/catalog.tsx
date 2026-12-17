"use client";

import { useSearchParams } from "next/navigation";
import { CategoryFilter } from "@/components/category-filter";
import { ProductCard } from "@/components/product-card";
import { getCategory, getProducts, isCategoryId } from "@/lib/products";
import type { CategoryId } from "@/types/product";

/** Product grid filtered by `?categoria=` (read in the browser: the site is static). */
export function Catalog() {
  const categoria = useSearchParams().get("categoria");
  const active: CategoryId | undefined = isCategoryId(categoria) ? categoria : undefined;
  const products = getProducts(active);

  return (
    <>
      <div className="mt-10 border-b border-border pb-6">
        <CategoryFilter active={active} />
      </div>
      {active && <p className="mt-6 text-muted-foreground">{getCategory(active).description}</p>}
      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
      {products.length === 0 && (
        <p className="mt-8 text-center text-muted-foreground">Nenhum produto nesta categoria ainda.</p>
      )}
    </>
  );
}
