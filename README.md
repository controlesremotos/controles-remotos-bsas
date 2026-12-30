# Controles Remotos Bs As — Catálogo Web

Catálogo online mobile-first con el stock verificado de **Controles Remotos Bs As** (`Av. Pte. J. D. Perón 1045, Muñiz`).

- **URL actual de GitHub Pages:** https://gonzalobonanni-maker.github.io/controles-remotos-bsas/
- **WhatsApp:** [+54 9 11 3241-0087](https://wa.me/5491132410087)
- **Instagram:** [@controles_remotos_bsas](https://www.instagram.com/controles_remotos_bsas/)

## Identidad visual activa (Opción A — Tecnológica)

- **Paleta 60-30-10:** Grafito `#181B20` (60%), Blanco humo `#F4F6F8` (30%), Cian eléctrico `#00C2FF` (10%).
- **Tipografías:** `Montserrat` (títulos), `Plus Jakarta Sans` (subtítulos, listas y precios), `JetBrains Mono` (marcas, tipos y referencias técnicas).
- **Opción B (Comercial) lista para alternar:** en `productos.json`, cambiá `"tema": "tecnologica"` por `"tema": "comercial"` (`#0F2942`, `#FFFFFF`, `#FF6B00`).

## Cómo cambiar el usuario de GitHub o conectar un dominio propio

Todo está parametrizado en la sección `"sitio"` de `productos.json`:

1. **Si cambiás tu `@username` en GitHub:** actualizá `"usuarioGithub"` y `"urlBase"` en `productos.json`, y el `<link rel="canonical">` / `og:url` de `index.html`.
2. **Si conectás un dominio propio:** creá un archivo `CNAME` en la raíz del repo con tu dominio (ej. `controlesremotosbsas.com.ar`), activalo en *Settings → Pages → Custom domain* y completá `"dominioPropio"` en `productos.json`.

## Pendientes para completar

- [ ] **Logo del local:** subilo a `images/logo.png` y completá `"logo": "images/logo.png"` en `productos.json`.
- [ ] **Fotos del local y de cada producto:** subí las imágenes reales a `images/` y completá `"imagen": "images/archivo.jpg"` en cada artículo.
- [ ] **Enlace exacto de la ficha de Google Maps:** pegá tu link corto (`maps.app.goo.gl/...`) en `"mapaUrl"`.

## Categorías actuales (65 productos verificados)

1. **Auriculares** (18)
2. **Micrófonos** (3)
3. **Mouses** (12)
4. **Teclados y Combos** (14)
5. **Cargadores, Cables y Accesorios** (18)
