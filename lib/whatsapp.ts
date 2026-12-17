import { storeConfig } from "@/lib/store-config";

export function buildWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${storeConfig.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatPrice(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
