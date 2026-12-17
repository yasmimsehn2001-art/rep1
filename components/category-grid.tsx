import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { RevealOnView } from "@/components/reveal-on-view";
import { getCategories } from "@/lib/products";
import { cn } from "@/lib/utils";

/** Cascade delays, one per card position (left to right). */
const cardDelays = ["delay-0", "delay-[110ms]", "delay-[220ms]", "delay-[330ms]", "delay-[440ms]"];
/** The name/arrow fade in ~150ms after their card. */
const textDelays = ["delay-[150ms]", "delay-[260ms]", "delay-[370ms]", "delay-[480ms]", "delay-[590ms]"];

const enter = "transition-[opacity,translate,scale,clip-path] duration-900 ease-reveal motion-reduce:transition-none";

export function CategoryGrid() {
  return (
    <RevealOnView className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
      {getCategories().map((category, index) => (
        <Link
          key={category.id}
          href={`/produtos?categoria=${category.id}`}
          className={cn(
            "group relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted",
            enter,
            cardDelays[index % cardDelays.length],
            "translate-y-8 opacity-0 [clip-path:inset(100%_0_0_0_round_1rem)]",
            "group-data-shown/reveal:translate-y-0 group-data-shown/reveal:opacity-100 group-data-shown/reveal:[clip-path:inset(0_0_0_0_round_1rem)]",
            "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:[clip-path:none]",
          )}
        >
          <div
            className={cn(
              "absolute inset-0 scale-115 group-data-shown/reveal:scale-100 motion-reduce:scale-100",
              enter,
              "duration-[1400ms]",
              cardDelays[index % cardDelays.length],
            )}
          >
            <Image
              src={category.cover}
              alt=""
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
              unoptimized={category.cover.endsWith(".svg")}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/5 to-transparent" />
          <div
            className={cn(
              "absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white",
              enter,
              textDelays[index % textDelays.length],
              "translate-y-3 opacity-0 group-data-shown/reveal:translate-y-0 group-data-shown/reveal:opacity-100",
              "motion-reduce:translate-y-0 motion-reduce:opacity-100",
            )}
          >
            <span className="font-heading text-2xl leading-none">{category.name}</span>
            <ArrowUpRightIcon className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </Link>
      ))}
    </RevealOnView>
  );
}
