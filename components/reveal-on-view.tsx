"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealOnViewProps = {
  className?: string;
  children: ReactNode;
};

/**
 * Marks itself with `data-shown` the first time it scrolls into view, then
 * stops observing: the entrance animation plays once per page load.
 * Children animate with `group-data-shown/reveal:` variants.
 */
export function RevealOnView({ className, children }: RevealOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.dataset.shown = "";
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("group/reveal", className)}>
      {children}
    </div>
  );
}
