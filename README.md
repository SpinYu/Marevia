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

Horario fijo, formas de pago fijas y pedido mínimo (hoy el sitio dice que se acuerdan por WhatsApp), redes sociales,
enlaces de Tally, aviso de privacidad (borrador), beneficios/condiciones de embajadoras, condiciones de mayoreo, zonas de entrega.

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # pruebas de la lógica de pedido
npm run check    # TypeScript / Astro
npm run build    # genera dist/
npm run preview  # sirve dist/ para probar la versión final
```

Requiere Node.js 22 (ver `.nvmrc`).

## Despliegue en Cloudflare Pages (gratis)

El sitio es 100 % estático: no necesita servidor, adaptador ni variables secretas.

**Opción A — con GitHub (recomendada: cada cambio se publica solo)**
1. Sube el repositorio a GitHub (rama `main`).
2. Cloudflare → *Workers & Pages* → *Create application* → pestaña *Pages* → *Import an existing Git repository*.
3. Elige el repositorio y configura: **Production branch** `main` · **Build command** `npm run build` · **Build output directory** `dist`.
4. En *Environment variables* agrega `NODE_VERSION` = `22`. Guarda y despliega.
5. Cloudflare te da una dirección `https://<proyecto>.pages.dev`. Después puedes conectar un dominio propio desde *Custom domains*.

**Opción B — sin GitHub (subida directa)**
1. En tu computadora: `npm install` y `npm run build`.
2. En Cloudflare → *Workers & Pages* → *Create application* → *Pages* → *Upload assets* (subida directa).
3. Arrastra la carpeta `dist/`. Cada cambio futuro requiere volver a construir y subir.

`public/_headers` agrega cabeceras de seguridad y caché a los archivos estáticos.
