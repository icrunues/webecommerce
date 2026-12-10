# Tour Guiado pelo Site — Apresentação ao Vivo

**Disciplina:** Programação para Web Designers — Sistemas para Internet (3º Módulo)  
**Professor:** Rodrigo Luiz dos Santos  
**Aluno:** Ícaro Nunes Nepomuceno

Este roteiro foi escrito como uma **caminhada contínua pelo site, de cima a baixo**, para você apresentar compartilhando a tela e navegando ao vivo.

---

## Parada 1 — Chegando na Página Inicial (Topo & Banner)
**Na tela:** Site aberto no topo (`#inicio`). Passe o mouse pelos botões do cabeçalho e clique no botão de tema (`☀️ / 🌙`) uma vez para mostrar a troca.

> "Boa noite, professor Rodrigo e colegas. Vou fazer um tour rápido mostrando a plataforma que desenvolvi para o projeto final: o **TechCore Commerce**, um Web Commerce completo voltado para a área de Tecnologia da Informação.  
> Logo de cara, eu quis fugir do visual padrão azul de loja genérica e trouxe uma identidade **brutalista-editorial** em roxo ameixa escuro com dourado, cantos secos e bordas marcadas. Aqui no cabeçalho a gente já tem a navegação por seções, alternância entre modo escuro e modo claro *(clicar no ícone de tema e voltar)*, acesso à conta do cliente e o carrinho sempre visível.  
> Aqui no banner principal ficam os destaques rotativos da semana e as três chamadas principais da plataforma: comprar produtos, contratar serviços técnicos ou alugar equipamentos."

---

## Parada 2 — Os 7 Perfis de Negócio & Categorias
**Na tela:** Rolar devagar até a faixa dos 7 cards logo abaixo do banner e depois para **Categorias da Plataforma**.

> "Logo abaixo do banner, essa faixa resume os **7 perfis de negócio** pedidos no escopo do projeto: Loja de Hardware, Assistência Técnica, Venda de Softwares, Hospedagem de Sites, Locação de Equipamentos, Consultoria em TI e Suporte Remoto.  
> Descendo um pouco, chegamos nas **Categorias**. Se eu clicar aqui em *Hardware & Peças*, por exemplo *(clicar em Hardware & Peças)*, a página já rola e filtra o catálogo automaticamente."

---

## Parada 3 — Ofertas e Catálogo de Produtos
**Na tela:** Mostrar rapidamente **Produtos em Oferta** e descer para **Catálogo de Produtos**. Digitar `"RTX"` ou `"Kingston"` na busca, limpar, e clicar em **Detalhes** na placa de vídeo ASUS RTX 4060.

> "Antes do catálogo completo, a Home destaca as ofertas da semana com o percentual de desconto calculado automaticamente.  
> Aqui no **Catálogo**, cada produto tem foto real, descrição, valor e avaliação por estrelas. A busca funciona em tempo real por nome ou especificação técnica, e dá para ordenar por menor preço, maior preço ou melhor avaliação.  
> Se o cliente quiser conferir a ficha técnica antes de comprar, basta clicar em **Detalhes** *(abrir modal)*, ver as especificações e já mandar direto para o carrinho *(clicar em Adicionar ao Carrinho e fechar)*."

---

## Parada 4 — Serviços Especializados de TI
**Na tela:** Rolar até `#servicos`. Clicar em **Selecionar Serviço** em *Formatação e Otimização*, escolher modalidade *Suporte Remoto*, digitar uma observação curta e clicar em **Confirmar Solicitação**.

> "Saindo da venda de produtos e descendo para a área de **Serviços**, temos formatação, manutenção preventiva, redes, cabeamento estruturado, segurança da informação, consultoria e suporte remoto.  
> Quando o cliente clica em **Selecionar Serviço** *(clicar)*, o formulário ao lado já puxa o serviço escolhido. Ele escolhe se quer atendimento presencial, no local ou remoto, informa a data e descreve o problema. Ao confirmar *(enviar)*, essa ordem de serviço já fica salva no Painel do Cliente."

---

## Parada 5 — Locação de Equipamentos
**Na tela:** Rolar até `#locacao`. No card do *Notebook Corporativo*, trocar de **Diária** para **Mensal** e alterar a quantidade para `3`, depois voltar para **Diária** (`5` dias) e clicar em **Adicionar Locação**.

> "A terceira frente do sistema é a **Locação de Equipamentos**, com notebooks, projetores, servidores e roteadores.  
> Aqui cada card funciona como um simulador: eu posso escolher se quero alugar por diária ou por mês *(alternar)*, definir a quantidade *(mudar o número)* e o sistema já calcula o valor total na hora antes de jogar para o carrinho *(clicar em Adicionar Locação)*."

---

## Parada 6 — Carrinho, Frete e Checkout Passo a Passo
**Na tela:** Gaveta do Carrinho aberta. Digitar cupom `TECH10` e clicar em **Aplicar**. Digitar CEP `70040-010` e clicar em **Calcular**. Depois clicar em **Finalizar Pedido**.

> "Quando adiciono a locação, o carrinho abre aqui na lateral mostrando produtos e locações juntos. Dá para ajustar quantidade, aplicar cupom de desconto — como o `TECH10` *(aplicar)* — e calcular o frete pelo CEP *(calcular `70040-010`)*. Esse cálculo consulta a API pública **ViaCEP** quando está online e tem um cálculo simulado de reserva caso esteja sem internet.  
> Agora, clicando em **Finalizar Pedido**, começa um **checkout guiado em 4 etapas**, como em uma compra real:"

*(Percorrer as 4 etapas falando conforme clica):*
1. **Etapa 1 (Conta):** *(Se já estiver logado, clique em "Trocar conta" rapidinho ou explique que se não estivesse logado pediria login/cadastro aqui; usar "Preencher Conta Demo" e entrar)*  
   > "Se o usuário ainda não estiver logado, a primeira etapa pede o login ou permite criar um cadastro ali mesmo sem perder o carrinho."
2. **Etapa 2 (Endereço):** *(Clicar em "Buscar" no CEP `70040-010`, preencher número `100` e avançar)*  
   > "Na segunda etapa ele confirma ou busca o endereço de entrega pelo CEP e escolhe a modalidade do frete."
3. **Etapa 3 (Pagamento):** *(Clicar rapidamente em Cartão para mostrar as parcelas, voltar para PIX e clicar em "Confirmar Pedido")*  
   > "Na terceira etapa escolhe a forma de pagamento — PIX, Cartão de Crédito com parcelamento em até 12x ou Boleto — e confirma."
4. **Etapa 4 (Confirmação & Rastreio):** *(Mostrar a tela de sucesso e o código `TC-BR-...`)*  
   > "Por fim, aparece a mensagem de **Pedido Realizado com Sucesso** junto com um **código de rastreio** único e botão para copiar."

---

## Parada 7 — Painel do Cliente, Responsividade e Encerramento
**Na tela:** Clicar em **Ver em Meus Pedidos**. Mostrar as abas **Meus Serviços** e **Dados Cadastrais**. Por último, reduzir a janela ou abrir o modo celular no DevTools e abrir o menu `☰`.

> "Clicando em **Ver em Meus Pedidos**, o site já leva para o **Painel do Cliente**, onde o pedido que acabamos de fazer aparece salvo com forma de pagamento, endereço e código de rastreio. Nas abas ao lado o usuário acompanha os serviços que solicitou e atualiza os dados cadastrais, tudo salvo no `localStorage`.  
> E só para fechar o tour mostrando a **responsividade** *(ativar visualização mobile e clicar no `☰`)*: no celular o menu vira gaveta, os cards se reorganizam em coluna única e todo o fluxo de compra continua funcionando perfeitamente.  
> É isso, professor e pessoal — esse foi o tour completo pela plataforma. Obrigado!"
