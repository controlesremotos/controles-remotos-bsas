/**
 * Controles Remotos Bs As — Lógica multi-rubro del catálogo (sin dependencias)
 * Los rubros, productos, campos SEO y datos del local se cargan desde ./productos.json
 */
(function () {
  "use strict";

  const DEFAULT_STORE = {
    nombre: "Controles Remotos Bs As",
    subtitulo: "Controles remotos, auriculares, cables, conectividad y cámaras CCTV en Muñiz y San Miguel",
    zona: "Muñiz / San Miguel, Buenos Aires",
    direccion: "Muñiz / San Miguel, Buenos Aires",
    zonasCobertura: ["Muñiz", "San Miguel", "Bella Vista", "José C. Paz", "Don Torcuato", "Villa de Mayo"],
    whatsapp: "5491100000000",
    whatsappVisible: "+54 9 11 0000-0000",
    horarios: "Lun a Vie 9:30 a 13:00 y 16:30 a 20:00 · Sáb 9:30 a 13:30",
    mapaUrl: "https://maps.google.com/?q=Mu%C3%B1iz,+San+Miguel,+Buenos+Aires",
    ultimaActualizacion: "",
    aviso: "Precios expresados en pesos argentinos (ARS), sujetos a modificación sin previo aviso."
  };

  const RUBRO_ICONS = {
    remote: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="2.2"/><line x1="10" y1="17" x2="10.01" y2="17"/><line x1="14" y1="17" x2="14.01" y2="17"/></svg>`,
    headphones: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    cable: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/></svg>`,
    camera: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`
  };

  const DEFAULT_TYPES = ["Todos", "Original", "Genérico/Universal", "Programable", "Kit / Servicio"];

  const state = {
    store: { ...DEFAULT_STORE },
    rubros: [],
    products: [],
    query: "",
    rubro: "todos",
    category: "Todas",
    type: "Todos",
    sort: "featured"
  };

  const els = {
    rubrosGrid: document.getElementById("rubros-grid"),
    rubroFilters: document.getElementById("rubro-filters"),
    categoryFilters: document.getElementById("category-filters"),
    typeFilters: document.getElementById("type-filters"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    sortSelect: document.getElementById("sort-select"),
    resultsCount: document.getElementById("results-count"),
    resetBtn: document.getElementById("reset-filters-btn"),
    productGrid: document.getElementById("product-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    coverageList: document.getElementById("coverage-list"),
    catalogAnchor: document.getElementById("catalogo")
  };

  function normalizeText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function formatARS(amount) {
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) return "A cotizar";
    const formatted = Math.round(num)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `$ ${formatted}`;
  }

  function sanitizePhone(phone) {
    return String(phone || "").replace(/\D/g, "");
  }

  function buildWhatsAppUrl(message) {
    const phone = sanitizePhone(state.store.whatsapp);
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getRubroName(rubroId) {
    const found = state.rubros.find((r) => r.id === rubroId);
    return found ? found.nombre : "";
  }

  function injectJsonLd() {
    const old = document.getElementById("schema-local-business");
    if (old) old.remove();

    const s = state.store;
    const schema = {
      "@context": "https://schema.org",
      "@type": "ElectronicsStore",
      name: s.nombre,
      description: s.subtitulo,
      telephone: s.whatsappVisible || s.whatsapp,
      areaServed: s.zonasCobertura || ["Muñiz", "San Miguel"],
      address: {
        "@type": "PostalAddress",
        streetAddress: s.direccion,
        addressLocality: "Muñiz, San Miguel",
        addressRegion: "Buenos Aires",
        addressCountry: "AR"
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Catálogo multi-rubro",
        itemListElement: state.rubros.map((r) => ({
          "@type": "OfferCatalog",
          name: r.nombre,
          description: r.descripcionSeo
        }))
      }
    };

    const script = document.createElement("script");
    script.id = "schema-local-business";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  function hydrateStoreInfo() {
    const s = state.store;
    const setText = (id, text) => {
      const node = document.getElementById(id);
      if (node && text) node.textContent = text;
    };
    const setHref = (id, href) => {
      const node = document.getElementById(id);
      if (node && href) node.setAttribute("href", href);
    };

    document.title = `${s.nombre} | Controles, Audio, Cables y CCTV en Muñiz y San Miguel`;
    setText("store-name", s.nombre);
    setText("store-zone-top", s.zona);
    setText("hero-zone", s.zona.replace(/,.*$/, ""));
    setText("store-hours-hero", s.horarios);

    setText("footer-store-name", s.nombre);
    setText("footer-copy-name", s.nombre);
    setText("footer-subtitle", s.subtitulo);
    setText("footer-address", s.direccion || s.zona);
    setText("footer-hours", s.horarios);
    setText("footer-wa-text", `WhatsApp: ${s.whatsappVisible || s.whatsapp}`);
    setText("footer-disclaimer", s.aviso);
    setText("current-year", String(new Date().getFullYear()));

    if (els.coverageList && Array.isArray(s.zonasCobertura)) {
      els.coverageList.innerHTML = s.zonasCobertura.map((z) => `<li>${escapeHtml(z)}</li>`).join("");
    }

    const updatedEl = document.getElementById("footer-updated");
    if (updatedEl) {
      if (s.ultimaActualizacion) {
        updatedEl.textContent = `Catálogo actualizado: ${s.ultimaActualizacion}`;
        updatedEl.hidden = false;
      } else {
        updatedEl.hidden = true;
      }
    }

    const generalUrl = buildWhatsAppUrl(`Hola ${s.nombre}! Quería hacer una consulta desde la web.`);
    const photoUrl = buildWhatsAppUrl(`Hola ${s.nombre}! Te envío una foto para consultar stock o presupuesto.`);

    setHref("header-whatsapp-btn", generalUrl);
    setHref("footer-whatsapp-btn", generalUrl);
    setHref("floating-wa-btn", generalUrl);
    setHref("banner-whatsapp-btn", photoUrl);
    setHref("empty-whatsapp-btn", photoUrl);
    setHref("header-maps-link", s.mapaUrl);
    setHref("footer-maps-link", s.mapaUrl);
  }

  /** Renderiza las 4 tarjetas principales de rubros en la portada */
  function renderRubroCards() {
    if (!els.rubrosGrid) return;
    if (!state.rubros.length) {
      els.rubrosGrid.innerHTML = "";
      return;
    }

    els.rubrosGrid.innerHTML = state.rubros
      .map((rubro) => {
        const count = state.products.filter((p) => p.rubro === rubro.id).length;
        const active = state.rubro === rubro.id;
        const icon = RUBRO_ICONS[rubro.icono] || RUBRO_ICONS.remote;

        return `
          <button
            type="button"
            class="rubro-card ${active ? "is-active" : ""}"
            data-rubro-card="${escapeHtml(rubro.id)}"
            aria-pressed="${active ? "true" : "false"}"
          >
            <div class="rubro-top">
              <span class="rubro-icon">${icon}</span>
              <span class="rubro-count">${count} ${count === 1 ? "opción" : "opciones"}</span>
            </div>
            <h3 class="rubro-title">${escapeHtml(rubro.nombre)}</h3>
            <p class="rubro-subtitle">${escapeHtml(rubro.bajada)}</p>
            <p class="rubro-desc">${escapeHtml(rubro.descripcionSeo)}</p>
            <span class="rubro-cta">
              ${active ? "Mostrando este rubro" : "Ver productos"}
              <span aria-hidden="true">${active ? "✓" : "→"}</span>
            </span>
          </button>
        `;
      })
      .join("");
  }

  /** Calcula categorías disponibles según el rubro elegido */
  function getAvailableCategories() {
    const scope = state.rubro === "todos"
      ? state.products
      : state.products.filter((p) => p.rubro === state.rubro);

    const unique = Array.from(new Set(scope.map((p) => p.categoria).filter(Boolean)));
    return ["Todas", ...unique];
  }

  function renderFilters() {
    const rubroOptions = [{ id: "todos", nombre: "Todos" }, ...state.rubros];
    els.rubroFilters.innerHTML = rubroOptions
      .map((r) => {
        const pressed = state.rubro === r.id ? "true" : "false";
        return `<button type="button" class="chip" data-rubro="${escapeHtml(r.id)}" aria-pressed="${pressed}">${escapeHtml(r.nombre)}</button>`;
      })
      .join("");

    const categories = getAvailableCategories();
    if (!categories.includes(state.category)) {
      state.category = "Todas";
    }
    els.categoryFilters.innerHTML = categories
      .map((cat) => {
        const pressed = state.category === cat ? "true" : "false";
        return `<button type="button" class="chip" data-category="${escapeHtml(cat)}" aria-pressed="${pressed}">${escapeHtml(cat)}</button>`;
      })
      .join("");

    els.typeFilters.innerHTML = DEFAULT_TYPES
      .map((type) => {
        const pressed = state.type === type ? "true" : "false";
        return `<button type="button" class="chip" data-type="${escapeHtml(type)}" aria-pressed="${pressed}">${escapeHtml(type)}</button>`;
      })
      .join("");
  }

  function getFilteredProducts() {
    const tokens = normalizeText(state.query).split(/\s+/).filter(Boolean);

    const filtered = state.products.filter((item) => {
      if (state.rubro !== "todos" && item.rubro !== state.rubro) return false;
      if (state.category !== "Todas" && item.categoria !== state.category) return false;
      if (state.type !== "Todos" && item.tipo !== state.type) return false;
      if (tokens.length === 0) return true;

      const haystack = normalizeText([
        item.nombre,
        item.marca,
        item.codigo,
        item.slug,
        item.categoria,
        getRubroName(item.rubro),
        item.tipo,
        item.compatibilidad,
        item.metaDescripcion,
        Array.isArray(item.palabrasClave) ? item.palabrasClave.join(" ") : ""
      ].join(" "));

      return tokens.every((token) => haystack.includes(token));
    });

    const sorted = [...filtered];
    switch (state.sort) {
      case "price-asc":
        sorted.sort((a, b) => (Number(a.precio) > 0 ? Number(a.precio) : Infinity) - (Number(b.precio) > 0 ? Number(b.precio) : Infinity));
        break;
      case "price-desc":
        sorted.sort((a, b) => (Number(b.precio) || 0) - (Number(a.precio) || 0));
        break;
      case "name-asc":
        sorted.sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), "es"));
        break;
      default:
        sorted.sort((a, b) => {
          const stockDiff = (b.stock === "Disponible" ? 1 : 0) - (a.stock === "Disponible" ? 1 : 0);
          if (stockDiff !== 0) return stockDiff;
          return (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0);
        });
        break;
    }

    return sorted;
  }

  function renderCard(item) {
    const isAvailable = normalizeText(item.stock) === "disponible";
    const stockLabel = isAvailable ? "Disponible" : "Consultar";
    const stockClass = isAvailable ? "is-available" : "is-check";
    const isQuote = !(Number(item.precio) > 0);
    const priceText = formatARS(item.precio);
    const codeText = item.codigo || "S/C";
    const btnLabel = isQuote ? "Pedir presupuesto por WhatsApp" : "Consultar por WhatsApp";

    const waLines = [
      `Hola ${state.store.nombre}! Quiero consultar por:`,
      `• Producto/Servicio: ${item.nombre}`,
      `• Código: ${codeText}`,
      `• Tipo: ${item.tipo}`,
      isQuote ? "• Modalidad: Presupuesto a medida" : `• Precio publicado: ${priceText}`
    ];
    const waUrl = buildWhatsAppUrl(waLines.join("\n"));

    return `
      <article class="product-card" data-slug="${escapeHtml(item.slug || item.id)}">
        <div class="card-media">
          <img
            src="${escapeHtml(item.imagen || "images/tv-universal.jpg")}"
            alt="${escapeHtml(item.metaDescripcion || item.nombre)}"
            loading="lazy"
            decoding="async"
          />
          <span class="stock-badge ${stockClass}">
            <span class="stock-dot" aria-hidden="true"></span>
            ${stockLabel}
          </span>
        </div>

        <div class="card-body">
          <div class="card-tags">
            <span class="tag">${escapeHtml(item.categoria)}</span>
            <span class="tag tag-type">${escapeHtml(item.tipo)}</span>
          </div>

          <h2 class="card-title">${escapeHtml(item.nombre)}</h2>
          <p class="card-code">Código: <strong>${escapeHtml(codeText)}</strong></p>
          <p class="card-compat">${escapeHtml(item.compatibilidad)}</p>

          <div class="card-footer">
            <div class="card-price-row">
              <span class="price-label">${isQuote ? "Servicio local" : "Precio en ARS"}</span>
              <span class="card-price">${escapeHtml(priceText)}</span>
            </div>

            <a
              class="btn-wa btn-wa-block"
              href="${waUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="${btnLabel}: ${escapeHtml(item.nombre)} código ${escapeHtml(codeText)}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.5h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.43ZM12.07 21.85h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.84 9.84 0 0 1-1.51-5.29c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.93 9.87Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
              </svg>
              ${btnLabel}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    const hasFilters =
      state.query.trim() !== "" ||
      state.rubro !== "todos" ||
      state.category !== "Todas" ||
      state.type !== "Todos";

    els.resetBtn.hidden = !hasFilters;
    els.searchClear.hidden = state.query.length === 0;

    if (items.length === 0) {
      els.productGrid.innerHTML = "";
      els.emptyState.hidden = false;
      els.resultsCount.textContent = "Sin resultados";
      return;
    }

    els.emptyState.hidden = true;
    const total = state.products.length;
    const rubroLabel = state.rubro !== "todos" ? ` en ${getRubroName(state.rubro)}` : "";
    els.resultsCount.textContent = hasFilters
      ? `Mostrando ${items.length} de ${total} productos${rubroLabel}`
      : `${items.length} productos y servicios en catálogo`;

    els.productGrid.innerHTML = items.map(renderCard).join("");
  }

  function selectRubro(rubroId, shouldScroll) {
    state.rubro = rubroId;
    state.category = "Todas";
    renderRubroCards();
    renderFilters();
    renderCatalog();

    if (shouldScroll && els.catalogAnchor) {
      els.catalogAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function resetAllFilters() {
    state.query = "";
    state.rubro = "todos";
    state.category = "Todas";
    state.type = "Todos";
    els.searchInput.value = "";
    renderRubroCards();
    renderFilters();
    renderCatalog();
    els.searchInput.focus();
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (event) => {
      state.query = event.target.value;
      renderCatalog();
    });

    els.searchClear.addEventListener("click", () => {
      state.query = "";
      els.searchInput.value = "";
      renderCatalog();
      els.searchInput.focus();
    });

    if (els.rubrosGrid) {
      els.rubrosGrid.addEventListener("click", (event) => {
        const card = event.target.closest("[data-rubro-card]");
        if (!card) return;
        const targetRubro = card.dataset.rubroCard;
        selectRubro(targetRubro, true);
      });
    }

    els.rubroFilters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-rubro]");
      if (!btn) return;
      selectRubro(btn.dataset.rubro, false);
    });

    els.categoryFilters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.dataset.category;
      renderFilters();
      renderCatalog();
    });

    els.typeFilters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-type]");
      if (!btn) return;
      state.type = btn.dataset.type;
      renderFilters();
      renderCatalog();
    });

    els.sortSelect.addEventListener("change", (event) => {
      state.sort = event.target.value;
      renderCatalog();
    });

    els.resetBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);
  }

  async function loadCatalogData() {
    try {
      const response = await fetch("./productos.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();

      if (Array.isArray(data)) {
        state.products = data;
      } else if (data && typeof data === "object") {
        if (data.tienda && typeof data.tienda === "object") {
          state.store = { ...DEFAULT_STORE, ...data.tienda };
        }
        state.rubros = Array.isArray(data.rubros) ? data.rubros : [];
        state.products = Array.isArray(data.productos) ? data.productos : [];
      }

      hydrateStoreInfo();
      renderRubroCards();
      renderFilters();
      renderCatalog();
      injectJsonLd();
    } catch (error) {
      console.error("No se pudo cargar productos.json:", error);
      els.resultsCount.textContent = "Error al cargar el catálogo";
      els.productGrid.innerHTML = `
        <div class="error-banner" style="grid-column: 1 / -1;">
          <strong>No pudimos leer el archivo <code>productos.json</code>.</strong><br />
          Si abriste <code>index.html</code> con doble clic, usá un servidor local o subí la carpeta a Netlify / GitHub Pages.
        </div>
      `;
    }
  }

  hydrateStoreInfo();
  bindEvents();
  loadCatalogData();
})();
