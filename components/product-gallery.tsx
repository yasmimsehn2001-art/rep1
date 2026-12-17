"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [selected, setSelected] = useState(0);
  const current = images[selected];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
        {current && (
          <Image
            src={current}
            alt={alt}
            fill
            preload
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized={current.endsWith(".svg")}
            className="object-cover"
          />
        )}
      </div>
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setSelected(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-pressed={i === selected}
              className={cn(
                "relative aspect-[4/5] w-20 overflow-hidden rounded-xl bg-muted transition-opacity",
                i === selected ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : "opacity-60 hover:opacity-100",
              )}
            >
              <Image src={src} alt="" fill sizes="80px" unoptimized={src.endsWith(".svg")} className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
