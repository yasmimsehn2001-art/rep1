# Ateliê — site vitrine

Site de divulgação da loja: catálogo de produtos, páginas de produto com botão de WhatsApp e formulário de encomenda personalizada.

## Rodar localmente

```bash
npm install
npm run dev   # http://localhost:3000
```

## Como editar o conteúdo

| O quê | Onde |
| --- | --- |
| Nome da loja, WhatsApp, Instagram, cidade, texto "Sobre" | `lib/store-config.ts` |
| Produtos (nome, preço, descrição, fotos, destaque) | `lib/products.ts` |
| Categorias (nome, emoji, descrição) | `lib/products.ts` (lista `categories`) |
| Fotos | `public/imagens/produtos/` |
| Cores do site | `app/globals.css` (bloco `:root` e tokens `--color-cat-*`) |

### Adicionar um produto
1. Coloque a foto em `public/imagens/produtos/`, por exemplo `funko-noivos-1.jpg`. Uma foto quadrada fica melhor.
2. Em `lib/products.ts`, copie um item da lista `products` e altere os campos:
   - `slug`: o endereço da página, sem espaços nem acentos. Ex.: `funko-noivos`.
   - `images`: `["/imagens/produtos/funko-noivos-1.jpg"]`.
   - `price`: o preço em número. Se não houver preço fixo, use `priceLabel: "Sob encomenda"`.
   - `featured: true`: faz o produto aparecer nos destaques da página inicial.
   - `madeToOrder: true`: mostra o selo "Personalizável".

## Como funciona a encomenda
O formulário em `/encomenda` valida os dados no servidor com uma Server Action (`actions/create-custom-order.ts`). Depois, abre o WhatsApp da loja com a mensagem já escrita. Não é preciso banco de dados nem serviço pago.
