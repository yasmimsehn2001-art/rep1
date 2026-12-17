import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, HandIcon, PaletteIcon, TruckIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { ProductCard, ProductPrice } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { buttonVariants } from "@/components/ui/button";
import { absoluteUrl, productUrl } from "@/lib/asset-path";
import { getCategory, getProductBySlug, getRelatedProducts, products } from "@/lib/products";
import { storeConfig } from "@/lib/store-config";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/** Only the products listed in lib/products.ts exist (static site). */
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produtos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produto não encontrado" };
  // Link preview: WhatsApp shows this photo/title when the product link is in a message.
  const cover = product.images[0];
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: storeConfig.name,
      title: product.name,
      description: product.description,
      url: productUrl(product.slug),
      images: cover ? [{ url: absoluteUrl(cover), alt: product.name }] : undefined,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default function ProductPage({ params }: PageProps<"/produtos/[slug]">) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductFallback() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-16 md:px-8 lg:grid-cols-2 lg:gap-16">
      <div className="aspect-[4/5] animate-pulse rounded-2xl bg-muted" />
      <div className="space-y-4">
        <div className="h-4 w-24 animate-pulse rounded bg-muted" />
        <div className="h-12 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-24 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}

async function ProductContent({ params }: { params: PageProps<"/produtos/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelatedProducts(product);
  // The product link on its own line makes WhatsApp attach a preview card with the photo.
  const whatsappLink = buildWhatsAppLink(
    [
      `Oi! Tenho interesse no produto "${product.name}" que vi no site.`,
      productUrl(product.slug),
      "Pode me passar mais detalhes?",
    ].join("\n"),
  );

  const details = [
    { icon: HandIcon, text: "Feito à mão, peça única" },
    ...(product.madeToOrder ? [{ icon: PaletteIcon, text: "Personalizável: cores, nomes e detalhes" }] : []),
    { icon: TruckIcon, text: "Enviamos para todo o Brasil" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
      <Link
        href="/produtos"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" /> Catálogo
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} alt={product.name} />

        <div className="flex flex-col lg:sticky lg:top-24 lg:self-start">
          <Link
            href={`/produtos?categoria=${category.id}`}
            className="text-xs font-semibold tracking-[0.2em] text-accent uppercase hover:underline"
          >
            {category.name}
          </Link>
          <h1 className="mt-3 text-4xl leading-tight md:text-5xl">{product.name}</h1>
          <ProductPrice product={product} className="mt-4 text-2xl font-medium" />
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{product.description}</p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants(), "mt-8 h-13 rounded-full text-base")}
          >
            <WhatsAppIcon className="size-5" /> Encomendar pelo WhatsApp
          </a>
          <Link
            href={`/encomenda?categoria=${category.id}&produto=${product.slug}`}
            className={cn(buttonVariants({ variant: "outline" }), "mt-3 h-13 rounded-full text-base")}
          >
            Quero algo diferente
          </Link>

          <ul className="mt-10 divide-y divide-border border-y border-border">
            {details.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 py-4 text-sm">
                <Icon className="size-4 text-muted-foreground" /> {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-28">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 className="text-4xl">Você também pode gostar</h2>
            <Link
              href={`/produtos?categoria=${category.id}`}
              className="hidden items-center gap-2 text-sm font-medium hover:underline sm:inline-flex"
            >
              Ver mais <ArrowRightIcon className="size-4" />
            </Link>
          </div>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
