# Controles Remotos Bs As — Base Web Multi-Rubro

Página web liviana y mobile-first para **Controles Remotos Bs As** (Muñiz / San Miguel, Buenos Aires), preparada como catálogo multi-rubro con base de SEO local.

## Estructura del proyecto

- `index.html`: portada multi-rubro (Controles, Audio y Auriculares, Cables y Conectividad, Cámaras y CCTV), buscador y catálogo.
- `styles.css`: diseño responsivo mobile-first sin dependencias externas.
- `app.js`: tarjetas de rubros interactivas, filtros dinámicos, buscador sin tildes, formato ARS (`$ XX.XXX`), enlace a WhatsApp y generación automática de Schema.org (`LocalBusiness` + `OfferCatalog`).
- `productos.json`: **único archivo editable** con datos del local, los 4 rubros principales, textos SEO y todos los productos/servicios.
- `images/`: fotos optimizadas de controles + ilustraciones SVG livianas para auriculares, cables y CCTV.
- `seo-local-maps-y-ads.md`: textos listos para Google Maps (Perfil de Negocio, servicios y preguntas frecuentes) y listado de palabras clave para Google Ads.

## Cómo editar datos, precios o rubros en 3 pasos

1. Abrí `productos.json` con Bloc de notas o VS Code.
2. En `"tienda"`, editá tu número de `"whatsapp"` (sin `+` ni espacios), `"direccion"`, `"horarios"`, `"zonasCobertura"` y `"mapaUrl"`.
3. En `"productos"`, cambiá `"precio"` (`0` muestra `"A cotizar"` y el botón `"Pedir presupuesto por WhatsApp"`), `"stock"` (`"Disponible"` o `"Consultar"`), `"metaDescripcion"` y `"palabrasClave"`.

## Cómo subirlo gratis en 3 pasos

1. Entrá a [Netlify Drop](https://app.netlify.com/drop) (o GitHub Pages / Vercel).
2. Arrastrá la carpeta `controles-remotos-bsas` completa.
3. Compartí el link generado en WhatsApp, Instagram, tu ficha de Google Maps y tus anuncios de Google Ads.
