import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  CircleCheck,
  Clock3,
  Copy,
  Gauge,
  Layers3,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  WandSparkles,
  X,
  Zap,
} from 'lucide-react'
import { useMemo, useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const CHECKOUT_URL =
  'https://pay.hotmart.com/E105927048V?checkoutMode=10&bid=1783895282079'

const prompts = [
  {
    number: '142',
    category: 'Marketing',
    level: 'Avançado',
    title: 'Análise e melhoria de anúncio',
    description:
      'Encontre gargalos de campanha e transforme dados de tráfego em decisões práticas.',
    tags: ['Meta Ads', 'ROAS', 'Copy'],
    accent: 'orange',
  },
  {
    number: '221',
    category: 'Automação',
    level: 'Essencial',
    title: 'Chatbot de atendimento',
    description:
      'Estruture um fluxo de vendas humanizado para atender, qualificar e converter.',
    tags: ['WhatsApp', 'ManyChat', 'IA'],
    accent: 'green',
  },
  {
    number: '193',
    category: 'Conteúdo',
    level: 'Intermediário',
    title: 'Repurposing 1 → 10',
    description:
      'Transforme uma única ideia em conteúdos adaptados para diferentes plataformas.',
    tags: ['Instagram', 'TikTok', 'Threads'],
    accent: 'blue',
  },
  {
    number: '246',
    category: 'Design',
    level: 'Premium',
    title: 'Criativos cinematográficos',
    description:
      'Crie direções visuais de campanha com acabamento de agência internacional.',
    tags: ['Midjourney', 'Ads', 'Creative'],
    accent: 'purple',
  },
  {
    number: '074',
    category: 'Marketing',
    level: 'Essencial',
    title: 'Oferta de alta conversão',
    description:
      'Organize promessa, mecanismo, bônus e garantia em uma oferta clara e convincente.',
    tags: ['Oferta', 'Vendas', 'Copy'],
    accent: 'green',
  },
  {
    number: '288',
    category: 'Conteúdo',
    level: 'Premium',
    title: 'Roteiro de vídeo magnético',
    description:
      'Construa roteiros com abertura forte, retenção e chamada para ação natural.',
    tags: ['YouTube', 'Reels', 'Storytelling'],
    accent: 'purple',
  },
]

const benefits = [
  {
    icon: Gauge,
    title: 'Produza em minutos',
    text: 'Pare de começar do zero. Use estruturas prontas para chegar mais rápido a respostas úteis.',
  },
  {
    icon: Target,
    title: 'Prompts com objetivo',
    text: 'Cada comando foi organizado para apoiar marketing, vendas, conteúdo e operação.',
  },
  {
    icon: Bot,
    title: 'Use na sua IA favorita',
    text: 'Compatível com ChatGPT, Claude, Gemini e outras ferramentas de inteligência artificial.',
  },
  {
    icon: Layers3,
    title: 'Biblioteca organizada',
    text: 'Encontre o prompt certo por categoria, sem depender de arquivos confusos ou listas soltas.',
  },
]

const categories = ['Todos', 'Marketing', 'Conteúdo', 'Automação', 'Design']

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [searchTerm, setSearchTerm] = useState('')

  const visiblePrompts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase('pt-BR')

    return prompts.filter((prompt) => {
      const matchesCategory =
        activeCategory === 'Todos' || prompt.category === activeCategory
      const searchableText = [
        prompt.title,
        prompt.description,
        prompt.category,
        ...prompt.tags,
      ]
        .join(' ')
        .toLocaleLowerCase('pt-BR')

      return matchesCategory && searchableText.includes(normalizedSearch)
    })
  }, [activeCategory, searchTerm])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Prompt Premium — início">
          <span className="brand-mark">
            <Sparkles size={14} strokeWidth={2.4} />
          </span>
          <span>PROMPT<span className="brand-separator">.</span>PREMIUM</span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
          <a href="#beneficios" onClick={closeMenu}>Benefícios</a>
          <a href="#catalogo" onClick={closeMenu}>Prompts</a>
          <a href="#oferta" onClick={closeMenu}>Oferta</a>
          <a className="mobile-buy-link" href={CHECKOUT_URL} onClick={closeMenu}>
            Comprar por R$ 79,99 <ArrowRight size={17} />
          </a>
        </nav>

        <a className="header-cta" href={CHECKOUT_URL}>
          Comprar agora <ArrowRight size={16} />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow reveal-one">
            <span className="eyebrow-dot" />
            Biblioteca premium · Edição 2026
          </div>

          <h1 className="reveal-two">
            300 prompts para fazer a IA <span>trabalhar a favor do seu negócio.</span>
          </h1>

          <p className="hero-description reveal-three">
            Um arsenal prático para <strong>criadores, profissionais de marketing e empreendedores</strong> produzirem melhor, venderem mais e economizarem horas de trabalho.
          </p>

          <div className="hero-actions reveal-four">
            <a className="button button-primary" href={CHECKOUT_URL}>
              Quero acesso imediato <ArrowRight size={19} />
            </a>
            <a className="button button-secondary" href="#catalogo">
              Explorar a biblioteca <ChevronRight size={18} />
            </a>
          </div>

          <div className="hero-proof reveal-four">
            <div className="proof-avatars" aria-hidden="true">
              <span>AI</span><span>MK</span><span>CR</span>
            </div>
            <p><strong>Acesso imediato e vitalício</strong><br />Pagamento único de R$ 79,99</p>
          </div>
        </div>

        <div className="hero-visual reveal-three" aria-label="Prévia da biblioteca de prompts">
          <div className="visual-orbit orbit-one" aria-hidden="true" />
          <div className="visual-orbit orbit-two" aria-hidden="true" />
          <div className="product-window">
            <div className="window-bar">
              <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
              <span>Prompt Library / Marketing</span>
              <WandSparkles size={15} />
            </div>
            <div className="window-body">
              <aside className="window-sidebar" aria-label="Categorias da prévia">
                <div className="sidebar-brand"><Sparkles size={14} /> PP</div>
                <span className="active"><Zap size={15} /> Destaques</span>
                <span><Target size={15} /> Marketing</span>
                <span><Copy size={15} /> Conteúdo</span>
                <span><Bot size={15} /> Automação</span>
              </aside>
              <div className="window-content">
                <div className="content-heading">
                  <div><small>PROMPT #142</small><h2>Análise de anúncios</h2></div>
                  <span className="status"><i /> Premium</span>
                </div>
                <p className="prompt-preview">
                  Atue como um estrategista de mídia sênior. Analise os dados da campanha, identifique os principais gargalos e apresente um plano de otimização...
                </p>
                <div className="preview-stats">
                  <div><small>Objetivo</small><strong>Conversão</strong></div>
                  <div><small>Tempo estimado</small><strong>4 min</strong></div>
                </div>
                <div className="copy-bar"><CircleCheck size={17} /> Estrutura pronta para copiar <span>⌘ C</span></div>
              </div>
            </div>
          </div>

          <div className="float-chip chip-top"><Zap size={15} /> 300+ prompts testados</div>
          <div className="float-card">
            <span className="float-icon"><Clock3 size={17} /></span>
            <div><small>Tempo economizado</small><strong>10h+ por semana</strong></div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Informações do produto">
        <div className="trust-item"><strong>300+</strong><span>prompts práticos</span></div>
        <div className="trust-divider" />
        <div className="trust-item"><strong>11</strong><span>categorias estratégicas</span></div>
        <div className="trust-divider" />
        <div className="trust-item"><strong>Vitalício</strong><span>acesso à biblioteca</span></div>
        <div className="trust-divider" />
        <div className="trust-item"><strong>7 dias</strong><span>de garantia</span></div>
      </section>

      <section className="content-section section-shell" id="beneficios">
        <div className="section-heading left-heading">
          <span className="section-kicker"><span /> O que muda na prática</span>
          <h2>Menos tentativa e erro.<br /><em>Mais execução.</em></h2>
          <p>Não é uma lista aleatória de comandos. É um sistema para transformar ideias em entregas melhores, com muito menos atrito.</p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <article className={`benefit-card benefit-${index + 1}`} key={benefit.title}>
                <div className="benefit-number">0{index + 1}</div>
                <span className="benefit-icon"><Icon size={23} /></span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="content-section catalog-section" id="catalogo">
        <div className="section-shell">
          <div className="section-heading centered-heading">
            <span className="section-kicker"><span /> Prévia da biblioteca</span>
            <h2>Prompts construídos para <em>trabalho real.</em></h2>
            <p>Explore alguns exemplos do material que você recebe imediatamente após a compra.</p>
          </div>

          <div className="catalog-tools">
            <label className="search-box">
              <Search size={18} />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Buscar por prompt, objetivo ou ferramenta..."
                aria-label="Buscar prompts"
              />
            </label>
            <div className="filters" aria-label="Filtrar por categoria">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={activeCategory === category ? 'active' : ''}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="prompt-grid">
            {visiblePrompts.map((prompt) => (
              <article className="prompt-card" key={prompt.number}>
                <div className="prompt-topline">
                  <span className="prompt-number">#{prompt.number}</span>
                  <span className={`prompt-level ${prompt.accent}`}>{prompt.level}</span>
                </div>
                <span className="prompt-category">{prompt.category}</span>
                <h3>{prompt.title}</h3>
                <p>{prompt.description}</p>
                <div className="prompt-tags">
                  {prompt.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <a href={CHECKOUT_URL} className="prompt-cta">
                  Acessar biblioteca completa <ArrowRight size={17} />
                </a>
              </article>
            ))}
          </div>

          {visiblePrompts.length === 0 && (
            <div className="empty-state">
              <Search size={28} />
              <h3>Nenhum exemplo encontrado</h3>
              <p>Tente outro termo ou selecione uma categoria diferente.</p>
            </div>
          )}
        </div>
      </section>

      <section className="content-section section-shell offer-section" id="oferta">
        <div className="offer-copy">
          <span className="section-kicker"><span /> Acesso completo</span>
          <h2>Seu novo sistema de produtividade com IA.</h2>
          <p>Tenha o prompt certo à mão para produzir conteúdo, criar campanhas, automatizar tarefas e tomar decisões com mais clareza.</p>

          <div className="offer-assurances">
            <div><ShieldCheck size={21} /><span><strong>Compra protegida</strong>Checkout seguro pela Hotmart</span></div>
            <div><CircleCheck size={21} /><span><strong>Garantia de 7 dias</strong>Você pode testar sem risco</span></div>
          </div>
        </div>

        <article className="pricing-card">
          <div className="pricing-glow" aria-hidden="true" />
          <div className="pricing-label"><Sparkles size={15} /> Oferta de lançamento</div>
          <h3>Prompt Premium</h3>
          <p className="pricing-subtitle">Biblioteca completa · Edição 2026</p>

          <div className="price-block">
            <span className="old-price">De R$ 497,00</span>
            <div className="price"><span>R$</span> 79<sup>,99</sup></div>
            <small>pagamento único · acesso vitalício</small>
          </div>

          <ul className="pricing-list">
            <li><Check size={17} /> 300 prompts premium organizados</li>
            <li><Check size={17} /> 11 categorias estratégicas</li>
            <li><Check size={17} /> Templates prontos para personalizar</li>
            <li><Check size={17} /> Atualizações futuras incluídas</li>
            <li><Check size={17} /> Acesso imediato após a compra</li>
          </ul>

          <a className="button button-primary pricing-button" href={CHECKOUT_URL}>
            Liberar meu acesso agora <ArrowRight size={19} />
          </a>
          <p className="secure-note"><ShieldCheck size={14} /> Pagamento processado com segurança</p>
        </article>
      </section>

      <section className="final-cta section-shell">
        <div>
          <span className="section-kicker"><span /> Comece agora</span>
          <h2>Seu próximo grande resultado pode começar com o prompt certo.</h2>
        </div>
        <a className="button button-primary" href={CHECKOUT_URL}>
          Quero os 300 prompts por R$ 79,99 <ArrowRight size={19} />
        </a>
      </section>

      <footer>
        <div className="footer-inner section-shell">
          <a className="brand" href="#top">
            <span className="brand-mark"><Sparkles size={14} /></span>
            <span>PROMPT<span className="brand-separator">.</span>PREMIUM</span>
          </a>
          <p>Produto digital para criadores, profissionais de marketing e empreendedores.</p>
          <span>© 2026 Prompt Premium</span>
        </div>
      </footer>
    </main>
  )
}
