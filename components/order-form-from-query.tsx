"use client";

import { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { XIcon } from "lucide-react";
import { CustomOrderForm } from "@/components/custom-order-form";
import { getProductBySlug } from "@/lib/products";
import type { Category } from "@/types/product";

/**
 * Order form fed by the query string (read in the browser: the site is static):
 * `?categoria=` preselects the category and `?produto=` (from "Quero algo diferente"
 * on a product page) shows that product as the inspiration and adds its link,
 * with photo preview, to the WhatsApp message.
 */
export function OrderFormFromQuery({ categories }: { categories: Category[] }) {
  const params = useSearchParams();
  const categoria = params.get("categoria") ?? undefined;
  const fromProduct = getProductBySlug(params.get("produto") ?? "");
  const [dismissed, setDismissed] = useState(false);
  const inspiration = dismissed ? undefined : fromProduct;

  return (
    <>
      {inspiration && (
        <div className="mb-8 flex items-center gap-4 rounded-2xl bg-blush/60 p-3 pr-4">
          <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
            <Image src={inspiration.images[0]} alt="" fill sizes="64px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold tracking-[0.15em] text-muted-foreground uppercase">
              Inspirado em
            </span>
            <span className="block truncate font-medium">{inspiration.name}</span>
            <span className="block text-xs text-muted-foreground">A foto vai junto na mensagem.</span>
          </span>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Remover produto de inspiração"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-background/70 hover:text-foreground"
          >
            <XIcon className="size-4" />
          </button>
        </div>
      )}
      <CustomOrderForm categories={categories} defaultCategory={categoria} inspiration={inspiration} />
    </>
  );
}
