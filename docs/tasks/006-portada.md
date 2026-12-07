# Portada

## Estado

[~] En progreso

## Tipo

desarrollo

## Objetivo

La página que cumple el rol del sitio: explica qué es Código LATAM, presenta el portafolio de medios, captura suscriptores del newsletter y muestra los últimos artículos de los medios.

## Dependencias

- `docs/tasks/005-layout-base-y-404.md` — el marco de página.

## Entrada

- `BRIEF.md` sección 2.3 (contenido de la portada), 3 (los cinco proyectos del portafolio con enfoque y audiencia), 4.1 (voz institucional), 4.2 (el viaje del lector entre medios) y 5.3 (formulario desacoplado del proveedor).
- El módulo de datos del directorio de medios de la tarea del layout.

## Resultado esperado

- `index` con: propuesta de valor del holding, el portafolio (nombre, enfoque, audiencia y enlace de cada medio), el formulario de captura del newsletter y la zona de últimos artículos.
- El formulario desacoplado del proveedor: el `action` vive en configuración, cambiar de servicio no toca la página (la herramienta es la decisión 1 del brief, pendiente; el formulario funciona cuando se conecte).
- La zona de artículos lista para recibir la agregación RSS (o renderizada si esa tarea va primero).

## Criterios de calidad

- Un visitante entiende qué es Código LATAM y a qué medio ir en una lectura de la portada.
- Cada medio del portafolio enlaza a su dominio.
- El formulario valida el correo y no depende del proveedor en su estructura.
- Textos en la voz institucional del brief, sin adjetivos que vendan.

## Procedimiento sugerido

1. Redactar el contenido de la portada con la voz institucional (misión, propuesta de valor, portafolio).
2. Construir las secciones consumiendo el módulo de datos de medios.
3. Implementar el formulario con el `action` en configuración.
4. Dejar la zona de artículos preparada para la agregación RSS.

## Notas

- El orden de los medios en el portafolio sigue el viaje del lector del brief (laescalera.dev como ancla, después frontend, después backend).
- Lo que el sitio puede afirmar sobre los medios aún no lanzados es la decisión 5 del brief; el texto los presenta sin prometer lo que no existe.

## Contexto

- Archivos similares: `site/src/pages/index.astro` (página de prueba con texto, enlace a la 404 y selector de tema; la portada la reemplaza y el selector se conserva), `site/src/components/SiteFooter.astro` (ya lista los medios lanzados desde `directory()`; modelo para el portafolio) y `site/src/data/media.ts` (nombre, enfoque, audiencia, URL y `launched` de cada medio).
- Patrones: texto visible en español y código en inglés (`AGENTS.md`); solo tokens de `DESIGN.md`; columna de lectura de `--measure`; sin tarjetas por defecto y como máximo un elemento destacado por bloque (`DESIGN.md`, Atmósfera); sin JavaScript nuevo; pruebas de componentes con `experimental_AstroContainer` (`site/src/components/site-chrome.test.ts`).
- Dominio: ninguno aplica (el proyecto no tiene directorio de dominio).
- Producto: ninguno aplica (el proyecto no tiene directorio de producto).
- PRD: ninguno aplica (la tarea está en «General», sin épica ni PRD).
- Lecciones: ninguna aplica (el proyecto no tiene directorio de lecciones).
- Decisiones: ninguna registrada en el repositorio. Rigen el cambio dos decisiones de la tarea 005: medios no lanzados ocultos y enrutamiento a los medios en el pie.
- Brief: §2.3 (contenido de la portada), §3 (portafolio), §4.1 (voz institucional), §5.3 (formulario desacoplado del proveedor). Decisión 1 del brief (herramienta de newsletter) sin resolver.

## Conectividad

**Parcialmente conectada, con brechas absorbibles.** Existen el marco de página, el directorio de medios (`directory()`), los tokens y las pruebas de componentes. Faltan dos piezas que la propia tarea puede crear dentro de su alcance:

- La acción del formulario de newsletter: la herramienta es la decisión 1 del brief, sin resolver. Se declara en configuración y el formulario queda preparado hasta que se conecte.
- Los últimos artículos: la agregación RSS es la tarea 007, posterior. La zona se crea con su estado vacío.

Ninguna brecha bloquea la planeación.

## Revisión

- Subagente: [fecha] — [Aprueba | Solicita cambios]
- Usuario (ejecución): [fecha] — [Aprueba | Solicita cambios]
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
