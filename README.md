# Miquel Navarrete · portfolio

Portfolio personal: visión por computador, automatización con IA y software a medida.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Motion · Lucide.
Toda la web se prerenderiza como estática y se despliega en Vercel sin configuración extra.

## Dirección visual

"Point cloud / telemetría": un terreno de puntos estilo LiDAR en canvas que avanza con el scroll,
reacciona al cursor y lanza detecciones simuladas; superficies obsidiana, cobalto eléctrico como
primario, cian como secundario y ámbar como color de señal. Geist para lectura y titulares,
JetBrains Mono para metadatos, métricas y stack. Referencias: Linear, Vercel, Raycast y Stripe.

- `⌘K` / `Ctrl+K` abre la paleta de comandos (navegación, proyectos, tema, idioma, copiar correo).
- Tema oscuro por defecto y tema claro opcional (se recuerda en `localStorage`).
- Español en `/`, inglés en `/en` y valenciano en `/va`, con `hreflang`, OpenGraph por idioma y sitemap.
- Respeta `prefers-reduced-motion`: el fondo se dibuja una sola vez y las animaciones se desactivan.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
npm run lint
```

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Contacto, enlaces, stack e imágenes de cada proyecto | `src/content/site.ts` |
| Textos (ES / EN / VA) | `src/content/dictionaries/*.ts` |
| Colores, tipografía y utilidades | `src/app/globals.css` |
| Fondo animado | `src/components/background/PointField.tsx` |
| Secciones | `src/components/{hero,projects,sections,layout}` |

Para añadir un proyecto: añade su id a `projectIds` y sus datos a `projects` en `site.ts`,
pon las imágenes en `public/img/` y escribe sus textos en los tres diccionarios
(TypeScript avisa si falta alguno).

## Despliegue

Importa el repositorio en [Vercel](https://vercel.com/new): detecta Next.js y no hace falta
ninguna variable de entorno. Si cambias de dominio, actualiza `site.url` en `src/content/site.ts`.
