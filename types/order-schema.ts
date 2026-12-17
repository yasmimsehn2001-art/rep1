import { z } from "zod";
import { CATEGORY_IDS } from "@/types/product";

export const orderSchema = z.object({
  name: z.string().trim().min(2, "Conte pra gente seu nome"),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s()+-]{10,20}$/, "Informe um WhatsApp válido com DDD"),
  category: z.enum(CATEGORY_IDS, { message: "Escolha uma categoria" }),
  idea: z
    .string()
    .trim()
    .min(10, "Descreva sua ideia com pelo menos 10 caracteres")
    .max(1000, "Máximo de 1000 caracteres"),
  deadline: z.string().trim().max(60).optional(),
});

export type OrderInput = z.infer<typeof orderSchema>;
