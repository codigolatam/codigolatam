# Capa de descubrimiento: SEO, GEO y analítica

## Estado

[ ] Pendiente | [~] En progreso | [r] En revisión | **[x] Completada** | [!] Bloqueada

## Tipo

desarrollo

## Objetivo

Que el sitio sea encontrable por personas y citable por LLMs: metadatos completos por página, datos estructurados, sitemap y `robots.txt`, más la analítica sin cookies que el brief prefiere.

## Dependencias

- `docs/tasks/006-portada.md` y `docs/tasks/008-pagina-acerca.md` — las páginas que los metadatos cubren.
  - La tarea 008 ya emite `<meta name="author">` en todas las páginas desde `Base.astro`, y la descripción propia de cada página que la declara. Esta tarea no debe duplicarlos: completa el resto de metadatos. La portada y la 404 no declaran descripción propia (ver desviaciones).

## Entrada

- `BRIEF.md` sección 4.3 (descubrimiento en la era de LLMs: contenido estructurado y extraíble, señales E-E-A-T) y 5.2 requisitos 6 (datos estructurados Organization/WebSite/BreadcrumbList, sitemap, canonical, Open Graph, `robots.txt`; `llms.txt` queda fuera, ver desviaciones) y 7 (Cloudflare Web Analytics como primera opción, sin cookies ni costo).
- La integración `@astrojs/sitemap` del stack.

## Resultado esperado

- `astro.config` con `@astrojs/sitemap` y canonical por página.
- Metadatos completos en cada página: título y descripción propios, Open Graph sin `og:image` (el sitio no tiene imagen de marca), autoría.
- Datos estructurados JSON-LD: `Organization` (el holding) y `WebSite` en la portada, `BreadcrumbList` donde aplique.
- `public/robots.txt` publicado.
- Analítica de Cloudflare Web Analytics en modo automático: sin código en el sitio, configurada en el dashboard.

## Criterios de calidad

- `sitemap-index.xml` se genera en el build y cubre todas las páginas.
- Cada página declara canonical, Open Graph (sin imagen) y descripción propia.
- Los JSON-LD validan (datos estructurados coherentes con la autoría real).
- `robots.txt` responde en el sitio publicado.
- La analítica no usa cookies ni pesa en el cliente más que el beacon.

## Procedimiento sugerido

1. Integrar `@astrojs/sitemap` y la base de metadatos por página.
2. Añadir los JSON-LD de Organization/WebSite y BreadcrumbList.
3. Publicar `robots.txt`.
4. Verificar la analítica automática de Cloudflare tras el despliegue.

## Notas

- `llms.txt` queda fuera de alcance por decisión del usuario (2026-12-09): este tipo de sitio no lo requiere.

## Contexto

- Archivos similares:
  - `site/src/layouts/Base.astro`: marco de todas las páginas; ya emite `title`, `description` y `meta author`. Aquí van canonical, Open Graph y el hueco para datos estructurados.
  - `site/src/pages/index.astro` y `site/src/pages/acerca.astro`: páginas que llevan JSON-LD (portada: Organization y WebSite; Acerca: BreadcrumbList).
  - `site/src/data/site.ts`: ya tiene `url` del sitio y el patrón de dato vacío hasta conectar un servicio (`newsletter.action`).
  - `site/astro.config.ts`: ya define `site: site.url`, así que las URL absolutas están disponibles.
- Patrones:
  - Texto visible en español; identificadores, archivos de prueba y nombres de pruebas en inglés (`AGENTS.md`).
  - Lógica pura en `src/data/` con pruebas unitarias; componentes con `experimental_AstroContainer`.
  - Sin literales de color ni espaciado: la capa de descubrimiento no tiene estilos nuevos.
- Dominio: ninguna aplica (el proyecto no tiene documentación de dominio).
- Producto: ninguna aplica (el proyecto no tiene documentación de producto).
- PRD: ninguna aplica (la tarea está en la agrupación General, sin PRD).
- Lecciones: `docs/lessons/pruebas.md` aplica: probar funcionalidad, no texto ni contenido editorial. La lección nace de esta tarea y se cumple en sus pruebas.
- Decisiones: ninguna aplica (no existe `docs/decisions`). Decisiones del brief que afectan la tarea: la 3 (autoría) ya está resuelta en 008; la 4 (marca) sigue abierta y no toca esta tarea.
- Fuentes adicionales:
  - `BRIEF.md` 4.3: contenido estructurado y extraíble; señales E-E-A-T; canales propios.
  - `BRIEF.md` 5.2 requisitos 6 (datos estructurados, sitemap, canonical, Open Graph, robots.txt, llms.txt) y 7 (Cloudflare Web Analytics sin cookies).
  - `BRIEF.md` 5.1: despliegue en Cloudflare; el beacon de analítica usa el dominio de Cloudflare.
- Vacíos:
  - No hay imagen de marca para `og:image`.
  - `@astrojs/sitemap` no está instalado: el brief lo lista en el stack.
  - `site/public/` no existía; esta tarea lo crea para `robots.txt`.

## Conectividad

- Veredicto: parcialmente conectada.
- Justificación: lo que falta es absorbible por la tarea. `@astrojs/sitemap` se instala como dependencia declarada del stack; `public/` se crea. La analítica no requiere código: Cloudflare la inyecta por su cuenta en modo automático. No hay brechas no absorbibles, así que la tarea continúa a la planeación.

## Plan técnico

Aprobado por el usuario el 2026-12-09, con las desviaciones registradas en su sección.

- [x] Instalar `@astrojs/sitemap` y registrarlo en `astro.config.ts`, excluyendo la página 404
  - Aporta: `sitemap-index.xml` se genera en el build y cubre las páginas indexables; la 404 no debe indexarse.
  - Contexto: la integración toma `site` de la configuración; no hace falta repetir el dominio.
- [x] Crear `site/src/data/seo.ts` con funciones puras: URL canónica absoluta, esquemas Organization, WebSite y BreadcrumbList
  - Aporta: la lógica de datos estructurados se prueba sin renderizar páginas.
  - Contexto: Organization describe al holding como entidad; no se nombra persona alguna, según la decisión 3 registrada en 008.
- [x] Extender `Base.astro` con canonical, Open Graph y un hueco para datos estructurados
  - Aporta: cada página declara canonical, `og:type`, `og:title`, `og:description`, `og:url`, `og:site_name` y `og:locale` desde un solo punto.
  - Contexto: `og:title` sigue al título de la página; `og:description` sigue a la descripción propia. `meta author` no se toca.
- [x] Pasar los esquemas a la portada (Organization y WebSite) y a Acerca (BreadcrumbList Inicio › Acerca)
  - Aporta: los buscadores y los modelos de IA leen quién publica el sitio y la estructura de navegación.
  - Contexto: la 404 no lleva JSON-LD.
- [x] Publicar `robots.txt` en `site/public/`, con la línea `Sitemap:`
  - Aporta: los rastreadores encuentran el sitemap; permite el acceso a todos los rastreadores, incluidos los de IA, que es lo que la sección 4.3 del brief busca.
- [x] Analítica: sin componente en el sitio; Cloudflare la inyecta en modo automático desde el dashboard. Se retira el componente y su token en la implementación.
  - Aporta: el sitio no añade ningún script propio de analítica.
  - Contexto: la documentación de Cloudflare indica que la inyección automática requiere tráfico proxiado; la verificación en producción queda pendiente.

## Suite de pruebas esperada

- CU-1 (los buscadores indexan cada página con su dirección canónica):
  - Las URL canónicas son absolutas y usan el dominio del sitio, para la portada y para una página interior (O).
  - La página emite `<link rel="canonical">` con la URL de la propia página (O).
  - Cada página emite las etiquetas Open Graph completas: tipo, título, descripción, URL, nombre del sitio y idioma (O).
  - La 404 no emite datos estructurados (B).
- CU-2 (los modelos de IA citan al grupo con datos estructurados):
  - El esquema Organization describe al grupo y no incluye persona como autor (O).
  - El esquema WebSite lleva el nombre del sitio y el idioma español (O).
  - BreadcrumbList numera sus posiciones desde 1 y usa URL absolutas (M).
  - La portada incluye Organization y WebSite como JSON válido en su bloque (I).
  - Acerca incluye BreadcrumbList de dos niveles (I).
- CU-3 (la analítica no añade código propio al sitio):
  - Ninguna página renderiza un script de analítica propio (verificación de build: el HTML no contiene `cloudflareinsights`).
  - «Sin cookies» y la recogida de datos son política de Cloudflare: no son automatizables y se verifican en producción.
- CU-4 (robots.txt responde):
  - `robots.txt` permite el acceso y apunta a `sitemap-index.xml` (O).
- Verificación en el build (no en pruebas automáticas): `dist/sitemap-0.xml` incluye `/acerca/` y no incluye `/404`.

## Desviaciones del plan

Aprobadas por el usuario el 2026-12-09.

- `llms.txt`: fuera de alcance por decisión del usuario, 2026-12-09. El resultado esperado, los criterios y el plan lo daban por hecho; se retiran. `BRIEF.md` 5.2 requisito 6 se actualiza en esta tarea, 2026-12-09, para que el brief y el alcance coincidan.
- Open Graph sin `og:image`: el sitio no tiene imagen de marca. Se entrega título, descripción, tipo, URL, nombre del sitio e idioma. La imagen se añade cuando exista.
- Canonical omitido en la 404: el plan y los criterios piden canonical y Open Graph con URL en cada página («Cada página declara canonical» y «Cada página emite las etiquetas Open Graph completas… URL»). La excepción es deliberada: la 404 responde a cualquier ruta y declarar un canonical la indexaría mal. Se omiten también `og:url` y el JSON-LD, por la misma razón. Se implementa con `canonical={false}`; los criterios se cumplen para todas las demás páginas.
- Locale de Open Graph: `es_LA`, el valor que la lista de Facebook usa para el español de Latinoamérica. `es_419` es un código de región de la ONU y no figura en esa lista.
- Descripción de portada y 404: la portada y la 404 no declaran descripción propia y usan la global de `site.ts`. La portada es la presentación del grupo, cuya descripción es una versión de la misión; la 404 no se indexa. Dar a la portada una descripción propia exige un texto nuevo que apruebe el usuario.
- Descripción de Acerca: decía «developers de América Latina», distinto de la misión aprobada en 008. Se corrige a «developers hispanohablantes» en esta tarea.
- Dominio canónico: `www.codigolatam.media`, por decisión del usuario, 2026-12-09. `site.url` pasa a esa URL y alimenta el canonical, el sitemap, los datos estructurados y `robots.txt`. El brief no fijaba el canónico. Que `codigolatam.media` redirija a `www` es configuración de Cloudflare, fuera del repositorio.
- `robots.txt` es un archivo estático: su línea `Sitemap:` repite el dominio de `site.ts`. Si el dominio cambia, hay que actualizarla a mano.
- Analítica automática de Cloudflare: el sitio no lleva componente ni token. Cloudflare dice que la inyección automática requiere tráfico proxiado por su red y que las métricas de la RUM no cubren subrequests de Workers. Por eso queda pendiente verificar en producción que las visitas se registran; si no, la solución es el fragmento manual, que el dashboard de este sitio no ofrece.

## Revisión

- Subagente (cinco revisiones, 2026-12-09): las cuatro primeras pidieron cambios menores, corregidos en cada ronda; la quinta aprueba sin hallazgos importantes. Sus observaciones de registro están corregidas.
- Usuario (ejecución): 2026-12-09 — Aprueba
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
