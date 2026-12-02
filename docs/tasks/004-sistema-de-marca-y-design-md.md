# Sistema de marca y DESIGN.md

## Estado

[r] En revisión

## Tipo

desarrollo

## Objetivo

Declarar el sistema visual del holding como contrato verificable: `DESIGN.md` en la raíz con los tokens CSS que materializan la identidad (paleta, tipografía, espaciado), los dos temas (claro/oscuro) con selector persistente y las fuentes servidas localmente.

## Dependencias

- `docs/tasks/001-andamiaje-del-sitio-con-astro.md` — el proyecto donde los tokens se materializan.

## Entrada

- `BRIEF.md` sección 5.2 requisito 1: todo valor visual proviene de custom properties declaradas en una guía de estilo; dos temas con `prefers-color-scheme` y selector persistente; fuentes vía Fontsource; la identidad propuesta es azul Código `#1E40AF` y naranja LATAM `#EA580C` (por confirmar en la decisión 4 del brief).
- Los skills `documentar-guia-estilo` (produce `DESIGN.md` en diálogo) y `aplicar-guia-estilo` (verifica que el código la cumple).

## Resultado esperado

- `DESIGN.md` en la raíz: el contrato de la guía de estilo (paleta con roles semánticos, tipografía, espaciado, radios, temas).
- Los tokens como custom properties en `site/src/styles/`, con variantes por tema y soporte de `prefers-color-scheme`.
- Selector de tema persistente (elección del usuario guardada y respetada en visitas siguientes).
- Fuentes instaladas vía Fontsource, sin CDN externo.

## Criterios de calidad

- Todo valor visual de las páginas existentes proviene de tokens: ningún literal de color, tipografía o espaciado en componentes.
- El selector de tema persiste entre visitas y respeta `prefers-color-scheme` por defecto.
- Contraste AA en ambos temas.
- Las fuentes se sirven localmente (sin peticiones a CDN en el build).

## Procedimiento sugerido

1. Producir `DESIGN.md` con `documentar-guia-estilo` en diálogo con el usuario (la paleta propuesta del brief como punto de partida, abierta a la decisión 4).
2. Materializar los tokens en custom properties con las variantes de tema.
3. Instalar las fuentes con Fontsource y declararlas en los tokens.
4. Implementar el selector persistente y aplicar los tokens en la página de prueba.

## Notas

- La paleta queda abierta a la decisión 4 del brief: un cambio posterior se hace en los tokens, no en los componentes.
- La voz de la guía es la del proyecto: reglas declarativas, sin historia de construcción.

## Contexto

- Archivos similares: ninguno de estilos de marca en el repo. `site/src/styles/global.css` solo contiene el reset estructural y lo importa `Base.astro`; `index.astro` y `404.astro` no tienen valores visuales propios. No existe `DESIGN.md` todavía.
- Patrones: `BRIEF.md` §5.2 requisito 1 (tokens CSS, dos temas con `prefers-color-scheme` y selector persistente) y §5.1 (fuentes con Fontsource, sin CDN). Regla de `AGENTS.md`: el código va en inglés (nombres de tokens, comentarios, pruebas); el texto visible va en español.
- Referencias: el ecosistema LATAM 2055 (carbón `#333333` y naranja `#F7931E` en su logo) es contexto de familia, no dictado. La dirección se derivó de investigación de mercado: medios técnicos en español (Platzi, Código Facilito, midu.dev) y de EE. UU. y grupos de medios (Increment, Stripe Press, MIT Technology Review, The Verge, Ars Technica, Vox Media, Condé Nast, Axel Springer).
- Decisiones de diálogo ya tomadas con el usuario: personalidad aprobada («el colega mayor que explica por dentro»: riguroso, honesto sobre límites, colectivo; arquetipo sabio que enseña); naranja con variante AA para texto; tipografía Inter (prosa e interfaz), Source Serif 4 (titulares), JetBrains Mono (metadatos y código).
- Dominio, producto, PRD, lecciones y decisiones: ninguno aplica todavía (sin registros en el proyecto).

## Conectividad

**Conectada.** Todo lo que la tarea asume existe o se crea dentro de su alcance: el paquete `site/` con su layout y su página de prueba, Fontsource disponible en el registro (`@fontsource-variable/inter`, `@fontsource/source-serif-4`, `@fontsource-variable/jetbrains-mono`, todas publicadas hace más de 7 días), y el navegador Firefox operativo para la verificación renderizada. Lo que falta (`DESIGN.md`, `tokens.css`, selector) es el resultado de la tarea.

## Plan técnico

Subsistema: el sistema visual no existe — se crea. Decisión transversal: la personalidad aprobada es el principio que arbitra la guía; los valores se derivan de ella, no al revés. Coherencia de paleta: se descarta el azul `#1E40AF` que proponía el brief como segundo acento, porque la personalidad pide un único acento y casi monocromo; esta decisión se somete a la aprobación del usuario en esta puerta.

Paleta derivada, con contraste comprobado:

| Rol              | Claro              | Oscuro             | Uso                          |
| ---------------- | ------------------ | ------------------ | ---------------------------- |
| `background`     | `#FAF9F7`          | `#171614`          | fondo de la aplicación       |
| `surface`        | `#F1EFEA`          | `#211F1C`          | bloques elevados             |
| `text`           | `#1C1B19` (16.4:1) | `#F2EFE9` (15.8:1) | texto principal              |
| `text-muted`     | `#5F5B54` (6.4:1)  | `#A8A196` (7.1:1)  | metadatos                    |
| `accent`         | `#A3520F` (5.3:1)  | `#FDBA74` (10.7:1) | enlaces y acciones de texto  |
| `accent-graphic` | `#C2410C` (4.9:1)  | `#F7931E` (7.9:1)  | diagramas y motivos gráficos |
| `focus`          | `#A3520F` (5.3:1)  | `#FDBA74` (10.7:1) | foco visible                 |
| `danger`         | `#A3302B` (6.6:1)  | `#F08080` (7.0:1)  | errores                      |

El naranja de marca `#F7931E` sobre claro mide 2.2:1: no se usa sobre fondo claro para nada que transmita significado. Para las barras decorativas del logo puede usarse con `aria-hidden`.

- [x] Escribir `DESIGN.md` en la raíz con la plantilla de `documentar-guia-estilo`: principios (la personalidad aprobada como arbitraje), atmósfera, color con roles y valores por tema, tipografía, espaciado, forma (radios de 0 a 2px), movimiento (mínimo y respetuoso con `prefers-reduced-motion`), anti-patrones (neón, hype de venta, fotos de stock, gradientes decorativos).
  - Aporta: el contrato verificable que `aplicar-guia-estilo` consumirá en las tareas siguientes.
- [x] Materializar los tokens en `site/src/styles/tokens.css`: `:root` con el tema claro, `[data-theme="dark"]` con el oscuro y `@media (prefers-color-scheme: dark)` para `:root:not([data-theme="light"])`, con los mismos nombres de rol en ambos temas.
  - Aporta: una única fuente de valores; los componentes solo referencian `var(--…)`.
- [x] Instalar las fuentes con Fontsource (`@fontsource-variable/inter`, `@fontsource/source-serif-4`, `@fontsource-variable/jetbrains-mono`) e importarlas en `site/src/styles/fonts.css`, declarando las familias en los tokens.
  - Aporta: fuentes servidas desde el propio build, sin CDN.
- [x] Implementar el selector de tema: módulo TypeScript puro `site/src/scripts/theme.ts` (resuelve el tema desde la elección guardada o `prefers-color-scheme`), un script inline mínimo en `Base.astro` que fija `data-theme` antes del primer pintado para evitar parpadeo, y un control en la página de prueba. La elección se guarda en `localStorage` con la clave `theme`.
  - Aporta: el selector persistente exigido por el brief, sin framework de cliente.
  - Contexto: el script inline es la única pieza de JavaScript de la tarea; la cabecera definitiva llega con la tarea 005.
- [x] Aplicar los tokens a `Base.astro` (fondo, texto, familia sans) y a la página de prueba `index.astro`, sin literales de color, tipografía ni espaciado.
  - Aporta: la verificación de «todo valor visual proviene de tokens» sobre las páginas que existen.
- [x] Verificación renderizada con Firefox: ambos temas, persistencia de la elección tras recargar, y emulación de `prefers-color-scheme`, con capturas de pantalla como evidencia.
  - Aporta: el criterio de contraste y de tema confirmado en el render real, no solo en el código.

## Suite de pruebas esperada

- Cada par texto/fondo y foco/fondo declarado en `DESIGN.md` cumple AA en ambos temas: 4.5:1 para texto y 3:1 para componentes de interfaz y foco (O).
- Todo rol documentado en `DESIGN.md` existe en `tokens.css` con el mismo nombre en los dos temas, y no hay roles huérfanos en ninguno de los dos (I).
- Sin elección guardada, el tema sigue `prefers-color-scheme`; con elección guardada, gana la elección (B).
- El build no referencia ninguna URL externa para fuentes ni hojas de estilo (I).

## Desviaciones

- **Naranja unificado en claro:** `--color-accent-graphic` toma el mismo valor que `--color-accent` (`#a3520f`) en lugar de `#C2410C` del plan. Decidido en la evaluación visual con capturas de Firefox: dos naranjas cercanos competían sin significado. Contraste igual de válido (5.3:1 frente a 3:1 exigido).
- **Peso del titular 600, no 650:** la familia estática de Source Serif 4 publica los pesos 200 a 900, pero no el 650 que proponía el primer borrador de `DESIGN.md`. Se usa 600 (semibold) y se importan solo los archivos 400 y 600 para no descargar pesos que la guía no usa. La variante variable existe en el registro y queda como alternativa si la guía necesita pesos intermedios.
- **Script inline con `define:vars`:** la clave de almacenamiento llega desde `THEME_KEY` y no se repite como literal. Sin `try/catch` por decisión de diseño: un bloque vacío ocultaría el error sin ofrecer un comportamiento alternativo; el caso se documenta como limitación en la siguiente viñeta.
- **Limitación conocida del selector:** con `localStorage` bloqueado, la carga no aplica ninguna elección (`Base.astro`: la lectura lanza, el script inline se detiene y el tema sigue `prefers-color-scheme`), y el clic falla al evaluar `localStorage` antes de llamar a `saveTheme`: el tema no cambia y la etiqueta tampoco. Si solo falla la escritura (por ejemplo, por cuota), `saveTheme` fija `data-theme` antes de `setItem`: el tema cambia en la sesión, la excepción interrumpe el controlador antes de `render()` y la etiqueta queda desfasada. La elección no se guarda, así que al recargar vuelve a la última elección guardada, o a la preferencia del sistema si no había ninguna. Se acepta en esta tarea; el selector definitivo llega con la cabecera (tarea 005).
- **Pruebas de tokens eliminadas:** por decisión del usuario se retiró `site/src/styles/tokens.test.ts` (contraste AA, coherencia entre `DESIGN.md` y `tokens.css`, bloque oscuro idéntico, ausencia de literales y de URLs externas). La suite esperada de la sección anterior deja de estar cubierta por pruebas automatizadas: el contraste AA y la coherencia de la guía quedan verificados solo por la evaluación manual de la tarea. Los valores de `DESIGN.md` y `tokens.css` coincidieron al revisarlos a mano en la tercera ronda.
- **Componentes pendientes en `DESIGN.md`:** botón primario y tarjeta se documentan como decisión aprobada sin implementación, según la plantilla; su materialización llega con las tareas 005 y 006.
- **Prueba de ausencia de URLs externas:** la prueba automatizada escanea las hojas de estilo fuente. La comprobación sobre `dist/` se hizo a mano tras el build y queda como verificación manual.

## Revisión

- Subagente: 2026-12-02 — Aprueba (tras tres rondas de revisión; la última confirma el diff corregido)
- Usuario (ejecución): [fecha] — [Aprueba | Solicita cambios]
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
