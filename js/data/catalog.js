/* ==========================================================================
   AREA DE PERSONALIZACAO #3: CATALOGO (PRODUTOS, SERVICOS E LOCACAO)
   ==========================================================================
   Voce pode adicionar, remover ou renomear itens abaixo.
   Para usar fotos reais suas, salve o arquivo em assets/img/ e troque
   o caminho no campo "image" (ex.: "assets/img/minha-foto.jpg").
   ========================================================================== */

window.CatalogData = {
  categories: [
    {
      id: "hardware",
      icon: "⚙️",
      name: "Hardware & Peças",
      description: "Placas de vídeo, SSDs, processadores e memória RAM.",
      action: "filter"
    },
    {
      id: "perifericos",
      icon: "⌨️",
      name: "Periféricos",
      description: "Teclados mecânicos, mouses gamers, headsets e monitores.",
      action: "filter"
    },
    {
      id: "software",
      icon: "💿",
      name: "Softwares & Licenças",
      description: "Sistemas operacionais, suítes Office, antivírus e IDEs.",
      action: "filter"
    },
    {
      id: "hospedagem",
      icon: "🌐",
      name: "Hospedagem de Sites",
      description: "Planos Cloud, domínios, certificado SSL e e-mail corporativo.",
      action: "filter"
    },
    {
      id: "servicos",
      icon: "🛠️",
      name: "Serviços de TI",
      description: "Formatação, manutenção, redes, cabeamento e segurança.",
      action: "scroll",
      target: "#servicos"
    },
    {
      id: "locacao",
      icon: "📦",
      name: "Locação de Equipamentos",
      description: "Notebooks, projetores, servidores e roteadores sob demanda.",
      action: "scroll",
      target: "#locacao"
    }
  ],

  products: [
    {
      id: "prod-gpu-rtx",
      name: "Placa de Vídeo ASUS Dual GeForce RTX 4060 OC 8GB GDDR6",
      category: "hardware",
      categoryLabel: "Hardware",
      image: "assets/img/rtx-4060-asus.jpg",
      description: "Edição OC com arquitetura NVIDIA Ada Lovelace, DLSS 3, Ray Tracing e duas ventoinhas Axial-tech.",
      specs: "ASUS Dual OC • 8GB GDDR6 • 128-bit • PCIe 4.0 • HDMI 2.1a + 3x DisplayPort 1.4a",
      price: 2199.9,
      oldPrice: 2599.9,
      rating: 4.9,
      reviewsCount: 128,
      featured: true,
      isOffer: true
    },
    {
      id: "prod-ssd-nvme",
      name: "SSD Kingston NV2 1TB M.2 2280 NVMe PCIe 4.0",
      category: "hardware",
      categoryLabel: "Hardware",
      image: "assets/img/ssd-kingston-nv2.jpg",
      description: "Armazenamento NVMe PCIe 4.0 x4 confiável para boot instantâneo, jogos e projetos de desenvolvimento.",
      specs: "Kingston NV2 1TB • M.2 2280 • Leitura até 3.500 MB/s • Gravação até 2.100 MB/s",
      price: 429.0,
      oldPrice: 549.0,
      rating: 4.8,
      reviewsCount: 94,
      featured: true,
      isOffer: true
    },
    {
      id: "prod-notebook-dev",
      name: "Notebook Gamer Alienware 16 Aurora Intel Core / RTX",
      category: "hardware",
      categoryLabel: "Hardware",
      image: "assets/img/notebook-alienware.png",
      description: "Alto desempenho para engenharia de software, modelagem 3D, IA local e jogos em alta taxa de quadros.",
      specs: "Tela 16\" QHD+ • Intel Core Ultra / i7 • 16GB DDR5 • SSD 1TB NVMe • Teclado Numérico",
      price: 8990.0,
      oldPrice: 9790.0,
      rating: 4.9,
      reviewsCount: 61,
      featured: true,
      isOffer: false
    },
    {
      id: "prod-kit-perifericos",
      name: "Combo Redragon Teclado Mecânico TKL RGB + Mouse Gamer",
      category: "perifericos",
      categoryLabel: "Periféricos",
      image: "assets/img/combo-redragon.webp",
      description: "Teclado mecânico compacto TKL com iluminação RGB Rainbow e mouse gamer Redragon ergonômico com botões laterais.",
      specs: "Redragon TKL ABNT2 RGB • Switches Mecânicos • Mouse Gamer 6 botões • Conexão USB",
      price: 349.9,
      oldPrice: 429.9,
      rating: 4.7,
      reviewsCount: 83,
      featured: false,
      isOffer: true
    },
    {
      id: "prod-soft-suite",
      name: "Microsoft 365 Personal — Assinatura 12 Meses",
      category: "software",
      categoryLabel: "Softwares",
      image: "assets/img/microsoft-365-personal.png",
      description: "Assinatura anual para 1 pessoa com Word, Excel, PowerPoint, recursos com IA, armazenamento em nuvem e segurança avançada.",
      specs: "Licença Original 12 meses • 1 pessoa • Até 5 dispositivos • 1TB OneDrive",
      price: 269.0,
      oldPrice: 329.0,
      rating: 4.8,
      reviewsCount: 47,
      featured: true,
      isOffer: true
    },
    {
      id: "prod-soft-antivirus",
      name: "Suite CyberShield Endpoint Security (3 Dispositivos)",
      category: "software",
      categoryLabel: "Softwares",
      image: "assets/img/software.svg",
      description: "Proteção contra ransomware, phishing, firewall inteligente e VPN corporativa integrada.",
      specs: "Windows, macOS e Android • Proteção em tempo real • Licença 12 meses",
      price: 139.9,
      oldPrice: null,
      rating: 4.6,
      reviewsCount: 39,
      featured: false,
      isOffer: false
    },
    {
      id: "prod-host-cloud",
      name: "Hospedagem Cloud Business SSD + SSL Grátis (Anual)",
      category: "hospedagem",
      categoryLabel: "Hospedagem de Sites",
      image: "assets/img/hospedagem-cloud.jpg",
      description: "Hospede sites, lojas virtuais e APIs com alta disponibilidade, certificado SSL automático e backups diários.",
      specs: "50GB NVMe • Tráfego Ilimitado • 10 contas de e-mail • SSL Let's Encrypt",
      price: 289.0,
      oldPrice: 360.0,
      rating: 4.9,
      reviewsCount: 72,
      featured: true,
      isOffer: true
    },
    {
      id: "prod-host-vps",
      name: "Servidor VPS Cloud Gerenciado 4 vCPU / 8GB RAM (Mensal)",
      category: "hospedagem",
      categoryLabel: "Hospedagem de Sites",
      image: "assets/img/servidor-vps.jpg",
      description: "Infraestrutura dedicada com acesso root, Docker pronto e suporte especializado 24/7.",
      specs: "4 vCPU • 8GB RAM • 160GB NVMe • IP Dedicado • Backup semanal",
      price: 159.0,
      oldPrice: null,
      rating: 4.8,
      reviewsCount: 29,
      featured: false,
      isOffer: false
    }
  ],

  services: [
    {
      id: "serv-formatacao",
      icon: "💻",
      name: "Formatação e Otimização",
      category: "Assistência Técnica",
      priceLabel: "A partir de R$ 120,00",
      sla: "Entrega em até 24h",
      description: "Backup completo, instalação limpa do sistema operacional, drivers atualizados e pacote essencial."
    },
    {
      id: "serv-manutencao",
      icon: "🔧",
      name: "Manutenção Preventiva e Hardware",
      category: "Assistência Técnica",
      priceLabel: "A partir de R$ 150,00",
      sla: "Diagnóstico no mesmo dia",
      description: "Limpeza interna, troca de pasta térmica, upgrade de SSD/memória e reparo de placas."
    },
    {
      id: "serv-redes",
      icon: "📡",
      name: "Configuração de Redes & Wi-Fi",
      category: "Infraestrutura",
      priceLabel: "A partir de R$ 220,00",
      sla: "Visita agendada",
      description: "Mapeamento de cobertura Wi-Fi Mesh, roteadores corporativos, VLANs e balanceamento de link."
    },
    {
      id: "serv-cabeamento",
      icon: "🔌",
      name: "Cabeamento Estruturado",
      category: "Infraestrutura",
      priceLabel: "Sob orçamento (desde R$ 350)",
      sla: "Projeto em 48h",
      description: "Passagem e certificação de cabos Cat6, organização de racks, patch panels e identificação."
    },
    {
      id: "serv-seguranca",
      icon: "🛡️",
      name: "Segurança da Informação",
      category: "Cibersegurança",
      priceLabel: "A partir de R$ 390,00",
      sla: "Auditoria inicial em 48h",
      description: "Configuração de firewall, política de backup 3-2-1, proteção contra invasões e LGPD básica."
    },
    {
      id: "serv-consultoria",
      icon: "📊",
      name: "Consultoria em TI & Suporte Remoto",
      category: "Consultoria & Suporte",
      priceLabel: "R$ 95,00 / atendimento",
      sla: "Atendimento remoto imediato",
      description: "Apoio estratégico na compra de equipamentos, migração para nuvem e resolução remota de falhas."
    }
  ],

  rentals: [
    {
      id: "rent-notebook",
      name: "Locação Notebook Corporativo i5 / 16GB RAM",
      image: "assets/img/notebook.svg",
      description: "Ideal para treinamentos, feiras, equipes temporárias e home office imediato.",
      dailyRate: 45.0,
      monthlyRate: 390.0,
      rating: 4.9,
      reviewsCount: 54
    },
    {
      id: "rent-projetor",
      name: "Locação Projetor Full HD 4.000 Lúmens + Tela",
      image: "assets/img/projector.svg",
      description: "Alta luminosidade para auditórios, palestras, salas de aula e apresentações corporativas.",
      dailyRate: 95.0,
      monthlyRate: 850.0,
      rating: 4.8,
      reviewsCount: 31
    },
    {
      id: "rent-servidor",
      name: "Locação Servidor Torre Xeon 64GB RAM RAID",
      image: "assets/img/hosting.svg",
      description: "Poder de processamento local para eventos, homologação de sistemas e bancos de dados.",
      dailyRate: 180.0,
      monthlyRate: 1650.0,
      rating: 5.0,
      reviewsCount: 18
    },
    {
      id: "rent-roteador",
      name: "Locação Roteador Enterprise Dual-WAN Wi-Fi 6",
      image: "assets/img/router.svg",
      description: "Conectividade redundante para eventos de grande porte e escritórios temporários.",
      dailyRate: 55.0,
      monthlyRate: 460.0,
      rating: 4.7,
      reviewsCount: 25
    }
  ]
};
