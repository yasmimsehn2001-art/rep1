import Link from "next/link";
import { HeaderShell } from "@/components/header-shell";
import { MobileNav } from "@/components/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/lib/nav-links";
import { storeConfig } from "@/lib/store-config";
import { cn } from "@/lib/utils";
import { Black_Han_Sans } from "next/font/google";

export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="font-heading text-2xl tracking-tight">
          {storeConfig.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/encomenda" className={cn(buttonVariants(), "h-9 rounded-full px-5")}>
            Fazer encomenda
          </Link>
        </nav>

        <MobileNav />
      </div>
    </HeaderShell>
  );
}
