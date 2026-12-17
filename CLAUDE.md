# Project: [projeto1]

Site vitrine + catálogo do Ateliê PopArtes. **Site 100% estático** publicado no GitHub Pages:
https://yasmimsehn2001-art.github.io/rep1/

## Tech Stack
- Next.js 16 (App Router) com `output: "export"`, React 19, TypeScript
- TailwindCSS 4, shadcn/ui
- React Hook Form + Zod (validação no navegador)
- Server Component First (renderizados no build, viram HTML estático)

## Commands
- `npm run dev` — servidor local (porta 3000)
- `npm run build` — gera o site estático em `out/`
- `npm run images` — aplica as regras de imagem em `public/imagens/produtos/` e atualiza `content/products.json` (`--check` só relata)
- No PowerShell, se `npm` for bloqueado por política de scripts: usar `npm.cmd run dev`

## Deploy
- Todo push no `main` dispara `.github/workflows/deploy-pages.yml`, que faz o build e publica no GitHub Pages
- O workflow define `NEXT_PUBLIC_BASE_PATH=/rep1`; localmente fica vazio
- Para testar o build como no Pages (Git Bash): `MSYS_NO_PATHCONV=1 NEXT_PUBLIC_BASE_PATH=/rep1 npm run build`

## Architecture
- App Router: rotas em `app/`, agrupadas por `(grupo)/`
- Server Components por padrão — só adicionar `'use client'` quando usar hooks/eventos/browser APIs
- **Sem servidor em produção**: NÃO usar Server Actions, Route Handlers, `cookies()`, `headers()`, middleware nem `searchParams` em página
  - Query string (`?categoria=`) é lida no client com `useSearchParams()` dentro de `<Suspense>` (ex.: `components/catalog.tsx`)
  - Formulários validam com Zod no navegador e abrem o WhatsApp (`lib/order-message.ts` + `lib/whatsapp.ts`)
- Rotas dinâmicas precisam de `generateStaticParams()` + `export const dynamicParams = false`
- Produtos ficam em `content/products.json` e categorias em `content/categorias/<id>.json` (um arquivo por categoria; o nome do arquivo é o id), ambos editados pelo painel Pages CMS (`.pages.yml`). NUNCA colocar dados em `lib/products.ts`: ele só lê o conteúdo e valida com `types/content-schema.ts` (o build falha se for inválido)
  - `scripts/sync-categories.mjs` junta as categorias em `content/categories.generated.json` (não versionado), automaticamente antes de `dev`, `build` e `type-check`
  - No produto, `category` guarda o caminho do arquivo (`content/categorias/funko.json`, campo `reference` do painel); o schema reduz para o id
  - Campo novo de produto: atualizar juntos `types/product.ts`, `types/content-schema.ts` e `.pages.yml`
  - Campo novo de categoria: atualizar juntos `types/product.ts`, `types/content-schema.ts` e a coleção `categorias` em `.pages.yml`
  - Categorias são criadas/apagadas pelo painel: não existe lista fixa de ids no código
- Contatos e textos da loja ficam em `lib/store-config.ts`
- `components/ui/` — primitivos reutilizáveis (shadcn)
- `components/` — componentes de feature
- `lib/` — helpers e configurações
- `types/` — tipos globais e schemas Zod compartilhados

## Code Style
- NEVER use `any` explícito — usar `unknown` + type guard
- Imports: ES modules (import/export), sem require()
- Tailwind only — sem CSS inline, sem styled-components
- Novos design tokens vão no bloco `@theme` de `app/globals.css` antes de usar (Tailwind 4 não usa `tailwind.config.ts`)
- Nomes de arquivo: kebab-case. Componentes: PascalCase

## Environment Variables
- Tudo que o site usa vai parar no HTML/JS público — NUNCA colocar segredos (API keys, senhas) no projeto
- `NEXT_PUBLIC_BASE_PATH` é o único env usado (definido pelo workflow de deploy)

## Workflow
- ALWAYS run `npm run type-check && npm run lint` após uma série de mudanças
- Antes de mudanças grandes, rodar `npm run build` para garantir que o export estático continua funcionando
- Branch naming: `feat/`, `fix/`, `chore/` + descrição em kebab-case
- Commits em inglês, imperativo: "add OAuth callback handler"

## Imagens novas — validar SEMPRE
Sempre que uma imagem nova for adicionada (em `public/` ou referenciada em `content/products.json`, `lib/store-config.ts` etc.), validar ANTES de usar/commitar. Para fotos de produto, rodar `npm run images`: ele aplica as regras abaixo e atualiza os caminhos (o mesmo script roda no deploy e corrige fotos enviadas pelo painel):
- **Tipo de arquivo:** só `.jpg`/`.jpeg`, `.png`, `.webp`, `.gif`, `.svg` ou `.ico`. Qualquer outro (`.heic`, `.heif`, `.tiff`, `.bmp`, `.avif` de celular etc.) → converter para `.jpg` com `sharp` (já instalado) e atualizar os caminhos
- **Dimensão:** no máximo ~1600px no lado maior → se passar, redimensionar com `sharp` (`resize({ width/height: 1600, withoutEnlargement: true })`, respeitando a orientação com `.rotate()`)
- **Peso:** fotos até ~500 KB → se passar, recomprimir (`jpeg({ quality: 82, mozjpeg: true })` ou `webp`)
- **Nome:** kebab-case, sem acentos nem espaços (ex.: `funko-wandinha-1.jpg`)
- **Caminho:** confirmar que o arquivo existe e que o caminho no código bate exatamente (maiúsculas/minúsculas importam no GitHub Pages, que roda em Linux)
- Exceção: o GIF animado da marca não deve ser redimensionado/recomprimido com `sharp` (perde a animação)
- Informar ao usuário o que foi convertido/reduzido (tamanho antes → depois)

## Common Gotchas
- Imagens: sempre via `next/image` sem `unoptimized` — o loader `lib/image-loader.ts` adiciona o base path `/rep1`. Caminho escrito à mão (`<img src="/...">`, CSS `url()`) quebra no Pages
- Links internos sempre com `next/link` (ele já adiciona o base path)
- Links públicos completos (mensagens de WhatsApp, pré-visualização Open Graph) usam `absoluteUrl()` / `productUrl()` de `lib/asset-path.ts`, baseados em `storeConfig.siteUrl` — WhatsApp mostra a foto do produto quando a mensagem tem o link da página dele numa linha própria
- Não há otimização de imagem em produção: fotos novas em `public/imagens/` devem ser `.jpg`/`.png`/`.webp` (nada de `.heic`) e de tamanho razoável (até ~1600px)
- Imagens externas (`https://...`) passam pelo loader sem alteração e sem otimização — prefira salvar a imagem em `public/`
