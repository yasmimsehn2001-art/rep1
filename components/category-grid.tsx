import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { getCategories } from "@/lib/products";

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
      {getCategories().map((category) => (
        <Link
          key={category.id}
          href={`/produtos?categoria=${category.id}`}
          className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted"
        >
          <Image
            src={category.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 20vw"
            unoptimized={category.cover.endsWith(".svg")}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/5 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
            <span className="font-heading text-2xl leading-none">{category.name}</span>
            <ArrowUpRightIcon className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </Link>
      ))}
    </div>
  );
}
