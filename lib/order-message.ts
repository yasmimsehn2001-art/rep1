import { productUrl } from "@/lib/asset-path";
import { formatDeadline } from "@/lib/order-deadline";
import { getCategory } from "@/lib/products";
import type { OrderInput } from "@/types/order-schema";
import type { Product } from "@/types/product";

/**
 * WhatsApp message for a custom order (form data already validated by orderSchema).
 * `inspiration`: product the customer came from ("Quero algo diferente"); its link
 * goes on its own line so WhatsApp shows a preview card with the product photo.
 */
export function buildOrderMessage(
  { name, phone, category, idea, deadline }: OrderInput,
  inspiration?: Product,
): string {
  const lines = [
    "Olá! Quero fazer uma encomenda personalizada ✨",
    "",
    `*Nome:* ${name}`,
    `*WhatsApp:* ${phone}`,
    `*Categoria:* ${getCategory(category).name}`,
    `*Ideia:* ${idea}`,
  ];
  if (deadline) lines.push(`*Para quando:* ${formatDeadline(deadline)}`);
  if (inspiration) lines.push(`*Inspirado em:* ${inspiration.name}`, productUrl(inspiration.slug));
  return lines.join("\n");
}
