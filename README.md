# Ateliê PopArtes — site vitrine

Site de divulgação da loja: catálogo de produtos, páginas de produto com botão de WhatsApp e formulário de encomenda personalizada.

Site no ar: https://yasmimsehn2001-art.github.io/rep1/

## Como editar produtos e preços pelo painel (sem mexer no código)

O painel é o **Pages CMS**, gratuito e ligado ao GitHub.

### Primeira vez
1. Acesse **https://app.pagescms.org** e clique em **Sign in with GitHub**. Entre com a conta do GitHub dona do repositório.
2. O Pages CMS pede para **instalar o GitHub App**. Escolha **Only select repositories**, marque **rep1** e confirme.
3. Na lista de projetos, abra **rep1**.

### Editar um produto (preço, texto, fotos)
1. No menu da esquerda, abra **Produtos**.
2. Em **Produtos**, clique no produto para abrir os campos.
3. Altere o que quiser:
   - **Preço (R$):** só o número, por exemplo `120` ou `35.90`. Deixe vazio se for "sob consulta".
   - **Texto quando não há preço:** aparece no lugar do preço quando o campo acima está vazio.
   - **Fotos:** arraste novas fotos ou clique para enviar, do computador ou do celular. A **primeira foto é a capa**. Dá para reordenar e remover.
   - **Destaque na página inicial:** liga ou desliga o produto nos "Destaques".
4. Clique em **Save**, no canto superior direito.
5. Em **2 a 3 minutos** o site é atualizado sozinho.

### Adicionar um produto
1. Em **Produtos**, clique em **Add an entry** (ou **+**), no fim da lista.
2. Preencha **Nome**, **Categoria**, **Descrição** e pelo menos **1 foto**.
3. Deixe **Endereço da página** vazio para ele ser criado a partir do nome. Por exemplo, "Caneca Pintada" vira `caneca-pintada`.
4. Clique em **Save**.

### Criar, editar ou apagar categorias
No menu da esquerda, abra **Categorias**.
- **Criar:** clique em **Add an entry**, preencha **Nome**, **Descrição** e **Capa** e salve. Ela passa a aparecer na página inicial, no filtro do catálogo, no rodapé e no formulário de encomenda. Também fica disponível no campo **Categoria** de cada produto.
- **Editar:** abra a categoria, mude o nome, a descrição ou a capa e salve. Para trocar a capa, envie a foto nova no campo **Capa**. Não apague o arquivo da foto antiga.
- **Ordem:** o campo **Posição** define a ordem no site (1 = primeira).
- **Apagar:** antes, mude os produtos dessa categoria para outra. Se algum produto continuar apontando para a categoria apagada, o site não é atualizado e a aba **Actions** mostra qual produto corrigir.
- O link da categoria (`?categoria=...`) vem do nome que ela tinha ao ser criada. Mudar o nome depois não muda o link.

### O que acontece com as fotos
Na publicação, as fotos são conferidas e ajustadas automaticamente:
- fotos maiores que 1600 px são reduzidas;
- fotos acima de 500 KB são recomprimidas;
- formatos de celular viram `.jpg`;
- nomes com acento, espaço ou maiúscula são corrigidos.

Esse ajuste aparece no histórico do GitHub como um commit **"chore: optimize uploaded images"**. É normal.

### Se o site não atualizar
Veja a aba **Actions** do repositório no GitHub. Se a publicação ficou vermelha, abra-a e procure a mensagem **"Conteúdo do painel inválido"**. Ela diz qual produto e qual campo corrigir, por exemplo um produto sem foto. Corrija no painel e salve de novo.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run images   # confere e ajusta as fotos de produto
```

## Onde fica cada coisa (para mudanças no código)

| O quê | Onde |
| --- | --- |
| Produtos | `content/products.json` (pelo painel) |
| Categorias | `content/categorias/*.json`, um arquivo por categoria (pelo painel) |
| Campos do painel | `.pages.yml` |
| Nome da loja, WhatsApp, Instagram, cidade, texto "Sobre" | `lib/store-config.ts` |
| Fotos | `public/imagens/produtos/` |
| Prazo mínimo das encomendas | `MIN_LEAD_DAYS` em `lib/order-deadline.ts` |
| Cores do site | `app/globals.css` |

## Como funciona a encomenda
O formulário em `/encomenda` valida os dados no navegador e abre o WhatsApp da loja com a mensagem já escrita. O site é estático no GitHub Pages, então não há servidor, banco de dados nem serviço pago.
