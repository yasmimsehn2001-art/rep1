import Link from "next/link";
import { InstagramIcon, WhatsAppIcon } from "@/components/brand-icons";
import { getCategories } from "@/lib/products";
import { instagramUrl, storeConfig } from "@/lib/store-config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="mt-32 bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-heading text-4xl">{storeConfig.name}</p>
          <p className="mt-3 max-w-sm text-white/60">{storeConfig.tagline}</p>
          <p className="mt-6 text-sm text-white/40">{storeConfig.city} · Enviamos para todo o Brasil</p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest text-white/40 uppercase">Categorias</p>
          <ul className="mt-4 space-y-2.5">
            {getCategories().map((c) => (
              <li key={c.id}>
                <Link href={`/produtos?categoria=${c.id}`} className="text-white/70 transition-colors hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest text-white/40 uppercase">Contato</p>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/70 transition-colors hover:text-white"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/70 transition-colors hover:text-white"
            >
              <InstagramIcon className="size-4" /> @{storeConfig.instagram}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-white/10 px-5 py-6 text-xs text-white/40 md:px-8">
        © {storeConfig.name}. Todas as peças são feitas à mão.
      </div>
    </footer>
  );
}
