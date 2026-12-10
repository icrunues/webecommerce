# Roteiro de Apresentação Funcional — Projeto Final

**Disciplina:** Programação para Web Designers — Sistemas para Internet (3º Módulo)  
**Professor:** Rodrigo Luiz dos Santos  
**Aluno:** Ícaro Nunes Nepomuceno  
**Tempo estimado:** 7 a 10 minutos (Slides + Demonstração ao Vivo)

---

## Preparação Antes de Começar (Checklist 1 minuto)
1. Abrir o terminal na pasta do projeto e iniciar o servidor local (ou abrir o link do GitHub Pages):
   ```bash
   cd ~/Downloads/web-commerce-ti
   python3 -m http.server 8092
   ```
2. Abrir `http://localhost:8092` no navegador.
3. Deixar uma **janela anônima** ou clicar em **Entrar → Sair da Conta** caso queira mostrar a Etapa 1 do Checkout (Login/Cadastro) acontecendo na hora da compra.
4. Deixar o `DevTools` (`Cmd + Option + I`) pronto para mostrar rapidamente a versão Mobile na parte de Responsividade.

---

## Bloco 1 — Abertura e Proposta do Projeto (~1 min)
**O que mostrar:** Tela inicial (`#inicio`) e slides de abertura.  
**O que falar:**
> "Olá professor Rodrigo e colegas. Meu projeto final é o **TechCore Commerce**, uma plataforma completa de Web Commerce voltada para o segmento de Tecnologia da Informação.  
> O objetivo foi ir além de uma loja simples e unificar **três frentes de negócio** no mesmo sistema: **venda de produtos** (hardware, periféricos, softwares e hospedagem), **prestação de serviços técnicos** e **locação de equipamentos**."

**Destaque os 7 perfis de negócio na faixa logo abaixo do banner:**
- Loja de Hardware, Assistência Técnica, Venda de Softwares, Hospedagem de Sites, Locação de Equipamentos, Consultoria em TI e Suporte Remoto.

---

## Bloco 2 — Identidade Visual, Design Brutalista e Acessibilidade (~1 min 30s)
**O que mostrar:** Banner principal, troca de tema (`🌙 / ☀️`) e navegação por teclado (`Tab`).  
**O que falar:**
> "Na parte de **Layout e Design**, busquei fugir do padrão genérico azul/arredondado e trabalhei uma estética **brutalista-editorial** em roxo ameixa profundo com dourado, cantos secos (`2px`), bordas marcadas e sombras deslocadas.  
> Usei três famílias tipográficas com papéis claros: `Cinzel` nos títulos, `Space Grotesk` na leitura e `JetBrains Mono` para preços, tags e ações técnicas.  
> Também implementei **alternância de tema** (escuro brutalista / claro editorial) persistida no `localStorage`, além de **acessibilidade básica**: *skip-link* para pular direto ao conteúdo, contraste alto, `aria-label`, regiões `aria-live` para notificações e fechamento de modais com `ESC`."

---

## Bloco 3 — Catálogo, Filtros, Busca e Detalhes (~1 min 30s)
**O que mostrar:** Seções `#categorias`, `#ofertas` e `#catalogo`.  
**Ações ao vivo:**
1. Clicar em uma categoria (ex.: **Hardware & Peças**) para mostrar o filtro automático descendo até o catálogo.
2. Digitar `"RTX"` ou `"Kingston"` na busca e testar a ordenação (*Menor preço* / *Melhor avaliação*).
3. Clicar em **Detalhes** no card da **ASUS Dual GeForce RTX 4060 OC** ou **Notebook Alienware 16** para abrir o modal com especificações técnicas.

**O que falar:**
> "O catálogo traz fotos reais dos itens, descrição, avaliação por estrelas, selo de oferta com cálculo de desconto e modal de especificações técnicas. Toda a filtragem, busca em tempo real e ordenação funciona em JavaScript puro sobre a camada de dados modular em `js/data/catalog.js`."

---

## Bloco 4 — Serviços de TI & Locação de Equipamentos (~1 min 30s)
**O que mostrar:** Seções `#servicos` e `#locacao`.  
**Ações ao vivo:**
1. Em **Serviços**, clicar em **Selecionar Serviço** (ex.: *Formatação e Otimização* ou *Redes*), escolher modalidade (*Suporte Remoto* ou *Presencial*), preencher uma observação curta e clicar em **Confirmar Solicitação**.
2. Em **Locação**, escolher um equipamento (ex.: *Notebook Corporativo*), alternar entre **Diária** e **Mensal**, alterar a quantidade (ex.: `5`) mostrando o valor recalculado automaticamente, e clicar em **Adicionar Locação**.

**O que falar:**
> "Aqui atendemos as outras duas frentes do escopo: na parte de **Serviços**, o cliente agenda o atendimento e o chamado vai direto para o Painel do Cliente. Já na **Locação**, o cliente escolhe diária ou mensalidade, define o período, vê o cálculo em tempo real e adiciona a locação junto com os produtos no mesmo carrinho."

---

## Bloco 5 — Carrinho, Cupom, Frete (ViaCEP) e Checkout Completo (~2 min)
**O que mostrar:** Drawer do Carrinho → Modal de Checkout Guiado (4 etapas).  
**Ações ao vivo:**
1. No carrinho, alterar a quantidade de um item, aplicar o cupom **`TECH10`** (10% OFF) e digitar o CEP **`70040-010`** clicando em **Calcular** *(mostrando a consulta à API ViaCEP com fallback offline automático)*.
2. Clicar em **Finalizar Pedido** para abrir o **Checkout em 4 Etapas**:
   - **Etapa 1 (Conta):** se estiver deslogado, mostrar as abas *Entrar* e *Criar Cadastro* (usar **Preencher Conta Demo** → `cliente@techcore.com` / `123456`).
   - **Etapa 2 (Endereço):** clicar em **Buscar** no CEP `70040-010`, preencher número/complemento e avançar.
   - **Etapa 3 (Pagamento):** mostrar as opções **PIX**, **Cartão de Crédito** (com parcelas 1x–12x) e **Boleto**, selecionar **PIX** e confirmar.
   - **Etapa 4 (Confirmação & Rastreio):** mostrar a mensagem **"Pedido Realizado com Sucesso!"**, o **Código de Rastreio** gerado (`TC-BR-...`) e o botão **Copiar Código**.

**O que falar:**
> "Para a compra ficar fiel a um e-commerce real, estruturei um checkout guiado em 4 etapas: identificação do cliente, endereço com consulta de CEP, escolha da forma de pagamento e confirmação com geração automática do código de rastreio."

---

## Bloco 6 — Painel do Cliente, Arquitetura de Código e Responsividade (~1 min 30s)
**O que mostrar:** `#painel` + DevTools Mobile + VS Code/IntelliJ (breve).  
**Ações ao vivo:**
1. Clicar em **Ver em Meus Pedidos** no final do checkout para mostrar o pedido recém-criado com **forma de pagamento**, **endereço** e **código de rastreio**.
2. Abrir a aba **Meus Serviços** (mostrando a OS criada no Bloco 4) e **Dados Cadastrais** (edição salva em `localStorage`).
3. Abrir o modo responsivo do navegador (`~375px` largura) e abrir o menu hambúrguer `☰` para comprovar a adaptação mobile.
4. *(Opcional, se o professor pedir código)* Mostrar rapidamente a separação em `index.html` (HTML5 semântico), `css/theme.css` + `css/styles.css` (CSS Grid/Flexbox/Media Queries) e `js/config.js`, `js/data/catalog.js`, `js/storage.js` e `js/app.js`.

**Encerramento:**
> "Todo o sistema funciona sem dependências externas pesadas, está versionado no GitHub e documentado com Manual do Sistema e Roteiro de Slides. Obrigado e fico à disposição para perguntas!"

---

## Perguntas Comuns da Banca (Respostas Prontas)
- **"Onde ficam salvos os dados se não há backend?"**  
  *"Na camada `js/storage.js` usando `localStorage`, separada da interface para facilitar a futura troca por uma API REST e banco de dados."*
- **"E se a API ViaCEP estiver fora ou sem internet na apresentação?"**  
  *"O `fetch` possui tratamento `try/catch` com cálculo regional simulado automático como fallback, então o sistema nunca trava."*
- **"Qual foi o maior cuidado de UX e Código?"**  
  *"Separar configuração (`config.js`), catálogo (`catalog.js`), persistência (`storage.js`) e interface (`app.js`), além de escapar entradas de usuário (`escapeHtml`) e manter o fluxo completo de compra intuitivo."*
