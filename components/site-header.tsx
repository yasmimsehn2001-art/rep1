import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/lib/nav-links";
import { storeConfig } from "@/lib/store-config";
import { cn } from "@/lib/utils";
import { Black_Han_Sans } from "next/font/google";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-blush/60 bg-blush/65 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-heading text-2xl tracking-tight"
        >
          <Image
            src="/imagens/logo-atelie.png"
            alt=""
            width={44}
            height={44}
            preload
            className="size-11 shrink-0"
          />
          {storeConfig.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks
            .filter((link) => link.href !== "/encomenda")
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-foreground/75 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          <Link
            href="/encomenda"
            className={cn(buttonVariants(), "h-9 rounded-full px-5")}
          >
            Fazer encomenda
          </Link>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
