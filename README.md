# Rey Kids · La Casa del Rey

Sitio web inicial (placeholder) para el ministerio infantil **Rey Kids** de **La Casa del Rey**, con fondo en el naranja oficial de marca (`#FA5E2F`), estética editorial de risografía modular y componentes **LEGO 3D táctiles**.

Está construido con HTML, CSS 3D puro y un micro-script opcional sin dependencias (~1 KB) para cargar de forma instantánea y escalar con facilidad.

## Estructura del proyecto

- `index.html`: página principal semántica (jerarquía `h1 -> h2 -> h3`, *skip-link*, piezas LEGO 3D, lámina risográfica, metadatos Open Graph/Twitter y JSON-LD).
- `css/styles.css`: sistema visual sobre lienzo `#FA5E2F` con superficies crema (`#FFFBF6`), bloques LEGO 3D en CSS (`preserve-3d`), pivotes biselados, tarjetas extruidas, fuentes con *fallback* calibrado (CLS ~ 0) y soporte `prefers-reduced-motion`, `forced-colors` e impresión.
- `js/tilt.js`: micro-inclinación 3D sutil al cursor (~35 líneas de JS vanilla `defer`), desactivada automáticamente en pantallas táctiles o con `prefers-reduced-motion`.
- `assets/favicon.svg`: ícono vectorial ligero para pestaña, encabezado y manifiesto.
- `site.webmanifest` y `robots.txt`: manifiesto web y directivas básicas para buscadores.
- `.editorconfig` y `.gitignore`: configuración base del repositorio.

## Cómo verlo en tu computadora

Puedes abrir `index.html` directamente en tu navegador, o levantarlo con un servidor local rápido (`python -m http.server 4173` o `npx serve .`).
