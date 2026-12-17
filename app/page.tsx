import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { InstagramIcon } from "@/components/brand-icons";
import { CategoryGrid } from "@/components/category-grid";
import { HeroShowcase } from "@/components/hero-showcase";
import { ProductCard } from "@/components/product-card";
import { buttonVariants } from "@/components/ui/button";
import { getFeaturedProducts } from "@/lib/products";
import { instagramUrl, storeConfig } from "@/lib/store-config";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/whatsapp";

const ctaClass = "h-12 rounded-full px-7 text-sm";

const highlights = [
  { value: "100%", label: "feito à mão" },
  { value: "Brasil", label: "enviamos para todo o país" },
  { value: "Sob medida", label: "peças personalizadas" },
];

const steps = [
  { title: "Conte sua ideia", text: "Me chame no WhatsApp ou preencha o formulário com o que você imaginou." },
  { title: "Criamos juntos", text: "Envio um orçamento e ajustamos cada detalhe até ficar do seu jeito." },
  { title: "Receba em casa", text: "Sua peça é feita à mão, embalada com cuidado e enviada para todo o Brasil." },
];

function SectionHeader({ eyebrow, title, action }: { eyebrow: string; title: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">{eyebrow}</p>
        <h2 className="mt-3 text-4xl md:text-5xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const featured = getFeaturedProducts();
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-12 pb-20 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            Ateliê · {storeConfig.city}
          </p>
          <h1 className="mt-6 text-5xl leading-[1.02] md:text-7xl">
            Peças únicas, feitas à mão para <em className="text-accent">contar a sua história.</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">{storeConfig.description}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/produtos" className={cn(buttonVariants(), ctaClass)}>
              Ver catálogo <ArrowRightIcon />
            </Link>
            <Link href="/encomenda" className={cn(buttonVariants({ variant: "outline" }), ctaClass)}>
              Encomendar peça personalizada
            </Link>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {highlights.map((h) => (
              <div key={h.label}>
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-heading text-3xl">{h.value}</dd>
                <dd className="mt-1 text-xs text-muted-foreground">{h.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroShowcase
          gifSrc="/imagens/marca-animada.gif"
          gifAlt={`Logo animada do ${storeConfig.name}`}
          items={featured.slice(0, 3).map((p) => ({
            slug: p.slug,
            name: p.name,
            image: p.images[0],
            price: p.price !== undefined ? formatPrice(p.price) : (p.priceLabel ?? "Sob consulta"),
          }))}
        />
      </section>

      {/* Categorias */}
      <section className="mx-auto max-w-7xl px-5 pt-12 md:px-8">
        <SectionHeader eyebrow="Categorias" title="O que eu crio" />
        <CategoryGrid />
      </section>

      {/* Destaques */}
      <section className="mx-auto max-w-7xl px-5 pt-28 md:px-8">
        <SectionHeader
          eyebrow="Destaques"
          title={
            <>
              Os <em>queridinhos</em> do ateliê
            </>
          }
          action={
            <Link href="/produtos" className="inline-flex items-center gap-2 text-sm font-medium hover:underline">
              Ver todos os produtos <ArrowRightIcon className="size-4" />
            </Link>
          }
        />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section className="mt-28 bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <SectionHeader eyebrow="Encomendas" title="Como funciona" />
          <ol className="grid gap-10 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t border-foreground/15 pt-6">
                <span className="font-heading text-5xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/encomenda" className={cn(buttonVariants(), ctaClass, "mt-12")}>
            Começar minha encomenda <ArrowRightIcon />
          </Link>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-28 md:px-8 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
          <Image
            src="/imagens/produtos/placeholder-pintura.png"
            alt={`A artista do ${storeConfig.name}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            unoptimized
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">Sobre</p>
          <h2 className="mt-3 text-4xl md:text-5xl">
            A artista por trás do <em>{storeConfig.name}</em>
          </h2>
          <div className="mt-6 space-y-4 text-lg text-muted-foreground">
            {storeConfig.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="mx-auto max-w-7xl px-5 pt-28 md:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-ink p-10 text-white md:flex-row md:items-center md:p-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">Instagram</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              Acompanhe os <em>bastidores</em>
            </h2>
            <p className="mt-3 max-w-md text-white/60">Peças novas, processo de criação e novidades toda semana.</p>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline" }), ctaClass, "border-white/20 bg-white text-ink hover:bg-white/90")}
          >
            <InstagramIcon className="size-4" /> @{storeConfig.instagram}
          </a>
        </div>
      </section>
    </>
  );
}
