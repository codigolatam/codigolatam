# Layout base, navegación del ecosistema y 404

## Estado

[x] Completada

## Tipo

desarrollo

## Objetivo

El marco de todas las páginas del sitio: cabecera con la marca del holding y la navegación del ecosistema (la función central del sitio: enrutar al visitante hacia su medio), pie como directorio completo, y la página 404 que el despliegue exige.

## Dependencias

- `docs/tasks/004-sistema-de-marca-y-design-md.md` — los tokens que la interfaz consume.

## Entrada

- `BRIEF.md` sección 2.3 (pie con enlaces a todos los medios y al ecosistema LATAM 2055), sección 5.2 requisito 2 (navegación del ecosistema desde la portada y el pie) y requisito 8 («saltar al contenido», foco visible, contraste AA, objetivos táctiles ≥44px, JS mínimo).
- `not_found_handling: "404-page"` de la configuración de despliegue, que exige una página 404.

## Resultado esperado

- Layout base con cabecera (marca del holding + navegación a las páginas del sitio y a los medios), `<main>` con «saltar al contenido» y pie con el directorio completo del ecosistema.
- Página 404 en la estética del sitio.
- La navegación funciona con el JS mínimo posible (idealmente ninguno).

## Criterios de calidad

- Todos los medios del portafolio son alcanzables desde el pie en toda página.
- «Saltar al contenido» lleva al contenido principal; el foco es visible en toda la navegación por teclado.
- Contraste AA en ambos temas y objetivos táctiles de al menos 44px.
- La 404 responde bajo `not_found_handling` en el despliegue.

## Procedimiento sugerido

1. Construir el layout con cabecera y pie consumiendo los tokens de `DESIGN.md`.
2. Añadir el enlace «saltar al contenido» y los estados de foco.
3. Crear la página 404.
4. Verificar la navegación por teclado en ambos temas.

## Notas

- Los datos del directorio (nombre, enfoque, audiencia, URL de cada medio) se repiten en la portada: conviene definirlos una vez en un módulo de datos del sitio y consumirlos desde ambos lugares.

## Contexto

- Archivos similares: `site/src/layouts/Base.astro` (head con el script de tema, sin cabecera ni pie), `site/src/pages/index.astro` (página de prueba con el selector de tema y su estilo local con tokens) y `site/src/pages/404.astro` (texto sin estilo propio). No existen componentes de cabecera ni de pie todavía.
- Datos: `site/src/data/site.ts` define la marca del holding. El portafolio no tiene módulo de datos: el brief (sección 3) lista los medios, y esta tarea crea el módulo que la portada (006) también consumirá.
- Estado de los medios comprobado en esta tarea: `fronteando.dev` y `www.fronteando.dev` responden 200; `porconsola.dev` y `laescalera.dev` no resuelven (aún no existen); `latam2055.com` responde 200 y su `baseURL` declarada es `https://www.latam2055.com/`.
- Decisión del usuario: los medios no lanzados se ocultan en cabecera y pie hasta su lanzamiento. El módulo de datos conserva los tres medios con un indicador de estado.
- Requisitos: brief §2.3 (pie con todos los medios y LATAM 2055), §5.2 requisito 2 (navegación desde la portada y el pie) y requisito 8 (saltar al contenido, foco visible, contraste AA, objetivos táctiles de 44px, JS mínimo). `DESIGN.md` declara el objetivo táctil en 24px; el brief exige 44px y prevalece: el token se corrige en esta tarea.
- Reglas: código en inglés; texto visible en español.
- Dominio, producto, PRD, lecciones y decisiones: ninguno aplica (sin registros en el proyecto).

## Conectividad

**Conectada.** Todo lo que la tarea presupone existe o se crea dentro de su alcance: el layout base, los tokens de la guía (004, ya en `main`), el módulo de datos de la marca y los enlaces comprobados. Las dos brechas son de contenido y no de infraestructura: dos medios no existen aún, y se resuelven ocultándolos por decisión del usuario.

## Plan técnico

Subsistema: el marco de página existe a medias (head y slot) y se completa aquí. Decisiones transversales: el directorio de medios vive en un módulo de datos (`site/src/data/media.ts`) que consumen cabecera, pie y, más adelante, la portada; un medio entra en el directorio cuando su campo `launched` es `true`; el sitio no añade JavaScript en esta tarea.

- [x] Crear `site/src/data/media.ts` con los tres medios del brief (nombre, enfoque, audiencia, URL y `launched`), la función pura `directory()` que devuelve solo los lanzados, y la entrada de LATAM 2055 (nombre y URL) en `site.ts` como ecosistema padre.
  - Aporta: una sola fuente para cabecera, pie y portada; ocultar un medio es cambiar un booleano, no tocar componentes.
- [x] Crear `site/src/components/SiteHeader.astro`: marca «Código LATAM» enlazada a la portada y navegación con los medios del directorio, con su enlace de enfoque visible.
  - Aporta: la navegación al ecosistema desde cada página, que es la función central del sitio.
- [x] Crear `site/src/components/SiteFooter.astro`: línea de marca, directorio de medios lanzados y enlace a LATAM 2055. La línea de marca es una frase del brief §1 guardada en `site.ts` como `mission`.
  - Aporta: el pie como directorio que exige el brief.
- [x] Ajustar `Base.astro`: enlace «Saltar al contenido» como primer elemento, `<main id="contenido">` alrededor del slot, cabecera y pie. Sin script adicional.
  - Aporta: navegación por teclado y lectores de pantalla desde el primer foco.
- [x] Crear `site/src/styles/layout.css` con cabecera, pie, columna de lectura y enlace de salto, usando solo tokens. El enlace de salto queda fuera de pantalla hasta recibir foco.
  - Aporta: el layout consume la guía de 004 sin literales.
- [x] Corregir `--target-min` a 44px en `tokens.css` y en `DESIGN.md` (sección «Componentes» y «Contrato de experiencia»), y completar la sección «Layout» de `DESIGN.md` con la estructura real.
  - Aporta: el contrato de la guía coincide con el requisito del brief.
- [x] Reescribir `404.astro` con el marco del sitio, el mismo tono de texto y un enlace de vuelta a la portada.
  - Aporta: la 404 que exige `not_found_handling`, en la estética del sitio.
- [x] Verificación con Firefox: recorrido por teclado de la página (el primer foco es «Saltar al contenido», el foco es visible en todo elemento), tamaño de los objetivos táctiles, ambos temas y la 404 en el build.
  - Aporta: el criterio de foco y de objetivos verificado en el render, no solo en el código.

Decisiones del usuario sobre el plan: los medios no lanzados permanecen ocultos hasta su lanzamiento; el pie incluye la frase de marca. Plan aprobado con estos ajustes.

## Suite de pruebas esperada

- El directorio contiene exactamente los medios con `launched: true`, en el orden del brief, y no incluye ninguno no lanzado (O).
- Cada URL de medio lanzado es `https://` con host sin espacios ni barras finales (I).
- Ningún elemento de cabecera o pie enlaza a un medio no lanzado: se comprueba con la función `directory()` y su uso en los componentes (B).

## Desviaciones

- **Criterio de medios alcanzables:** el criterio «todos los medios del portafolio son alcanzables desde el pie» se cumple para los medios lanzados. Los medios no lanzados permanecen ocultos por decisión del usuario, y entran al directorio cuando su campo `launched` pasa a `true`.
- **Objetivo táctil de 44px:** se aplica a la navegación y a los controles, como declara `DESIGN.md`. Los enlaces dentro de la prosa, como «Ver la página 404», miden la altura de su línea.
- **404 bajo `not_found_handling`:** el build local genera `404.html` y se verificó su render en Firefox. El servidor de Python no usa `404.html`, así que la respuesta real de la 404 se comprueba en la preview de Cloudflare.

- **Enfoque de los medios solo en el pie:** la cabecera muestra nombres; el enfoque se lee en el directorio del pie. El plan decía «enlace de enfoque visible» en la cabecera.
- **Frase de marca condensada:** `site.mission` resume el §1 del brief. Usa «el holding» (masculino según la RAE); el brief dice «la holding». Si prefieres el texto literal del brief, se cambia en `site.ts`.
- **Medios excluidos del directorio:** Código Community es espacio comunitario [Plan] y Código Pro es una membresía, no un medio. Ninguno de los dos entra en el directorio.
- **Cabecera solo con la marca:** el plan ponía los medios lanzados en la cabecera. Por decisión del usuario, el enrutamiento a los medios vive en el pie y la portada (brief §5.2 requisito 2), y la cabecera queda con la marca. La navegación de páginas se añade con Acerca (tarea 008).
- **Objetivo y medios no lanzados:** el objetivo habla de «pie como directorio completo». Con la decisión de ocultar los medios no lanzados, el directorio cubre los medios lanzados, como registra el criterio de alcanzabilidad.
- **Respuesta real de la 404:** verificada a mano en la preview de Cloudflare. Con una petición de navegación (`Sec-Fetch-Mode: navigate`) responde 404 con la página del sitio. Sin esa cabecera, como con `curl`, Cloudflare devuelve el texto plano `Not found`.
- **Prueba estructural del tema retirada:** se elimina la prueba de `site/src/scripts/theme.test.ts` que leía el código fuente de `Base.astro` para comprobar el cableado de `THEME_KEY`. Motivo: verifica la forma del código, no su comportamiento, y las reglas del tema ya están en `DESIGN.md`. Se mantienen las pruebas de comportamiento de `resolveTheme` y `saveTheme`. Decisión del usuario.
- **Directorio con fuente explícita:** `directory()` acepta una lista opcional de medios (`directory(source = media)`) para que la prueba de la regla «solo los lanzados, en orden» use datos controlados y no dependa de qué medios están lanzados hoy.

## Revisión

- Subagente: 2026-12-03 — Aprueba. Dos rondas: la primera pidió nombres en inglés (corregidos en `b071f6b`); la segunda aprobó con observaciones menores (cerradas en `b4a5084`).
- Usuario (ejecución): 2026-12-06 — Aprueba (pull request #6, head `5858cf9`).
- Usuario (cierre): 2026-12-06 — Aprueba. Paquete de cierre sin lecciones ni decisiones de diseño registradas.
