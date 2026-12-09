# Agregación de artículos desde los feeds de los medios

## Estado

[r] En revisión

## Tipo

desarrollo

## Objetivo

Mostrar en la portada los últimos artículos de cada medio, consumidos de sus feeds RSS públicos: la fuente de verdad es cada medio y el sitio agrega sin duplicar contenido.

## Dependencias

- `docs/tasks/006-portada.md` — la zona de artículos donde se renderiza.

## Entrada

- `BRIEF.md` sección 5.2 requisito 5 (agregación vía feeds RSS; la fuente es cada medio).
- La lista de feeds de los medios en el módulo de datos del directorio (los que existen hoy; los medios aún no lanzados se incorporan solo añadiendo su URL).

## Resultado esperado

- Un módulo que en build obtiene y normaliza los últimos artículos por medio desde su feed (título, fecha, enlace).
- La sección de la portada renderiza los feeds que responden y omite con elegancia a los medios cuyo feed aún no existe (sin huecos ni errores).
- El desfase de un medio ausente no rompe el build: un feed caído degrada su bloque, no la página.

## Criterios de calidad

- La portada muestra los últimos artículos de cada medio con feed activo, con su fecha.
- Un feed inaccesible o inexistente no rompe el build ni deja un bloque vacío visible.
- Añadir un medio nuevo a la agregación es añadir su URL de feed y marcarlo como lanzado en la configuración, nada más: el indicador `launched` ya gobierna el portafolio y la agregación.

## Procedimiento sugerido

1. Implementar la obtención y normalización de feeds en build.
2. Renderizar por medio los últimos artículos en la sección de la portada.
3. Verificar la degradación ante un feed ausente y ante uno caído.

## Notas

- La agregación corre en build (sitio estático): la frescura la da la frecuencia de builds, no JavaScript del cliente.

## Contexto

- Archivos similares: `site/src/components/LatestArticles.astro` (el punto de inserción: hoy recibe una lista plana `items` y muestra un estado vacío explícito; la agregación lo cambia a bloques por medio); `site/src/components/Portfolio.astro` (modelo de render por medio desde `directory()`); `site/src/data/media.ts` (nombre, URL, enfoque, audiencia y `launched` de cada medio; solo fronteando.dev está lanzado); `site/src/data/site.ts` (configuración del sitio, con la acción del newsletter como modelo de configuración vacía).
- Patrones: pruebas de componentes con `experimental_AstroContainer` (`latest-articles.test.ts`, `portfolio.test.ts`) y de página (`home-page.test.ts`); pruebas unitarias de datos con Vitest (`media.test.ts`); texto visible en español y código en inglés (`AGENTS.md`); sin JavaScript de cliente (la agregación corre en build, `astro.config.ts` con `output: "static"`); solo tokens de `DESIGN.md`; CI corre `check`, `lint`, `format:check`, `build` y `test` (`.github/workflows/ci.yml`).
- Dominio: ninguno aplica (el proyecto no tiene directorio de dominio).
- Producto: ninguno aplica (el proyecto no tiene directorio de producto).
- PRD: ninguno aplica (la tarea está en «General», sin épica ni PRD).
- Lecciones: ninguna aplica (el proyecto no tiene directorio de lecciones).
- Decisiones: ninguna registrada en el repositorio. Rigen las de la tarea 006: el portafolio muestra solo los medios lanzados y sigue el orden de `media.ts`.
- Brief: §5.2 requisito 5 (agregación desde los feeds de cada medio, sin duplicar contenido), §5.2 requisito 8 (JS mínimo) y §5.2 requisito 9 (CI). El brief ubica el consumo de feeds en §5.1 (integraciones).
- Feeds verificados: `https://fronteando.dev/rss.xml` responde 200 con RSS 2.0 (`title`, `link`, `pubDate`, `description`, enlaces absolutos a `www.fronteando.dev`); la página de inicio lo declara con `<link rel="alternate" type="application/rss+xml">`. `porconsola.dev` y `laescalera.dev` no respondieron en la comprobación (no lanzados; no se consultan en build).

## Conectividad

**Parcialmente conectada, con brechas absorbibles.** Existen el punto de inserción de los artículos, el directorio de medios, las pruebas de componentes y de página, y el build estático. Faltan tres piezas que la propia tarea puede crear dentro de su alcance:

- Las URL de feed: `media.ts` no declara ninguna. Se añade el campo de feed a cada medio; un medio sin feed queda fuera de la agregación.
- La forma de la zona de artículos: la lista plana no agrupa por medio ni lleva fecha. Se cambia el contrato del componente a bloques por medio.
- El lector de RSS: el proyecto no tiene dependencia de análisis XML. La tarea la introduce o escribe un lector acotado al subconjunto de RSS 2.0 que usan los medios.

Ninguna brecha bloquea la planeación.

## Plan técnico

Subsistema: la portada (`index.astro`) es el único consumidor de los artículos. Hoy `LatestArticles` recibe una lista plana vacía; la agregación obtiene en build los últimos artículos de cada medio lanzado y los entrega agrupados por medio. El directorio `media.ts` sigue siendo la fuente única de medios. Decisiones transversales: la obtención corre solo en build, sin JavaScript de cliente; solo se aceptan enlaces `https`; ningún fallo de red o de formato detiene el build; las pruebas no usan red. Valores aprobados: 3 artículos por medio, 5 segundos de tiempo límite por feed. El lector RSS se apoya en `fast-xml-parser` y `fast-xml-validator`, un cambio posterior a la aprobación del plan que se registra en las desviaciones.

- [x] Añadir a cada medio de `media.ts` un campo opcional `feed` con la URL de su RSS; fronteando.dev usa `https://fronteando.dev/rss.xml`.
  - Aporta: añadir un medio a la agregación es añadir su URL, nada más.
  - Contexto: porconsola.dev y laescalera.dev quedan sin `feed` hasta lanzarse; un medio sin `feed` no genera ninguna petición.
- [x] Crear el lector de RSS 2.0 como función pura: recibe el texto XML y devuelve título, enlace y fecha de cada `item`, con decodificación de entidades y de secciones CDATA.
  - Aporta: se prueba sin red; la forma del XML no sale del módulo.
  - Contexto: el análisis lo hacen `fast-xml-parser` y `fast-xml-validator`; el subconjunto de RSS 2.0 que usan los medios es acotado.
- [x] Crear la obtención por medio: descarga con tiempo límite, ordena por fecha descendente, toma los 3 más recientes y descarta los artículos cuyo enlace no sea `https`.
  - Aporta: un feed caído, lento o inválido solo vacía su bloque.
  - Contexto: un error HTTP, un XML inválido o un tiempo agotado devuelven bloque vacío y registran un aviso en el log del build; nunca lanzan.
- [x] Cambiar `LatestArticles` a bloques por medio: nombre del medio con enlace a su dominio y, debajo, sus artículos con enlace y fecha legible en español (`<time>` con su `datetime`).
  - Aporta: cada bloque se identifica con su medio, y la fecha da frescura al visitante.
  - Contexto: omite los bloques sin artículos; si no queda ninguno, conserva el estado vacío explícito actual.
- [x] Conectar `index.astro`: obtener los bloques en el frontmatter para los medios de `directory()` y pasarlos al componente.
  - Aporta: solo se consultan los medios lanzados, una vez por medio y por build.
  - Contexto: la página es el único punto que conoce el directorio; el componente recibe datos ya resueltos.
- [x] Actualizar `latest-articles.test.ts` y `home-page.test.ts` al nuevo contrato; la prueba de página simula `fetch`.
  - Aporta: la suite no depende de la red ni de los feeds reales.
  - Contexto: `home-page.test.ts` renderiza la página completa, y por eso necesita el `fetch` simulado.

## Suite de pruebas esperada

Los casos de uso salen del objetivo y de los criterios de calidad; no hay PRD en el conjunto.

- **CU-1:** el visitante ve los últimos artículos de cada medio con su fecha.
- **CU-2:** el visitante llega al artículo desde la portada.
- **CU-3:** un feed caído, lento o inválido no rompe la página ni deja un bloque vacío visible.
- **CU-4:** añadir un medio a la agregación es solo añadir su URL de feed.

Expectativas:

- Un feed RSS 2.0 válido produce un artículo por cada `item`, con título, enlace y fecha. (CU-1)
- Un feed sin `item` produce una lista vacía. (CU-1, Z)
- Un feed con varios `item` devuelve los más recientes, ordenados de más a menos reciente, hasta el máximo de 3. (CU-1, M)
- Un título con entidades XML (con nombre o numéricas) o en CDATA se devuelve como texto legible; las entidades HTML con nombre (`&eacute;`, `&nbsp;`) se devuelven literales, según la desviación sobre entidades. (CU-1, B)
- Un XML malformado o sin canal se reporta como error controlado al lector, sin lanzar fuera de la obtención. (CU-3, E)
- Un feed que responde con error HTTP o excede el tiempo límite produce bloque vacío y un aviso, y la obtención de los demás medios continúa. (CU-3, E)
- Un artículo con enlace que no sea `https` se descarta, aunque el resto del feed sea válido. (CU-2, B)
- Un medio sin `feed` no genera ninguna petición. (CU-4, Z)
- Sin bloques, el componente muestra el estado vacío explícito. (CU-1, Z)
- Un bloque muestra el nombre del medio con enlace a su dominio y sus artículos con enlace y fecha en español. (CU-1, O)
- Con varios medios, se muestran todos en el orden de `media.ts`. (CU-1, M)
- Un bloque sin artículos no aparece en la portada. (CU-3, B)
- La portada se genera con los bloques de los medios que responden, aunque uno falle en el build. (CU-3, E) Con un solo medio lanzado, la mezcla de un feed que responde y otro que falla se prueba en `articles.test.ts`, no en la página.
- La portada solo consulta los medios de `directory()`. (CU-4, B)
- Un feed mayor de 1 MB se omite, por la cabecera `Content-Length` o al leerlo, sin cargarlo entero. (CU-3, E)
- Un feed declara su codificación en la cabecera XML y se decodifica con ella; uno con una codificación desconocida vacía su bloque. (CU-3, E)
- Una fecha que no existe en el calendario (31 de febrero) descarta su artículo, y un año bisiesto válido (29 de febrero de 2028) se acepta. (CU-1, B)

## Desviaciones del plan

- El lector de RSS usa `fast-xml-parser` y `fast-xml-validator`, en lugar del lector propio con el que se implementó primero. Motivo: el primer intento de no añadir dependencias se apoyó en que el entorno no tenía npm, y npm sí está disponible; el usuario lo indicó y la dependencia es la alternativa recomendada del plan. Decisión: `site/src/data/rss.ts` delega el análisis y la validación en las dos librerías; `fast-xml-validator` se usa porque `XMLValidator` de `fast-xml-parser` está marcado como obsoleto. Las entidades se decodifican con un `entityDecoder` propio de una sola pasada, en lugar de la opción `htmlEntities`, que está marcada como obsoleta. Solo se decodifican las cinco entidades XML y las referencias numéricas: RSS 2.0 es XML, y las entidades HTML con nombre (`&nbsp;`, `&eacute;`) no son válidas en él. En un título que mezcla texto y CDATA se conservan los espacios entre ambos: el parser no recorta sus valores y el lector recorta cada campo. Una fecha sin zona horaria en el feed se lee como GMT, para que el resultado no dependa de la máquina del build. Las dependencias no tienen vulnerabilidades conocidas en producción (`npm audit --omit=dev`).
- Los artículos sin título, sin enlace o sin fecha válida se omiten. No estaba en el plan: sin fecha no se pueden ordenar ni mostrar, y sin enlace no hay artículo que enlazar.
- Las fechas se formatean en UTC para que el build sea reproducible con independencia de la zona horaria de la máquina. No estaba en el plan.
- Se añadió la prueba de que cada medio lanzado tiene su `feed` en `media.test.ts`. No estaba listada en la suite, pero cubre el criterio de añadir un medio solo con su URL.
- Los enlaces de artículo aceptan solo `https`, como se aprobó en la revisión del plan.
- Los límites de 1 MB por feed y la lectura de la codificación desde la cabecera XML no estaban en el plan. Motivo: la revisión independiente encontró que un feed grande se cargaba entero en memoria y que un feed en ISO-8859-1 salía con caracteres rotos; el usuario aprobó ambos cambios. Decisión: el tope se aplica al leer el cuerpo y a la cabecera `Content-Length`; la codificación sale de la declaración XML, con UTF-8 por defecto, y no se considera la cabecera HTTP `charset`.
- Un feed con un `&` sin escapar en un título se rechaza entero como XML mal formado. Es lo que exige XML y el usuario aprobó dejarlo así; la portada no muestra los artículos de ese medio hasta que el feed se corrija.
- Las fechas que no existen en el calendario (31 de febrero) se descartan en lugar de desplazarse al mes siguiente. Decisión aprobada por el usuario. El año de dos cifras de RFC 822 sigue la ventana de RFC 2822: 00–49 es 2000–2049 y 50–99 es 1950–1999.
- Limitación conocida: un feed en UTF-16 con marca de orden de bytes (BOM) no se decodifica; su bloque queda vacío. RSS en UTF-16 es raro y no está en el alcance de la tarea.
- Las abreviaturas de zona fuera de RFC 822 son solo `CET` (+0100) y `CEST` (+0200). `IST` no se traduce porque nombra dos desfases distintos; un artículo con esa zona se descarta. Los enlaces relativos (`/post`) se descartan con los demás enlaces no `https`: un feed debe dar enlaces absolutos.
- La codificación `ISO-8859-1` de la declaración se decodifica como windows-1252, que el estándar WHATWG usa para esa etiqueta; es un superconjunto que solo difiere en los bytes 0x80–0x9F.

## Revisión

- Subagente: 2026-12-09 — Solicita cambios (revisión adversarial de la rama. Atendidos: prototipos en entidades, espacios de CDATA en contenido mixto, fechas sin zona, orden con elementos desordenados, expectativa de entidades HTML y nombre del medio como texto del `h3`. Resueltos tras la decisión del usuario: codificación ISO-8859-1 desde la declaración XML, tope de 1 MB por feed, `&` sin escapar rechazado como XML mal formado y fechas inexistentes descartadas)
- Subagente (segunda revisión, rama tras la primera corrección): 2026-12-09 — Solicita cambios (importantes: títulos numéricos descartados y tipografía del nombre de medio sin tokens; menores: canal vacío, zonas CET/CEST, BOM, clase en español y huecos de prueba). Atendidos en esta ronda: `parseTagValue: false`, canal vacío leído como lista vacía, zonas CET y CEST, tipografía con `--font-size-body` y `--font-weight-title`, clase `medium`, prueba de que el tiempo límite llega a `AbortSignal.timeout`, aviso comprobado por motivo. El BOM no se reprodujo como defecto: sin él, el valor por defecto ya es UTF-8, y la prueba se mantiene como guardia de comportamiento.
- Subagente (tercera revisión, rama tras la segunda corrección): 2026-12-09 — Solicita cambios (importante: la prueba del tope de 1 MB no comprobaba la lectura en flujo; menores: espacios alrededor de `=` en la declaración XML, año de dos cifras sin calendario, criterio de medios que pedía solo la URL, prueba de zona horaria que no protegía en UTC, identificadores en español). Atendidos: prueba de flujo con 100 fragmentos, `encoding\s*=\s*`, año de dos cifras por la ventana RFC 2822, zona horaria fijada en la prueba, identificadores en inglés, criterio y expectativa de la suite reformulados. Sin cambio de código: la fecha se muestra en UTC, decisión documentada, y las entidades HTML con nombre se muestran literales, también documentado.
- Usuario (ejecución): [fecha] — [Aprueba | Solicita cambios]
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
