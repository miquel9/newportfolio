# Miquel Navarrete · portfolio

Portfolio personal: visión por computador, software a medida y robótica.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Three.js · CSS.
Las páginas se prerenderizan como estáticas. Lo único dinámico es el envío del formulario.

La versión anterior (oscura, con terreno de puntos) está en el commit `006d3ad`.

## Cómo es

Un escenario 3D fijo con un disco. Cada gesto de scroll avanza una parada: los puntos se deshacen,
forman el objeto del proyecto siguiente y el fondo cambia entre papel y tinta con una trama.
Al pulsar el objeto o «Ver el proyecto» se abre la ficha. El disco se puede girar arrastrando.

- Español en `/`, inglés en `/en` y valenciano en `/va`. Cada parada tiene enlace (`/en#arcade`).
- Teclado: flechas, espacio, Inicio y Fin. `Esc` cierra la ficha.
- Con `prefers-reduced-motion` no hay transiciones, y sin WebGL se ven las fotos.
- El estilo toma como referencia [andreysol.in](https://www.andreysol.in/); el código y los modelos son propios.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Formulario de contacto

Los mensajes llegan por Telegram. Hace falta un bot:

1. Habla con [@BotFather](https://t.me/BotFather), manda `/newbot` y copia el token.
2. Escríbele cualquier cosa a tu bot nuevo.
3. Abre `https://api.telegram.org/bot<TOKEN>/getUpdates` y copia el número de `chat.id`.
4. En Vercel, en Settings → Environment Variables, crea `TELEGRAM_BOT_TOKEN` y `TELEGRAM_CHAT_ID`, y vuelve a desplegar.

Mientras falten, el formulario avisa de que no se ha enviado y ofrece el correo.

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Enlaces, stack, imágenes y orden de los proyectos | `src/content/site.ts` |
| Textos (ES / EN / VA) | `src/content/dictionaries/*.ts` |
| Objetos 3D de cada proyecto | `src/components/stage/models.ts` |
| Cámara, disco, letras y transición | `src/components/stage/engine.ts` |
| Página, ficha y formulario | `src/components/` |
| Estilos | `src/app/globals.css` |

Para cambiar el retrato, recorta el fondo de la foto, guárdala como PNG transparente y ejecuta
`python3 scripts/portrait.py foto.png public/models/portrait.bin` (necesita numpy, scipy y pillow).
Si la cara queda en otro sitio, ajusta `FACE` en el script.

Las letras 3D son Archivo Condensed ExtraBold (licencia OFL), convertida a `src/content/archivo-3d.json`.
