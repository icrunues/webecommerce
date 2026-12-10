/* ==========================================================================
   LOGICA PRINCIPAL DA APLICACAO - WEB COMMERCE COMPLETO DE INFORMATICA
   ========================================================================== */

(function () {
  const { brand, hero, businessProfiles, coupons, shipping } = window.AppConfig;
  const { categories, products, services, rentals } = window.CatalogData;
  const Storage = window.StorageService;

  const state = {
    activeCategory: "all",
    searchQuery: "",
    sortBy: "featured",
    promoSlideIndex: 0,
    activeCoupon: null,
    cepInfo: null,
    dashboardTab: "orders",
    authTab: "login",
    recoveryState: { email: "", token: "" },
    checkout: {
      step: 1,
      authMode: "login",
      address: {
        cep: "",
        street: "",
        number: "",
        complement: "",
        district: "",
        cityState: ""
      },
      paymentMethod: "pix",
      cardInstallments: "1x",
      completedOrder: null
    }
  };

  /* ----------------------------------------------------------------------
     Utilitarios de formatacao e seguranca
     ---------------------------------------------------------------------- */
  const formatBRL = (value) =>
    Number(value || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderStars(rating) {
    const rounded = Math.round(rating);
    return "★".repeat(rounded) + "☆".repeat(Math.max(0, 5 - rounded));
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  /* ----------------------------------------------------------------------
     Hidratacao inicial de marca e tema
     ---------------------------------------------------------------------- */
  function hydrateBrand() {
    document.title = `${brand.name} — ${brand.tagline}`;
    document.getElementById("topbarMessage").textContent = brand.topbarMessage;
    document.getElementById("topbarContact").textContent = brand.contactText;
    document.getElementById("brandBadge").textContent = brand.badge;
    document.getElementById("brandName").textContent = brand.name;
    document.getElementById("brandTagline").textContent = brand.tagline;
    document.getElementById("footerBrand").textContent = brand.name;
    document.getElementById("footerAbout").textContent = brand.aboutFooter;
    document.getElementById("studentName").textContent = brand.studentAuthor;
    document.getElementById("footerCopyright").textContent = `© 2026 ${brand.name} — Projeto Final de Web Commerce.`;

    document.getElementById("heroPill").textContent = hero.pill;
    document.getElementById("heroTitle").textContent = hero.title;
    document.getElementById("heroDescription").textContent = hero.description;

    document.getElementById("heroStats").innerHTML = hero.stats
      .map(
        (stat) =>
          `<div class="hero__stat"><strong>${escapeHtml(stat.value)}</strong><span>${escapeHtml(stat.label)}</span></div>`
      )
      .join("");
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
    Storage.setTheme(theme);
  }

  /* ----------------------------------------------------------------------
     1. Pagina Inicial: Banner Rotativo, Perfis, Categorias e Ofertas
     ---------------------------------------------------------------------- */
  function renderPromoSlide(index) {
    state.promoSlideIndex = index % hero.promoSlides.length;
    const slide = hero.promoSlides[state.promoSlideIndex];
    const card = document.getElementById("heroBannerCard");
    const dots = document.getElementById("heroSlideDots");

    card.innerHTML = `
      <span class="badge badge--warning" style="width:fit-content;">${escapeHtml(slide.badge)}</span>
      <h2 style="font-size:1.45rem;line-height:1.25;">${escapeHtml(slide.title)}</h2>
      <p style="color:rgba(255,255,255,0.88);font-size:0.95rem;">${escapeHtml(slide.text)}</p>
      <a href="${escapeHtml(slide.ctaTarget)}" class="btn btn--primary" style="width:fit-content;">${escapeHtml(slide.ctaText)} →</a>
    `;

    dots.innerHTML = hero.promoSlides
      .map(
        (s, i) => `
        <button type="button" class="slide-dot ${i === state.promoSlideIndex ? "is-active" : ""}"
          data-slide="${i}" role="tab" aria-selected="${i === state.promoSlideIndex}"
          aria-label="Banner ${i + 1}: ${escapeHtml(s.title)}"></button>`
      )
      .join("");
  }

  function renderBusinessProfiles() {
    document.getElementById("businessProfiles").innerHTML = businessProfiles
      .map(
        (p) => `
        <a href="${escapeHtml(p.target)}" class="profile-chip">
          <span aria-hidden="true">${escapeHtml(p.icon)}</span>
          ${escapeHtml(p.label)}
        </a>`
      )
      .join("");
  }

  function renderCategories() {
    document.getElementById("categoriesGrid").innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="category-card ${state.activeCategory === cat.id ? "is-selected" : ""}"
          data-cat-id="${escapeHtml(cat.id)}" data-cat-action="${escapeHtml(cat.action)}" data-cat-target="${escapeHtml(cat.target || "#catalogo")}">
          <div class="category-card__icon" aria-hidden="true">${escapeHtml(cat.icon)}</div>
          <h3>${escapeHtml(cat.name)}</h3>
          <p>${escapeHtml(cat.description)}</p>
        </button>`
      )
      .join("");
  }

  function productCardMarkup(item) {
    const discountPercent = item.oldPrice
      ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)
      : 0;

    return `
      <article class="product-card">
        <div class="product-card__media">
          <div class="product-card__badges">
            ${item.isOffer ? `<span class="badge badge--offer">-${discountPercent}% OFF</span>` : ""}
            ${item.featured ? `<span class="badge badge--primary">Destaque</span>` : ""}
          </div>
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy">
        </div>
        <div class="product-card__body">
          <span class="product-card__category">${escapeHtml(item.categoryLabel)}</span>
          <h3 class="product-card__title">${escapeHtml(item.name)}</h3>
          <p class="product-card__desc">${escapeHtml(item.description)}</p>
          <div class="rating" aria-label="Avaliação ${item.rating} de 5 estrelas">
            <span class="rating__stars" aria-hidden="true">${renderStars(item.rating)}</span>
            <span>${item.rating.toFixed(1)} (${item.reviewsCount})</span>
          </div>
          <div class="price-block">
            ${item.oldPrice ? `<span class="price-old">${formatBRL(item.oldPrice)}</span>` : ""}
            <span class="price-current">${formatBRL(item.price)}</span>
          </div>
          <div class="product-card__actions">
            <button type="button" class="btn btn--primary btn--sm" data-add-product="${escapeHtml(item.id)}">Adicionar</button>
            <button type="button" class="btn btn--outline btn--sm" data-detail-product="${escapeHtml(item.id)}" aria-label="Ver detalhes de ${escapeHtml(item.name)}">Detalhes</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderOffers() {
    const offers = products.filter((p) => p.isOffer);
    document.getElementById("offersGrid").innerHTML = offers.map(productCardMarkup).join("");
  }

  /* ----------------------------------------------------------------------
     2. Catalogo de Produtos
     ---------------------------------------------------------------------- */
  function renderCatalogFilters() {
    const filterCategories = [
      { id: "all", name: "Todos" },
      ...categories.filter((c) => c.action === "filter")
    ];

    document.getElementById("catalogFilters").innerHTML = filterCategories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${state.activeCategory === cat.id ? "is-active" : ""}"
          data-filter-cat="${escapeHtml(cat.id)}">
          ${escapeHtml(cat.name)}
        </button>`
      )
      .join("");
  }

  function renderCatalog() {
    const query = state.searchQuery.trim().toLowerCase();
    let list = products.filter((item) => {
      const matchCat = state.activeCategory === "all" || item.category === state.activeCategory;
      const matchQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.specs.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    if (state.sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (state.sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (state.sortBy === "rating-desc") list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => Number(b.featured) - Number(a.featured));

    const grid = document.getElementById("catalogGrid");
    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">Nenhum produto encontrado para o filtro atual.</div>`;
      return;
    }

    grid.innerHTML = list.map(productCardMarkup).join("");
  }

  function openProductModal(productId) {
    const item = products.find((p) => p.id === productId);
    if (!item) return;

    document.getElementById("productModalTitle").textContent = item.name;
    document.getElementById("productModalBody").innerHTML = `
      <div style="display:grid;gap:16px;">
        <div class="product-card__media" style="border-radius:var(--radius-md);">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
        </div>
        <div class="rating">
          <span class="rating__stars">${renderStars(item.rating)}</span>
          <span>${item.rating.toFixed(1)} (${item.reviewsCount} avaliações)</span>
        </div>
        <p>${escapeHtml(item.description)}</p>
        <div style="padding:12px;background:var(--bg-surface-alt);border-radius:var(--radius-sm);font-size:0.88rem;">
          <strong>Especificações técnicas:</strong><br>${escapeHtml(item.specs)}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            ${item.oldPrice ? `<span class="price-old">${formatBRL(item.oldPrice)}</span>` : ""}
            <span class="price-current">${formatBRL(item.price)}</span>
          </div>
          <button type="button" class="btn btn--primary" id="modalAddBtn">Adicionar ao Carrinho</button>
        </div>
      </div>
    `;

    document.getElementById("modalAddBtn").onclick = () => {
      addProductToCart(item.id);
      closeModals();
    };

    openModal("productModal");
  }

  /* ----------------------------------------------------------------------
     3. Servicos de TI
     ---------------------------------------------------------------------- */
  function renderServices() {
    document.getElementById("servicesGrid").innerHTML = services
      .map(
        (s) => `
        <article class="service-card">
          <div class="service-card__head">
            <span class="service-card__icon" aria-hidden="true">${escapeHtml(s.icon)}</span>
            <span class="badge badge--primary">${escapeHtml(s.sla)}</span>
          </div>
          <h3>${escapeHtml(s.name)}</h3>
          <p class="product-card__desc">${escapeHtml(s.description)}</p>
          <strong style="color:var(--color-primary);">${escapeHtml(s.priceLabel)}</strong>
          <button type="button" class="btn btn--outline btn--sm" data-select-service="${escapeHtml(s.name)}">
            Selecionar Serviço
          </button>
        </article>`
      )
      .join("");

    document.getElementById("serviceType").innerHTML = services
      .map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)} (${escapeHtml(s.priceLabel)})</option>`)
      .join("");

    const dateInput = document.getElementById("serviceDate");
    if (!dateInput.value) {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
      dateInput.value = tomorrow;
    }
  }

  /* ----------------------------------------------------------------------
     4. Locacao de Equipamentos
     ---------------------------------------------------------------------- */
  function renderRentals() {
    document.getElementById("rentalsGrid").innerHTML = rentals
      .map(
        (r) => `
        <article class="product-card" data-rental-card="${escapeHtml(r.id)}">
          <div class="product-card__media">
            <div class="product-card__badges">
              <span class="badge badge--success">Locação</span>
            </div>
            <img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.name)}" loading="lazy">
          </div>
          <div class="product-card__body">
            <span class="product-card__category">Equipamento Corporativo</span>
            <h3 class="product-card__title">${escapeHtml(r.name)}</h3>
            <p class="product-card__desc">${escapeHtml(r.description)}</p>
            <div class="rating">
              <span class="rating__stars">${renderStars(r.rating)}</span>
              <span>${r.rating.toFixed(1)} (${r.reviewsCount})</span>
            </div>
            <div class="rental-controls">
              <select class="select" data-rental-period="${escapeHtml(r.id)}" aria-label="Tipo de período">
                <option value="daily">Diária (${formatBRL(r.dailyRate)})</option>
                <option value="monthly">Mensal (${formatBRL(r.monthlyRate)})</option>
              </select>
              <input type="number" class="input" data-rental-qty="${escapeHtml(r.id)}" min="1" max="30" value="3" aria-label="Quantidade de dias ou meses">
            </div>
            <div class="price-block">
              <span class="price-current" data-rental-total="${escapeHtml(r.id)}">${formatBRL(r.dailyRate * 3)}</span>
            </div>
            <button type="button" class="btn btn--primary btn--sm btn--full" data-add-rental="${escapeHtml(r.id)}">
              Adicionar Locação
            </button>
          </div>
        </article>`
      )
      .join("");
  }

  function updateRentalPreview(rentalId) {
    const rental = rentals.find((r) => r.id === rentalId);
    if (!rental) return;
    const period = document.querySelector(`[data-rental-period="${rentalId}"]`).value;
    const qty = Math.max(1, Number(document.querySelector(`[data-rental-qty="${rentalId}"]`).value) || 1);
    const unitPrice = period === "monthly" ? rental.monthlyRate : rental.dailyRate;
    document.querySelector(`[data-rental-total="${rentalId}"]`).textContent = formatBRL(unitPrice * qty);
  }

  /* ----------------------------------------------------------------------
     5. Carrinho de Compras, Frete Ficticio & API ViaCEP (Diferencial)
     ---------------------------------------------------------------------- */
  function addProductToCart(productId) {
    const item = products.find((p) => p.id === productId);
    if (!item) return;

    const cart = Storage.getCart();
    const existing = cart.find((c) => c.id === item.id && c.kind === "product");
    if (existing) existing.qty += 1;
    else {
      cart.push({
        key: `product:${item.id}`,
        id: item.id,
        kind: "product",
        name: item.name,
        image: item.image,
        unitPrice: item.price,
        qty: 1,
        meta: item.categoryLabel
      });
    }

    Storage.saveCart(cart);
    renderCart();
    showToast(`"${item.name}" adicionado ao carrinho.`);
  }

  function addRentalToCart(rentalId) {
    const rental = rentals.find((r) => r.id === rentalId);
    if (!rental) return;

    const period = document.querySelector(`[data-rental-period="${rentalId}"]`).value;
    const duration = Math.max(1, Number(document.querySelector(`[data-rental-qty="${rentalId}"]`).value) || 1);
    const unitRate = period === "monthly" ? rental.monthlyRate : rental.dailyRate;
    const periodLabel = period === "monthly" ? `${duration} mês(es)` : `${duration} dia(s)`;

    const cart = Storage.getCart();
    const key = `rental:${rental.id}:${period}:${duration}`;
    const existing = cart.find((c) => c.key === key);
    if (existing) existing.qty += 1;
    else {
      cart.push({
        key,
        id: rental.id,
        kind: "rental",
        name: `${rental.name} (${periodLabel})`,
        image: rental.image,
        unitPrice: unitRate * duration,
        qty: 1,
        meta: "Locação"
      });
    }

    Storage.saveCart(cart);
    renderCart();
    openCartDrawer();
    showToast(`Locação de "${rental.name}" adicionada!`);
  }

  function calculateCartTotals() {
    const cart = Storage.getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const discountRate = state.activeCoupon ? coupons[state.activeCoupon] || 0 : 0;
    const discount = subtotal * discountRate;

    const methodKey = document.getElementById("shippingMethod").value;
    const method = shipping.methods[methodKey] || shipping.methods.economica;

    let shippingCost = 0;
    if (cart.length > 0 && methodKey !== "retirada") {
      if (subtotal - discount >= shipping.freeThreshold && methodKey === "economica") {
        shippingCost = 0;
      } else {
        const cepAdjustment = state.cepInfo ? state.cepInfo.extra : 0;
        shippingCost = method.basePrice + cepAdjustment;
      }
    }

    const total = Math.max(0, subtotal - discount + shippingCost);
    return { cart, subtotal, discount, shippingCost, total, method };
  }

  function renderCart() {
    const { cart, subtotal, discount, shippingCost, total } = calculateCartTotals();
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cartCount").textContent = totalCount;

    const container = document.getElementById("cartItemsContainer");
    if (cart.length === 0) {
      container.innerHTML = `<div class="empty-state">Seu carrinho está vazio.<br>Explore produtos ou equipamentos para locação.</div>`;
    } else {
      container.innerHTML = cart
        .map(
          (item) => `
          <div class="cart-item">
            <img class="cart-item__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
            <div>
              <strong style="font-size:0.9rem;display:block;">${escapeHtml(item.name)}</strong>
              <small style="color:var(--text-muted);">${escapeHtml(item.meta)} • ${formatBRL(item.unitPrice)}</small>
              <div class="qty-control">
                <button type="button" class="qty-btn" data-cart-dec="${escapeHtml(item.key)}" aria-label="Diminuir quantidade">-</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" data-cart-inc="${escapeHtml(item.key)}" aria-label="Aumentar quantidade">+</button>
                <button type="button" class="btn btn--sm btn--ghost" data-cart-del="${escapeHtml(item.key)}" style="margin-left:6px;">Remover</button>
              </div>
            </div>
            <strong>${formatBRL(item.unitPrice * item.qty)}</strong>
          </div>`
        )
        .join("");
    }

    document.getElementById("cartSubtotal").textContent = formatBRL(subtotal);
    document.getElementById("cartDiscount").textContent = `- ${formatBRL(discount)}`;
    document.getElementById("cartShipping").textContent = shippingCost === 0 && cart.length > 0 ? "Grátis" : formatBRL(shippingCost);
    document.getElementById("cartTotal").textContent = formatBRL(total);
  }

  async function handleCalculateShipping() {
    const rawCep = document.getElementById("cepInput").value.replace(/\D/g, "");
    const infoEl = document.getElementById("shippingInfo");

    if (rawCep.length !== 8) {
      infoEl.textContent = "Informe um CEP válido com 8 dígitos.";
      return;
    }

    infoEl.textContent = "Consultando CEP...";
    const firstDigit = Number(rawCep[0]);
    const fallbackExtra = firstDigit <= 3 ? 4 : firstDigit <= 7 ? 9 : 15;

    try {
      const response = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
      if (!response.ok) throw new Error("Falha HTTP");
      const data = await response.json();
      if (data.erro) {
        infoEl.textContent = "CEP não encontrado. Aplicando cálculo regional padrão.";
        state.cepInfo = { label: `CEP ${rawCep}`, extra: fallbackExtra };
      } else {
        const place = `${data.localidade}/${data.uf}`;
        state.cepInfo = { label: place, extra: fallbackExtra };
        infoEl.textContent = `Entrega estimada para ${place}.`;
      }
    } catch {
      state.cepInfo = { label: `CEP ${rawCep} (simulado)`, extra: fallbackExtra };
      infoEl.textContent = `Frete fictício calculado para o CEP ${rawCep} (modo offline).`;
    }

    renderCart();
  }

  function prefillCheckoutAddress(user) {
    const cartCep = document.getElementById("cepInput").value.trim();
    const addr = state.checkout.address;
    if (!addr.cep) addr.cep = (user && user.cep) || cartCep || "";
    if (!addr.street && user && user.address) addr.street = user.address;
    if (!addr.cityState && state.cepInfo && !state.cepInfo.label.includes("CEP")) {
      addr.cityState = state.cepInfo.label;
    }
  }

  function handleCheckout() {
    const { cart } = calculateCartTotals();
    if (cart.length === 0) {
      showToast("Adicione pelo menos 1 item ao carrinho.");
      return;
    }

    const user = Storage.getCurrentUser();
    state.checkout.completedOrder = null;
    state.checkout.authMode = "login";
    state.checkout.step = user ? 2 : 1;
    prefillCheckoutAddress(user);

    closeDrawers();
    renderCheckout();
    openModal("checkoutModal");
  }

  function renderCheckoutSteps() {
    const labels = ["1. Conta", "2. Endereço", "3. Pagamento", "4. Rastreio"];
    const step = state.checkout.step;
    document.getElementById("checkoutSteps").innerHTML = labels
      .map((label, idx) => {
        const num = idx + 1;
        const cls = num === step ? "is-active" : num < step ? "is-done" : "";
        const mark = num < step ? " ✓" : "";
        return `<li class="checkout-step ${cls}">${escapeHtml(label + mark)}</li>`;
      })
      .join("");
  }

  function renderCheckoutStepAuth(body) {
    const mode = state.checkout.authMode;
    body.innerHTML = `
      <div class="tabs" role="tablist">
        <button type="button" class="tab-btn ${mode === "login" ? "is-active" : ""}" data-chk-auth="login">Já tenho conta</button>
        <button type="button" class="tab-btn ${mode === "register" ? "is-active" : ""}" data-chk-auth="register">Criar cadastro</button>
      </div>
      ${
        mode === "login"
          ? `<form id="chkLoginForm" class="form-grid">
               <div class="form-field">
                 <label for="chkLoginEmail">E-mail</label>
                 <input type="email" id="chkLoginEmail" class="input" required placeholder="cliente@techcore.com">
               </div>
               <div class="form-field">
                 <label for="chkLoginPass">Senha</label>
                 <input type="password" id="chkLoginPass" class="input" required placeholder="••••••">
               </div>
               <button type="submit" class="btn btn--primary btn--full">Entrar e Continuar para Endereço</button>
               <button type="button" class="btn btn--ghost btn--full" id="chkDemoBtn">Preencher Conta Demo (cliente@techcore.com)</button>
             </form>`
          : `<form id="chkRegForm" class="form-grid">
               <div class="form-field">
                 <label for="chkRegName">Nome Completo</label>
                 <input type="text" id="chkRegName" class="input" required placeholder="Seu nome">
               </div>
               <div class="form-row-2">
                 <div class="form-field">
                   <label for="chkRegEmail">E-mail</label>
                   <input type="email" id="chkRegEmail" class="input" required placeholder="seu@email.com">
                 </div>
                 <div class="form-field">
                   <label for="chkRegPhone">Telefone / WhatsApp</label>
                   <input type="tel" id="chkRegPhone" class="input" required placeholder="(61) 99999-9999">
                 </div>
               </div>
               <div class="form-field">
                 <label for="chkRegPass">Senha (mínimo 6 caracteres)</label>
                 <input type="password" id="chkRegPass" class="input" minlength="6" required>
               </div>
               <button type="submit" class="btn btn--primary btn--full">Cadastrar e Continuar para Endereço</button>
             </form>`
      }
    `;

    body.querySelectorAll("[data-chk-auth]").forEach((btn) => {
      btn.onclick = () => {
        state.checkout.authMode = btn.dataset.chkAuth;
        renderCheckout();
      };
    });

    if (mode === "login") {
      document.getElementById("chkDemoBtn").onclick = () => {
        document.getElementById("chkLoginEmail").value = "cliente@techcore.com";
        document.getElementById("chkLoginPass").value = "123456";
      };
      document.getElementById("chkLoginForm").onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById("chkLoginEmail").value.trim().toLowerCase();
        const password = document.getElementById("chkLoginPass").value;
        const found = Storage.getUsers().find((u) => u.email.toLowerCase() === email && u.password === password);
        if (!found) {
          showToast("E-mail ou senha inválidos.");
          return;
        }
        Storage.setSession(found.email);
        updateAuthButton();
        renderDashboard();
        prefillCheckoutAddress(found);
        state.checkout.step = 2;
        renderCheckout();
      };
    } else {
      document.getElementById("chkRegForm").onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById("chkRegEmail").value.trim().toLowerCase();
        const users = Storage.getUsers();
        if (users.some((u) => u.email.toLowerCase() === email)) {
          showToast("Este e-mail já está cadastrado. Faça login na outra aba.");
          return;
        }
        const newUser = {
          id: `usr-${Date.now()}`,
          name: document.getElementById("chkRegName").value.trim(),
          email,
          phone: document.getElementById("chkRegPhone").value.trim(),
          password: document.getElementById("chkRegPass").value,
          document: "",
          address: "",
          cep: ""
        };
        users.push(newUser);
        Storage.saveUsers(users);
        Storage.setSession(newUser.email);
        updateAuthButton();
        renderDashboard();
        prefillCheckoutAddress(newUser);
        state.checkout.step = 2;
        renderCheckout();
        showToast("Cadastro criado! Agora informe o endereço.");
      };
    }
  }

  function renderCheckoutStepAddress(body, user) {
    const addr = state.checkout.address;
    const currentMethod = document.getElementById("shippingMethod").value;

    body.innerHTML = `
      <div class="checkout-summary-box" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <span>Comprando como: <strong>${escapeHtml(user.name)}</strong> (${escapeHtml(user.email)})</span>
        <button type="button" class="btn btn--outline btn--sm" id="chkSwitchAccount">Trocar conta</button>
      </div>

      <form id="chkAddressForm" class="form-grid">
        <div class="form-row-2">
          <div class="form-field">
            <label for="chkCep">CEP</label>
            <div style="display:flex;gap:8px;">
              <input type="text" id="chkCep" class="input" maxlength="9" required value="${escapeHtml(addr.cep)}" placeholder="70040-010" style="flex:1;">
              <button type="button" class="btn btn--outline btn--sm" id="chkFetchCep">Buscar</button>
            </div>
          </div>
          <div class="form-field">
            <label for="chkShippingMode">Modalidade de Entrega</label>
            <select id="chkShippingMode" class="select">
              <option value="economica" ${currentMethod === "economica" ? "selected" : ""}>Econômica (5 dias úteis)</option>
              <option value="expressa" ${currentMethod === "expressa" ? "selected" : ""}>Expressa (2 dias úteis)</option>
              <option value="retirada" ${currentMethod === "retirada" ? "selected" : ""}>Retirar na Loja (Grátis)</option>
            </select>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-field">
            <label for="chkStreet">Rua / Logradouro</label>
            <input type="text" id="chkStreet" class="input" required value="${escapeHtml(addr.street)}" placeholder="Ex.: Av. Paulista ou Quadra 10">
          </div>
          <div class="form-field">
            <label for="chkNumber">Número</label>
            <input type="text" id="chkNumber" class="input" required value="${escapeHtml(addr.number)}" placeholder="Ex.: 1000 ou S/N">
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-field">
            <label for="chkComplement">Complemento (opcional)</label>
            <input type="text" id="chkComplement" class="input" value="${escapeHtml(addr.complement)}" placeholder="Apto, Sala, Bloco">
          </div>
          <div class="form-field">
            <label for="chkDistrict">Bairro</label>
            <input type="text" id="chkDistrict" class="input" required value="${escapeHtml(addr.district)}" placeholder="Centro">
          </div>
        </div>

        <div class="form-field">
          <label for="chkCityState">Cidade / UF</label>
          <input type="text" id="chkCityState" class="input" required value="${escapeHtml(addr.cityState)}" placeholder="Brasília/DF">
        </div>

        <button type="submit" class="btn btn--primary btn--full">Continuar para Pagamento →</button>
      </form>
    `;

    document.getElementById("chkSwitchAccount").onclick = () => {
      Storage.clearSession();
      updateAuthButton();
      renderDashboard();
      state.checkout.step = 1;
      renderCheckout();
    };

    document.getElementById("chkFetchCep").onclick = async () => {
      const rawCep = document.getElementById("chkCep").value.replace(/\D/g, "");
      if (rawCep.length !== 8) {
        showToast("Digite um CEP com 8 dígitos.");
        return;
      }
      const firstDigit = Number(rawCep[0]);
      const extra = firstDigit <= 3 ? 4 : firstDigit <= 7 ? 9 : 15;
      try {
        const res = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
        const data = await res.json();
        if (!data.erro) {
          if (data.logradouro) document.getElementById("chkStreet").value = data.logradouro;
          if (data.bairro) document.getElementById("chkDistrict").value = data.bairro;
          document.getElementById("chkCityState").value = `${data.localidade}/${data.uf}`;
          state.cepInfo = { label: `${data.localidade}/${data.uf}`, extra };
          showToast(`Endereço localizado: ${data.localidade}/${data.uf}`);
        } else {
          showToast("CEP não encontrado. Preencha manualmente.");
        }
      } catch {
        state.cepInfo = { label: `CEP ${rawCep}`, extra };
        showToast("Modo offline: preencha os campos de endereço manualmente.");
      }
    };

    document.getElementById("chkAddressForm").onsubmit = (e) => {
      e.preventDefault();
      const cep = document.getElementById("chkCep").value.trim();
      const street = document.getElementById("chkStreet").value.trim();
      const number = document.getElementById("chkNumber").value.trim();
      const complement = document.getElementById("chkComplement").value.trim();
      const district = document.getElementById("chkDistrict").value.trim();
      const cityState = document.getElementById("chkCityState").value.trim();
      const selectedShipping = document.getElementById("chkShippingMode").value;

      state.checkout.address = { cep, street, number, complement, district, cityState };
      document.getElementById("cepInput").value = cep;
      document.getElementById("shippingMethod").value = selectedShipping;
      const digits = cep.replace(/\D/g, "");
      if (digits.length === 8) {
        const firstDigit = Number(digits[0]);
        const extra = firstDigit <= 3 ? 4 : firstDigit <= 7 ? 9 : 15;
        state.cepInfo = { label: cityState || `CEP ${digits}`, extra };
      }
      renderCart();

      const users = Storage.getUsers();
      const idx = users.findIndex((u) => u.email === user.email);
      if (idx > -1) {
        users[idx].cep = cep;
        users[idx].address = `${street}, ${number}${complement ? ` (${complement})` : ""} — ${district}, ${cityState}`;
        Storage.saveUsers(users);
      }

      state.checkout.step = 3;
      renderCheckout();
    };
  }

  function renderCheckoutStepPayment(body, user) {
    const { cart, subtotal, discount, shippingCost, total, method } = calculateCartTotals();
    const addr = state.checkout.address;
    const pay = state.checkout.paymentMethod;
    const fullAddress = `${addr.street}, ${addr.number}${addr.complement ? ` (${addr.complement})` : ""} — ${addr.district}, ${addr.cityState} (CEP ${addr.cep})`;

    body.innerHTML = `
      <div class="checkout-summary-box" style="margin-bottom:16px;">
        <div class="summary-line"><span>Itens (${cart.reduce((s, i) => s + i.qty, 0)})</span><strong>${formatBRL(subtotal)}</strong></div>
        <div class="summary-line"><span>Desconto</span><strong>- ${formatBRL(discount)}</strong></div>
        <div class="summary-line"><span>Frete (${escapeHtml(method.label)})</span><strong>${shippingCost === 0 ? "Grátis" : formatBRL(shippingCost)}</strong></div>
        <div class="summary-line summary-line--total"><span>Total a Pagar</span><strong>${formatBRL(total)}</strong></div>
        <small style="color:var(--text-muted);margin-top:4px;">Entrega em: ${escapeHtml(fullAddress)}</small>
      </div>

      <form id="chkPaymentForm" class="form-grid">
        <div class="form-field">
          <label>Escolha a Forma de Pagamento</label>
          <div class="payment-options" role="radiogroup" aria-label="Forma de pagamento">
            <button type="button" class="payment-option ${pay === "pix" ? "is-selected" : ""}" data-pay="pix">⚡ PIX<br><small>Aprovação imediata</small></button>
            <button type="button" class="payment-option ${pay === "card" ? "is-selected" : ""}" data-pay="card">💳 Cartão<br><small>Até 12x s/ juros</small></button>
            <button type="button" class="payment-option ${pay === "boleto" ? "is-selected" : ""}" data-pay="boleto">📄 Boleto<br><small>Vence em 3 dias</small></button>
          </div>
        </div>

        ${
          pay === "pix"
            ? `<div class="checkout-summary-box">
                 <strong>Pagamento via PIX (Simulado)</strong>
                 <small style="color:var(--text-muted);">Ao confirmar o pedido, o pagamento instantâneo é aprovado automaticamente e o código de rastreio é gerado na hora.</small>
               </div>`
            : pay === "card"
              ? `<div class="form-grid">
                   <div class="form-field">
                     <label for="cardNum">Número do Cartão (simulado)</label>
                     <input type="text" id="cardNum" class="input" required maxlength="19" placeholder="0000 0000 0000 0000">
                   </div>
                   <div class="form-field">
                     <label for="cardHolder">Nome Impresso no Cartão</label>
                     <input type="text" id="cardHolder" class="input" required value="${escapeHtml(user.name.toUpperCase())}">
                   </div>
                   <div class="form-row-2">
                     <div class="form-field">
                       <label for="cardExp">Validade</label>
                       <input type="text" id="cardExp" class="input" required maxlength="5" placeholder="12/29">
                     </div>
                     <div class="form-field">
                       <label for="cardCvv">CVV</label>
                       <input type="text" id="cardCvv" class="input" required maxlength="4" placeholder="123">
                     </div>
                   </div>
                   <div class="form-field">
                     <label for="cardInstallments">Parcelamento</label>
                     <select id="cardInstallments" class="select">
                       <option value="1x">1x de ${formatBRL(total)} sem juros</option>
                       <option value="3x">3x de ${formatBRL(total / 3)} sem juros</option>
                       <option value="6x">6x de ${formatBRL(total / 6)} sem juros</option>
                       <option value="12x">12x de ${formatBRL(total / 12)} sem juros</option>
                     </select>
                   </div>
                 </div>`
              : `<div class="checkout-summary-box">
                   <strong>Boleto Bancário (Simulado)</strong>
                   <small style="color:var(--text-muted);">O boleto será compensado em ambiente simulado e seu código de rastreio ficará disponível imediatamente.</small>
                 </div>`
        }

        <div class="form-row-2" style="margin-top:4px;">
          <button type="button" class="btn btn--outline btn--full" id="chkBackToAddr">← Voltar ao Endereço</button>
          <button type="submit" class="btn btn--primary btn--full">Confirmar Pedido</button>
        </div>
      </form>
    `;

    body.querySelectorAll("[data-pay]").forEach((btn) => {
      btn.onclick = () => {
        state.checkout.paymentMethod = btn.dataset.pay;
        renderCheckout();
      };
    });

    document.getElementById("chkBackToAddr").onclick = () => {
      state.checkout.step = 2;
      renderCheckout();
    };

    document.getElementById("chkPaymentForm").onsubmit = (e) => {
      e.preventDefault();
      const ufMatch = addr.cityState.trim().slice(-2).toUpperCase();
      const uf = /^[A-Z]{2}$/.test(ufMatch) ? ufMatch : "BR";
      const paymentLabel =
        pay === "pix"
          ? "PIX (Aprovado)"
          : pay === "card"
            ? `Cartão de Crédito (${document.getElementById("cardInstallments").value})`
            : "Boleto Bancário (Simulado)";

      const order = {
        id: `PED-2026-${Math.floor(100 + Math.random() * 900)}`,
        userEmail: user.email,
        date: new Date().toISOString().split("T")[0],
        status: "Pedido Confirmado • Em preparação",
        shippingMethod: method.label,
        paymentMethod: paymentLabel,
        address: fullAddress,
        trackingCode: `TC-BR-${Math.floor(100000 + Math.random() * 900000)}-${uf}`,
        total,
        items: cart.map((i) => ({
          name: i.name,
          qty: i.qty,
          subtotal: i.unitPrice * i.qty
        }))
      };

      Storage.addOrder(order);
      Storage.saveCart([]);
      state.activeCoupon = null;
      document.getElementById("couponInput").value = "";
      renderCart();
      state.dashboardTab = "orders";
      renderDashboard();

      state.checkout.completedOrder = order;
      state.checkout.step = 4;
      renderCheckout();
      showToast(`Pedido ${order.id} realizado com sucesso!`);
    };
  }

  function renderCheckoutStepSuccess(body) {
    const order = state.checkout.completedOrder;
    if (!order) return;

    body.innerHTML = `
      <div class="form-grid" style="text-align:center;">
        <div>
          <span class="badge badge--success" style="margin-bottom:8px;">✓ Compra Finalizada</span>
          <h3 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:6px;">Pedido Realizado com Sucesso!</h3>
          <p style="color:var(--text-muted);font-size:0.92rem;">
            Pedido <strong>${escapeHtml(order.id)}</strong> confirmado para entrega. Você já pode acompanhar o envio pelo código abaixo.
          </p>
        </div>

        <div class="tracking-box">
          <small style="text-transform:uppercase;font-family:var(--font-mono);font-weight:700;">Código de Rastreio</small>
          <span class="tracking-code" id="trackingCodeText">${escapeHtml(order.trackingCode)}</span>
          <button type="button" class="btn btn--outline btn--sm" id="copyTrackingBtn" style="width:fit-content;margin:0 auto;">Copiar Código</button>
        </div>

        <div class="checkout-summary-box" style="text-align:left;">
          <div class="summary-line"><span>Forma de Pagamento</span><strong>${escapeHtml(order.paymentMethod)}</strong></div>
          <div class="summary-line"><span>Modalidade</span><strong>${escapeHtml(order.shippingMethod)}</strong></div>
          <div class="summary-line"><span>Total Pago</span><strong>${formatBRL(order.total)}</strong></div>
          <small style="color:var(--text-muted);margin-top:4px;">Endereço: ${escapeHtml(order.address)}</small>
        </div>

        <div class="form-row-2">
          <button type="button" class="btn btn--outline btn--full" id="chkContinueBtn">Continuar Comprando</button>
          <button type="button" class="btn btn--primary btn--full" id="chkViewOrdersBtn">Ver em Meus Pedidos</button>
        </div>
      </div>
    `;

    document.getElementById("copyTrackingBtn").onclick = () => {
      if (navigator.clipboard) navigator.clipboard.writeText(order.trackingCode).catch(() => {});
      showToast(`Código ${order.trackingCode} copiado!`);
    };

    document.getElementById("chkContinueBtn").onclick = () => closeModals();
    document.getElementById("chkViewOrdersBtn").onclick = () => {
      closeModals();
      state.dashboardTab = "orders";
      renderDashboard();
      document.getElementById("painel").scrollIntoView({ behavior: "smooth" });
    };
  }

  function renderCheckout() {
    renderCheckoutSteps();
    const body = document.getElementById("checkoutBody");
    const user = Storage.getCurrentUser();

    if (state.checkout.step === 1 || (!user && state.checkout.step < 4)) {
      state.checkout.step = 1;
      renderCheckoutSteps();
      renderCheckoutStepAuth(body);
    } else if (state.checkout.step === 2) {
      renderCheckoutStepAddress(body, user);
    } else if (state.checkout.step === 3) {
      renderCheckoutStepPayment(body, user);
    } else {
      renderCheckoutStepSuccess(body);
    }
  }

  /* ----------------------------------------------------------------------
     6. Sistema de Login, Cadastro e Recuperacao de Senha Simulada
     ---------------------------------------------------------------------- */
  function updateAuthButton() {
    const user = Storage.getCurrentUser();
    const label = document.getElementById("authLabel");
    const greeting = document.getElementById("dashboardGreeting");

    if (user) {
      const firstName = user.name.split(" ")[0];
      label.textContent = firstName;
      greeting.textContent = `Olá, ${user.name}! Acompanhe seus pedidos, serviços e dados cadastrais.`;
    } else {
      label.textContent = "Entrar";
      greeting.textContent = "Faça login para visualizar seus pedidos, serviços agendados e dados cadastrais.";
    }
  }

  function renderAuthForm() {
    const container = document.getElementById("authFormContainer");
    const user = Storage.getCurrentUser();

    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.authTab === state.authTab);
    });

    if (user && state.authTab === "login") {
      container.innerHTML = `
        <div class="form-grid">
          <p>Você está conectado como <strong>${escapeHtml(user.name)}</strong> (${escapeHtml(user.email)}).</p>
          <a href="#painel" class="btn btn--primary btn--full" id="goToPanelBtn">Ir para o Painel do Cliente</a>
          <button type="button" class="btn btn--outline btn--full" id="logoutBtn">Sair da Conta</button>
        </div>
      `;
      document.getElementById("goToPanelBtn").onclick = () => closeModals();
      document.getElementById("logoutBtn").onclick = () => {
        Storage.clearSession();
        updateAuthButton();
        renderDashboard();
        renderAuthForm();
        showToast("Sessão encerrada.");
      };
      return;
    }

    if (state.authTab === "login") {
      container.innerHTML = `
        <form id="loginForm" class="form-grid">
          <div class="form-field">
            <label for="loginEmail">E-mail</label>
            <input type="email" id="loginEmail" class="input" required placeholder="seu@email.com">
          </div>
          <div class="form-field">
            <label for="loginPassword">Senha</label>
            <input type="password" id="loginPassword" class="input" required placeholder="••••••">
          </div>
          <button type="submit" class="btn btn--primary btn--full">Entrar</button>
          <button type="button" class="btn btn--ghost btn--full" id="fillDemoLogin">Usar Conta Demo (cliente@techcore.com)</button>
        </form>
      `;

      document.getElementById("fillDemoLogin").onclick = () => {
        document.getElementById("loginEmail").value = "cliente@techcore.com";
        document.getElementById("loginPassword").value = "123456";
      };

      document.getElementById("loginForm").onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const found = Storage.getUsers().find((u) => u.email.toLowerCase() === email && u.password === password);
        if (!found) {
          showToast("E-mail ou senha inválidos.");
          return;
        }
        Storage.setSession(found.email);
        updateAuthButton();
        renderDashboard();
        closeModals();
        showToast(`Bem-vindo(a), ${found.name}!`);
      };
    } else if (state.authTab === "register") {
      container.innerHTML = `
        <form id="registerForm" class="form-grid">
          <div class="form-field">
            <label for="regName">Nome completo</label>
            <input type="text" id="regName" class="input" required placeholder="Seu nome">
          </div>
          <div class="form-field">
            <label for="regEmail">E-mail</label>
            <input type="email" id="regEmail" class="input" required placeholder="seu@email.com">
          </div>
          <div class="form-field">
            <label for="regPhone">Telefone / WhatsApp</label>
            <input type="tel" id="regPhone" class="input" required placeholder="(61) 99999-9999">
          </div>
          <div class="form-field">
            <label for="regPassword">Senha (mínimo 6 caracteres)</label>
            <input type="password" id="regPassword" class="input" minlength="6" required>
          </div>
          <button type="submit" class="btn btn--primary btn--full">Criar Conta</button>
        </form>
      `;

      document.getElementById("registerForm").onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const users = Storage.getUsers();
        if (users.some((u) => u.email.toLowerCase() === email)) {
          showToast("Este e-mail já está cadastrado.");
          return;
        }
        const newUser = {
          id: `usr-${Date.now()}`,
          name: document.getElementById("regName").value.trim(),
          email,
          phone: document.getElementById("regPhone").value.trim(),
          password: document.getElementById("regPassword").value,
          document: "",
          address: "",
          cep: ""
        };
        users.push(newUser);
        Storage.saveUsers(users);
        Storage.setSession(newUser.email);
        updateAuthButton();
        renderDashboard();
        closeModals();
        showToast("Cadastro realizado com sucesso!");
      };
    } else {
      container.innerHTML = `
        <form id="recoverForm" class="form-grid">
          <div class="form-field">
            <label for="recEmail">E-mail cadastrado</label>
            <input type="email" id="recEmail" class="input" required value="${escapeHtml(state.recoveryState.email)}" placeholder="cliente@techcore.com">
          </div>
          ${
            state.recoveryState.token
              ? `<div style="padding:12px;border-radius:var(--radius-sm);background:var(--color-primary-soft);font-size:0.88rem;">
                   <strong>Código simulado enviado:</strong> ${escapeHtml(state.recoveryState.token)}
                 </div>
                 <div class="form-field">
                   <label for="recCode">Digite o código</label>
                   <input type="text" id="recCode" class="input" required>
                 </div>
                 <div class="form-field">
                   <label for="recNewPass">Nova senha</label>
                   <input type="password" id="recNewPass" class="input" minlength="6" required>
                 </div>
                 <button type="submit" class="btn btn--primary btn--full">Redefinir Senha</button>`
              : `<button type="submit" class="btn btn--primary btn--full">Gerar Código de Recuperação</button>`
          }
        </form>
      `;

      document.getElementById("recoverForm").onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById("recEmail").value.trim().toLowerCase();
        const users = Storage.getUsers();
        const userIndex = users.findIndex((u) => u.email.toLowerCase() === email);

        if (userIndex === -1) {
          showToast("Nenhuma conta encontrada com este e-mail.");
          return;
        }

        if (!state.recoveryState.token) {
          state.recoveryState = {
            email,
            token: String(Math.floor(100000 + Math.random() * 900000))
          };
          renderAuthForm();
          return;
        }

        const code = document.getElementById("recCode").value.trim();
        const newPass = document.getElementById("recNewPass").value;
        if (code !== state.recoveryState.token) {
          showToast("Código incorreto.");
          return;
        }

        users[userIndex].password = newPass;
        Storage.saveUsers(users);
        state.recoveryState = { email: "", token: "" };
        state.authTab = "login";
        renderAuthForm();
        showToast("Senha redefinida! Já pode fazer login.");
      };
    }
  }

  /* ----------------------------------------------------------------------
     7. Painel do Cliente
     ---------------------------------------------------------------------- */
  function renderDashboard() {
    const content = document.getElementById("dashboardContent");
    const user = Storage.getCurrentUser();

    document.querySelectorAll("[data-tab]").forEach((btn) => {
      const active = btn.dataset.tab === state.dashboardTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (!user) {
      content.innerHTML = `
        <div class="empty-state">
          <p style="margin-bottom:12px;">Entre na sua conta para acompanhar pedidos, serviços solicitados e dados cadastrais.</p>
          <button type="button" class="btn btn--primary" id="inlineLoginBtn">Fazer Login / Cadastro</button>
        </div>
      `;
      document.getElementById("inlineLoginBtn").onclick = () => {
        state.authTab = "login";
        renderAuthForm();
        openModal("authModal");
      };
      return;
    }

    if (state.dashboardTab === "orders") {
      const orders = Storage.getOrders(user.email);
      if (orders.length === 0) {
        content.innerHTML = `<div class="empty-state">Você ainda não realizou nenhum pedido.</div>`;
        return;
      }

      content.innerHTML = `<div class="data-list">${orders
        .map(
          (o) => `
          <article class="data-row">
            <div>
              <strong>${escapeHtml(o.id)}</strong> • <small>${escapeHtml(o.date)}</small>
              <p style="font-size:0.88rem;color:var(--text-muted);margin-top:4px;">
                ${o.items.map((i) => `${i.qty}x ${escapeHtml(i.name)}`).join(", ")}
              </p>
              <small>Entrega: ${escapeHtml(o.shippingMethod)}${o.paymentMethod ? ` • Pagamento: ${escapeHtml(o.paymentMethod)}` : ""}</small>
              ${o.address ? `<small style="display:block;color:var(--text-muted);">Endereço: ${escapeHtml(o.address)}</small>` : ""}
              ${o.trackingCode ? `<small style="display:block;color:var(--color-primary);font-family:var(--font-mono);margin-top:4px;">Rastreio: ${escapeHtml(o.trackingCode)}</small>` : ""}
            </div>
            <div style="text-align:right;">
              <span class="badge badge--success">${escapeHtml(o.status)}</span>
              <strong style="display:block;margin-top:6px;">${formatBRL(o.total)}</strong>
            </div>
          </article>`
        )
        .join("")}</div>`;
    } else if (state.dashboardTab === "services") {
      const list = Storage.getServices(user.email);
      if (list.length === 0) {
        content.innerHTML = `<div class="empty-state">Nenhum serviço agendado até o momento.</div>`;
        return;
      }

      content.innerHTML = `<div class="data-list">${list
        .map(
          (s) => `
          <article class="data-row">
            <div>
              <strong>${escapeHtml(s.id)} — ${escapeHtml(s.serviceName)}</strong>
              <p style="font-size:0.88rem;color:var(--text-muted);margin-top:4px;">${escapeHtml(s.notes)}</p>
              <small>Modalidade: ${escapeHtml(s.mode)} • Data: ${escapeHtml(s.preferredDate)}</small>
            </div>
            <span class="badge badge--primary">${escapeHtml(s.status)}</span>
          </article>`
        )
        .join("")}</div>`;
    } else {
      content.innerHTML = `
        <form id="profileForm" class="form-grid" style="max-width:620px;">
          <div class="form-field">
            <label for="profName">Nome Completo</label>
            <input type="text" id="profName" class="input" value="${escapeHtml(user.name)}" required>
          </div>
          <div class="form-field">
            <label for="profEmail">E-mail</label>
            <input type="email" id="profEmail" class="input" value="${escapeHtml(user.email)}" disabled>
          </div>
          <div class="form-field">
            <label for="profPhone">Telefone</label>
            <input type="tel" id="profPhone" class="input" value="${escapeHtml(user.phone || "")}">
          </div>
          <div class="form-field">
            <label for="profDoc">CPF / CNPJ</label>
            <input type="text" id="profDoc" class="input" value="${escapeHtml(user.document || "")}" placeholder="000.000.000-00">
          </div>
          <div class="form-field">
            <label for="profAddress">Endereço Completo</label>
            <input type="text" id="profAddress" class="input" value="${escapeHtml(user.address || "")}" placeholder="Rua, número, cidade/UF">
          </div>
          <button type="submit" class="btn btn--primary" style="width:fit-content;">Salvar Dados Cadastrais</button>
        </form>
      `;

      document.getElementById("profileForm").onsubmit = (e) => {
        e.preventDefault();
        const users = Storage.getUsers();
        const idx = users.findIndex((u) => u.email === user.email);
        if (idx === -1) return;

        users[idx].name = document.getElementById("profName").value.trim();
        users[idx].phone = document.getElementById("profPhone").value.trim();
        users[idx].document = document.getElementById("profDoc").value.trim();
        users[idx].address = document.getElementById("profAddress").value.trim();
        Storage.saveUsers(users);
        updateAuthButton();
        showToast("Dados cadastrais atualizados!");
      };
    }
  }

  /* ----------------------------------------------------------------------
     Controle de Drawers, Modais e Eventos Globais
     ---------------------------------------------------------------------- */
  function openCartDrawer() {
    document.getElementById("backdrop").classList.add("is-open");
    document.getElementById("cartDrawer").classList.add("is-open");
    document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
  }

  function closeDrawers() {
    document.getElementById("cartDrawer").classList.remove("is-open");
    document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal.is-open")) {
      document.getElementById("backdrop").classList.remove("is-open");
    }
  }

  function openModal(id) {
    document.getElementById("backdrop").classList.add("is-open");
    const modal = document.getElementById(id);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModals() {
    document.querySelectorAll(".modal").forEach((m) => {
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    });
    if (!document.getElementById("cartDrawer").classList.contains("is-open")) {
      document.getElementById("backdrop").classList.remove("is-open");
    }
  }

  function bindEvents() {
    document.getElementById("themeToggle").onclick = () => {
      const next = Storage.getTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
    };

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    menuToggle.onclick = () => {
      const open = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    };

    mainNav.addEventListener("click", (e) => {
      if (e.target.matches(".nav__link")) {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.getElementById("heroSlideDots").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-slide]");
      if (btn) renderPromoSlide(Number(btn.dataset.slide));
    });

    document.getElementById("categoriesGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-cat-id]");
      if (!card) return;
      const { catId, catAction, catTarget } = card.dataset;
      if (catAction === "scroll") {
        document.querySelector(catTarget)?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      state.activeCategory = catId;
      renderCategories();
      renderCatalogFilters();
      renderCatalog();
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("catalogFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter-cat]");
      if (!btn) return;
      state.activeCategory = btn.dataset.filterCat;
      renderCategories();
      renderCatalogFilters();
      renderCatalog();
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });

    document.getElementById("sortSelect").addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    document.body.addEventListener("click", (e) => {
      const addProd = e.target.closest("[data-add-product]");
      if (addProd) addProductToCart(addProd.dataset.addProduct);

      const detailProd = e.target.closest("[data-detail-product]");
      if (detailProd) openProductModal(detailProd.dataset.detailProduct);

      const selectServ = e.target.closest("[data-select-service]");
      if (selectServ) {
        document.getElementById("serviceType").value = selectServ.dataset.selectService;
        document.getElementById("serviceNotes").focus();
      }

      const addRent = e.target.closest("[data-add-rental]");
      if (addRent) addRentalToCart(addRent.dataset.addRental);
    });

    document.getElementById("rentalsGrid").addEventListener("change", (e) => {
      const id = e.target.dataset.rentalPeriod || e.target.dataset.rentalQty;
      if (id) updateRentalPreview(id);
    });

    document.getElementById("rentalsGrid").addEventListener("input", (e) => {
      const id = e.target.dataset.rentalQty;
      if (id) updateRentalPreview(id);
    });

    document.getElementById("serviceForm").onsubmit = (e) => {
      e.preventDefault();
      const user = Storage.getCurrentUser();
      if (!user) {
        openModal("authModal");
        showToast("Entre ou cadastre-se para registrar o serviço.");
        return;
      }

      const ticket = {
        id: `OS-2026-${Math.floor(100 + Math.random() * 900)}`,
        userEmail: user.email,
        serviceName: document.getElementById("serviceType").value,
        mode: document.getElementById("serviceMode").value,
        preferredDate: document.getElementById("serviceDate").value,
        notes: document.getElementById("serviceNotes").value.trim(),
        status: "Solicitado"
      };

      Storage.addService(ticket);
      document.getElementById("serviceNotes").value = "";
      state.dashboardTab = "services";
      renderDashboard();
      showToast(`Chamado ${ticket.id} registrado no Painel do Cliente!`);
    };

    /* Carrinho */
    document.getElementById("cartTrigger").onclick = openCartDrawer;
    document.getElementById("footerOpenCart").onclick = openCartDrawer;
    document.getElementById("closeCartBtn").onclick = closeDrawers;
    document.getElementById("calcShippingBtn").onclick = handleCalculateShipping;
    document.getElementById("shippingMethod").onchange = renderCart;
    document.getElementById("checkoutBtn").onclick = handleCheckout;

    document.getElementById("applyCouponBtn").onclick = () => {
      const code = document.getElementById("couponInput").value.trim().toUpperCase();
      if (!coupons[code]) {
        showToast("Cupom inválido. Tente TECH10 ou ALUNO15.");
        return;
      }
      state.activeCoupon = code;
      renderCart();
      showToast(`Cupom ${code} aplicado!`);
    };

    document.getElementById("cartItemsContainer").addEventListener("click", (e) => {
      const cart = Storage.getCart();
      const inc = e.target.closest("[data-cart-inc]");
      const dec = e.target.closest("[data-cart-dec]");
      const del = e.target.closest("[data-cart-del]");

      if (inc) {
        const item = cart.find((c) => c.key === inc.dataset.cartInc);
        if (item) item.qty += 1;
      } else if (dec) {
        const idx = cart.findIndex((c) => c.key === dec.dataset.cartDec);
        if (idx > -1) {
          if (cart[idx].qty > 1) cart[idx].qty -= 1;
          else cart.splice(idx, 1);
        }
      } else if (del) {
        const idx = cart.findIndex((c) => c.key === del.dataset.cartDel);
        if (idx > -1) cart.splice(idx, 1);
      } else {
        return;
      }

      Storage.saveCart(cart);
      renderCart();
    });

    /* Autenticacao & Modais */
    const openAuth = () => {
      state.authTab = "login";
      renderAuthForm();
      openModal("authModal");
    };

    document.getElementById("authTrigger").onclick = openAuth;
    document.getElementById("dashboardLoginBtn").onclick = openAuth;
    document.getElementById("footerOpenAuth").onclick = openAuth;
    document.getElementById("closeAuthBtn").onclick = closeModals;
    document.getElementById("closeProductBtn").onclick = closeModals;
    document.getElementById("closeCheckoutBtn").onclick = closeModals;
    document.getElementById("backdrop").onclick = () => {
      closeDrawers();
      closeModals();
    };

    document.getElementById("authTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-auth-tab]");
      if (!btn) return;
      state.authTab = btn.dataset.authTab;
      renderAuthForm();
    });

    /* Painel do Cliente */
    document.querySelector(".dashboard-shell .tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (!btn) return;
      state.dashboardTab = btn.dataset.tab;
      renderDashboard();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawers();
        closeModals();
      }
    });
  }

  /* Inicializacao */
  function init() {
    applyTheme(Storage.getTheme());
    hydrateBrand();
    renderPromoSlide(0);
    renderBusinessProfiles();
    renderCategories();
    renderOffers();
    renderCatalogFilters();
    renderCatalog();
    renderServices();
    renderRentals();
    renderCart();
    updateAuthButton();
    renderDashboard();
    bindEvents();

    setInterval(() => {
      renderPromoSlide(state.promoSlideIndex + 1);
    }, 6500);
  }

  init();
})();
