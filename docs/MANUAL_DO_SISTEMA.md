# Manual do Sistema — Plataforma Web Commerce de Informática

## 1. Visão Geral
Esta plataforma simula um ecossistema completo de comércio eletrônico voltado ao segmento de **Tecnologia da Informação (TI)**, reunindo em uma interface única:
1. Venda de hardware, periféricos, softwares e planos de hospedagem;
2. Contratação e agendamento de serviços técnicos de TI;
3. Locação de equipamentos corporativos por diária ou mensalidade.

---

## 2. Estrutura de Pastas e Arquivos
```text
web-commerce-ti/
├── index.html                 # Estrutura semântica HTML5 e acessibilidade
├── README.md                  # Visão geral e instruções de execução
├── css/
│   ├── theme.css              # Tokens visuais (cores, fontes, bordas, tema escuro)
│   └── styles.css             # Layout responsivo (Flexbox, Grid e Media Queries)
├── js/
│   ├── config.js              # Identidade da marca, textos, cupons e regras de frete
│   ├── storage.js             # Persistência em localStorage (usuários, pedidos, carrinho)
│   ├── app.js                 # Controlador de eventos, renderização e regras de negócio
│   └── data/
│       └── catalog.js         # Catálogo de produtos, serviços e locações
├── assets/
│   └── img/                   # Imagens/ilustrações dos produtos e equipamentos
└── docs/
    ├── MANUAL_DO_SISTEMA.md   # Este manual
    └── ROTEIRO_SLIDES.md      # Roteiro da apresentação final
```

---

## 3. Guia de Uso por Módulo

### 3.1 Página Inicial
- **Banner Promocional**: apresenta os principais destaques com alternância automática e manual pelos indicadores inferiores.
- **Perfis de Negócio**: atalhos diretos para Hardware, Assistência Técnica, Softwares, Hospedagem, Locação, Consultoria e Suporte Remoto.
- **Categorias & Ofertas**: clique em qualquer categoria para filtrar o catálogo ou navegar diretamente para a seção correspondente.

### 3.2 Catálogo de Produtos
- Utilize os botões de categoria (**Todos**, **Hardware & Peças**, **Periféricos**, **Softwares**, **Hospedagem**), o campo de busca ou a ordenação (menor preço, maior preço, melhor avaliação).
- Clique em **Detalhes** para abrir o modal com especificações técnicas completas ou em **Adicionar** para incluir o item no carrinho.

### 3.3 Prestação de Serviços
- Escolha um dos serviços disponíveis (Formatação, Manutenção, Redes, Cabeamento, Segurança ou Consultoria/Suporte Remoto).
- Clique em **Selecionar Serviço**, informe modalidade, data preferencial e descrição da demanda, e clique em **Confirmar Solicitação**.
- O chamado fica salvo em **Painel do Cliente → Meus Serviços**.

### 3.4 Locação de Equipamentos
- Selecione o tipo de cobrança (**Diária** ou **Mensal**) e informe a quantidade de dias/meses.
- O valor total é recalculado automaticamente antes de clicar em **Adicionar Locação**.

### 3.5 Carrinho de Compras e Frete
- Clique em **Carrinho** no cabeçalho para abrir a gaveta lateral.
- Ajuste quantidades ou remova itens.
- Informe um CEP (8 dígitos) e clique em **Calcular**: o sistema consulta a API pública **ViaCEP** quando online e aplica cálculo simulado regional automaticamente caso esteja offline.
- Cupons disponíveis por padrão: `TECH10` (10% OFF) e `ALUNO15` (15% OFF).
- Clique em **Finalizar Pedido** para registrar a compra em **Meus Pedidos**.

### 3.6 Login, Cadastro e Recuperação de Senha
- Clique em **Entrar** no topo da página.
- Conta de demonstração pré-cadastrada:
  - **E-mail:** `cliente@techcore.com`
  - **Senha:** `123456`
- Na aba **Cadastrar**, é possível criar um novo cliente.
- Na aba **Recuperar Senha**, o sistema simula o envio de um código numérico de 6 dígitos na tela para redefinir a senha.

### 3.7 Painel do Cliente
- **Meus Pedidos**: histórico completo de compras e locações finalizadas.
- **Meus Serviços**: histórico de ordens de serviço agendadas.
- **Dados Cadastrais**: edição de nome, telefone, CPF/CNPJ e endereço salvos localmente.
