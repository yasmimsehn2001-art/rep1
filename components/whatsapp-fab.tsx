import { WhatsAppIcon } from "@/components/brand-icons";
import { storeConfig } from "@/lib/store-config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFab() {
  return (
    <a
      href={buildWhatsAppLink(`Oi! Vim pelo site do ${storeConfig.name}.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex size-13 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/15 transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
