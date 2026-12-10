# Suscripción por RSS mientras el newsletter no tiene proveedor

## Estado

[r] En revisión

## Tipo

desarrollo

## Objetivo

El formulario de newsletter está deshabilitado porque `newsletter.action` está vacío, y el sitio no ofrece otra forma de volver a leerlo. Un lector interesado no tiene cómo seguir los artículos de los medios.

Esta tarea publica un feed RSS con los artículos agregados de los medios lanzados y lo enlaza desde el sitio, como alternativa visible mientras no haya proveedor de newsletter.

## Dependencias

- Ninguna. La tarea 007 (agregación RSS de los medios) ya está completada y expone `fetchMediaArticles()`.

## Entrada

- `site/src/data/articles.ts`: `fetchMediaArticles()`, que devuelve los artículos de los medios.
- `site/src/layouts/Base.astro`: aquí va el enlace `<link rel="alternate">`.
- `site/src/components/NewsletterForm.astro`: aquí va el enlace visible cuando no hay proveedor.
- Título y descripción del feed, aprobados por el equipo editorial. La tarea deja un borrador marcado como pendiente de aprobación.
- La decisión 1 del brief (proveedor del newsletter) sigue abierta y no se resuelve aquí.

## Resultado esperado

- `site/src/pages/rss.xml.ts`: endpoint estático que genera un RSS 2.0 con los artículos de los medios lanzados. Solo incluye título, enlace y fecha; no duplica el texto de los artículos.
- `Base.astro` declara `<link rel="alternate" type="application/rss+xml">` apuntando a `/rss.xml`.
- `NewsletterForm.astro` muestra un enlace visible al feed cuando no hay proveedor configurado.
- El borrador del título y la descripción del feed queda en las notas de esta tarea, marcado como pendiente de aprobación.

## Criterios de calidad

- Al generar el sitio, existe `/rss.xml` con los artículos de los medios lanzados.
- El feed es un XML válido y cada elemento contiene título, enlace y fecha de publicación.
- La portada enlaza el feed tanto desde el `<link rel="alternate">` como desde el enlace visible.
- El feed no contiene el texto completo de los artículos.
- Las pruebas verifican funcionalidad: que el endpoint produce XML con un elemento por artículo y que el enlace existe. No fijan texto ni títulos en español, según `docs/lessons/pruebas.md`.
- `astro check`, `eslint`, `prettier --check`, `vitest run` y `astro build` pasan.

## Procedimiento sugerido

1. Redactar el borrador de título y descripción del feed y dejarlo en las notas como pendiente de aprobación.
2. Crear `rss.xml.ts` con `fetchMediaArticles()`, emitiendo solo título, enlace y fecha.
3. Añadir `<link rel="alternate">` en `Base.astro`.
4. Añadir el enlace visible en `NewsletterForm.astro` para el caso sin proveedor.
5. Escribir o ajustar pruebas de funcionalidad del endpoint y del enlace.
6. Verificar en el build que `/rss.xml` existe y es XML válido.

## Notas

- El feed se genera en el build estático, igual que el resto del sitio. Si el RSS de un medio no responde, `fetchMediaArticles()` ya omite ese medio sin romper el build.
- Cuando se decida el proveedor del newsletter, el enlace de suscripción puede convivir con el feed; esa decisión queda fuera de esta tarea.
- **Borrador pendiente de aprobación editorial (título del feed):** «Código LATAM: artículos de los medios». Marcado como `DRAFT` en `site/src/data/feed.ts`.
- **Borrador pendiente de aprobación editorial (descripción del feed):** «Los últimos artículos de los medios de Código LATAM.». Marcado como `DRAFT` en `site/src/data/feed.ts`.
- **Texto nuevo del enlace visible** en la portada, sin borrador aprobado: «Sigue los artículos por RSS» (`NewsletterForm.astro`). Se incluye también en la revisión editorial.

## Desviaciones del plan

- La serialización del feed no usa `XMLBuilder` de `fast-xml-parser`: el paquete lo marca como deprecado en favor de `fast-xml-builder`, que no es dependencia del proyecto. El feed se escribe con un escapado de las cinco entidades XML predefinidas, en `site/src/data/feed.ts`.
- El feed ordena los artículos de todos los medios del más reciente al más antiguo; el plan no fijaba el orden entre medios.

## Revisión

- Subagente: [fecha] — [Aprueba | Solicita cambios]
- Usuario (ejecución): [fecha] — [Aprueba | Solicita cambios]
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
