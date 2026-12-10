/* ==========================================================================
   AREA DE PERSONALIZACAO #2: IDENTIDADE DA MARCA, TEXTOS E REGRAS DA LOJA
   ==========================================================================
   Edite os valores abaixo para deixar o projeto com a sua cara!
   Cada campo tem um comentario explicando onde ele aparece na pagina.
   ========================================================================== */

window.AppConfig = {
  /* --- Identidade da Loja (PERSONALIZE AQUI) --- */
  brand: {
    name: "TechCore Commerce",
    badge: "TC",
    tagline: "Hardware, Serviços de TI & Locação",
    topbarMessage: "Frete grátis simulado acima de R$ 499,00 | Cupom: TECH10",
    contactText: "Suporte & Vendas TI: (61) 99999-0000",
    aboutFooter:
      "Plataforma completa de comércio eletrônico em TI desenvolvida para a disciplina Programação para Web Designers.",
    studentAuthor: "Ícaro Nunes Nepomuceno (Grupo 2)", // Altere se desejar
    githubRepoUrl: "https://github.com/seu-usuario/seu-repositorio" // Cole o link do seu GitHub aqui
  },

  /* --- Banner Principal da Home (PERSONALIZE AQUI) --- */
  hero: {
    pill: "⚡ Soluções Completas em Tecnologia da Informação",
    title: "Hardware, Serviços de TI e Locação em um só lugar.",
    description:
      "Monte sua estação de trabalho, contrate assistência técnica especializada ou alugue notebooks e servidores com cálculo instantâneo.",
    stats: [
      { value: "+120", label: "Itens e planos TI" },
      { value: "24h", label: "Suporte remoto ágil" },
      { value: "100%", label: "Responsivo e acessível" }
    ],
    /* Banners promocionais rotativos no card da direita */
    promoSlides: [
      {
        badge: "OFERTA RELÂMPAGO",
        title: "Upgrade Gamer & Workstation",
        text: "Placas de vídeo, SSDs NVMe e periféricos com até 20% OFF + cupom TECH10.",
        ctaText: "Ver Ofertas",
        ctaTarget: "#ofertas"
      },
      {
        badge: "ASSISTÊNCIA & REDES",
        title: "Diagnóstico e Suporte em TI",
        text: "Formatação, manutenção preventiva, cabeamento estruturado e consultoria empresarial.",
        ctaText: "Agendar Serviço",
        ctaTarget: "#servicos"
      },
      {
        badge: "LOCAÇÃO CORPORATIVA",
        title: "Alugue Notebooks e Servidores",
        text: "Equipamentos prontos para eventos, treinamentos e empresas com diária flexível.",
        ctaText: "Simular Locação",
        ctaTarget: "#locacao"
      }
    ]
  },

  /* --- 7 Perfis de Negocio do Escopo (PERSONALIZE ICONES/TITULOS) --- */
  businessProfiles: [
    { icon: "🖥️", label: "Loja de Hardware", target: "#catalogo" },
    { icon: "🛠️", label: "Assistência Técnica", target: "#servicos" },
    { icon: "💿", label: "Venda de Softwares", target: "#catalogo" },
    { icon: "🌐", label: "Hospedagem de Sites", target: "#catalogo" },
    { icon: "📦", label: "Locação de Equipamentos", target: "#locacao" },
    { icon: "📊", label: "Consultoria em TI", target: "#servicos" },
    { icon: "🎧", label: "Suporte Remoto", target: "#servicos" }
  ],

  /* --- Cupons e Regras de Frete Ficticio (PERSONALIZE AQUI) --- */
  coupons: {
    TECH10: 0.10, // 10% de desconto
    ALUNO15: 0.15 // 15% de desconto
  },

  shipping: {
    freeThreshold: 499,
    methods: {
      economica: { label: "Econômica (5 dias úteis)", basePrice: 24.9 },
      expressa: { label: "Expressa (2 dias úteis)", basePrice: 49.9 },
      retirada: { label: "Retirar na Loja", basePrice: 0 }
    }
  }
};
