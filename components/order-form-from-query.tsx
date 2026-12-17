"use client";

import { useSearchParams } from "next/navigation";
import { CustomOrderForm } from "@/components/custom-order-form";
import type { Category } from "@/types/product";

/** Order form with the category preselected from `?categoria=` (read in the browser). */
export function OrderFormFromQuery({ categories }: { categories: Category[] }) {
  const categoria = useSearchParams().get("categoria") ?? undefined;
  return <CustomOrderForm categories={categories} defaultCategory={categoria} />;
}
