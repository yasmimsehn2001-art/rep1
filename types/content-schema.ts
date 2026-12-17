import { z } from "zod";

/**
 * Schema of content/products.json plus the categories gathered from
 * content/categorias/ (both edited through the Pages CMS panel).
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
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Nome do arquivo da categoria deve ser em minúsculas, sem acentos ou espaços"),
  name: z.string().trim().min(1, "Categoria sem nome"),
  description: z.string().trim().min(1, "Categoria sem descrição"),
  cover: imagePath,
});

const productSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Endereço da página deve ter só letras minúsculas, números e hífens"),
  name: z.string().trim().min(1, "Produto sem nome"),
  /** The panel stores the category file ("content/categorias/funko.json"); keep only its id. */
  category: z
    .string({ message: "Produto sem categoria" })
    .min(1, "Produto sem categoria")
    .transform((value) => value.replace(/^.*\//, "").replace(/\.json$/i, "")),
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
    const ids = new Set<string>();
    content.categories.forEach((category, index) => {
      if (ids.has(category.id)) {
        ctx.addIssue({ code: "custom", path: ["categories", index, "id"], message: `Categoria repetida: "${category.id}"` });
      }
      ids.add(category.id);
    });
    content.products.forEach((product, index) => {
      if (!ids.has(product.category)) {
        ctx.addIssue({
          code: "custom",
          path: ["products", index, "category"],
          message: `O produto "${product.name}" está na categoria "${product.category}", que não existe mais. Escolha outra categoria para ele no painel.`,
        });
      }
    });
  });

/** Parses the panel content, throwing a readable, field-by-field error. */
export function parseContent(data: unknown) {
  const result = contentSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Conteúdo do painel inválido (content/):\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
