"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** Header wrapper: pastel pink on the home page, neutral elsewhere. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const isHome = usePathname() === "/";
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b backdrop-blur-md",
        isHome ? "border-blush/60 bg-blush/65" : "border-border/70 bg-background/80",
      )}
    >
      {children}
    </header>
  );
}
