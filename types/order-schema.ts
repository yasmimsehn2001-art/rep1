import { z } from "zod";
import { isCategoryId } from "@/lib/products";
import { MIN_LEAD_DAYS, getMinDeadline, parseIsoDate } from "@/lib/order-deadline";

export const orderSchema = z.object({
  name: z.string().trim().min(2, "Conte pra gente seu nome"),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s()+-]{10,20}$/, "Informe um WhatsApp válido com DDD"),
  category: z.string({ message: "Escolha uma categoria" }).refine(isCategoryId, "Escolha uma categoria"),
  idea: z
    .string()
    .trim()
    .min(10, "Descreva sua ideia com pelo menos 10 caracteres")
    .max(1000, "Máximo de 1000 caracteres"),
  /** Optional "YYYY-MM-DD", at least MIN_LEAD_DAYS from today. */
  deadline: z
    .string()
    .optional()
    .refine((value) => !value || parseIsoDate(value) !== undefined, "Escolha uma data no calendário")
    .refine((value) => {
      const date = parseIsoDate(value);
      return !date || date >= getMinDeadline();
    }, `Encomendas precisam de pelo menos ${MIN_LEAD_DAYS} dias de antecedência`),
});

export type OrderInput = z.infer<typeof orderSchema>;
