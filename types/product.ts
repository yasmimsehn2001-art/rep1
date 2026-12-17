export const CATEGORY_IDS = [
  "artesanato",
  "funko",
  "pintura",
  "personalizados",
  "resina",
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export type Category = {
  id: CategoryId;
  name: string;
  description: string;
  /** Imagem de capa da categoria na página inicial */
  cover: string;
};

export type Product = {
  slug: string;
  name: string;
  /** Uma ou mais categorias. A primeira é a principal (links "Ver mais" e "Quero algo diferente"). */
  categories: CategoryId[];
  description: string;
  /** Preço em reais. Deixe sem valor para mostrar só o `priceLabel`. */
  price?: number;
  /** Texto exibido quando não há preço fixo, ex.: "Sob encomenda". */
  priceLabel?: string;
  /** Caminhos em /public, ex.: "/imagens/produtos/minha-peca-1.jpg" */
  images: string[];
  featured?: boolean;
  madeToOrder?: boolean;
};

export function isCategoryId(value: unknown): value is CategoryId {
  return (
    typeof value === "string" &&
    (CATEGORY_IDS as readonly string[]).includes(value)
  );
}
