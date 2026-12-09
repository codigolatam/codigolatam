# Limpieza de pruebas que fijan texto en español

## Estado

[ ] Pendiente | **[~] En progreso** | [r] En revisión | [x] Completada | [!] Bloqueada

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
- Ganchos usados en pruebas: `class="empty"`, `class="medium"`, `class="field-error"`, `id="latest-articles"` y el `aria-label` de la navegación comprobado como atributo no vacío.
- Estado vacío: se decide no comprobar el texto del mensaje de «sin artículos» ni de «sin medios»; el estado se comprueba con su gancho.
- Retirada: la prueba de la frase sobre el grupo y de que cada medio publica sus artículos (copy). Del resto de pruebas de copy solo se quitan aserciones de texto fijo: el h1 de la portada se comprueba como único y no igual al nombre del sitio; el encabezado de autoría se comprueba como h2 con texto; la prueba de lista omitida ya no fija la frase «ve al medio que lo publicó».
- Valores de datos: `site.test.ts` comprueba que el nombre del sitio no está vacío, no su valor literal. La prueba del código de idioma comprueba el formato del código (`inLanguage`), no el valor `es`.
- Títulos de prueba: los títulos de entradas, el nombre del canal y los títulos de los feeds de prueba pasan a inglés, en `rss.test.ts`, `articles.test.ts`, `seo.test.ts`, `base-layout.test.ts`, `latest-articles.test.ts`, `home-page.test.ts` y `structured-data.test.ts`. Los campos `focus` y `audience` de los medios de prueba siguen en español: ninguna prueba los compara.
- Conservadas por ser funcionalidad: «Niño» y «Niño y café» en `articles.test.ts`, la sonda de decodificación de caracteres no ASCII (un BOM UTF-8 que declara UTF-16, y un Latin-1 declarado).
- Fecha visible: el texto del `<time>` debe contener el día 19, que es el día en UTC de la entrada, sin fijar el formato de la fecha. Así la prueba falla si la zona horaria cambia.
- Formulario: la prueba del error comprueba que el mensaje de «correo no válido» tiene texto, sin fijar el texto.
- Renombrada: la prueba del dominio canónico pasa de «apex» a «canonical host». El valor no cambia.

## Revisión

- Subagente: [fecha] — [Aprueba | Solicita cambios]
- Usuario (ejecución): [fecha] — [Aprueba | Solicita cambios]
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
