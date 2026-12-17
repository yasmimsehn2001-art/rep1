"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Duração total do GIF (soma dos quadros) e quando os destaques aparecem. */
const GIF_DURATION_MS = 7370;
const SHOW_FROM_MS = GIF_DURATION_MS - 5000; // últimos 5 segundos (fundo rosa)
const HIDE_AT_MS = GIF_DURATION_MS - 250; // some um pouco antes de o GIF reiniciar

export type ShowcaseItem = {
  slug: string;
  name: string;
  image: string;
  price: string;
};

/** Classes estáticas para o efeito cascata (atraso e deslocamento por item). */
const cascade = [
  { delay: "delay-150", offset: "mr-10 self-start" },
  { delay: "delay-500", offset: "self-center" },
  { delay: "delay-[850ms]", offset: "ml-10 self-end" },
];

export function HeroShowcase({
  gifSrc,
  gifAlt,
  items,
  className,
}: {
  gifSrc: string;
  gifAlt: string;
  items: ShowcaseItem[];
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const startRef = useRef<number | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const start = useCallback(() => {
    if (startRef.current === null) startRef.current = performance.now();
  }, []);

  useEffect(() => {
    // O GIF pode já ter carregado (cache) antes da hidratação.
    if (imgRef.current?.complete) start();

    const id = window.setInterval(() => {
      if (startRef.current === null) return;
      const phase = (performance.now() - startRef.current) % GIF_DURATION_MS;
      setVisible(phase >= SHOW_FROM_MS && phase < HIDE_AT_MS);
    }, 100);
    return () => window.clearInterval(id);
  }, [start]);

  return (
    <div className={cn("relative mx-auto aspect-[9/16] w-full max-w-xs sm:max-w-sm lg:max-w-md", className)}>
      <Image
        ref={imgRef}
        src={gifSrc}
        alt={gifAlt}
        fill
        preload
        unoptimized
        onLoad={start}
        sizes="(max-width: 640px) 320px, (max-width: 1024px) 384px, 448px"
        className="object-contain mix-blend-multiply"
      />

      <div
        inert={!visible}
        aria-hidden={!visible}
        className="absolute inset-0 flex flex-col justify-center gap-4 px-6 sm:px-8"
      >
        <p
          className={cn(
            "text-center text-xs font-semibold tracking-[0.25em] text-white uppercase transition-all duration-500",
            visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0 duration-200",
          )}
        >
          Destaques
        </p>
        {items.slice(0, 3).map((item, i) => {
          const c = cascade[i] ?? cascade[0];
          return (
            <Link
              key={item.slug}
              href={`/produtos/${item.slug}`}
              className={cn(
                "flex w-[85%] items-center gap-3 rounded-2xl bg-white/95 p-2.5 pr-4 shadow-xl shadow-black/10 backdrop-blur transition-all ease-out hover:scale-[1.03]",
                c.offset,
                visible
                  ? cn("translate-y-0 opacity-100 duration-700", c.delay)
                  : "translate-y-6 opacity-0 delay-0 duration-200",
              )}
            >
              <span className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="64px"
                  unoptimized={item.image.endsWith(".svg")}
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-foreground">{item.name}</span>
                <span className="block text-xs text-muted-foreground">{item.price}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
