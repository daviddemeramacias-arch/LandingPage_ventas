# Catálogo de imágenes · `assets/images/`

Imágenes del demo de **Ventas y Locales**, generadas y optimizadas en JPEG progresivo (calidad 82) con los nombres exactos que usa `index.html`.

| Archivo exacto | Aspecto / Dimensiones | Peso máx. recomendado | Peso actual | Tema | Dónde se usa |
| --- | --- | --- | --- | --- | --- |
| `hero-pasta.jpg` | `1:1` · 1024×1024 px | 200 KB | 174 KB | Plato de pasta con salsa de tomate y albahaca | Mockup del celular y tarjeta "Restaurantes" |
| `segmento-cafe.jpg` | `4:3` · 1184×880 px | 180 KB | 148 KB | Café latte con arte latte y croissant | Mockup del celular y tarjeta "Cafés" |
| `segmento-delivery.jpg` | `4:3` · 1184×880 px | 180 KB | 132 KB | Hamburguesa gourmet con papas, estilo delivery | Tarjeta "Delivery" |

## Cómo reemplazar por fotos reales

1. Guarda cada foto con **el mismo nombre exacto** en esta carpeta.
2. Respeta el aspecto (`1:1` para el plato del menú y `4:3` para los sectores) y no superes el peso recomendado (comprime a JPEG calidad 75–82).
3. `index.html` ya apunta a las rutas locales `assets/images/<nombre>.jpg`.
4. Las imágenes de secciones inferiores llevan `loading="lazy"`. Mantén los atributos `width`, `height` y `alt`.
