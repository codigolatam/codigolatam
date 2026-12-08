# Portada

## Estado

[x] Completada

## Tipo

desarrollo

## Objetivo

La página que cumple el rol del sitio: explica qué es Código LATAM, presenta el portafolio de medios, captura suscriptores del newsletter y muestra los últimos artículos de los medios.

## Dependencias

- `docs/tasks/005-layout-base-y-404.md` — el marco de página.

## Entrada

- `BRIEF.md` sección 2.3 (contenido de la portada), 3 (los cinco proyectos del portafolio con enfoque y audiencia), 4.1 (voz institucional), 4.2 (el viaje del lector entre medios) y 5.3 (formulario desacoplado del proveedor).
- El módulo de datos del directorio de medios de la tarea del layout.

## Resultado esperado

- `index` con: propuesta de valor del holding, el portafolio (nombre, enfoque, audiencia y enlace de cada medio), el formulario de captura del newsletter y la zona de últimos artículos.
- El formulario desacoplado del proveedor: el `action` vive en configuración, cambiar de servicio no toca la página (la herramienta es la decisión 1 del brief, pendiente; el formulario funciona cuando se conecte).
- La zona de artículos lista para recibir la agregación RSS (o renderizada si esa tarea va primero).

## Criterios de calidad

- Un visitante entiende qué es Código LATAM y a qué medio ir en una lectura de la portada.
- Cada medio del portafolio enlaza a su dominio.
- El formulario valida el correo y no depende del proveedor en su estructura.
- Textos en la voz institucional del brief, sin adjetivos que vendan.

## Procedimiento sugerido

1. Redactar el contenido de la portada con la voz institucional (misión, propuesta de valor, portafolio).
2. Construir las secciones consumiendo el módulo de datos de medios.
3. Implementar el formulario con el `action` en configuración.
4. Dejar la zona de artículos preparada para la agregación RSS.

## Notas

- Cierre (sensores): changelog sin entrada, porque `AGENTS.md` dice que no se mantiene `CHANGELOG.md`; dominio, producto, PRD y decisiones sin registro aplicable en el proyecto; sin roadmap en el repositorio. Los cambios de diseño quedan documentados en `DESIGN.md` con su razón.
- Al conectar el proveedor de newsletter, el nombre del campo de correo y los campos ocultos dependen de la herramienta (MailerLite usa `fields[email]`; Listmonk exige el UUID de la lista). Solo la acción está en configuración: esos nombres deberán moverse a `newsletter` en la tarea que conecte el proveedor, para que cambiarlo no toque el componente (brief 5.3).
- El orden de los medios en el portafolio es el de `media.ts` (decisión del usuario en la revisión de la portada). El viaje del lector del brief (4.2) no se aplica al orden de la lista; la ruta se hará visible más adelante.
- Lo que el sitio puede afirmar sobre los medios aún no lanzados es la decisión 5 del brief; el texto los presenta sin prometer lo que no existe.

## Contexto

- Archivos similares: `site/src/pages/index.astro` (página de prueba con texto, enlace a la 404 y selector de tema; la portada la reemplaza y el selector se conserva), `site/src/components/SiteFooter.astro` (ya lista los medios lanzados desde `directory()`; modelo para el portafolio) y `site/src/data/media.ts` (nombre, enfoque, audiencia, URL y `launched` de cada medio).
- Patrones: texto visible en español y código en inglés (`AGENTS.md`); solo tokens de `DESIGN.md`; columna de lectura de `--measure`; sin tarjetas por defecto y como máximo un elemento destacado por bloque (`DESIGN.md`, Atmósfera); sin JavaScript nuevo; pruebas de componentes con `experimental_AstroContainer` (`site/src/components/site-chrome.test.ts`).
- Dominio: ninguno aplica (el proyecto no tiene directorio de dominio).
- Producto: ninguno aplica (el proyecto no tiene directorio de producto).
- PRD: ninguno aplica (la tarea está en «General», sin épica ni PRD).
- Lecciones: ninguna aplica (el proyecto no tiene directorio de lecciones).
- Decisiones: ninguna registrada en el repositorio. Rigen el cambio dos decisiones de la tarea 005: medios no lanzados ocultos y enrutamiento a los medios en el pie.
- Brief: §2.3 (contenido de la portada), §3 (portafolio), §4.1 (voz institucional), §5.3 (formulario desacoplado del proveedor). Decisión 1 del brief (herramienta de newsletter) sin resolver.

## Conectividad

**Parcialmente conectada, con brechas absorbibles.** Existen el marco de página, el directorio de medios (`directory()`), los tokens y las pruebas de componentes. Faltan dos piezas que la propia tarea puede crear dentro de su alcance:

- La acción del formulario de newsletter: la herramienta es la decisión 1 del brief, sin resolver. Se declara en configuración y el formulario queda preparado hasta que se conecte.
- Los últimos artículos: la agregación RSS es la tarea 007, posterior. La zona se crea con su estado vacío.

Ninguna brecha bloquea la planeación.

## Plan técnico

Subsistema: la portada reemplaza la página de prueba `index.astro` y conserva su selector de tema. El directorio de medios (`directory()` en `media.ts`) ya alimenta la cabecera y el pie. Decisiones transversales: la portada muestra solo los medios lanzados (decisión registrada en 005); el formulario no añade JavaScript; la acción del proveedor de newsletter vive en configuración y queda vacía hasta conectar la herramienta (decisión 1 del brief, pendiente).

- [x] Declarar la configuración del newsletter en el módulo de datos del sitio, con la acción del proveedor vacía hasta conectar la herramienta.
  - Aporta: el proveedor vive en configuración; cambiarlo no toca la página (brief 5.3).
  - Contexto: con la acción vacía, el botón de envío se renderiza deshabilitado.
- [x] Crear el componente del portafolio que lista los medios lanzados de `directory()`: nombre con enlace a su dominio, enfoque y audiencia.
  - Aporta: reutiliza la fuente única de cabecera y pie; ocultar un medio sigue siendo cambiar un booleano.
  - Contexto: hoy solo fronteando.dev está lanzado; el componente debe servir igual con varios.
- [x] Crear el componente del formulario del newsletter: etiqueta visible, campo de correo obligatorio de tipo correo electrónico, acción desde configuración y botón primario con tokens.
  - Aporta: el navegador valida el correo sin JavaScript, y la estructura no depende del proveedor.
  - Contexto: la guía deja pendientes el botón primario y los estados de error; aquí se implementan con `--color-accent`, `--color-on-accent` y `--color-danger`.
- [x] Crear la zona de últimos artículos con su estado vacío explícito y un punto de inserción para la agregación RSS.
  - Aporta: la zona queda lista para la tarea 007 sin datos inventados.
  - Contexto: la lectura de feeds no entra en esta tarea.
- [x] Componer `index.astro` con la propuesta de valor, el portafolio, el formulario y la zona de artículos, en ese orden, y quitar el enlace de prueba a la 404.
  - Aporta: la portada cumple el rol de puerta de entrada del brief (2.1).
  - Contexto: el h1 declara la propuesta de valor; el nombre del holding ya aparece en la cabecera.
- [x] Dar estilo solo con tokens: columna de lectura `--measure`, sin tarjetas por defecto y como máximo un elemento destacado por bloque.
  - Aporta: cumple la guía en Atmósfera y en los anti-patrones.
- [x] Escribir los textos en español institucional, explicando el porqué y sin adjetivos que vendan.
  - Aporta: cumple la voz del brief (4.1).
  - Contexto: el texto visible va en español y el código en inglés (`AGENTS.md`).

## Suite de pruebas esperada

No hay PRD en el conjunto: los casos de uso salen del objetivo y de los criterios de calidad.

- **CU-1:** el visitante entiende qué es Código LATAM y a qué medio ir al leer la portada.
- **CU-2:** el visitante llega al dominio de su medio desde el portafolio.
- **CU-3:** el visitante deja su correo para el newsletter.
- **CU-4:** el visitante ve la zona de últimos artículos.

Expectativas:

- La portada muestra la propuesta de valor del holding como titular de la página. (CU-1)
- Sin medios lanzados, el portafolio muestra un estado vacío y no enlaza ningún dominio. (CU-2, Z)
- Con un medio lanzado, el portafolio enlaza su dominio. (CU-2, O)
- Con varios medios lanzados, el portafolio los enlaza todos, en el orden de `media.ts`. (CU-2, M)
- Un medio no lanzado no aparece en el portafolio ni enlaza su dominio. (CU-2, B)
- El campo de correo tiene etiqueta visible y es obligatorio y de tipo correo electrónico. (CU-3)
- Sin acción de newsletter configurada, el botón de envío queda deshabilitado. (CU-3, E)
- Con acción configurada, el formulario la usa como destino del envío. (CU-3)
- Sin artículos, la zona muestra un estado vacío explícito. (CU-4, Z)

## Desviaciones del plan

- Actualizar `DESIGN.md` en los estados de botón primario, deshabilitado y error no estaba en el plan. Motivo: la guía marcaba como pendientes estados que ya existen. Decisión: se actualiza aquí para que la guía coincida con el código; la revisión completa de la guía queda para el cierre (`documentar-guia-estilo`).
- La misión del holding (`site.mission`) como primer párrafo de la portada no estaba en el plan. Motivo: el brief (2.3) pide misión y propuesta de valor en la portada. Decisión: se añade bajo el titular.
- El plan pedía el botón deshabilitado sin proveedor. La implementación deshabilita el grupo completo, campo y botón. Motivo: el formulario no debe poder enviarse ni con Enter ni con el botón. Decisión: grupo deshabilitado; el botón conserva su atributo.
- El texto de error del correo y la nota «La suscripción estará disponible próximamente.» no estaban en el plan. Motivo: la guía exige texto explícito para el error, y el visitante necesita saber por qué el botón está inactivo. Decisión: se añaden; el error queda oculto hasta que el correo no es válido. El campo no referencia ese texto en ningún momento, para que un lector de pantalla no lo anuncie antes de que el visitante falle: el aviso lo da la validación nativa del navegador. El texto aparece al fallar, sin asociación programática al campo.
- El orden de los medios sigue el de `media.ts`, no el viaje del lector del brief (4.2). Motivo: decisión del usuario en la revisión de la portada. Decisión: se registra aquí además de en las notas.
- Código Community y Código Pro no aparecen en el portafolio, aunque el brief (3) los lista entre los cinco proyectos. Motivo: `media.ts` solo tiene los tres medios, y el plan aprobado tomó esta decisión (recomendación 3). Decisión: quedan fuera de esta tarea.
- La misión aparece también en el pie, que ya la mostraba desde la tarea 005. Motivo: el brief (2.3) la pide en la portada y el pie forma parte del marco común. Decisión: se mantiene la repetición; no es un cambio de esta tarea.
- Los subtítulos de sección (`h2`) usan un rol tipográfico nuevo, subtítulo, con el token `--font-size-subtitle`, añadido a `tokens.css` y documentado en `DESIGN.md`. Motivo: la hoja global solo definía `h1`, y los subtítulos quedaban con el estilo por defecto del navegador. Decisión: se añade el rol a la guía.
- El borde del campo y el estado vacío del portafolio usan `--color-text-muted`, y no `--color-border` ni el color de texto por defecto. Motivo: el borde debe llegar a 3:1 para identificar el control, según la guía; el estado vacío sigue su regla de vacío. Decisión: se registra aquí y en `DESIGN.md`.

## Revisión

- Subagente: 2026-12-07 — Solicita cambios (primera ronda; hallazgos atendidos en el commit de corrección, pendiente de nueva revisión)
- Subagente (segunda ronda, c1fc297..60d7f05): 2026-12-07 — Solicita cambios (bloqueante: contraste del borde del campo; importantes: asociación del error y pruebas de orden y misión; hallazgos atendidos en el commit siguiente, pendiente de nueva revisión)
- Subagente (tercera ronda, c1fc297..HEAD): 2026-12-07 — Solicita cambios (importante: el campo referenciaba el error oculto; menores: etiqueta de obligatorio, campo deshabilitado sin distinguir, pruebas con nombres que afirmaban de más; hallazgos atendidos en el commit siguiente, pendiente de nueva revisión)
- Subagente (cuarta ronda, c1fc297..b00b26c): 2026-12-07 — Solicita cambios (importante: los subtítulos `h2` no tenían rol tipográfico; menores: id sin uso, descripción del error, prueba del estado vacío y de titular; atendidos)
- Subagente (quinta ronda, revisión final, c1fc297..b00b26c): 2026-12-07 — Aprueba (sin bloqueantes ni importantes; menores atendidos: pruebas que comprobaban atributos obsoletos y texto de artículos que afirmaba de más)
- Revisión visual de diseño, sobre capturas en claro y oscuro a 1280 y 390 px: el ritmo vertical no separaba las secciones y el selector de tema quedaba pegado a la última sección. Se añade separación de `--space-12` entre secciones, margen bajo los títulos, separación entre medios del portafolio y margen para el selector. Registrado en `DESIGN.md` (Espaciado y forma).
- Pasada creativa de diseño, dentro de la guía: entradilla en serif a tamaño de subtítulo para la misión; etiqueta en mono con regla corta de acento (`--accent-rule-*`, nuevos tokens); portafolio como índice numerado en mono; newsletter sin caja, para no tener dos elementos destacados en el bloque. Registrado en `DESIGN.md` (Tipografía, Espaciado y forma).
- Corrección de jerarquía tras revisar las capturas: la misión en serif a tamaño de subtítulo y los nombres de medio al mismo tamaño competían con los títulos de sección. Se quitan la entradilla y la etiqueta «Código LATAM» (repetía la cabecera), y se conserva solo la regla de acento sobre el titular. Los nombres de medio usan el peso de título al tamaño de cuerpo. Registrado en `DESIGN.md` (Tipografía, Componentes).
- Selector de tema movido de la portada a la cabecera de todas las páginas. Estaba al final del contenido, como restos de la página de prueba, y no es un control de una sola página. El script se mueve con él. Toca `SiteHeader.astro` (tarea 005) y añade una prueba que fija el control en la cabecera. Registrado en `DESIGN.md` (Componentes).
- Usuario (ejecución): 2026-12-07 — Aprueba (pull request #7, head c895d46)
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
