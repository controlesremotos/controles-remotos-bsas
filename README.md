# Controles Remotos Bs As — Catálogo Web

Catálogo online mobile-first con el stock verificado de **Controles Remotos Bs As** (`Av. Presidente Juan Domingo Perón 1045, Muñiz, San Miguel`).

Sitio en vivo: https://gonzalobonanni-maker.github.io/controles-remotos-bsas/

## Categorías actuales (65 productos)

1. **Auriculares** (18)
2. **Micrófonos** (3)
3. **Mouses** (12)
4. **Teclados y Combos** (14)
5. **Cargadores, Cables y Accesorios** (18)

Los artículos sin precio publicado se muestran automáticamente como **Consultar** con botón directo a WhatsApp.

## Cómo subir las fotos reales

1. Subí cada foto a la carpeta `images/` (por ejemplo `images/motorola-xt220.jpg`).
2. Abrí `productos.json`, buscá el producto y completá su campo `"imagen"`:

```json
"imagen": "images/motorola-xt220.jpg"
```

Mientras `"imagen"` esté vacío (`""`), la tarjeta muestra un marcador limpio (*Foto próximamente*).

## Cómo editar precios o WhatsApp

Editá `productos.json` directamente en GitHub (ícono de lápiz → *Commit changes*):
- En `"tienda"`: actualizá `"whatsapp"` (sin `+` ni espacios), `"whatsappVisible"` y `"horarios"`.
- En `"productos"`: poné `"precio": 45000` (se muestra como `$ 45.000`) o `"precio": 0` (se muestra como `Consultar`).

Cada commit en `main` actualiza GitHub Pages automáticamente.
