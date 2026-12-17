"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";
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
  /** Object URL of the GIF currently on screen (a fresh one per playback). */
  const [playUrl, setPlayUrl] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  /** When the current playback started (set on the <img> load), or null. */
  const startRef = useRef<number | null>(null);

  /*
   * Sync strategy: the browser exposes no way to read or reset a GIF's frame,
   * so the GIF is downloaded once into memory (a Blob) and, each time it comes
   * into view, shown through a NEW object URL. A new URL is a new image to the
   * browser, so its animation starts at frame 0, and the timer starts on that
   * same image's load. When the box leaves the screen or the tab is hidden (where
   * browsers may pause GIFs), the next appearance restarts both together.
   */
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    let blob: Blob | null = null;
    let currentUrl: string | null = null;
    let onScreen = false;
    let needsRestart = true;
    let cancelled = false;

    const restart = () => {
      if (!blob || !onScreen || document.hidden || !needsRestart) return;
      needsRestart = false;
      if (currentUrl) URL.revokeObjectURL(currentUrl);
      currentUrl = URL.createObjectURL(blob);
      startRef.current = null;
      setVisible(false);
      setPlayUrl(currentUrl);
    };

    const stop = () => {
      needsRestart = true;
      startRef.current = null;
      setVisible(false);
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry?.isIntersecting ?? false;
      if (onScreen) restart();
      else stop();
    });
    observer.observe(box);

    const onVisibility = () => (document.hidden ? stop() : restart());
    document.addEventListener("visibilitychange", onVisibility);

    fetch(assetPath(gifSrc))
      .then((res) => (res.ok ? res.blob() : Promise.reject(new Error(String(res.status)))))
      .then((b) => {
        if (cancelled) return;
        blob = b;
        restart();
      })
      .catch(() => {
        // Fallback: show the GIF directly (timing may drift, but the logo shows).
        if (!cancelled) setPlayUrl(assetPath(gifSrc));
      });

    const tick = window.setInterval(() => {
      if (startRef.current === null) return;
      const phase = (performance.now() - startRef.current) % GIF_DURATION_MS;
      setVisible(phase >= SHOW_FROM_MS && phase < HIDE_AT_MS);
    }, 100);

    return () => {
      cancelled = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(tick);
      if (currentUrl) URL.revokeObjectURL(currentUrl);
    };
  }, [gifSrc]);

  return (
    <div
      ref={boxRef}
      className={cn("relative mx-auto aspect-[9/16] w-full max-w-xs sm:max-w-sm lg:max-w-md", className)}
    >
      {playUrl && (
        // Plain <img>: next/image cannot take a blob: URL. key forces a new element per playback.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={playUrl}
          src={playUrl}
          alt={gifAlt}
          onLoad={() => {
            startRef.current = performance.now();
          }}
          className="absolute inset-0 size-full object-contain mix-blend-multiply"
        />
      )}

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
