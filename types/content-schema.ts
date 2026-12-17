import { z } from "zod";
import { CATEGORY_IDS } from "@/types/product";

/**
 * Schema of content/products.json (edited through the Pages CMS panel).
 * The build parses the file with it, so an invalid edit fails the deploy with
 * a readable message instead of publishing a broken site.
 */

/** Empty panel fields arrive as null or "": treat them as "not set". */
const empty = (value: unknown) => (value === null || value === "" ? undefined : value);

const optionalText = z.preprocess(empty, z.string().trim().min(1).optional());
const optionalFlag = z.preprocess(empty, z.boolean().optional());
const imagePath = z
  .string()
  .regex(/^\/imagens\/[^\s]+\.(jpe?g|png|webp|gif|svg)$/i, "Caminho de imagem inválido");

const categorySchema = z.object({
  id: z.enum(CATEGORY_IDS),
  name: z.string().trim().min(1, "Categoria sem nome"),
  description: z.string().trim().min(1, "Categoria sem descrição"),
  cover: imagePath,
});

const productSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Endereço da página deve ter só letras minúsculas, números e hífens"),
  name: z.string().trim().min(1, "Produto sem nome"),
  categories: z
    .array(z.enum(CATEGORY_IDS, { message: "Categoria inválida" }))
    .min(1, "Escolha pelo menos 1 categoria")
    .transform((ids) => [...new Set(ids)]),
  description: z.string().trim().min(1, "Produto sem descrição"),
  price: z.preprocess(empty, z.number().nonnegative("Preço não pode ser negativo").optional()),
  priceLabel: optionalText,
  images: z.array(imagePath).min(1, "Produto precisa de pelo menos 1 foto"),
  featured: optionalFlag,
  madeToOrder: optionalFlag,
});

export const contentSchema = z
  .object({
    categories: z.array(categorySchema),
    products: z.array(productSchema),
  })
  .superRefine((content, ctx) => {
    const seen = new Set<string>();
    content.products.forEach((product, index) => {
      if (seen.has(product.slug)) {
        ctx.addIssue({
          code: "custom",
          path: ["products", index, "slug"],
          message: `Endereço de página repetido: "${product.slug}"`,
        });
      }
      seen.add(product.slug);
    });
    for (const id of CATEGORY_IDS) {
      if (!content.categories.some((category) => category.id === id)) {
        ctx.addIssue({ code: "custom", path: ["categories"], message: `Categoria "${id}" está faltando` });
      }
    }
  });

/** Parses content/products.json, throwing a readable, field-by-field error. */
export function parseContent(data: unknown) {
  const result = contentSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`content/products.json inválido:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
