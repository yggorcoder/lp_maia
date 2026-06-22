/**
 * ═══════════════════════════════════════════════════════════════
 *  MAIA — Meus Agentes de IA
 *  Landing page para divulgação do sales_smart_agents
 * ═══════════════════════════════════════════════════════════════
 */

export const config = {
  // ── Identidade ──────────────────────────────────────────────
  name: "MAIA",
  fullName: "MAIA — Meus Agentes de IA",
  nameParts: { first: "MA", highlight: "IA" },
  tagline: "Meus Agentes de IA",

  // URL canônica. Na Vercel sem domínio próprio: https://NOME-DO-PROJETO.vercel.app
  // Após o 1º deploy, confira a URL em vercel.com e ajuste siteUrl + VITE_SITE_URL se o nome do projeto for outro.
  siteUrl: "https://lp-maia.vercel.app",
  domainApex: "lp-maia.vercel.app", // sem redirect www; só relevante se adicionar domínio próprio depois
  appUrl: "https://lp-maia.vercel.app", // troque pela URL do app (ex.: Render) quando tiver

  // ── Contato ─────────────────────────────────────────────────
  phone: {
    whatsapp: "5581991617703", // +55 81 99161-7703
    display: "+55 (81) 99161-7703",
  },
  whatsapp: {
    defaultMessage:
      "Olá! Vi o site da MAIA e gostaria de saber mais sobre os agentes de IA para WhatsApp.",
    quoteMessage: (feature) =>
      `Olá! Tenho interesse na funcionalidade "${feature}" da MAIA. Podem me ajudar?`,
  },

  social: {
    instagram: {
      url: "https://instagram.com/maia.agentes",
      handle: "@maia.agentes",
    },
  },

  location: {
    street: "",
    neighborhood: "",
    city: "São Paulo",
    state: "SP",
    badge: "Meus Agentes de IA",
    mapsQuery: "",
    showInFooter: false,
    showMap: false,
  },

  // ── SEO ─────────────────────────────────────────────────────
  seo: {
    title: "MAIA | Agentes de IA para WhatsApp — CRM e Automação",
    description:
      "MAIA (Meus Agentes de IA): plataforma brasileira de CRM e agentes de inteligência artificial para WhatsApp. Vendas, suporte, handoff humano, campanhas e API oficial Meta.",
    ogTitle: "MAIA | Meus Agentes de IA para WhatsApp",
    ogDescription:
      "Automatize vendas e suporte no WhatsApp com agentes de IA, CRM integrado, base de conhecimento e API oficial da Meta.",
    twitterDescription:
      "CRM + agentes de IA para WhatsApp. Vendas, suporte, campanhas e handoff humano.",
  },

  // ── Hero ────────────────────────────────────────────────────
  hero: {
    title: "MAIA",
    titleGradient: "Agentes de IA",
    titleRest: "que vendem, atendem e escalam no WhatsApp",
    subtitle:
      "Plataforma completa para criar múltiplos agentes inteligentes com CRM, base de conhecimento, handoff para humanos e integração oficial com a API do WhatsApp.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1920&q=80&auto=format&fit=crop",
    imageAlt: "Interface de inteligência artificial e automação",
    ctaPrimary: "Agendar Demonstração",
    ctaSecondary: "Ver Recursos",
  },

  // ── Sobre ───────────────────────────────────────────────────
  about: {
    text: "A MAIA nasceu para empresas que vivem no WhatsApp. Centralize conversas, treine agentes com seus documentos, acompanhe leads no CRM e assuma o chat quando a IA precisar de um humano — tudo em uma única plataforma, em português e pronta para escalar.",
    highlights: [
      {
        icon: "Bot",
        title: "Multiagentes Inteligentes",
        description:
          "Perfis de vendas (SDR, Closer, Agendador) e suporte (L1/L2) com roteamento automático de intenção.",
      },
      {
        icon: "BookOpen",
        title: "Base de Conhecimento (RAG)",
        description:
          "Envie PDFs, planilhas e áudios. Os agentes respondem com base no conteúdo da sua empresa.",
      },
      {
        icon: "Shield",
        title: "API Oficial Meta",
        description:
          "Conecte via Embedded Signup da Meta ou QR Code. Campanhas com templates aprovados.",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Crie seus agentes",
        description: "Defina nome, tom de voz, objetivo e perfil — vendas ou suporte.",
      },
      {
        step: "02",
        title: "Conecte o WhatsApp",
        description: "API oficial da Meta ou conexão rápida por QR Code.",
      },
      {
        step: "03",
        title: "Acompanhe e escale",
        description: "CRM, métricas, campanhas proativas e handoff para sua equipe.",
      },
    ],
  },

  // ── Recursos (seção serviços) ───────────────────────────────
  services: {
    sectionTitle: "Recursos da",
    sectionTitleAccent: "Plataforma",
    introHighlights: ["automatizar", "qualificar", "converter"],
    introSuffix: "seu atendimento no WhatsApp.",
    mainSectionTitle: "Principais",
    mainSectionAccent: "Funcionalidades",
    cardCta: "Quero saber mais",
    main: [
      {
        title: "CRM Integrado",
        description:
          "Histórico completo de conversas, tags, resumos com IA, sentimento e potencial de receita por cliente.",
        category: "CRM",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop",
        alt: "Dashboard de CRM e analytics",
      },
      {
        title: "Handoff Humano",
        description:
          "Caixa de entrada para gerentes assumirem conversas, pausar a IA e responder direto pelo painel.",
        category: "Equipe",
        image:
          "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80&auto=format&fit=crop",
        alt: "Equipe colaborando em atendimento",
      },
      {
        title: "Campanhas Proativas",
        description:
          "Disparos em massa com templates oficiais da Meta ou mensagens livres, com follow-up automático.",
        category: "Marketing",
        image:
          "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80&auto=format&fit=crop",
        alt: "Campanhas e automação de mensagens",
      },
    ],
    detailing: {
      title: "Mais",
      titleAccent: "Recursos",
      subtitle: "Tudo que sua operação de WhatsApp precisa em um só lugar.",
      items: [
        {
          title: "Agenda Inteligente",
          description: "Agentes agendam reuniões e compromissos direto na conversa.",
          icon: "Calendar",
        },
        {
          title: "Analytics em Tempo Real",
          description: "KPIs de vendas e suporte com gráficos e filtros por período.",
          icon: "BarChart3",
        },
        {
          title: "Multiusuário",
          description: "Perfis admin, gerente e analista com controle de acesso por equipe.",
          icon: "Users",
        },
      ],
    },
    footerList: [
      "Agentes de IA para WhatsApp",
      "CRM e Handoff Humano",
      "Campanhas e API Meta",
    ],
  },

  // ── Planos ──────────────────────────────────────────────────
  pricing: {
    title: "Planos",
    titleAccent: "simples",
    subtitle: "Comece grátis e escale conforme sua operação cresce.",
    plans: [
      {
        name: "Gratuito",
        price: "0",
        period: "/mês",
        features: [
          "1 Agente de IA",
          "100 mensagens/mês",
          "CRM básico",
          "Suporte por e-mail",
        ],
        cta: "Começar grátis",
        highlighted: false,
      },
      {
        name: "Profissional",
        price: "49",
        period: "/mês",
        features: [
          "5 Agentes de IA",
          "1.000 mensagens/mês",
          "CRM completo",
          "Suporte prioritário",
        ],
        cta: "Assinar agora",
        highlighted: true,
      },
      {
        name: "Empresarial",
        price: "99",
        period: "/mês",
        features: [
          "Agentes ilimitados",
          "Mensagens ilimitadas",
          "Recursos avançados",
          "Suporte dedicado 24/7",
        ],
        cta: "Falar com vendas",
        highlighted: false,
      },
    ],
  },

  // ── Contato ───────────────────────────────────────────────────
  contact: {
    badge: "Demonstração gratuita",
    title: "Pronto para ter seus agentes de IA no WhatsApp?",
    text: "Fale com nosso time e veja a MAIA em ação — do primeiro agente ao CRM completo.",
    cta: "Chamar no WhatsApp",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Reunião de demonstração de produto",
  },

  // ── Rodapé ────────────────────────────────────────────────────
  footer: {
    tagline: "Meus Agentes de IA — CRM e automação inteligente para WhatsApp.",
    legalLine: "Brasil — Plataforma de Agentes de IA para WhatsApp",
    featuresColumnTitle: "Recursos",
  },

  // ── Navegação ─────────────────────────────────────────────────
  nav: [
    { href: "#recursos", label: "Recursos" },
    { href: "#planos", label: "Planos" },
    { href: "#sobre", label: "Sobre" },
    { href: "#contato", label: "Contato" },
  ],

  theme: {
    accent: "#6366f1",
    accentHover: "#818cf8",
    accentShine: "#a5b4fc",
  },
};
