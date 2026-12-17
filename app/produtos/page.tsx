import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryFilter } from "@/components/category-filter";
import { ProductCard } from "@/components/product-card";
import { getCategory, getProducts } from "@/lib/products";
import { isCategoryId, type CategoryId } from "@/types/product";

export const metadata: Metadata = {
  title: "Produtos",
  description: "Catálogo de Funkos customizados, pinturas, resina, artesanato e personalizados.",
};

export default function ProdutosPage({ searchParams }: PageProps<"/produtos">) {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-14 md:px-8">
      <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">Catálogo</p>
      <h1 className="mt-3 text-5xl md:text-6xl">Todas as peças</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        Tudo feito à mão. Não achou o que queria? Faça uma encomenda personalizada!
      </p>
      <Suspense fallback={<CatalogFallback />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Catalog({ searchParams }: { searchParams: PageProps<"/produtos">["searchParams"] }) {
  const { categoria } = await searchParams;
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

function CatalogFallback() {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-muted" />
      ))}
    </div>
  );
}
