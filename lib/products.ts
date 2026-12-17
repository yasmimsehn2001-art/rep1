import type { Category, CategoryId, Product } from "@/types/product";

/**
 * ✏️ Categorias exibidas no site.
 */
export const categories: Category[] = [
  {
    id: "funko",
    name: "Funko Pops",
    description: "Funkos customizados com a sua cara, do seu pet ou do seu personagem favorito.",
    cover: "/imagens/produtos/placeholder-funko.png",
  },
  {
    id: "pintura",
    name: "Pintura",
    description: "Quadros, telas e pinturas em objetos feitas à mão.",
    cover: "/imagens/produtos/placeholder-pintura.png",
  },
  {
    id: "resina",
    name: "Resina",
    description: "Chaveiros, porta-joias, bandejas e peças em resina epóxi.",
    cover: "/imagens/produtos/placeholder-resina.png",
  },
  {
    id: "personalizados",
    name: "Personalizados",
    description: "Presentes e artes criados do zero a partir da sua ideia.",
    cover: "/imagens/produtos/placeholder-personalizados.png",
  },
  {
    id: "artesanato",
    name: "Artesanato",
    description: "Peças decorativas e utilitárias feitas com carinho.",
    cover: "/imagens/produtos/placeholder-artesanato.png",
  },
];

/**
 * ✏️ Produtos do catálogo.
 * Para adicionar fotos: coloque os arquivos em /public/imagens/produtos e troque
 * o caminho em `images` (ex.: "/imagens/produtos/funko-casal-1.jpg").
 */
export const products: Product[] = [
  {
    slug: "funko-casal",
    name: "Funko Casal Personalizado",
    category: "funko",
    description:
      "Dois Funkos customizados representando você e seu amor — roupas, cabelo e acessórios do jeitinho de vocês. Acompanha caixinha personalizada.",
    price: 450,
    images: ["/imagens/produtos/placeholder-personalizados.jpeg"],
    featured: true,
    madeToOrder: true,
  },
    {
    slug: "chaveiro-resina-flores",
    name: "Chaveiro de Resina",
    category: "resina",
    description:
      "Chaveiro em resina personalizado.",
    price: 35,
    images: ["/imagens/produtos/chaveiro1.jpeg","/imagens/produtos/chaveiro2.jpeg","/imagens/produtos/chaveiro3.jpeg"],
    featured: true,
    madeToOrder: true
  },
  {
    slug: "funko-personalizado",
    name: "Funko Personalizado",
    category: "funko",
    description:
      "Um Funko com a sua cara! Pintado à mão a partir das suas fotos e preferências.",
    price: 350,
    images: ["/imagens/produtos/Personalizado-wandinha1.heic","/imagens/produtos/Personalizado-wandinha2.heic","/imagens/produtos/Personalizado-wandinha3.heic","/imagens/produtos/Personalizado-wandinha4.heic"],
    featured: true,
    madeToOrder: true,
  },
  {
    slug: "retrato-pintado",
    name: "Pintura acrílica feita à Mão",
    category: "pintura",
    description:
      "Retrato a partir da sua foto favorita, em tela ou papel especial. Tamanhos sob consulta.",
    priceLabel: "Sob encomenda",
    images: ["/imagens/produtos/pintura.jpeg"],
    featured: true,
    madeToOrder: true,
  },

   {
    slug: "eternizacao-resina-grande",
    name: "Eternização em Resina",
    category: "resina",
    description:
      "Chaveiro em resina personalizado.",
    price: 380,
    images: ["/imagens/produtos/resina-coracao-grande.jpg"],
    featured: true,
    madeToOrder: true
  },
  {
    slug: "eternizacao-resina-pequeno",
    name: "Eternização em Resina",
    category: "resina",
    description:
      "Moldura de resina pequena personalizada.",
    price: 35,
    images: ["/imagens/produtos/resina-coracao-pequeno.jpeg"],
    featured: true,
    madeToOrder: true
  },

];

export function getCategories(): Category[] {
  return categories;
}

export function getCategory(id: CategoryId): Category {
  const category = categories.find((c) => c.id === id);
  if (!category) throw new Error(`Categoria desconhecida: ${id}`);
  return category;
}

export function getProducts(category?: CategoryId): Product[] {
  return category ? products.filter((p) => p.category === category) : products;
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
