import Link from "next/link";
import { getCategories } from "@/lib/products";
import { cn } from "@/lib/utils";
import type { CategoryId } from "@/types/product";

const chip = "rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors";
const chipActive = "border-foreground bg-foreground text-background";
const chipIdle = "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground";

export function CategoryFilter({ active }: { active?: CategoryId }) {
  return (
    <nav aria-label="Filtrar por categoria" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
      <Link href="/produtos" aria-current={!active ? "page" : undefined} className={cn(chip, !active ? chipActive : chipIdle)}>
        Todos
      </Link>
      {getCategories().map((c) => {
        const isActive = active === c.id;
        return (
          <Link
            key={c.id}
            href={`/produtos?categoria=${c.id}`}
            aria-current={isActive ? "page" : undefined}
            className={cn(chip, isActive ? chipActive : chipIdle)}
          >
            {c.name}
          </Link>
        );
      })}
    </nav>
  );
}
