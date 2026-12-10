# Guía de estilo — Código LATAM

Esta guía es el contrato visual del sitio. Dos mitades la sostienen: la visual, donde todo valor del código referencia los tokens declarados aquí, y la de comportamiento, donde cada interacción cumple las garantías del contrato de experiencia. Añade lo que los valores no dicen: los principios que arbitran las decisiones nuevas y la razón de cada regla.

## Principios

Personalidad aprobada: el colega mayor que explica por dentro: riguroso, honesto sobre límites, colectivo. Arbitra toda decisión nueva.

1. **Explica antes que vende.** Ningún elemento decorativo compite con el texto. Consecuencia: el acento aparece solo en enlaces, acciones, foco y avisos.
2. **Autoridad sin frialdad.** Los titulares usan serif editorial y la prosa usa sans neutra. Consecuencia: `h1` en `--font-serif`; el cuerpo en `--font-sans`.
3. **Un solo acento.** El naranja pertenece a la familia de LATAM 2055 y es el único color de marca. Consecuencia: no hay segundo color de marca; un color nuevo entra por esta guía, nunca por un componente.
4. **Sin hype.** No hay urgencia visual ni movimiento de llamada. Consecuencia: el movimiento se limita a transiciones de estado breves.

## Atmósfera

Serena y editorial: el texto ocupa el primer plano y la interfaz se retira. Densidad media-baja: una columna de lectura, sin tarjetas por defecto. Consecuencia verificable: un bloque de contenido muestra como máximo un elemento destacado (tarjeta o acción primaria).

## Color

Dos temas con los mismos roles. Formato de cada línea: valor en claro / valor en oscuro.

- `--color-background` `#faf9f7` / `#171614` — fondo de la aplicación
- `--color-surface` `#f1efea` / `#211f1c` — tarjetas, bloques de código y secciones elevadas
- `--color-text` `#1c1b19` / `#f2efe9` — texto principal
- `--color-text-muted` `#5f5b54` / `#a8a196` — metadatos y texto secundario
- `--color-accent` `#a3520f` / `#fdba74` — enlaces y acciones de texto
- `--color-accent-graphic` `#a3520f` / `#f7931e` — diagramas y motivos gráficos no textuales
- `--color-on-accent` `#faf9f7` / `#171614` — texto sobre el acento en botones primarios
- `--color-focus` `#a3520f` / `#fdba74` — anillo de foco visible
- `--color-border` `#dedad2` / `#3a3631` — bordes y separadores
- `--color-danger` `#a3302b` / `#f08080` — errores y estados destructivos

Reglas de combinación:

- El borde (`--color-border`) es decorativo: no cumple 3:1 y ningún elemento interactivo puede depender solo de él para verse. Razón: su función es separar, y el control se identifica por su texto y su foco.
- Texto y metadatos sobre fondo y superficie cumplen 4.5:1 en ambos temas. Razón: la lectura larga no se degrada en ninguna de las dos superficies.
- El acento de texto cumple 4.5:1 sobre fondo y superficie. El naranja de marca `#f7931e` sobre claro mide 2.2:1: no se usa sobre claro para nada que transmita significado. Razón: un enlace ilegible se confunde con texto y pierde su señal de interactividad.
- En claro, el acento de texto y el gráfico son el mismo tono. Razón: un único naranja evita que dos tonos cercanos compitan sin significado.
- Los errores usan `--color-danger`, nunca el acento. Razón: un error en color de acción se leería como enlace.

## Tipografía

| Rol            | Familia                         | Tamaño          | Peso | Altura de línea |
| -------------- | ------------------------------- | --------------- | ---- | --------------- |
| Título         | `--font-serif` (Source Serif 4) | 40px (2.5rem)   | 600  | 1.12            |
| Subtítulo      | `--font-serif` (Source Serif 4) | 24px (1.5rem)   | 600  | 1.12            |
| Cuerpo         | `--font-sans` (Inter)           | 16px (1rem)     | 400  | 1.6             |
| Datos y código | `--font-mono` (JetBrains Mono)  | 14px (0.875rem) | 400  | 1.65            |

Jerarquía de la portada: el titular es el único elemento en serif de gran tamaño. La misión y el resto del texto usan el cuerpo de `--font-sans`, y los medios del portafolio usan el peso de título sobre el tamaño de cuerpo. Razón: los tamaños de subtítulo son los de los títulos de sección; si la misión o los nombres de medio los igualan, el lector no sabe qué es lo principal.

Los valores de esta tabla son tokens de `tokens.css`: tamaños `--font-size-*`, pesos `--font-weight-*`, alturas `--line-height-*` y tracking `--letter-spacing-title`. El peso de la fila de datos es el de cuerpo (`--font-weight-body`). Reglas: el tracking negativo solo aplica a títulos. La medida de línea del cuerpo no supera 68ch. Razón: una columna de lectura de esa medida mantiene el seguimiento de línea sin fatiga.

## Espaciado y forma

- Unidad base: 4px. Espaciados disponibles: `--space-1` (4px), `--space-2` (8px), `--space-3` (12px), `--space-4` (16px), `--space-6` (24px), `--space-8` (32px), `--space-12` (48px). Razón: una sola unidad elimina los ajustes de ojo entre elementos.
- Ritmo de página: cada sección de `main` separa de lo anterior con `--space-12`; el título de sección queda a `--space-4` de su contenido. Razón: la separación entre secciones debe ser mayor que la separación dentro de una sección, o el lector no ve dónde termina cada una.
- Medida de columna de lectura: `--measure` (68ch). Razón: una línea de más de 68 caracteres pierde el seguimiento al volver al inicio.
- Regla de acento: filete de `--accent-rule-width` (2px) por `--accent-rule-length` (48px) en `--color-accent-graphic`, encima del titular. Es el único motivo gráfico de la portada y no lleva texto. Razón: un trazo corto de color de marca marca el inicio sin competir con el texto.
- Índice numerado: los medios del portafolio llevan número de dos cifras en `--font-mono`, con `--color-text-muted`, en una columna de `--space-12`, separados por un filete de `--color-border`. El nombre del medio es un enlace en `--font-weight-title` al tamaño de cuerpo. Razón: el número ordena sin tarjetas, y el enlace es el elemento principal sin competir con los títulos de sección.
- Últimos artículos: un bloque por medio con su nombre como enlace a su dominio, en `--color-text` con subrayado (el color lo distingue del enlace de artículo en `--color-accent`) y en `--font-size-body` y `--font-weight-title`, y debajo sus artículos, cada uno con su enlace y su fecha en `--font-mono` y `--color-text-muted`. Los medios sin artículos no aparecen. Razón: el nombre del medio ancla el bloque con el mismo peso que el portafolio, y la fecha en mono ordena la lista como el índice de medios.
- Bloque de autoría: la sección «Quién está detrás» de Acerca tiene su título en `h2`. Los medios lanzados se listan como enlaces en `--font-weight-title`, sin viñetas y con altura mínima `--target-min`. Razón: el lector ve quién firma el sitio y, al final, a dónde ir para leer cada artículo completo.
- Grosor de borde: `--border-width` (1px). Radio único: `--radius` (2px). Razón: las esquinas casi rectas son la forma de un documento, no de una aplicación.
- Sin sombras. Razón: la elevación se expresa con `--color-surface` y bordes, lo que mantiene el contraste en ambos temas.

## Componentes

- **Enlace:** color `--color-accent`, subrayado de 1px con 3px de separación. Estados: reposo y foco (anillo de `--color-focus`). Razón: el subrayado conserva la señal de enlace aunque el color se confunda con el texto para algún lector.
- **Selector de tema:** vive en la cabecera de todas las páginas, a la derecha de la marca. Botón de texto con borde `--color-border`, texto `--color-accent`, radio `--radius` y altura mínima `--target-min` (44px, el objetivo táctil del brief). Alterna entre claro y oscuro y guarda la elección. Estados: reposo y foco. Razón: el lector decide el tema y la elección sobrevive a la visita.
- **Botón primario:** fondo `--color-accent`, texto `--color-on-accent`, radio `--radius`, altura mínima `--target-min`. Uno por bloque. Razón: la acción principal del bloque debe distinguirse sin tarjetas.
- **Tarjeta:** fondo `--color-surface`, borde `--color-border`, sin sombra (pendiente de implementación).

## Estados

- **Foco:** anillo de `--focus-width` en `--color-focus` con `--focus-offset` de separación, en todo elemento interactivo.
- **Deshabilitado:** el formulario del newsletter sin proveedor deshabilita su grupo completo: el botón y el campo usan `--color-surface` y `--color-text-muted`, y el texto de la etiqueta se atenúa. Razón: el visitante no puede enviar un formulario que no funciona y ve por qué.
- **Error:** el correo no válido muestra un texto explícito en `--color-danger`, además del borde. El campo no referencia ese texto en ningún momento: el aviso al lector de pantalla lo da la validación nativa del navegador. El texto aparece al fallar, sin asociación programática al campo. Razón: el error no depende del color para entenderse, y un texto oculto no debe describir el campo cuando el visitante no ha fallado.
- **Vacío:** la zona de artículos y el portafolio muestran un texto explicativo en `--color-text-muted`, sin ilustración.
- **Campo de texto:** el borde usa `--color-text-muted`, que cumple 3:1 sobre fondo y superficie en ambos temas, para que el campo se reconozca como control sin depender de `--color-border`. El error cambia el borde a `--color-danger` y muestra su texto. Razón: el borde decorativo no identifica un control.
- **Carga:** pendiente de implementación.

## Layout

Estructura de página, de arriba abajo: enlace «Saltar al contenido» (oculto hasta recibir foco), cabecera con la marca y la navegación a Acerca, columna central de lectura de 68ch como máximo, y pie con el directorio de medios lanzados. Razón: el enrutamiento a los medios vive en el pie y la portada, donde el visitante lo busca al terminar de leer; la columna de 68ch mantiene la medida de lectura en cualquier página. Los medios no lanzados no aparecen hasta su lanzamiento.

## Movimiento

Sin animación. Solo se admiten transiciones de estado de 150 ms o menos. Con `prefers-reduced-motion: reduce` la hoja global anula la duración de transiciones y animaciones. Razón: el movimiento sin función compite con la lectura y distrae del contenido.

## Contrato de experiencia

- **Contraste AA:** texto a 4.5:1 y componentes y foco a 3:1, en ambos temas. Se comprueba con pruebas automatizadas sobre `tokens.css`.
- **Tema persistente:** sin elección guardada, el tema sigue `prefers-color-scheme`. Con elección guardada, gana la elección y persiste entre visitas. Se comprueba en el navegador tras recargar.
- **Sin parpadeo de tema:** la elección guardada se aplica antes del primer pintado. Se comprueba con captura de carga.
- **Objetivo táctil:** enlaces de navegación y controles miden al menos `--target-min` (44px) de alto.
- **Foco visible:** todo elemento interactivo muestra el anillo de foco al recibir el teclado.
- **Sin CDN:** las fuentes se sirven desde el build. Se comprueba buscando URLs externas en las hojas de estilo.

## Orientación para decisiones nuevas

Para un componente o pantalla nueva: elige el rol de color por función (texto, muted, acento para acciones y enlaces, acento gráfico para diagramas, peligro para errores), usa solo tokens de esta guía y declara en la razón qué protege la decisión. Si hay duda estética, arbitra el principio «explica antes que vende»: gana lo que favorece la lectura.

## Anti-patrones

Prohibido:

- Valores literales de color, tamaño o espaciado fuera de `tokens.css`.
- Un segundo color de marca, aunque sea de apoyo.
- Naranja de marca como texto sobre fondo claro.
- Gradientes decorativos, neón y colores de urgencia.
- Fotos de stock como ilustración.
- Sombras y elevaciones decorativas.
- Animaciones de llamada a la acción o de entrada de página.
- Titulares en mayúsculas sostenidas para llamar la atención.
