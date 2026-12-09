# Página Acerca

## Estado

[r] En revisión

## Tipo

desarrollo

## Objetivo

La página que da cara al holding: qué es Código LATAM y quién lo hace, con la autoría visible que la señal E-E-A-T exige.

## Dependencias

- `docs/tasks/005-layout-base-y-404.md` — el marco de página.

## Entrada

- `BRIEF.md` sección 2.3 (contenido de Acerca), 1 (qué es Código LATAM y su misión), 4.1 (voz institucional) y 5.2 requisito 4 (autoría visible).
- La firma pública: decisión 3 del brief resuelta durante la planeación; el firmante es el holding como entidad.

## Resultado esperado

- Página `acerca` con la presentación del proyecto, su rol en el ecosistema y el bloque de autoría.
- Metadatos de la página con la autoría declarada (autor, `og:` y datos estructurados coherentes con la tarea de SEO).

## Criterios de calidad

- La página responde quién hace Código LATAM: la entidad firmante, visible en la página y en los metadatos. La experiencia visible queda para una versión posterior, cuando el grupo aporte datos que mostrar.
- La voz es institucional: habla del holding, no de ningún medio concreto.
- Los metadatos de autoría son coherentes con el resto del sitio.

## Procedimiento sugerido

1. Redactar el contenido con la voz institucional.
2. Construir la página y su bloque de autoría.
3. Declarar la autoría en los metadatos.

## Notas

- La decisión 3 se resolvió durante la planeación: la página sale con la entidad como firmante y no queda hueco. La experiencia visible queda para una versión posterior (ver desviaciones).

## Contexto

- Archivos similares:
  - `site/src/pages/404.astro`: página nueva que envuelve su contenido en `Base` con la prop `title`; modelo de la página `acerca`.
  - `site/src/components/Portfolio.astro`: sección con `h2` enlazado por `aria-labelledby`; modelo del bloque de autoría.
  - `site/src/layouts/Base.astro`: marco de página con `title`, la descripción global de `site.description` y `main#contenido`.
  - `site/src/data/site.ts`: datos del holding (nombre, misión, ecosistema); fuente de la presentación, sin literales en componentes.
  - `site/src/components/SiteHeader.astro`: cabecera solo con la marca; hoy no enlaza a ninguna página.
- Patrones:
  - Texto para visitantes en español; identificadores, archivos de prueba y nombres de pruebas en inglés.
  - Colores, espaciado y tipografía solo con tokens de `site/src/styles/tokens.css`, según `DESIGN.md`.
  - Pruebas de componentes con `experimental_AstroContainer`, como `site/src/components/portfolio.test.ts`.
- Dominio: ninguna aplica (el proyecto no tiene documentación de dominio).
- Producto: ninguna aplica (el proyecto no tiene documentación de producto; el alcance de Acerca vive en `BRIEF.md` 2.3).
- PRD: ninguna aplica (la tarea está en la agrupación General, sin PRD).
- Lecciones: ninguna aplica (no existe `docs/lessons`).
- Decisiones: ninguna aplica (no existe `docs/decisions`). Decisiones del brief que afectan la tarea: la 3 (firma pública de autoría, resuelta: firma la entidad) y la 4 (sistema de marca, por confirmar).
- Fuentes adicionales:
  - `BRIEF.md` 2.3 y 1: Acerca explica qué es Código LATAM, su rol en LATAM 2055 y quién lo hace; la misión es educación y comunidad para developers hispanohablantes.
  - `BRIEF.md` 4.1: voz institucional que representa al holding, no a un medio; sin adjetivos que vendan.
  - `BRIEF.md` 4.3 y 5.2 requisito 4: quién hace Código LATAM debe ser visible, con experiencia demostrada (E-E-A-T).
  - `DESIGN.md`, sección Layout: la navegación de páginas llega con Acerca; la cabecera pasa de solo marca a incluir navegación.
  - `docs/tasks/009-descubrimiento-seo-geo-y-analitica.md`: metadatos completos por página (OG, JSON-LD, canonical) son alcance de 009; 008 solo declara la autoría visible.
- Vacíos:
  - Decisión 3 resuelta durante la planeación por el usuario: el firmante es la entidad, sin persona ni hueco.
  - `Base.astro` tiene una sola descripción global y no emite metadatos por página ni Open Graph. `<meta name="author">` entra en 008; Open Graph y datos estructurados quedan para 009.
  - La cabecera no tiene formato de navegación definido; el diseño de ese enlace no está en `DESIGN.md`.

## Conectividad

Parcialmente conectada.

El marco y los patrones existen: `Base.astro` recibe `title`, `Portfolio.astro` es el modelo de sección con `aria-labelledby`, `site.ts` es la fuente de datos del holding, los tokens están en `tokens.css` y las pruebas de componentes usan `experimental_AstroContainer`.

Faltan dos piezas, absorbibles por la propia tarea:

- **Enlace de navegación:** `SiteHeader.astro` solo tiene la marca. Añadir un enlace a la página `acerca` es un elemento pequeño dentro del alcance; `DESIGN.md` (Layout) prevé la navegación con Acerca.
- **Metadatos por página:** `Base.astro` emite una descripción global y no acepta descripción propia. Añadir una prop opcional `description` y `<meta name="author">` es absorbible. Canonical, Open Graph y JSON-LD quedan para 009.

La autoría no necesita datos nuevos: el firmante es la entidad y su nombre sale de `site.name`. La decisión 3 se resolvió durante la planeación y no bloquea la tarea.

Brechas no absorbibles: ninguna.

## Plan técnico

Resumen del subsistema: el sitio es Astro estático. `Base.astro` es el marco de cada página y recibe `title`; la portada y la 404 lo usan. `SiteHeader` solo tiene la marca. Los datos del holding viven en `site/src/data/site.ts`, y las secciones siguen el patrón de `Portfolio.astro`: un `h2` enlazado por `aria-labelledby`. La página `acerca` es una página nueva que compone esas piezas.

Decisión transversal (autoría): la decisión 3 del brief queda resuelta: el firmante es el holding como entidad. La página y los metadatos usan el nombre del sitio (`site.name`); no hay responsable individual ni hueco de autoría, y `site.ts` cambia solo en la misión y la descripción global (ver desviaciones).

- [x] Añadir a `Base.astro` una prop opcional `description` que sustituya la descripción global, y emitir `<meta name="author">` con el nombre del holding
  - Aporta: la página declara su descripción y su autoría sin cambiar las demás páginas.
  - Contexto: sin la prop, la portada y la 404 mantienen su descripción global. El `<meta name="author">` se emite en todas las páginas, porque el marco lo incluye siempre.
- [x] Crear el bloque de autoría como componente de sección con el patrón de `Portfolio.astro`
  - Aporta: nombra al grupo como firmante y explica que cada medio publica sus artículos. Recibe los medios por prop, como `Portfolio.astro`; sin medios lanzados omite el enlace.
- [x] Crear `site/src/pages/acerca.astro` con la presentación del holding y el bloque de autoría (el rol en LATAM 2055 se retiró, ver desviaciones)
  - Aporta: responde qué es Código LATAM, quién lo hace y dónde encaja, en voz institucional.
  - Contexto: usa `Base` con `title` «Acerca» y una `description` propia.
- [x] Añadir a `SiteHeader.astro` un enlace a `acerca`
  - Aporta: el visitante llega a la página desde cualquier pantalla. `DESIGN.md` prevé la navegación con Acerca.
  - Contexto: el enlace respeta el tamaño táctil mínimo de los tokens y no altera el botón de tema.

## Suite de pruebas esperada

Casos de uso (sin PRD, derivados del objetivo y de los criterios de calidad):

- **CU-1:** el visitante identifica quién hace Código LATAM.
- **CU-2:** el visitante entiende qué es Código LATAM y y quién lo hace.
- **CU-3:** el visitante llega a Acerca desde cualquier página.
- **CU-4:** los metadatos de la página reflejan la autoría declarada.

Expectativas:

- CU-1: Acerca muestra un bloque de autoría con encabezado propio.
- CU-1: el bloque nombra al holding como firmante y explica que cada medio publica sus artículos (O).
- CU-2: se verifica por revisión de contenido, no con pruebas automáticas. Decisión del usuario, 2026-12-09: las pruebas de diseño y contenido de Acerca no son necesarias, porque no son funcionalidad.
- CU-3: la portada y la 404 incluyen el enlace a Acerca en su cabecera (M).
- CU-4: con `description` pasada, la página emite esa descripción; sin ella, emite la global (O/Z).
- CU-4: la página emite `<meta name="author">` con el nombre del holding (O).

## Desviaciones del plan

- Autoría: la decisión 3 del brief se resolvió durante la planeación: el firmante es el holding como entidad. El borrador de plan que se escribió antes de esa decisión proponía un responsable en `null` y un hueco de autoría; se retiró, con sus expectativas, antes de la aprobación. El texto del bloque se redactó en diálogo con el usuario, desde la perspectiva del lector. La decisión 3 sigue en el brief como abierta; actualizarla es decisión del equipo editorial. Pendiente: actualizar la fila 3 de `BRIEF.md` sección 6 cuando el equipo lo confirme.
- Misión: decisión del usuario, 2026-12-09, que delegó la forma de consolidarla. `site.mission` es ahora la única fuente: la portada, el pie y Acerca la leen de ahí. Su texto pasó de «holding de medios del ecosistema LATAM 2055: educación y comunidad para developers hispanohablantes» a «grupo de medios técnicos en español: educación y comunidad para developers hispanohablantes», para que el lector no tropiece con «holding». La descripción global de `site.ts`, que usan las páginas sin descripción propia, sigue la misma formulación. El cambio afecta a la portada, al pie y a la metadescripción de todas las páginas. La audiencia sigue la de `BRIEF.md` (sección 1 y 2.2). Pendiente: `BRIEF.md` sección 1 conserva «holding» en su formulación; su actualización corresponde al equipo editorial.
- LATAM 2055: la sección «Su rol en LATAM 2055» se retiró por decisión del usuario, 2026-12-09: LATAM 2055 es tangencial y el foco de la página es Código LATAM. Por eso Acerca ya no nombra LATAM 2055 en ninguna sección. Por la misma decisión, el pie también dejó de nombrarlo: se retiró la línea «Parte del ecosistema LATAM 2055» y el dato `ecosystem` de `site.ts`. Definirlo queda fuera del alcance de esta tarea.
- Guía de estilo: `DESIGN.md` describe la cabecera con la marca y la navegación pendiente de Acerca, que ya existe. Su actualización corresponde a `documentar-guia-estilo` en el cierre.
- Nombre de archivo: `acerca.astro` tiene nombre en español porque Astro toma la ruta pública `/acerca` del nombre del archivo, y la URL en español es parte del alcance (la sección del brief se llama Acerca). Es una excepción a la convención de nombres de archivo en inglés de `AGENTS.md`; la planeación ya prescribía ese nombre. Queda registrada para que el equipo la confirme o la cambie.
- Navegación: la cabecera añade un `nav` con el enlace a Acerca, reutilizando el estilo de lista que ya tiene el pie. No hay reglas CSS nuevas. Corrección visual tras revisar en Firefox, 2026-12-09: al tener tres hijos, la cabecera repartía el espacio y dejaba la navegación en el centro. El botón de tema lleva `margin-left: auto`, así que la navegación queda junto a la marca y, en móvil, el botón se alinea a la derecha en la segunda línea.
- Espaciado: al verificar en Firefox, el espacio entre el nombre del grupo y la frase siguiente se perdía en un salto de línea. Se corrigió con un espacio explícito (`{" "}`), que se retiró al quitar la sección de rol. La frase del bloque de autoría va en una sola línea, así que el espacio sobrevive; `authorship.test.ts` fija la frase completa.
- Experiencia visible (criterio de calidad 1): decisión del usuario, 2026-12-09. El criterio se ajustó a la versión actual: la página muestra la entidad firmante y no la experiencia, porque el repositorio no tiene datos de experiencia del grupo. La experiencia visible queda para una versión posterior, cuando el grupo aporte esos datos.
- Open Graph y datos estructurados (resultado esperado): quedan para la tarea 009. Esta tarea solo aporta la descripción propia, `<meta name="author">` y el enlace de navegación.
- Texto de Acerca: la presentación sigue el orden definición y propósito, para que el lector sepa primero qué es el grupo. Su revisión es de contenido y no tiene prueba automática (ver CU-2).

## Revisión

- Subagente (seis revisiones previas a la apertura, 2026-12-09): solicita cambios en las cinco primeras y pide solo cambios menores en la sexta. Cada ronda se corrigió antes de la siguiente.
- Subagente (séptima revisión, tras abrir el PR #9, 2026-12-09): solicita cambios. Atendidos: el registro de espaciado, la misión devuelta a «developers hispanohablantes» para coincidir con el brief, la prueba del pie para la misión, la guía de estilo como pendiente del cierre, y la retirada de la prueba de contenido de Acerca por decisión del usuario.
- Usuario (ejecución): [fecha] — [Aprueba | Solicita cambios]
- Nota: el usuario aprobó la ejecución el 2026-12-09 y después pidió quitar la sección de LATAM 2055 y corregir la barra de enlaces. Ese registro de aprobación se retiró porque no cubre el estado actual; se registra de nuevo cuando el usuario lo confirme.
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
