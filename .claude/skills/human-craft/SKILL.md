---
name: human-craft
description: Reglas de calidad visual, de texto y de código para que el portfolio parezca diseñado y escrito por una persona con criterio, no por una plantilla. Úsala antes de crear o cambiar cualquier componente, estilo o texto de este proyecto.
---

# Human craft

Antes de añadir algo, pregúntate: ¿esto lo pondría una persona que se conoce el proyecto,
o está aquí porque "las webs así lo llevan"? Si es lo segundo, fuera.

## Diseño y UI

- Un solo momento memorable por pantalla. En la portada son las partículas; todo lo
  demás va callado.
- Barlow para el texto y Barlow Semi Condensed para títulos y botones. Al pasar el cursor,
  botones y enlaces comparten un barrido de izquierda a derecha (`.btn`, `.link`, `.sweep`).
- Nada de gradientes de relleno (morado/azul neón, halos de color detrás de cada bloque)
  ni sombras grandes y difusas. Se separan las cosas con espacio y, si hace falta,
  un borde de 1px.
- Botones, campos e imágenes casi rectos (3px como mucho). El radio grande queda para lo
  que flota encima de la página: ficha de proyecto y buscador.
- Etiquetas y numeración solo cuando dicen algo. Nada de "01 —— SECCIÓN" encima de
  cada título, ni mayúsculas con tracking como decoración. Números solo si el contenido
  es una secuencia real (pasos, fechas).
- Sin monoespaciada como adorno. Sin cadenas "A · B · C" por defecto.
- Nada de datos inventados para dar ambiente: coordenadas, hashes, fps, contadores,
  "confianza 0.97", llamadas de función de pega. Si un dato aparece, es verdad.
- Titulares: el peso y el tamaño hacen el trabajo. No colorear una palabra o una línea
  para "darle chispa". Sin flechas pegadas al texto de los botones.
- Layout: no todo centrado y simétrico. Alinear a la izquierda, dejar columnas
  desiguales cuando el contenido lo pide, y aceptar huecos. No meter todo en tarjetas
  iguales: lo secundario puede ser una lista.
- Movimiento: una entrada orquestada al cargar y respuestas a lo que hace el usuario
  (abrir, pasar el cursor, copiar). Al bajar solo se descubren las fotos
  (`.reveal`); los textos están siempre visibles. No animar cada sección ni poner
  el mismo efecto hover en todas las tarjetas.
- Base obligatoria: responsive hasta 360px, foco visible, prefers-reduced-motion,
  contraste AA en claro y oscuro.

## Textos

- Escribe como Miquel hablaría a alguien en persona: primera persona, frases cortas,
  cosas concretas (qué hace, con qué, para quién, qué número salió).
- Prohibido: "lleva X al siguiente nivel", "descubre el poder de", "potencia tu…",
  "soluciones innovadoras", "de X a Y" como falso rango, "no solo… sino…",
  frases-eslogan que no dicen nada ("software que toca el mundo real").
- No explicar la interfaz ("pulsa para ver el detalle") si ya se entiende.
- Los botones dicen lo que pasa: "Escríbeme", "Copiar correo", "Ver proyectos".
- Errores y vacíos: qué ha pasado y qué hacer, sin poesía.
- No inventar hechos (fechas, cifras, disponibilidad). Si no está en el contenido de
  Miquel, no se escribe.
- Revisar cada texto con el skill humanizer en modo español (conectores inflados,
  copulativas evitadas, cierres genéricos). Los tres idiomas dicen lo mismo.

## Código

- Lo más simple que funcione. Sin capas, hooks o componentes "por si acaso".
- Comentarios solo para el porqué (una decisión no obvia), nunca para narrar el qué.
- Nada de props, estilos o ramas muertas (`style={{}}`, ternarios que devuelven lo mismo).
- Nombres claros y en un solo idioma por archivo.
- Antes de dar algo por hecho: `tsc`, `eslint`, `next build` y revisión en el navegador
  (escritorio y móvil, oscuro y claro).

## Checklist rápido

- [ ] ¿Hay algún dato o etiqueta que me he inventado para decorar?
- [ ] ¿Cada sección tiene el mismo esqueleto que la anterior? Rómpelo.
- [ ] ¿Alguna frase podría estar en la web de cualquier otro? Reescríbela con un detalle real.
- [ ] ¿Cuántas cosas se mueven sin que el usuario haga nada? Máximo una o dos.
- [ ] ¿Algún comentario dice lo que ya dice el código? Bórralo.
