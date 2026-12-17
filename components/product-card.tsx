import Image from "next/image";
import Link from "next/link";
import { getProductCategories } from "@/lib/products";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/whatsapp";
import type { Product } from "@/types/product";

export function ProductPrice({ product, className }: { product: Product; className?: string }) {
  return (
    <span className={cn("tabular-nums", className)}>
      {product.price !== undefined ? formatPrice(product.price) : (product.priceLabel ?? "Sob consulta")}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const categoryNames = getProductCategories(product)
    .map((c) => c.name)
    .join(" · ");
  const cover = product.images[0];

  return (
    <Link href={`/produtos/${product.slug}`} className="group flex flex-col gap-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
        {cover && (
          <Image
            src={cover}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"

            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}
        {product.madeToOrder && (
          <span className="absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium backdrop-blur">
            Personalizável
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs tracking-wider text-muted-foreground uppercase">{categoryNames}</p>
          <h3 className="mt-1 font-medium underline-offset-4 group-hover:underline">{product.name}</h3>
        </div>
        <ProductPrice product={product} className="shrink-0 text-sm font-medium" />
      </div>
    </Link>
  );
}
