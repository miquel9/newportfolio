---
name: human-craft
description: Reglas de calidad visual, de texto y de código para que el portfolio parezca diseñado y escrito por una persona con criterio, no por una plantilla. Úsala antes de crear o cambiar cualquier componente, estilo o texto de este proyecto.
---

# Human craft

Antes de añadir algo, pregúntate: ¿esto lo pondría una persona que se conoce el proyecto,
o está aquí porque "las webs así lo llevan"? Si es lo segundo, fuera.

## Diseño y UI

- El escenario 3D es el protagonista: un objeto por parada y nada más compitiendo con él.
- Papel (`#f3f3f0`) y tinta (`#0c0c0d`) se alternan. El naranja (`#ff730f`) señala una sola cosa
  dentro de cada objeto, la que se mueve o la que importa.
- Archivo para el texto, estrecha y muy gruesa para titulares. JetBrains Mono solo para datos
  cortos: estado, etiquetas de lista, navegación.
- Los objetos se dibujan con puntos: líneas densas para la forma y punteado ligero para la sombra.
  Si una cara se llena demasiado, deja de leerse.
- El titular de cada proyecto es un dato real (± 1,0 mm, 8:00), no un eslogan.
- Nada de gradientes de relleno, tarjetas iguales ni sombras difusas.
- Nada de datos inventados para dar ambiente. Si un dato aparece, es verdad.
- Un gesto de scroll es una parada. No añadir animaciones que retrasen leer el texto.
- Base obligatoria: responsive hasta 360px, foco visible, prefers-reduced-motion,
  contraste AA sobre papel y sobre tinta.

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
  (escritorio y móvil, los tres idiomas).

## Checklist rápido

- [ ] ¿Hay algún dato o etiqueta que me he inventado para decorar?
- [ ] ¿Cada sección tiene el mismo esqueleto que la anterior? Rómpelo.
- [ ] ¿Alguna frase podría estar en la web de cualquier otro? Reescríbela con un detalle real.
- [ ] ¿Cuántas cosas se mueven sin que el usuario haga nada? Máximo una o dos.
- [ ] ¿Algún comentario dice lo que ya dice el código? Bórralo.
