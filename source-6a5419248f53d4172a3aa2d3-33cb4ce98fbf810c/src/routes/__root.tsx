import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: 'Prompt Premium — 300 Prompts de IA para Negócios' },
      {
        name: 'description',
        content:
          'Biblioteca com 300 prompts premium para criadores, profissionais de marketing e empreendedores produzirem melhor com inteligência artificial.',
      },
      { name: 'theme-color', content: '#070a13' },
      { property: 'og:title', content: 'Prompt Premium — 300 Prompts de IA' },
      {
        property: 'og:description',
        content: 'Produza melhor, venda mais e economize horas de trabalho com prompts prontos para usar.',
      },
      { property: 'og:type', content: 'website' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Sora:wght@500;600;700&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
