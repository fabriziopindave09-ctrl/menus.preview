# Menú digital con QR · Preview

Sitio estático (HTML, CSS y JavaScript puro, sin build) para armar la carta digital de una **cafetería o bar**:
se ajusta color, modo claro/oscuro, tipografía, fondo, diseño de las tarjetas y bordes, y se descarga el QR y el material para imprimir.

## Qué incluye
- 2 ejemplos (Cafetería y Bar) con estilo sugerido, 24 colores, tipografías, fondos (algunos animados), sombra de texto y 3 diseños de carta.
- Español / inglés y moneda ARS / USD. Buscador y filtros (Popular, Vegano, Sin TACC). Detalle de cada plato.
- **QR real** generado en el navegador (`qr.js`, sin librerías). Abre el menú público con el diseño elegido.
- PDF: cartel A4 con QR, hoja de 8 tarjetas de mesa con líneas de corte y carta imprimible (`pdf.js` + `pdf-lib`).
- Descarga del QR en PNG y SVG. Link para compartir la combinación.

## Archivos
| Archivo | Para qué sirve |
|---|---|
| `index.html` | Página, panel de personalización y tarjeta del QR |
| `styles.css` | Temas (variables CSS), fondos, diseños y adaptación a celular |
| `data.js` | Rubros de ejemplo, platos, colores, tipografías y fondos |
| `script.js` | Lógica: estado, textos ES/EN, menú, QR, descargas |
| `qr.js` | Generador de QR propio (modo byte, versiones 1 a 10, nivel M/L) |
| `pdf.js` | Arma los PDF con `pdf-lib` (se carga al descargar) |
| `pdf-lib.min.js` | Librería `pdf-lib` (MIT) |
| `og-image.png` | Imagen 1200×630 que se ve al compartir el link (WhatsApp, Instagram, X, etc.) |

## Publicar en GitHub Pages
1. Subí el contenido a un repositorio.
2. *Settings → Pages*: rama principal, carpeta raíz.
3. Abrí tu sitio, pegá tu dirección real en **"Dirección donde publicarás el menú"** y recién ahí descargá el QR y los PDF.
4. Al cambiar `script.js` o `styles.css`, subí el número `?v=` en `index.html`.

## Vista previa al compartir (og-image)
`index.html` tiene las etiquetas `og:*` y `twitter:*`. **Cambiá `https://fabriziopindave09-ctrl.github.io/menus.preview/` por tu dirección real** en `og:url`, `og:image` y `twitter:image` (tienen que ser direcciones absolutas). Si cambiás la imagen, usá otro nombre de archivo (WhatsApp y Facebook guardan la anterior en caché).

## Preview de escritorio y visor del celular
- En escritorio, la preview es un iPhone 14 Pro (393 × 852, isla dinámica). Si la ventana es baja se achica sola.
- En el menú público (`?menu=1`) visto desde un celular aparece el botón **Personalizar**, que abre el panel. Para la versión que se entrega a un cliente poné `PUB_CUSTOM=false` al inicio de `script.js` y el botón desaparece.

## Cómo funciona el QR
El QR contiene `tu-sitio/?menu=1&p=..&c=..&t=..` (preset, color, tipografía, fondo, etc.). Con `?menu` la página muestra solo la carta, a pantalla completa, sin el panel.

## Cambiar platos o fotos
Editá `data.js`. Cada plato tiene nombre y descripción en ES/EN, precio en ARS, `img` (ID de Pexels) y etiquetas (`pop`, `v`, `gf`, `new`).
Si una foto no carga, se muestra un degradado con la inicial del plato; cambiá ese ID por otro de pexels.com.
La cotización de USD es de ejemplo (`RATE` en `script.js`).

## Créditos
Fotos de ejemplo: Pexels (uso libre). Íconos: Font Awesome. Tipografías: Google Fonts. Las imágenes son ilustrativas.
