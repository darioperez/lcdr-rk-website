# Rey Kids · La Casa del Rey

Sitio web inicial (placeholder) para el ministerio infantil **Rey Kids** de **La Casa del Rey**, con una estética editorial de piezas modulares inspirada en **LEGO** y en la ilustración geométrica con superposición tipo risografía.

Está construido con HTML y CSS puros (sin JavaScript ni pasos de compilación) para cargar de forma instantánea y escalar con facilidad.

## Estructura del proyecto

- `index.html`: página principal semántica (jerarquía `h1 -> h2 -> h3`, enlace *skip-link*, metadatos Open Graph/Twitter y datos estructurados JSON-LD).
- `css/styles.css`: estilos con variables CSS (`:root`), colores oficiales de marca (naranja `#FA5E2F` y azul rey `#2454E8` con variantes WCAG AA para texto), métricas de fuente *fallback* para evitar saltos de diseño (CLS), soporte `prefers-reduced-motion`, `forced-colors` e impresión.
- `assets/favicon.svg`: ícono vectorial ligero para pestaña, encabezado y manifiesto.
- `site.webmanifest` y `robots.txt`: manifiesto web y directivas básicas para buscadores.
- `.editorconfig` y `.gitignore`: configuración base del repositorio.

## Cómo verlo en tu computadora

Puedes abrir `index.html` directamente en tu navegador, o levantarlo con un servidor local rápido (por ejemplo, `python -m http.server 4173` o `npx serve .`).

## Cómo ir desarrollándolo

1. **Identidad visual**: ajusta los tokens en `:root` dentro de `css/styles.css` o reemplaza `assets/favicon.svg` cuando tengas el logotipo final.
2. **Contenido**: agrega navegación en `<header>`, secciones nuevas dentro de `<main>` o enlaces de contacto y horarios en el pie de página.
3. **Despliegue**: funciona sin paso de build en GitHub Pages, Cloudflare Pages, Netlify o Vercel.
