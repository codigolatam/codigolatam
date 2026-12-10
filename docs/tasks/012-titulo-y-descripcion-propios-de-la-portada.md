# Título y descripción propios de la portada

## Estado

[ ] Pendiente | [~] En progreso | [r] En revisión | **[x] Completada** | [!] Bloqueada

## Tipo

desarrollo

## Objetivo

El `<title>` de la portada es solo «Código LATAM», y su meta descripción es la descripción global del sitio, que es la misión. Sin texto propio, la portada no se distingue en los resultados de búsqueda ni al compartirse, y el título no explica qué encontrará el lector.

Esta tarea da a la portada un título y una descripción propios, distintos de los de Acerca.

## Dependencias

- Ninguna.

## Entrada

- Texto de título y descripción para la portada, aprobado por el equipo editorial. La tarea no decide el texto definitivo: deja un borrador marcado como pendiente de aprobación.
- `site/src/pages/index.astro`: página que recibe los valores.
- `site/src/layouts/Base.astro`: acepta `title` y `description` como propiedades.

## Resultado esperado

- `site/src/pages/index.astro` pasa `title` y `description` propios a `Base`.
- El borrador de texto queda en la sección de notas de esta tarea, marcado como pendiente de aprobación editorial.
- En el HTML generado, la portada tiene un `<title>` y una meta descripción distintos de los de Acerca.

## Criterios de calidad

- El `<title>` y la meta descripción de la portada son distintos de los de `/acerca/` en el HTML generado.
- La meta descripción de la portada no supera 160 caracteres.
- Las pruebas verifican que la portada pasa valores propios a `Base` y que los metadatos se renderizan, sin fijar el texto del título ni de la descripción.
- No se modifica la misión en `site.ts`.
- `astro check`, `eslint`, `prettier --check`, `vitest run` y `astro build` pasan.

## Procedimiento sugerido

1. Redactar un borrador de título y descripción para la portada, marcarlo como pendiente de aprobación editorial en esta tarea y no darlo por definitivo.
2. Pasar `title` y `description` desde `index.astro` a `Base`, sin tocar la misión.
3. Ajustar `Base.astro` solo si hace falta para aceptar el valor.
4. Escribir o ajustar pruebas de funcionalidad sobre los metadatos.
5. Verificar en el HTML generado que la portada y Acerca difieren.

## Notas

- Borrador pendiente de aprobación editorial (no definitivo):
  - Título: «Medios técnicos en español» (la página lo muestra como «Medios técnicos en español — Código LATAM»).
  - Descripción: «Medios técnicos en español que explican cómo funcionan las cosas por dentro: el porqué de cada decisión, sus alternativas y sus límites.» (136 caracteres).
- Esta tarea no depende de decisiones externas, pero el texto final lo aprueba el equipo editorial. Si el texto no está aprobado al terminar la implementación, la tarea queda con el borrador y se marca como pendiente de aprobación.

## Revisión

- Subagente: 2026-12-09 — Solicita cambios (la prueba de metadatos pasaba también sin el cambio; corregida con aserciones contra los valores globales, y comprobada contra main)
- Subagente (revisar-implementacion, repetición): 2026-12-09 — Aprueba (sin bloqueantes; la prueba de metadatos falla contra main)
- Usuario (ejecución): 2026-12-09 — Aprueba. El borrador de título y descripción sigue pendiente de aprobación editorial.
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
