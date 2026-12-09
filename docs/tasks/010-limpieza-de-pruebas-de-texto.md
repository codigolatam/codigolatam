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
- Ganchos usados en pruebas: `class="empty"`, `class="medium"`, `class="field-error"` e `id="latest-articles"`.
- Retirada: la prueba de la frase sobre el grupo y de que cada medio publica sus artículos. Era copy, no comportamiento. El nombre del grupo se comprueba dentro de la sección de autoría.
- Títulos de prueba: los títulos en español de los feeds de prueba (`rss.test.ts`, `articles.test.ts`) y del fixture de la portada y de los datos estructurados pasan a palabras neutras en inglés. Las pruebas de decodificación de entidades, CDATA y orden conservan su cobertura.
- Conservadas por ser funcionalidad: `articles.test.ts`, donde «Niño» y «Niño y café» son la sonda de decodificación (un BOM UTF-8 que declara UTF-16, y un Latin-1 declarado). Las demás cadenas en español de esas pruebas son entradas, no aserciones de copy.
- `inLanguage` se comprueba con un patrón de código de idioma, no con el valor fijo.
- Fecha visible: se comprueba que el elemento `<time>` tiene texto, no el texto concreto del formato.
- Renombrada: la prueba del dominio canónico (ahora el host `www`).

## Revisión

- Subagente: [fecha] — [Aprueba | Solicita cambios]
- Usuario (ejecución): [fecha] — [Aprueba | Solicita cambios]
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
