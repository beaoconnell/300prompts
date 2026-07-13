# AGENTS.md

## Visão geral

Este projeto é a landing page de vendas do Prompt Premium, uma biblioteca digital de prompts de IA. A interface preserva uma identidade escura, tecnológica e cinematográfica, com foco em clareza de oferta, responsividade e conversão.

## Stack

- TanStack Start
- React 19
- TanStack Router
- TypeScript em modo estrito
- Vite
- Tailwind CSS 4
- Lucide React
- Netlify

## Arquitetura

- `src/routes/__root.tsx` define o documento HTML, idioma, metadados de SEO e carregamento dos estilos globais.
- `src/routes/index.tsx` contém a página principal, os dados locais dos exemplos de prompts e as interações de menu, busca e filtros.
- `src/styles.css` concentra tokens visuais, layout, componentes, breakpoints e preferências de movimento.
- `src/router.tsx` cria a instância do roteador baseada na árvore de rotas gerada pelo TanStack.
- `public/` armazena arquivos estáticos servidos diretamente.

## Convenções

- Componentes React usam PascalCase e funções/variáveis usam camelCase.
- Textos visíveis ao usuário permanecem em português do Brasil.
- Ícones vêm de `lucide-react`; não usar emojis como elementos de interface.
- Cores, espaçamentos e superfícies devem reutilizar as variáveis declaradas em `:root`.
- Alterações visuais devem preservar a paleta escura com acentos violeta e ciano, o vidro sutil e a atmosfera premium.
- Animações devem usar somente `transform` e `opacity`, respeitando `prefers-reduced-motion`.
- A página deve continuar funcional a partir de 320px de largura, sem rolagem horizontal.

## Checkout e preço

O valor oficial exibido é `R$ 79,99`. Todos os CTAs de aquisição usam a constante `CHECKOUT_URL` em `src/routes/index.tsx`. Não duplicar links de checkout em outros arquivos; atualizar a constante quando necessário para manter todos os botões consistentes.

## Conteúdo e conversão

- A hero deve explicar rapidamente o produto, o público e o benefício principal.
- CTAs primários levam ao checkout; links de navegação interna não devem parecer ações de compra.
- O catálogo é uma prévia do produto e seus botões também são CTAs de aquisição.
- Evitar promessas não verificáveis, depoimentos inventados e métricas falsas.

## Responsividade

Os breakpoints principais ficam em `980px`, `720px` e `380px`. Ao adicionar novos blocos, começar pelo comportamento em telas pequenas e verificar textos longos, botões, grids, elementos absolutos e áreas de toque.

## Comandos

```bash
npm run dev
npm run build
```

O deploy na Netlify usa `vite build` e publica `dist/client`, conforme `netlify.toml`.
