/* ==========================================================================
   CAMADA DE PERSISTENCIA LOCAL (localStorage)
   Gerencia usuarios, sessao, carrinho, pedidos, servicos e tema.
   ========================================================================== */

window.StorageService = (function () {
  const KEYS = {
    USERS: "tc_users_v1",
    SESSION: "tc_session_v1",
    CART: "tc_cart_v1",
    ORDERS: "tc_orders_v1",
    SERVICES: "tc_services_v1",
    THEME: "tc_theme_v2"
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  /* Inicializa conta demo para facilitar apresentacao e testes */
  function ensureSeedData() {
    const users = readJson(KEYS.USERS, []);
    if (users.length === 0) {
      const demoUser = {
        id: "usr-demo",
        name: "Cliente Demonstração",
        email: "cliente@techcore.com",
        password: "123456",
        phone: "(61) 99999-0000",
        document: "000.000.000-00",
        address: "Quadra 10, Conjunto A — Brasília/DF",
        cep: "70040-010"
      };
      writeJson(KEYS.USERS, [demoUser]);
      writeJson(KEYS.SESSION, demoUser.email);

      writeJson(KEYS.ORDERS, [
        {
          id: "PED-2026-101",
          userEmail: demoUser.email,
          date: "2026-11-28",
          status: "Entregue",
          shippingMethod: "Expressa (2 dias úteis)",
          paymentMethod: "PIX",
          address: "Quadra 10, Conjunto A — Brasília/DF (CEP 70040-010)",
          trackingCode: "TC-BR-260101-DF",
          total: 429.0,
          items: [
            { name: "SSD NVMe M.2 1TB UltraSpeed PCIe 4.0", qty: 1, subtotal: 429.0 }
          ]
        }
      ]);

      writeJson(KEYS.SERVICES, [
        {
          id: "OS-2026-042",
          userEmail: demoUser.email,
          serviceName: "Formatação e Otimização",
          mode: "Presencial / Laboratório",
          preferredDate: "2026-12-05",
          notes: "Backup de documentos acadêmicos e instalação de SSD.",
          status: "Agendado"
        }
      ]);
    }
  }

  function getUsers() {
    ensureSeedData();
    return readJson(KEYS.USERS, []);
  }

  function saveUsers(users) {
    writeJson(KEYS.USERS, users);
  }

  function getCurrentUser() {
    ensureSeedData();
    const email = readJson(KEYS.SESSION, null);
    if (!email) return null;
    return getUsers().find((u) => u.email === email) || null;
  }

  function setSession(email) {
    writeJson(KEYS.SESSION, email);
  }

  function clearSession() {
    localStorage.removeItem(KEYS.SESSION);
  }

  function getCart() {
    return readJson(KEYS.CART, []);
  }

  function saveCart(cart) {
    writeJson(KEYS.CART, cart);
  }

  function getOrders(userEmail) {
    ensureSeedData();
    const orders = readJson(KEYS.ORDERS, []);
    return userEmail ? orders.filter((o) => o.userEmail === userEmail) : orders;
  }

  function addOrder(order) {
    const orders = readJson(KEYS.ORDERS, []);
    orders.unshift(order);
    writeJson(KEYS.ORDERS, orders);
  }

  function getServices(userEmail) {
    ensureSeedData();
    const list = readJson(KEYS.SERVICES, []);
    return userEmail ? list.filter((s) => s.userEmail === userEmail) : list;
  }

  function addService(serviceOrder) {
    const list = readJson(KEYS.SERVICES, []);
    list.unshift(serviceOrder);
    writeJson(KEYS.SERVICES, list);
  }

  function getTheme() {
    return localStorage.getItem(KEYS.THEME) || "dark";
  }

  function setTheme(theme) {
    localStorage.setItem(KEYS.THEME, theme);
  }

  return {
    getUsers,
    saveUsers,
    getCurrentUser,
    setSession,
    clearSession,
    getCart,
    saveCart,
    getOrders,
    addOrder,
    getServices,
    addService,
    getTheme,
    setTheme
  };
})();
