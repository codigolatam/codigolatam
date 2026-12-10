# Pie sin repetir la misión y jerarquía del medio en «Últimos artículos»

## Estado

[ ] Pendiente | [~] En progreso | **[r] En revisión** | [x] Completada | [!] Bloqueada

## Tipo

desarrollo

## Objetivo

La misión de Código LATAM aparece dos veces en la portada, una arriba y otra en el pie, y el pie se repite en todas las páginas. El pie además tiene poco contenido útil: solo la misión y un enlace a fronteando.dev. Por otro lado, en «Últimos artículos» el nombre de cada medio y los títulos de sus artículos usan el mismo acento y el mismo subrayado, y solo se distinguen por el peso.

Esta tarea quita la repetición de la misión del pie y da al nombre del medio una jerarquía tipográfica propia, sin cambiar el contenido del sitio.

## Dependencias

- Ninguna.

## Entrada

- `DESIGN.md`, sección del pie (línea que describe la estructura de página): hoy exige la frase de marca en el pie. Hace falta que el usuario apruebe el cambio de esa regla antes de implementarla.
- `site/src/components/SiteFooter.astro`, `site/src/components/LatestArticles.astro`: componentes afectados.
- Tokens tipográficos y de color existentes en `site/src/styles/tokens.css`.

## Resultado esperado

- El pie deja de mostrar la misión. Sigue mostrando el enlace a fronteando.dev y, si el usuario lo aprueba, un enlace a Acerca.
- La misión aparece una sola vez en la portada.
- En «Últimos artículos», el nombre del medio se distingue de los títulos de sus artículos por un token de tipografía propio, sin literales de color ni de tamaño.
- `DESIGN.md` refleja el nuevo pie: la regla que exigía la frase de marca se reemplaza.

## Criterios de calidad

- En el HTML generado de la portada, la misión (`site.mission`) aparece una sola vez.
- En el HTML generado de cualquier página, el pie no contiene la misión.
- El nombre del medio y los títulos de los artículos usan clases o tokens distintos; ninguno usa un valor de color o de tamaño escrito a mano.
- `DESIGN.md` no exige la frase de marca en el pie.
- Las pruebas verifican funcionalidad (cuántas veces se renderiza, qué clase usa cada elemento), no texto ni copy, según `docs/lessons/pruebas.md`.
- `astro check`, `eslint`, `prettier --check`, `vitest run` y `astro build` pasan.

## Procedimiento sugerido

1. Pedir al usuario la aprobación del cambio de la regla de pie en `DESIGN.md`.
2. Quitar la misión de `SiteFooter.astro` y revisar que el resto del pie siga siendo accesible.
3. Definir en `LatestArticles.astro` una clase para el nombre del medio, con tokens existentes.
4. Actualizar `DESIGN.md` con la nueva regla del pie y la jerarquía del bloque de artículos.
5. Escribir o ajustar pruebas de funcionalidad y correr las puertas.
6. Revisar la portada y Acerca en Firefox headless antes de dar la tarea por lista.

## Notas

- Si el usuario decide mantener la frase de marca en el pie, la misión del pie se conserva y la tarea se reduce a la jerarquía del medio.
- El enlace a Acerca en el pie se incluye solo si el usuario lo aprueba.

## Desviaciones del plan

- Distinción del nombre del medio: se resuelve con una clase propia (`medium-name`) y el color `--color-text`, no con un token tipográfico nuevo. Cambia el color frente al enlace de artículo, y conserva el subrayado. Pendiente de decisión del usuario: la regla «Enlace» de `DESIGN.md` dice que los enlaces van en `--color-accent`, y el nombre del medio del portafolio también es enlace de acento. Si se acepta la distinción, `DESIGN.md` debe declararla como excepción.
- Línea de Layout de `DESIGN.md`: se quita la mención al enlace a LATAM 2055 porque el pie no lo tiene desde la tarea 008; no estaba en el plan.

## Revisión

- Subagente (revisar-implementacion, tras corregir): 2026-12-09 — Aprueba (sin bloqueantes; la prueba de clase discrimina; pendientes: decisión de color frente a token, aprobación del cambio de DESIGN.md y revisión visual en Firefox)
- Usuario (ejecución): [fecha] — [Aprueba | Solicita cambios]
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
