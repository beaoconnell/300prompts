# Prompt Premium

Landing page de vendas da biblioteca **Prompt Premium**, um produto digital com 300 prompts de inteligência artificial para criadores, profissionais de marketing e empreendedores.

## Tecnologias

- TanStack Start e TanStack Router
- React 19 e TypeScript
- Vite
- Tailwind CSS 4 como base de processamento de estilos
- Lucide React para ícones
- Netlify para hospedagem e deploy

## Principais recursos

- Layout responsivo desenvolvido para funcionar de 320px a telas desktop amplas
- Hero orientada à clareza da oferta e conversão
- Catálogo interativo com busca e filtros por categoria
- Navegação mobile acessível
- Estados de hover, foco visual e suporte a redução de movimento
- CTAs de compra centralizados no checkout oficial da Hotmart
- Metadados básicos de SEO e compartilhamento social

## Desenvolvimento local

Instale as dependências e inicie o ambiente de desenvolvimento:

```bash
npm install
npm run dev
```

O servidor Vite fica disponível, por padrão, em `http://localhost:3000`.

Para testar com a emulação da plataforma Netlify:

```bash
netlify dev --port 8889
```

## Estrutura principal

- `src/routes/index.tsx`: conteúdo, componentes e comportamento da landing page
- `src/routes/__root.tsx`: documento raiz e metadados
- `src/styles.css`: sistema visual, responsividade e animações
- `src/router.tsx`: configuração do TanStack Router
- `netlify.toml`: configuração de build e desenvolvimento na Netlify
