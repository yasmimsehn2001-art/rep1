/** A category's id is the name of its file in content/categorias/ (e.g. "funko"). */
export type CategoryId = string;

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
  category: CategoryId;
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
