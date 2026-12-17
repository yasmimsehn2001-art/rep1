import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "@/lib/products";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

/** Products shown in the collage, in layer order (back to front). */
const COLLAGE_SLUGS = ["retrato-pintado", "funko-casal", "eternizacao-resina-grande"];

/** Position, size and tilt of each photo inside the 4:5 frame. */
const slots = [
  "left-0 top-[10%] w-[60%] aspect-[4/5] -rotate-4 z-10",
  "right-0 top-0 w-[50%] aspect-square rotate-3",
  "right-[4%] bottom-0 w-[52%] aspect-[4/5] rotate-2 z-20",
];

export function AboutCollage() {
  const products = COLLAGE_SLUGS.map(getProductBySlug).filter(
    (p): p is Product => p !== undefined,
  );

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-lg">
      <div className="absolute inset-[12%] rounded-full bg-blush" aria-hidden />
      {products.map((product, i) => (
        <Link
          key={product.slug}
          href={`/produtos/${product.slug}`}
          className={cn(
            "group absolute rounded-2xl bg-white p-2 shadow-xl shadow-ink/10 transition-transform duration-500 ease-reveal hover:z-30 hover:scale-[1.03] hover:rotate-0",
            slots[i],
          )}
        >
          <span className="relative block size-full overflow-hidden rounded-xl bg-muted">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 60vw, 30vw"
              className="object-cover"
            />
          </span>
          <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100">
            {product.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
