/**
 * Controles Remotos Bs As — Catálogo web configurable (sin dependencias)
 * Permite configurar URL base, dominio propio, tema visual ("tecnologica" | "comercial")
 * y logo desde ./productos.json sin tocar HTML ni CSS.
 */
(function () {
  "use strict";

  const DEFAULT_SITE = {
    urlBase: "https://gonzalobonanni-maker.github.io/controles-remotos-bsas/",
    dominioPropio: "",
    usuarioGithub: "gonzalobonanni-maker",
    repositorio: "controles-remotos-bsas",
    tema: "tecnologica",
    logo: ""
  };

  const DEFAULT_STORE = {
    nombre: "Controles Remotos Bs As",
    subtitulo: "Auriculares, micrófonos, mouses, teclados, cargadores, cables y accesorios en Muñiz / San Miguel",
    zona: "Muñiz / San Miguel, Buenos Aires",
    direccion: "Av. Pte. J. D. Perón 1045, Muñiz",
    zonasCobertura: ["Muñiz", "San Miguel", "Bella Vista", "José C. Paz", "Don Torcuato", "Villa de Mayo"],
    whatsapp: "5491132410087",
    whatsappVisible: "+54 9 11 3241-0087",
    instagram: "@controles_remotos_bsas",
    instagramUrl: "https://www.instagram.com/controles_remotos_bsas/",
    horarios: "Lun a Vie 9:30 a 13:00 y 16:30 a 20:00 · Sáb 9:30 a 13:30",
    mapaUrl: "https://www.google.com/maps/search/?api=1&query=Controles+Remotos+Bs+As+Av.+Pte.+J.+D.+Per%C3%B3n+1045+Mu%C3%B1iz+Buenos+Aires",
    ultimaActualizacion: "Diciembre 2026",
    aviso: "Precios expresados en pesos argentinos (ARS), sujetos a modificación sin previo aviso. Donde dice Consultar, confirmá precio y stock por WhatsApp."
  };

  const RUBRO_ICONS = {
    headphones: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    mic: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
    mouse: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="6"/><line x1="12" y1="7" x2="12" y2="11"/></svg>`,
    keyboard: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="9" x2="6.01" y2="9"/><line x1="10" y1="9" x2="10.01" y2="9"/><line x1="14" y1="9" x2="14.01" y2="9"/><line x1="18" y1="9" x2="18.01" y2="9"/><line x1="6" y1="13" x2="6.01" y2="13"/><line x1="18" y1="13" x2="18.01" y2="13"/><line x1="9" y1="13" x2="15" y2="13"/></svg>`,
    cable: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/></svg>`
  };

  const PLACEHOLDER_ICON = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;

  const PRICE_FILTERS = [
    { id: "todos", label: "Todos" },
    { id: "con-precio", label: "Con precio" },
    { id: "consultar", label: "A consultar" }
  ];

  const state = {
    site: { ...DEFAULT_SITE },
    store: { ...DEFAULT_STORE },
    rubros: [],
    products: [],
    query: "",
    rubro: "todos",
    type: "Todos",
    priceMode: "todos",
    sort: "featured"
  };

  const els = {
    brandMark: document.getElementById("brand-mark"),
    rubrosGrid: document.getElementById("rubros-grid"),
    rubroFilters: document.getElementById("rubro-filters"),
    typeFilters: document.getElementById("type-filters"),
    priceFilters: document.getElementById("price-filters"),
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

  function hasPrice(item) {
    const num = Number(item.precio);
    return Number.isFinite(num) && num > 0;
  }

  function formatARS(amount) {
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) return "Consultar";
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

  function getActiveCanonicalUrl() {
    const custom = String(state.site.dominioPropio || "").trim();
    if (custom) {
      return custom.endsWith("/") ? custom : `${custom}/`;
    }
    const base = String(state.site.urlBase || "").trim();
    if (base) {
      return base.endsWith("/") ? base : `${base}/`;
    }
    return window.location.origin + window.location.pathname;
  }

  function getRubroName(rubroId) {
    const found = state.rubros.find((r) => r.id === rubroId);
    return found ? found.nombre : "";
  }

  function injectJsonLd(canonicalUrl) {
    const old = document.getElementById("schema-local-business");
    if (old) old.remove();

    const s = state.store;
    const schema = {
      "@context": "https://schema.org",
      "@type": "ElectronicsStore",
      name: s.nombre,
      description: s.subtitulo,
      url: canonicalUrl,
      telephone: s.whatsappVisible || s.whatsapp,
      sameAs: s.instagramUrl ? [s.instagramUrl] : [],
      address: {
        "@type": "PostalAddress",
        streetAddress: s.direccion,
        addressLocality: "Muñiz, San Miguel",
        addressRegion: "Buenos Aires",
        addressCountry: "AR"
      },
      areaServed: s.zonasCobertura || ["Muñiz", "San Miguel"]
    };

    const script = document.createElement("script");
    script.id = "schema-local-business";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  function hydrateSiteAndStore() {
    const site = state.site;
    const s = state.store;

    const theme = site.tema === "comercial" ? "comercial" : "tecnologica";
    document.documentElement.setAttribute("data-theme", theme);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "comercial" ? "#0F2942" : "#181B20");
    }

    const canonicalUrl = getActiveCanonicalUrl();
    const canonicalEl = document.getElementById("canonical-link");
    const ogUrlEl = document.getElementById("og-url");
    if (canonicalEl) canonicalEl.setAttribute("href", canonicalUrl);
    if (ogUrlEl) ogUrlEl.setAttribute("content", canonicalUrl);

    if (els.brandMark && String(site.logo || "").trim()) {
      els.brandMark.innerHTML = `<img src="${escapeHtml(site.logo)}" alt="${escapeHtml(s.nombre)}" />`;
    }

    const setText = (id, text) => {
      const node = document.getElementById(id);
      if (node && text) node.textContent = text;
    };
    const setHref = (id, href) => {
      const node = document.getElementById(id);
      if (node && href) node.setAttribute("href", href);
    };

    document.title = `${s.nombre} | Catálogo en Muñiz / San Miguel`;
    setText("store-name", s.nombre);
    setText("store-zone-top", s.zona);
    setText("hero-address", s.direccion);
    setText("store-hours-hero", s.horarios);
    setText("coverage-address", `Te esperamos en ${s.direccion}.`);

    setText("footer-store-name", s.nombre);
    setText("footer-copy-name", s.nombre);
    setText("footer-copy-address", s.direccion);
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

    const generalUrl = buildWhatsAppUrl(`Hola ${s.nombre}! Quería consultar stock y precios desde el catálogo web.`);
    setHref("header-whatsapp-btn", generalUrl);
    setHref("footer-whatsapp-btn", generalUrl);
    setHref("floating-wa-btn", generalUrl);
    setHref("banner-whatsapp-btn", generalUrl);
    setHref("empty-whatsapp-btn", generalUrl);
    setHref("header-maps-link", s.mapaUrl);
    setHref("footer-maps-link", s.mapaUrl);
    setHref("header-ig-link", s.instagramUrl);
    setHref("footer-ig-link", s.instagramUrl);
    setText("footer-ig-text", s.instagram);

    injectJsonLd(canonicalUrl);
  }

  function renderRubroCards() {
    if (!els.rubrosGrid) return;
    els.rubrosGrid.innerHTML = state.rubros
      .map((rubro) => {
        const count = state.products.filter((p) => p.rubro === rubro.id).length;
        const active = state.rubro === rubro.id;
        const icon = RUBRO_ICONS[rubro.icono] || RUBRO_ICONS.headphones;

        return `
          <button
            type="button"
            class="rubro-card ${active ? "is-active" : ""}"
            data-rubro-card="${escapeHtml(rubro.id)}"
            aria-pressed="${active ? "true" : "false"}"
          >
            <div class="rubro-top">
              <span class="rubro-icon">${icon}</span>
              <span class="rubro-count">${count}</span>
            </div>
            <h3 class="rubro-title">${escapeHtml(rubro.nombre)}</h3>
            <p class="rubro-subtitle">${escapeHtml(rubro.bajada)}</p>
            <p class="rubro-desc">${escapeHtml(rubro.descripcion)}</p>
            <span class="rubro-cta">
              ${active ? "Mostrando" : "Ver productos"}
              <span aria-hidden="true">${active ? "✓" : "→"}</span>
            </span>
          </button>
        `;
      })
      .join("");
  }

  function getAvailableTypes() {
    const scope = state.rubro === "todos"
      ? state.products
      : state.products.filter((p) => p.rubro === state.rubro);
    return ["Todos", ...Array.from(new Set(scope.map((p) => p.tipo).filter(Boolean)))];
  }

  function renderFilters() {
    const rubroOptions = [{ id: "todos", nombre: "Todas" }, ...state.rubros];
    els.rubroFilters.innerHTML = rubroOptions
      .map((r) => {
        const pressed = state.rubro === r.id ? "true" : "false";
        return `<button type="button" class="chip" data-rubro="${escapeHtml(r.id)}" aria-pressed="${pressed}">${escapeHtml(r.nombre)}</button>`;
      })
      .join("");

    const types = getAvailableTypes();
    if (!types.includes(state.type)) {
      state.type = "Todos";
    }
    els.typeFilters.innerHTML = types
      .map((t) => {
        const pressed = state.type === t ? "true" : "false";
        return `<button type="button" class="chip" data-type="${escapeHtml(t)}" aria-pressed="${pressed}">${escapeHtml(t)}</button>`;
      })
      .join("");

    els.priceFilters.innerHTML = PRICE_FILTERS
      .map((pf) => {
        const pressed = state.priceMode === pf.id ? "true" : "false";
        return `<button type="button" class="chip" data-price-mode="${escapeHtml(pf.id)}" aria-pressed="${pressed}">${escapeHtml(pf.label)}</button>`;
      })
      .join("");
  }

  function getFilteredProducts() {
    const tokens = normalizeText(state.query).split(/\s+/).filter(Boolean);

    const filtered = state.products.filter((item) => {
      if (state.rubro !== "todos" && item.rubro !== state.rubro) return false;
      if (state.type !== "Todos" && item.tipo !== state.type) return false;
      if (state.priceMode === "con-precio" && !hasPrice(item)) return false;
      if (state.priceMode === "consultar" && hasPrice(item)) return false;
      if (tokens.length === 0) return true;

      const haystack = normalizeText([
        item.nombre,
        item.marca,
        item.categoria,
        getRubroName(item.rubro),
        item.tipo,
        item.especificacion,
        Array.isArray(item.palabrasClave) ? item.palabrasClave.join(" ") : ""
      ].join(" "));

      return tokens.every((token) => haystack.includes(token));
    });

    const sorted = [...filtered];
    switch (state.sort) {
      case "price-asc":
        sorted.sort((a, b) => (hasPrice(a) ? Number(a.precio) : Infinity) - (hasPrice(b) ? Number(b.precio) : Infinity));
        break;
      case "price-desc":
        sorted.sort((a, b) => (hasPrice(b) ? Number(b.precio) : -1) - (hasPrice(a) ? Number(a.precio) : -1));
        break;
      case "name-asc":
        sorted.sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), "es"));
        break;
      default:
        sorted.sort((a, b) => (hasPrice(b) ? 1 : 0) - (hasPrice(a) ? 1 : 0));
        break;
    }

    return sorted;
  }

  function renderMediaSlot(item) {
    const priced = hasPrice(item);
    const badgeHtml = `
      <span class="price-badge ${priced ? "is-priced" : "is-check"}">
        <span class="badge-dot" aria-hidden="true"></span>
        ${priced ? "Precio publicado" : "Consultar"}
      </span>
    `;

    const imgSrc = String(item.imagen || "").trim();
    if (imgSrc) {
      return `
        <div class="card-media">
          <img
            src="${escapeHtml(imgSrc)}"
            alt="${escapeHtml(item.nombre)}"
            loading="lazy"
            decoding="async"
            onerror="this.parentElement.classList.add('is-placeholder'); this.replaceWith(Object.assign(document.createElement('div'), {className:'photo-placeholder', innerHTML:'<span>Foto próximamente</span>'}));"
          />
          ${badgeHtml}
        </div>
      `;
    }

    return `
      <div class="card-media is-placeholder" aria-label="Sin foto cargada aún">
        <div class="photo-placeholder">
          ${PLACEHOLDER_ICON}
          <span>Foto próximamente</span>
        </div>
        ${badgeHtml}
      </div>
    `;
  }

  function renderCard(item) {
    const priced = hasPrice(item);
    const priceText = formatARS(item.precio);
    const btnLabel = priced ? "Consultar por WhatsApp" : "Consultar precio";

    const waLines = [
      `Hola ${state.store.nombre}! Quiero consultar por:`,
      `• Producto: ${item.nombre}`,
      `• Categoría: ${item.categoria} (${item.tipo})`,
      priced ? `• Precio publicado: ${priceText}` : "• Solicito precio y disponibilidad"
    ];
    const waUrl = buildWhatsAppUrl(waLines.join("\n"));

    return `
      <article class="product-card" data-id="${escapeHtml(item.id)}">
        ${renderMediaSlot(item)}

        <div class="card-body">
          <div class="card-tags">
            <span class="tag">${escapeHtml(item.categoria)}</span>
            <span class="tag tag-type">${escapeHtml(item.tipo)}</span>
          </div>

          <h2 class="card-title">${escapeHtml(item.nombre)}</h2>
          <p class="card-brand">Marca: <strong>${escapeHtml(item.marca)}</strong></p>
          <p class="card-compat">${escapeHtml(item.especificacion)}</p>

          <div class="card-footer">
            <div class="card-price-row">
              <span class="price-label">${priced ? "Precio en ARS" : "Precio"}</span>
              <span class="card-price ${priced ? "" : "is-consult"}">${escapeHtml(priceText)}</span>
            </div>

            <a
              class="btn-wa btn-wa-block"
              href="${waUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="${btnLabel}: ${escapeHtml(item.nombre)}"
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
      state.type !== "Todos" ||
      state.priceMode !== "todos";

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
      : `${items.length} productos en catálogo`;

    els.productGrid.innerHTML = items.map(renderCard).join("");
  }

  function selectRubro(rubroId, shouldScroll) {
    state.rubro = rubroId;
    state.type = "Todos";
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
    state.type = "Todos";
    state.priceMode = "todos";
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
        selectRubro(card.dataset.rubroCard, true);
      });
    }

    els.rubroFilters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-rubro]");
      if (!btn) return;
      selectRubro(btn.dataset.rubro, false);
    });

    els.typeFilters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-type]");
      if (!btn) return;
      state.type = btn.dataset.type;
      renderFilters();
      renderCatalog();
    });

    els.priceFilters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-price-mode]");
      if (!btn) return;
      state.priceMode = btn.dataset.priceMode;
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

      if (data && typeof data === "object") {
        if (data.sitio && typeof data.sitio === "object") {
          state.site = { ...DEFAULT_SITE, ...data.sitio };
        }
        if (data.tienda && typeof data.tienda === "object") {
          state.store = { ...DEFAULT_STORE, ...data.tienda };
        }
        state.rubros = Array.isArray(data.rubros) ? data.rubros : [];
        state.products = Array.isArray(data.productos) ? data.productos : [];
      }

      hydrateSiteAndStore();
      renderRubroCards();
      renderFilters();
      renderCatalog();
    } catch (error) {
      console.error("No se pudo cargar productos.json:", error);
      els.resultsCount.textContent = "Error al cargar el catálogo";
      els.productGrid.innerHTML = `
        <div class="error-banner" style="grid-column: 1 / -1;">
          <strong>No pudimos leer el archivo <code>productos.json</code>.</strong><br />
          Si abriste <code>index.html</code> con doble clic, usá un servidor local o subí la carpeta a GitHub Pages / Netlify.
        </div>
      `;
    }
  }

  hydrateSiteAndStore();
  bindEvents();
  loadCatalogData();
})();
