/**
 * Controles Remotos Bs As — Catálogo comercial estilo AxA (mobile-first, sin dependencias)
 * Configuración editable (URL, dominio propio, tema, logo, pagos y productos) en ./productos.json
 */
(function () {
  "use strict";

  const DEFAULT_SITE = {
    urlBase: "https://controlesremotos.github.io/controles-remotos-bsas/",
    dominioPropio: "",
    usuarioGithub: "controlesremotos",
    repositorio: "controles-remotos-bsas",
    tema: "tecnologica",
    logo: ""
  };

  const DEFAULT_STORE = {
    nombre: "Controles Remotos Bs As",
    subtitulo: "Controles remotos, audio, gamer, periféricos, cargadores y cables en Muñiz / San Miguel",
    zona: "Muñiz / San Miguel, Buenos Aires",
    zonaCorta: "Muñiz • Av. Pte. J. D. Perón 1045",
    direccion: "Av. Pte. J. D. Perón 1045, Muñiz",
    condicionPrecio: "Efectivo / transferencia · Tarjeta: consultar",
    condicionConsultar: "Efectivo, transferencia o tarjeta",
    whatsapp: "5491132410087",
    whatsappVisible: "+54 9 11 3241-0087",
    instagram: "@controles_remotos_bsas",
    instagramUrl: "https://www.instagram.com/controles_remotos_bsas/",
    horarios: "Lun a Vie 09:30 a 20:30 · Sáb 10:00 a 20:30 · Dom Cerrado",
    mapaUrl: "https://www.google.com/maps/search/?api=1&query=Controles+Remotos+Bs+As+Av.+Pte.+J.+D.+Per%C3%B3n+1045+Mu%C3%B1iz+Buenos+Aires",
    ultimaActualizacion: "Diciembre 2026",
    aviso: "Precios expresados en pesos argentinos (ARS), sujetos a modificación sin previo aviso. Donde dice Consultar, confirmá precio y stock por WhatsApp."
  };

  const RUBRO_ICONS = {
    remote: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="2.1"/></svg>`,
    headphones: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    gamepad: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,
    keyboard: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="9" x2="6.01" y2="9"/><line x1="10" y1="9" x2="10.01" y2="9"/><line x1="14" y1="9" x2="14.01" y2="9"/><line x1="18" y1="9" x2="18.01" y2="9"/><line x1="8" y1="13" x2="16" y2="13"/></svg>`,
    zap: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    cable: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/></svg>`
  };

  const PLACEHOLDER_ICON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;

  const PRICE_FILTERS = [
    { id: "todos", label: "Todos" },
    { id: "con-precio", label: "Con precio" },
    { id: "consultar", label: "A consultar" }
  ];

  const PAGE_SIZE = 48;

  const state = {
    site: { ...DEFAULT_SITE },
    store: { ...DEFAULT_STORE },
    rubros: [],
    products: [],
    query: "",
    rubro: "todos",
    type: "Todos",
    brand: "Todas",
    priceMode: "todos",
    sort: "featured",
    visibleLimit: PAGE_SIZE,
    subfilterOpen: false,
    subfilterQuery: ""
  };

  const els = {
    brandMark: document.getElementById("brand-mark"),
    rubrosGrid: document.getElementById("rubros-grid"),
    ctrlTypeBlock: document.getElementById("ctrl-type-block"),
    ctrlTypeFilters: document.getElementById("ctrl-type-filters"),
    subfilterPanel: document.getElementById("subfilter-panel"),
    subfilterToggle: document.getElementById("subfilter-toggle"),
    subfilterLabel: document.getElementById("subfilter-label"),
    subfilterSummary: document.getElementById("subfilter-summary"),
    subfilterClearBtn: document.getElementById("subfilter-clear-btn"),
    subfilterBody: document.getElementById("subfilter-body"),
    subfilterSearchWrap: document.getElementById("subfilter-search-wrap"),
    subfilterSearch: document.getElementById("subfilter-search"),
    typeFilters: document.getElementById("type-filters"),
    priceFilters: document.getElementById("price-filters"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    sortSelect: document.getElementById("sort-select"),
    catalogHeading: document.getElementById("catalog-heading"),
    resultsCount: document.getElementById("results-count"),
    resetBtn: document.getElementById("reset-filters-btn"),
    productGrid: document.getElementById("product-grid"),
    loadMoreWrap: document.getElementById("load-more-wrap"),
    loadMoreBtn: document.getElementById("load-more-btn"),
    showAllBtn: document.getElementById("show-all-btn"),
    emptyState: document.getElementById("empty-state"),
    emptyTitle: document.getElementById("empty-title"),
    emptyDesc: document.getElementById("empty-desc"),
    emptyWaBtn: document.getElementById("empty-whatsapp-btn"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    catalogAnchor: document.getElementById("catalogo"),
    floatingWaBtn: document.getElementById("floating-wa-btn"),
    scrollTopBtn: document.getElementById("scroll-top-btn")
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
    if (custom) return custom.endsWith("/") ? custom : `${custom}/`;
    const base = String(state.site.urlBase || "").trim();
    if (base) return base.endsWith("/") ? base : `${base}/`;
    return window.location.origin + window.location.pathname;
  }

  function getRubroName(rubroId) {
    const found = state.rubros.find((r) => r.id === rubroId);
    return found ? found.nombre : "";
  }

  function resolveRubroId(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    const norm = normalizeText(raw);
    const found = state.rubros.find(
      (r) => r.id === raw || normalizeText(r.id) === norm || normalizeText(r.nombre) === norm
    );
    return found ? found.id : "";
  }

  function getItemRubros(item) {
    const set = new Set();
    if (!item || typeof item !== "object") return [];
    if (item.rubro) set.add(item.rubro);
    if (Array.isArray(item.rubros)) {
      item.rubros.forEach((r) => {
        const id = resolveRubroId(r) || String(r || "").trim();
        if (id) set.add(id);
      });
    }
    if (Array.isArray(item.categorias)) {
      item.categorias.forEach((c) => {
        const id = resolveRubroId(c);
        if (id) set.add(id);
      });
    }
    if (Array.isArray(item.tags)) {
      item.tags.forEach((t) => {
        const id = resolveRubroId(t);
        if (id) set.add(id);
      });
    }
    return Array.from(set);
  }

  function matchesRubro(item, rubroId) {
    if (!rubroId || rubroId === "todos") return true;
    return getItemRubros(item).includes(rubroId);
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
      openingHours: ["Mo-Fr 09:30-20:30", "Sa 10:00-20:30"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:30",
          closes: "20:30"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "10:00",
          closes: "20:30"
        }
      ]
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
    if (themeMeta) themeMeta.setAttribute("content", theme === "comercial" ? "#0F2942" : "#16191D");

    const canonicalUrl = getActiveCanonicalUrl();
    const canonicalEl = document.getElementById("canonical-link");
    const ogUrlEl = document.getElementById("og-url");
    if (canonicalEl) canonicalEl.setAttribute("href", canonicalUrl);
    if (ogUrlEl) ogUrlEl.setAttribute("content", canonicalUrl);

    if (els.brandMark && String(site.logo || "").trim()) {
      els.brandMark.innerHTML = `<img src="${escapeHtml(site.logo)}" alt="Logotipo CR — ${escapeHtml(s.nombre)}" width="44" height="44" />`;
    }

    const setText = (id, text) => {
      const node = document.getElementById(id);
      if (node && text) node.textContent = text;
    };
    const setHref = (id, href) => {
      const node = document.getElementById(id);
      if (node && href) node.setAttribute("href", href);
    };

    document.title = `${s.nombre} | Catálogo en Muñiz`;
    setText("store-name", s.nombre);
    setText("store-zone-text", s.zonaCorta || `Muñiz • ${s.direccion}`);
    setText("store-hours-hero", s.horarios);

    setText("footer-store-name", s.nombre);
    setText("footer-copy-name", s.nombre);
    setText("footer-copy-address", s.direccion);
    setText("footer-subtitle", s.subtitulo);
    setText("footer-address", s.direccion);
    setText("footer-hours", s.horarios);
    setText("footer-wa-text", `WhatsApp: ${s.whatsappVisible || s.whatsapp}`);
    setText("footer-disclaimer", s.aviso);
    setText("current-year", String(new Date().getFullYear()));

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

  function renderQuickCategories() {
    if (!els.rubrosGrid) return;
    els.rubrosGrid.innerHTML = state.rubros
      .map((rubro) => {
        const count = state.products.filter((p) => matchesRubro(p, rubro.id)).length;
        const active = state.rubro === rubro.id;
        const icon = RUBRO_ICONS[rubro.icono] || RUBRO_ICONS.cable;
        const countLabel = count > 0 ? `${count} art.` : "Por WhatsApp";

        return `
          <button
            type="button"
            class="cat-tile ${active ? "is-active" : ""}"
            data-rubro-tile="${escapeHtml(rubro.id)}"
            aria-pressed="${active ? "true" : "false"}"
          >
            <span class="cat-tile-icon">${icon}</span>
            <span class="cat-tile-meta">
              <span class="cat-tile-name">${escapeHtml(rubro.nombre)}</span>
              <span class="cat-tile-count">${countLabel}</span>
            </span>
          </button>
        `;
      })
      .join("");
  }

  function getAvailableTypes() {
    const scope = state.rubro === "todos"
      ? state.products
      : state.products.filter((p) => matchesRubro(p, state.rubro));
    return ["Todos", ...Array.from(new Set(scope.map((p) => p.tipo).filter(Boolean)))];
  }

  function getAvailableControlTypes() {
    const counts = new Map();
    state.products
      .filter((p) => p.rubro === "controles-remotos" && p.tipo)
      .forEach((p) => {
        counts.set(p.tipo, (counts.get(p.tipo) || 0) + 1);
      });

    const sortedTypes = Array.from(counts.entries())
      .sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0], "es"))
      .map(([type]) => type);

    return ["Todos", ...sortedTypes];
  }

  function getAvailableControlBrands() {
    const counts = new Map();
    state.products
      .filter((p) => p.rubro === "controles-remotos" && (state.type === "Todos" || p.tipo === state.type))
      .forEach((p) => {
        const list = Array.isArray(p.marcas) ? p.marcas : [];
        list.forEach((m) => {
          counts.set(m, (counts.get(m) || 0) + 1);
        });
      });

    const sortedBrands = Array.from(counts.entries())
      .sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0], "es"))
      .map(([brand]) => brand);

    return ["Todas", ...sortedBrands];
  }

  function syncSubfilterPanelUi(totalOptionsCount) {
    if (!els.subfilterPanel || !els.subfilterToggle || !els.subfilterBody) return;

    const isControlRubro = state.rubro === "controles-remotos";
    const activeValue = isControlRubro ? state.brand : state.type;
    const defaultValue = isControlRubro ? "Todas" : "Todos";
    const isFiltered = activeValue !== defaultValue;
    const optionCount = typeof totalOptionsCount === "number" ? Math.max(0, totalOptionsCount - 1) : null;

    els.subfilterPanel.classList.toggle("is-open", state.subfilterOpen);
    els.subfilterToggle.setAttribute("aria-expanded", state.subfilterOpen ? "true" : "false");
    els.subfilterBody.hidden = !state.subfilterOpen;

    if (els.subfilterSummary) {
      els.subfilterSummary.classList.toggle("is-active", isFiltered);
      if (isFiltered) {
        els.subfilterSummary.textContent = activeValue;
      } else if (optionCount !== null && optionCount > 0) {
        const unit = isControlRubro ? "marcas" : "opc.";
        els.subfilterSummary.textContent = `${defaultValue} · ${optionCount} ${unit}`;
      } else {
        els.subfilterSummary.textContent = defaultValue;
      }
    }

    if (els.subfilterClearBtn) {
      els.subfilterClearBtn.hidden = !isFiltered;
    }
  }

  function renderFilters() {
    const queryNorm = normalizeText(state.subfilterQuery);

    if (state.rubro === "controles-remotos") {
      if (els.ctrlTypeBlock && els.ctrlTypeFilters) {
        const ctrlTypes = getAvailableControlTypes();
        if (!ctrlTypes.includes(state.type)) state.type = "Todos";
        els.ctrlTypeBlock.hidden = false;
        els.ctrlTypeFilters.innerHTML = ctrlTypes
          .map((t) => {
            const pressed = state.type === t ? "true" : "false";
            return `<button type="button" class="chip" data-ctrl-type="${escapeHtml(t)}" aria-pressed="${pressed}">${escapeHtml(t)}</button>`;
          })
          .join("");
      }

      if (els.subfilterLabel) els.subfilterLabel.textContent = "Marca compatible";
      const brands = getAvailableControlBrands();
      if (!brands.includes(state.brand)) state.brand = "Todas";

      const showSearch = brands.length > 12;
      if (els.subfilterSearchWrap) els.subfilterSearchWrap.hidden = !showSearch;
      if (els.subfilterSearch) {
        els.subfilterSearch.placeholder = "Filtrar marca compatible...";
        if (!showSearch && state.subfilterQuery) {
          state.subfilterQuery = "";
          els.subfilterSearch.value = "";
        }
      }

      const visibleBrands = queryNorm && showSearch
        ? brands.filter((b) => b === "Todas" || normalizeText(b).includes(queryNorm))
        : brands;

      if (visibleBrands.length === 1 && visibleBrands[0] === "Todas" && queryNorm && showSearch) {
        els.typeFilters.innerHTML = `<p class="subfilter-empty">Sin marcas que coincidan con “${escapeHtml(state.subfilterQuery)}”.</p>`;
      } else {
        els.typeFilters.innerHTML = visibleBrands
          .map((b) => {
            const pressed = state.brand === b ? "true" : "false";
            return `<button type="button" class="chip" data-brand="${escapeHtml(b)}" aria-pressed="${pressed}">${escapeHtml(b)}</button>`;
          })
          .join("");
      }
      syncSubfilterPanelUi(brands.length);
    } else {
      if (els.ctrlTypeBlock) els.ctrlTypeBlock.hidden = true;
      if (els.subfilterLabel) els.subfilterLabel.textContent = "Subcategoría / Tipo";
      const types = getAvailableTypes();
      if (!types.includes(state.type)) state.type = "Todos";

      const showSearch = types.length > 12;
      if (els.subfilterSearchWrap) els.subfilterSearchWrap.hidden = !showSearch;
      if (els.subfilterSearch) {
        els.subfilterSearch.placeholder = "Filtrar subcategoría...";
        if (!showSearch && state.subfilterQuery) {
          state.subfilterQuery = "";
          els.subfilterSearch.value = "";
        }
      }

      const visibleTypes = queryNorm && showSearch
        ? types.filter((t) => t === "Todos" || normalizeText(t).includes(queryNorm))
        : types;

      if (visibleTypes.length === 1 && visibleTypes[0] === "Todos" && queryNorm && showSearch) {
        els.typeFilters.innerHTML = `<p class="subfilter-empty">Sin subcategorías que coincidan con “${escapeHtml(state.subfilterQuery)}”.</p>`;
      } else {
        els.typeFilters.innerHTML = visibleTypes
          .map((t) => {
            const pressed = state.type === t ? "true" : "false";
            return `<button type="button" class="chip" data-type="${escapeHtml(t)}" aria-pressed="${pressed}">${escapeHtml(t)}</button>`;
          })
          .join("");
      }
      syncSubfilterPanelUi(types.length);
    }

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
      if (state.rubro !== "todos" && !matchesRubro(item, state.rubro)) return false;
      if (state.rubro === "controles-remotos") {
        if (state.type !== "Todos" && item.tipo !== state.type) return false;
        if (state.brand !== "Todas") {
          const list = Array.isArray(item.marcas) ? item.marcas : [];
          if (!list.includes(state.brand)) return false;
        }
      } else if (state.type !== "Todos" && item.tipo !== state.type) {
        return false;
      }
      if (state.priceMode === "con-precio" && !hasPrice(item)) return false;
      if (state.priceMode === "consultar" && hasPrice(item)) return false;
      if (tokens.length === 0) return true;

      const haystack = normalizeText([
        item.nombre,
        item.codigo,
        item.codigo_interno,
        item.marca,
        Array.isArray(item.marcas) ? item.marcas.join(" ") : "",
        item.categoria,
        Array.isArray(item.categorias) ? item.categorias.join(" ") : "",
        Array.isArray(item.tags) ? item.tags.join(" ") : "",
        getItemRubros(item).map(getRubroName).filter(Boolean).join(" "),
        item.tipo,
        item.especificacion,
        item.insignia,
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

  function getBadgeInfo(label) {
    const normLabel = normalizeText(label);
    if (normLabel.includes("oferta")) return { text: label || "Oferta", cls: "is-offer" };
    if (normLabel.includes("nuevo")) return { text: label || "Nuevo", cls: "is-new" };
    return { text: label || "Retiro en local", cls: "is-local" };
  }

  function renderMediaSlot(item) {
    const badge = getBadgeInfo(item.insignia);
    const badgeHtml = `<span class="commercial-badge ${badge.cls}">${escapeHtml(badge.text)}</span>`;
    const imgSrc = String(item.imagen || "").trim();
    const isProductMedia = item.rubro !== "controles-remotos";
    const mediaClass = isProductMedia ? "card-media card-media--producto" : "card-media";

    if (imgSrc) {
      return `
        <div class="${mediaClass}">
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
      <div class="${mediaClass} is-placeholder" aria-label="Sin foto cargada aún">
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
    const conditionText = priced
      ? (state.store.condicionPrecio || "Efectivo / transferencia · Tarjeta: consultar")
      : (state.store.condicionConsultar || "Efectivo, transferencia o tarjeta");

    const isControl = item.rubro === "controles-remotos" && Array.isArray(item.marcas);
    const waLines = [
      `Hola ${state.store.nombre}! Quiero consultar por:`,
      `• Modelo: ${item.nombre}`,
      item.codigo ? `• Código: ${item.codigo}` : null,
      isControl
        ? (item.marcas.length
          ? `• Marcas compatibles: ${item.marcas.join(", ")}`
          : "• Marcas compatibles: Consultar compatibilidad")
        : `• Rubro: ${getRubroName(item.rubro) || item.categoria} (${item.tipo})`,
      priced ? `• Precio publicado: ${priceText}` : "• Solicito precio y disponibilidad"
    ].filter(Boolean);
    const waUrl = buildWhatsAppUrl(waLines.join("\n"));

    const codeRow = item.codigo
      ? `<p class="card-code">Cód.: <strong>${escapeHtml(item.codigo)}</strong>${isControl ? "" : ` · ${escapeHtml(item.marca)}`}</p>`
      : `<p class="card-code">Marca: <strong>${escapeHtml(item.marca)}</strong></p>`;

    return `
      <article class="product-card" data-id="${escapeHtml(item.id)}">
        ${renderMediaSlot(item)}

        <div class="card-body">
          <div class="card-meta-row">
            <div class="card-tags">
              <span class="tag">${escapeHtml(getRubroName(item.rubro) || item.categoria)}</span>
              <span class="tag tag-type">${escapeHtml(item.tipo)}</span>
            </div>

            <a
              class="btn-wa btn-wa-inline"
              href="${waUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Consultar por WhatsApp: ${escapeHtml(item.nombre)}"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.5h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.43ZM12.07 21.85h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.84 9.84 0 0 1-1.51-5.29c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.93 9.87Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
              </svg>
              <span>Consultar</span>
            </a>
          </div>

          <h3 class="card-title">${escapeHtml(item.nombre)}</h3>
          ${codeRow}
          <p class="card-compat">${escapeHtml(item.especificacion)}</p>

          <div class="card-footer">
            <div class="price-block">
              <span class="card-price ${priced ? "" : "is-consult"}">${escapeHtml(priceText)}</span>
              <span class="price-condition">${escapeHtml(conditionText)}</span>
            </div>

            <a
              class="btn-wa btn-wa-block"
              href="${waUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Consultar por WhatsApp: ${escapeHtml(item.nombre)}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.5h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.43ZM12.07 21.85h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.84 9.84 0 0 1-1.51-5.29c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.93 9.87Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
              </svg>
              Consultar por WhatsApp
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
      state.brand !== "Todas" ||
      state.priceMode !== "todos";

    els.resetBtn.hidden = !hasFilters;
    els.searchClear.hidden = state.query.length === 0;
    els.catalogHeading.textContent = state.rubro !== "todos" ? getRubroName(state.rubro) : "Todo el catálogo";

    if (items.length === 0) {
      els.productGrid.innerHTML = "";
      if (els.loadMoreWrap) els.loadMoreWrap.hidden = true;
      els.emptyState.hidden = false;
      els.emptyTitle.textContent = "No encontramos productos con esa búsqueda";
      els.emptyDesc.textContent = "Probá con otra marca o código (ej.: Samsung, LG, LCD-407) o consultanos directo por WhatsApp.";
      els.emptyWaBtn.textContent = "Consultar por WhatsApp";
      els.emptyWaBtn.setAttribute(
        "href",
        buildWhatsAppUrl(`Hola ${state.store.nombre}! Busqué "${state.query || getRubroName(state.rubro)}" y quería consultar disponibilidad.`)
      );
      els.resultsCount.textContent = "Sin resultados";
      return;
    }

    els.emptyState.hidden = true;
    const total = state.products.length;
    const visibleItems = items.slice(0, state.visibleLimit);
    const remaining = items.length - visibleItems.length;

    const filterParts = [];
    if (state.rubro === "controles-remotos" && state.type !== "Todos") filterParts.push(state.type);
    if (state.rubro === "controles-remotos" && state.brand !== "Todas") filterParts.push(state.brand);
    const filterSuffix = filterParts.length > 0 ? ` · ${filterParts.join(" · ")}` : "";
    if (remaining > 0) {
      els.resultsCount.textContent = hasFilters
        ? `Mostrando ${visibleItems.length} de ${items.length} coincidencias${filterSuffix} (${total} en total)`
        : `Mostrando ${visibleItems.length} de ${items.length} productos verificados`;
    } else {
      els.resultsCount.textContent = hasFilters
        ? `Mostrando ${items.length} de ${total} productos${filterSuffix}`
        : `${items.length} productos verificados en catálogo`;
    }

    els.productGrid.innerHTML = visibleItems.map(renderCard).join("");

    if (els.loadMoreWrap) {
      els.loadMoreWrap.hidden = remaining <= 0;
      if (remaining > 0) {
        const nextBatch = Math.min(PAGE_SIZE, remaining);
        els.loadMoreBtn.textContent = `Mostrar ${nextBatch} más (${remaining} restantes)`;
        els.showAllBtn.textContent = `Ver los ${items.length}`;
      }
    }
  }

  function selectRubro(rubroId, shouldScroll) {
    state.rubro = state.rubro === rubroId ? "todos" : rubroId;
    state.type = "Todos";
    state.brand = "Todas";
    state.subfilterOpen = false;
    state.subfilterQuery = "";
    if (els.subfilterSearch) els.subfilterSearch.value = "";
    state.visibleLimit = PAGE_SIZE;
    renderQuickCategories();
    renderFilters();
    renderCatalog();

    if (shouldScroll && state.rubro !== "todos" && els.catalogAnchor) {
      els.catalogAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function resetAllFilters() {
    state.query = "";
    state.rubro = "todos";
    state.type = "Todos";
    state.brand = "Todas";
    state.priceMode = "todos";
    state.subfilterOpen = false;
    state.subfilterQuery = "";
    state.visibleLimit = PAGE_SIZE;
    els.searchInput.value = "";
    if (els.subfilterSearch) els.subfilterSearch.value = "";
    renderQuickCategories();
    renderFilters();
    renderCatalog();
    els.searchInput.focus();
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (event) => {
      state.query = event.target.value;
      state.visibleLimit = PAGE_SIZE;
      renderCatalog();
    });

    els.searchClear.addEventListener("click", () => {
      state.query = "";
      state.visibleLimit = PAGE_SIZE;
      els.searchInput.value = "";
      renderCatalog();
      els.searchInput.focus();
    });

    if (els.rubrosGrid) {
      els.rubrosGrid.addEventListener("click", (event) => {
        const tile = event.target.closest("[data-rubro-tile]");
        if (!tile) return;
        selectRubro(tile.dataset.rubroTile, true);
      });
    }

    if (els.ctrlTypeFilters) {
      els.ctrlTypeFilters.addEventListener("click", (event) => {
        const ctrlBtn = event.target.closest("[data-ctrl-type]");
        if (!ctrlBtn) return;
        state.type = ctrlBtn.dataset.ctrlType;
        state.brand = "Todas";
        state.subfilterQuery = "";
        if (els.subfilterSearch) els.subfilterSearch.value = "";
        state.visibleLimit = PAGE_SIZE;
        renderFilters();
        renderCatalog();
      });
    }

    if (els.subfilterToggle) {
      els.subfilterToggle.addEventListener("click", () => {
        state.subfilterOpen = !state.subfilterOpen;
        const count = state.rubro === "controles-remotos"
          ? getAvailableControlBrands().length
          : getAvailableTypes().length;
        syncSubfilterPanelUi(count);
      });
    }

    if (els.subfilterClearBtn) {
      els.subfilterClearBtn.addEventListener("click", () => {
        if (state.rubro === "controles-remotos") {
          state.brand = "Todas";
        } else {
          state.type = "Todos";
        }
        state.subfilterQuery = "";
        if (els.subfilterSearch) els.subfilterSearch.value = "";
        state.visibleLimit = PAGE_SIZE;
        renderFilters();
        renderCatalog();
      });
    }

    if (els.subfilterSearch) {
      els.subfilterSearch.addEventListener("input", (event) => {
        state.subfilterQuery = event.target.value;
        renderFilters();
      });
    }

    els.typeFilters.addEventListener("click", (event) => {
      const brandBtn = event.target.closest("[data-brand]");
      if (brandBtn) {
        state.brand = brandBtn.dataset.brand;
        state.subfilterOpen = false;
        state.subfilterQuery = "";
        if (els.subfilterSearch) els.subfilterSearch.value = "";
        state.visibleLimit = PAGE_SIZE;
        renderFilters();
        renderCatalog();
        return;
      }
      const btn = event.target.closest("[data-type]");
      if (!btn) return;
      state.type = btn.dataset.type;
      state.subfilterOpen = false;
      state.subfilterQuery = "";
      if (els.subfilterSearch) els.subfilterSearch.value = "";
      state.visibleLimit = PAGE_SIZE;
      renderFilters();
      renderCatalog();
    });

    els.priceFilters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-price-mode]");
      if (!btn) return;
      state.priceMode = btn.dataset.priceMode;
      state.visibleLimit = PAGE_SIZE;
      renderFilters();
      renderCatalog();
    });

    els.sortSelect.addEventListener("change", (event) => {
      state.sort = event.target.value;
      state.visibleLimit = PAGE_SIZE;
      renderCatalog();
    });

    if (els.loadMoreBtn) {
      els.loadMoreBtn.addEventListener("click", () => {
        state.visibleLimit += PAGE_SIZE;
        renderCatalog();
      });
    }

    if (els.showAllBtn) {
      els.showAllBtn.addEventListener("click", () => {
        state.visibleLimit = Infinity;
        renderCatalog();
      });
    }

    els.resetBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);
  }

  async function loadCatalogData() {
    try {
      const response = await fetch("./productos.json?v=productos-16", { cache: "no-store" });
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
      renderQuickCategories();
      renderFilters();
      renderCatalog();
    } catch (error) {
      console.error("No se pudo cargar productos.json:", error);
      els.resultsCount.textContent = "Error al cargar el catálogo";
      els.productGrid.innerHTML = `
        <div class="error-banner" style="grid-column: 1 / -1;">
          <strong>No pudimos leer el archivo <code>productos.json</code>.</strong><br />
          Si abriste <code>index.html</code> con doble clic, usá un servidor local o subí la carpeta a GitHub Pages.
        </div>
      `;
    }
  }

  function setupCompactFloatingWa() {
    const btn = els.floatingWaBtn;
    if (!btn) return;

    const threshold = Number(btn.dataset.compactThreshold) || 180;
    let ticking = false;

    const update = () => {
      const compact = window.scrollY > threshold;
      btn.classList.toggle("is-compact", compact);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  function setupScrollTopButton() {
    const btn = els.scrollTopBtn;
    if (!btn) return;

    const threshold = Number(btn.dataset.showThreshold) || 600;
    let ticking = false;

    const update = () => {
      const visible = window.scrollY > threshold;
      btn.classList.toggle("is-visible", visible);
      btn.setAttribute("aria-hidden", visible ? "false" : "true");
      if (visible) {
        btn.removeAttribute("tabindex");
      } else {
        btn.setAttribute("tabindex", "-1");
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    btn.addEventListener("click", () => {
      const prefersReducedMotion =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  hydrateSiteAndStore();
  bindEvents();
  setupCompactFloatingWa();
  setupScrollTopButton();
  loadCatalogData();
})();
