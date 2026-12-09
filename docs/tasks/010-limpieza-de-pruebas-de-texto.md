# Limpieza de pruebas que fijan texto en español

## Estado

[ ] Pendiente | [~] En progreso | [r] En revisión | **[x] Completada** | [!] Bloqueada

## Tipo

mantenimiento

## Objetivo

Retirar o reescribir las pruebas que comparan texto visible en español (avisos, títulos de sección, mensajes de error, etiquetas), para que la suite solo verifique funcionalidad. Regla: `docs/lessons/pruebas.md`.

## Dependencias

- `docs/tasks/009-descubrimiento-seo-geo-y-analitica.md` — la lección nace de esa tarea. Ninguna tarea anterior depende de esta.

## Entrada

- Pruebas de interfaz anteriores a la lección que fijan texto en español: `site/src/components/authorship.test.ts`, `latest-articles.test.ts`, `home-page.test.ts`, `newsletter-form.test.ts`, `portfolio.test.ts`, `not-found-page.test.ts`, `site-chrome.test.ts`.
- Contenido editorial fijado como dato: `site/src/data/site.test.ts` (el nombre del sitio).
- Pruebas de análisis de feeds y artículos que comparan títulos en español: `site/src/data/rss.test.ts`, `site/src/data/articles.test.ts`. Son entradas de datos, no interfaz: se reescriben para comprobar la decodificación y el orden, no el texto literal, y su cobertura se conserva.

## Resultado esperado

- Cada prueba de la suite verifica comportamiento (qué se renderiza ante qué estímulo, cableado, datos bien formados), no redacción.
- Una prueba que pierde su valor al retirar el texto se elimina; una que prueba un comportamiento real con un texto como señal se reescribe para comprobar el comportamiento (p. ej. que un estado vacío muestra un mensaje, sin fijar el mensaje).

## Criterios de calidad

- `vitest`, `astro check`, `eslint`, `prettier` y `astro build` pasan.
- Ninguna prueba de interfaz compara frases o títulos literales en español. Las pruebas de análisis de feeds conservan su cobertura de decodificación y orden.
- Ningún comportamiento deja de estar cubierto por la retirada.

## Procedimiento sugerido

1. Listar las aserciones con texto literal en `site/src/**/*.test.ts`.
2. Clasificar cada una: retirar, reescribir hacia el comportamiento o mantener (si el texto es un dato técnico).
3. Aplicar y verificar las puertas.

## Notas

- Decisión pendiente del usuario: si una prueba de estado vacío debe seguir comprobando el mensaje visible. Por defecto, no.

## Desviaciones del plan

- Gancho estructural: `LatestArticles.astro` no tenía marca para su estado vacío. Se añade `class="empty"` al párrafo, igual que `Portfolio.astro`, para que las pruebas de ese estado comprueben algo. Ningún otro componente cambia.
- Ganchos usados en pruebas: `class="empty"`, `class="medium"`, `class="field-error"`, `id="latest-articles"` y el `aria-label` de la navegación, comprobado como atributo no vacío. Los elementos con mensaje (estados vacíos, encabezado de autoría, error del formulario) exigen contenido distinto de espacios. La comprobación de la portada se acota a la sección de últimos artículos.
- Estado vacío: pendiente de confirmación del usuario (nota de la tarea). Mientras tanto se aplica el valor por defecto: no se comprueba el texto del mensaje de estado vacío. El estado se comprueba con su gancho, y la prueba de entradas con medios comprueba que ese gancho no aparece.
- Retirada en `authorship.test.ts`: dos pruebas de copy. «says that each medium publishes its own articles» se eliminó sin reemplazo. «names the group as the signer, with the space kept» se reemplazó por «names the group inside the authorship block», que comprueba el nombre dentro de la sección; se pierde la comprobación del espaciado alrededor del nombre, que era copy. Del resto de pruebas de copy solo se quitan aserciones de texto fijo: el h1 de la portada se comprueba como único y no igual al nombre del sitio; el encabezado de autoría se comprueba como h2 con contenido; la prueba de lista omitida ya no fija la frase «ve al medio que lo publicó».
- Valores de datos: `site.test.ts` comprueba que el nombre del sitio no está vacío, no su valor literal. La URL canónica sí se comprueba por valor: es configuración del dominio, no texto editorial. La prueba del código de idioma comprueba el formato del código (`inLanguage`), no el valor `es`.
- Títulos de prueba: los títulos de entradas, el nombre del canal y los títulos de los feeds de prueba pasan a inglés, en `rss.test.ts`, `articles.test.ts`, `seo.test.ts`, `base-layout.test.ts`, `latest-articles.test.ts`, `home-page.test.ts` y `structured-data.test.ts`. Los campos `focus` y `audience` del fixture de `articles.test.ts` pasan también a inglés. Los demás fixtures de medios (`media.test.ts`, `portfolio.test.ts`, `authorship.test.ts`) mantienen valores en español («Todos», «Uno», «Dos», «Tres»): ninguna prueba los compara. Los nombres de dominio de los fixtures de medios (`vacio.dev`, `sin-feed.dev`, `sin-red.dev`) siguen en español: son datos técnicos, no texto visible. El slot de contenido de `base-layout.test.ts` pasa a «content». Los slugs de URL de los fixtures siguen en español, salvo `/second/` en `seo.test.ts`, que se tradujo junto con su nombre de migas de pan. El nombre del medio «Fronteando» en los feeds de `home-page.test.ts` y `structured-data.test.ts` se conserva: es un nombre propio.
- Sonda de decodificación: `articles.test.ts` usa «Zoë» y «Zoë and Crème» (caracteres no ASCII en un texto no español) para comprobar la decodificación de un BOM UTF-8 que declara UTF-16 y de un Latin-1 declarado. Así la sonda prueba la funcionalidad sin fijar texto en español.
- Fecha visible: la entrada de prueba es las 02:00 UTC, así que su día visible es el 19 solo si el formato usa UTC. La prueba comprueba que el `<time>` contiene el día 19, sin fijar el formato. Se verificó con una mutación: sin la opción `timeZone: "UTC"` del componente, la prueba falla con la zona America/Mexico_City.
- Formulario: la prueba del error comprueba que el mensaje tiene contenido distinto de espacios, sin fijar el texto.
- Renombrada: la prueba del dominio canónico pasa de «apex» a «canonical host». El valor no cambia.
- `not-found-page.test.ts` figuraba en la entrada de la tarea; no tenía texto en español ni cambió. La línea de estado y `TODO.md` marcan la tarea `[~]` mientras corre: cambio de formato, no de contenido.

## Revisión

- Subagente: 2026-12-09 — Solicita cambios (cinco rondas; cada una corregida y repetida; la última solo de registro y nombres, corregida en el último commit de la rama)
- Usuario (ejecución): 2026-12-09 — Aprueba
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
