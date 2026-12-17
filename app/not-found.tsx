import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-5 py-32 text-center">
      <p className="font-heading text-8xl text-accent">404</p>
      <h1 className="text-4xl">Essa peça não foi encontrada</h1>
      <p className="text-muted-foreground">Talvez ela já tenha encontrado um novo lar. Que tal ver o catálogo?</p>
      <Link href="/produtos" className={cn(buttonVariants(), "mt-2 h-12 rounded-full px-7")}>
        Ver catálogo
      </Link>
    </div>
  );
}
