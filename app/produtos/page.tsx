import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog";

export const metadata: Metadata = {
  title: "Produtos",
  description: "Catálogo de Funkos customizados, pinturas, resina, artesanato e personalizados.",
};

export default function ProdutosPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-14 md:px-8">
      <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">Catálogo</p>
      <h1 className="mt-3 text-5xl md:text-6xl">Todas as peças</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        Tudo feito à mão. Não achou o que queria? Faça uma encomenda personalizada!
      </p>
      <Suspense fallback={<CatalogFallback />}>
        <Catalog />
      </Suspense>
    </div>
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
