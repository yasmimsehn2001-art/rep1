"use server";

import { z } from "zod";
import { getCategory } from "@/lib/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { orderSchema } from "@/types/order-schema";

export type CreateOrderResult =
  | { ok: true; url: string }
  | { ok: false; errors: Record<string, string[] | undefined> };

export async function createCustomOrder(input: unknown): Promise<CreateOrderResult> {
  const parsed = orderSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, errors: z.flattenError(parsed.error).fieldErrors };
  }

  const { name, phone, category, idea, deadline } = parsed.data;
  const lines = [
    "Olá! Quero fazer uma encomenda personalizada ✨",
    "",
    `*Nome:* ${name}`,
    `*WhatsApp:* ${phone}`,
    `*Categoria:* ${getCategory(category).name}`,
    `*Ideia:* ${idea}`,
  ];
  if (deadline) lines.push(`*Prazo desejado:* ${deadline}`);

  return { ok: true, url: buildWhatsAppLink(lines.join("\n")) };
}
