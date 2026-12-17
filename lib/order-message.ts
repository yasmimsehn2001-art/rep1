import { formatDeadline } from "@/lib/order-deadline";
import { getCategory } from "@/lib/products";
import type { OrderInput } from "@/types/order-schema";

/** WhatsApp message for a custom order (form data already validated by orderSchema). */
export function buildOrderMessage({ name, phone, category, idea, deadline }: OrderInput): string {
  const lines = [
    "Olá! Quero fazer uma encomenda personalizada ✨",
    "",
    `*Nome:* ${name}`,
    `*WhatsApp:* ${phone}`,
    `*Categoria:* ${getCategory(category).name}`,
    `*Ideia:* ${idea}`,
  ];
  if (deadline) lines.push(`*Para quando:* ${formatDeadline(deadline)}`);
  return lines.join("\n");
}
