# MARÉVIA Boutique Seafood — sitio web

Sitio estático hecho con **Astro + TypeScript**. Mobile-first, en español de México.

## Cómo editar (sin tocar el diseño)

| Qué quieres cambiar | Archivo |
|---|---|
| Teléfono, WhatsApp, horarios de pedidos y entregas, notas de entrega, redes, enlaces de Tally | `src/data/negocio.ts` |
| Agregar, quitar o cambiar productos y precios (`disponible: false` oculta el botón de pedir) | `src/data/productos.ts` |
| Fotos o ilustraciones de productos | `public/img/productos/` (y el nombre en `productos.ts`) |
| Beneficios de embajadoras, tipos de alianza | `src/data/alianzas.ts` (las listas vacías no se muestran) |
| Textos de secciones | `src/pages/*.astro` |
| Colores y tipografía | `src/styles/global.css` (variables en `:root`) |

Se puede editar directamente en GitHub (lápiz ✏️ sobre el archivo → *Commit*); Cloudflare vuelve a publicar solo.

## Pendientes de información del negocio (no se muestran hasta confirmarse)

`horarioAtencion`, `formasDePago`, `pedidoMinimo`, redes sociales, enlaces de Tally, aviso de privacidad (borrador),
beneficios/condiciones de embajadoras, condiciones de mayoreo, zonas de entrega.

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # pruebas de la lógica de pedido
npm run check    # TypeScript / Astro
npm run build    # genera dist/
```

Requiere Node.js >= 22.23.4.

## Despliegue en Cloudflare Pages (gratis)

1. Sube el repositorio a GitHub.
2. Cloudflare → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → elige el repositorio.
3. Configuración de build: **Framework preset:** Astro · **Build command:** `npm run build` · **Output directory:** `dist`.
4. Variable de entorno: `NODE_VERSION` = `22` (si Cloudflare no toma la versión de `package.json`).
5. No se necesitan otras variables de entorno ni secretos.

## Formularios (Tally)

Crea los formularios en tally.so y pega su URL en `src/data/negocio.ts` (`tally.embajadoras`, `tally.alianzas`).
Mientras estén en `null`, las páginas muestran solo los botones de WhatsApp y llamada.
