# CI de calidad en PRs

## Estado

[~] En progreso

## Tipo

desarrollo

## Objetivo

Que cada pull request corra la batería de calidad del sitio antes del merge, para que ningún cambio llegue a `main` sin check, lint, formato, build y tests.

## Dependencias

- `docs/tasks/001-andamiaje-del-sitio-con-astro.md` — los scripts que el workflow invoca.

## Entrada

- `BRIEF.md` sección 5.2 requisito 9: CI corre check, lint, format, build y test en cada PR.
- Los scripts del proyecto en `site/` (`check`, `lint`, `format`, `build`, `test`).

## Resultado esperado

- `.github/workflows/ci.yml`: job que en cada PR hacia `main` instala dependencias de `site/` y corre `npm run check`, `npm run lint`, `npm run format` (en modo verificación), `npm run build` y `npm test`, con Node 22 (la versión de `.nvmrc`).

## Criterios de calidad

- El workflow corre en un PR de prueba y pasa en verde.
- El workflow falla si cualquiera de los cinco pasos falla.
- La versión de Node del workflow es la de `.nvmrc`.

## Procedimiento sugerido

1. Crear `.github/workflows/ci.yml` con `working-directory: site`.
2. Abrir un PR de prueba y verificar que el workflow corre y bloquea en caso de fallo.

## Notas

- El despliegue continuo lo da la integración Git de Cloudflare (Workers Builds), no este workflow: CI solo verifica.
- Sin caché de dependencias al inicio; añadirla solo si el tiempo lo pide.

## Contexto

- Archivos similares: ninguno dentro del repo — no existe `.github/workflows/` todavía. El contrato de comandos que el workflow debe invocar está en `site/package.json` (`check`, `lint`, `format:check`, `build`, `test`); `site/package-lock.json` habilita `npm ci`; `site/.prettierignore` excluye artefactos generados y el lockfile del chequeo de formato.
- Patrones: el paquete `site/` es autocontenido y los comandos se ejecutan con `working-directory: site`; `format` escribe y `format:check` es el modo de verificación no destructivo que exige CI. La versión de Node vigente la fija `.nvmrc`: hoy contiene `24` y `site/package.json` declara `node >=24.16.0`; el texto de la tarea y `BRIEF.md` §5.1 todavía mencionan Node 22 por una especificación anterior al commit `5c3ab7c` (`fix: migra a node 24 y regenera el lockfile`).
- Entorno: el repositorio tiene remoto GitHub `codigolatam/codigolatam` y `gh` autenticado. El despliegue continuo lo cubre Cloudflare Workers Builds; este workflow solo verifica PRs. Las notas de la tarea piden empezar sin caché de dependencias.
- Dominio: ninguno aplica — el proyecto no tiene documentación de dominios todavía.
- Producto: ninguno aplica — el proyecto no tiene documentación de producto todavía; el comportamiento exigido lo declara `BRIEF.md` §5.2 requisito 9.
- PRD: ninguno aplica — tarea suelta, sin conjunto con PRD.
- Lecciones: ninguna aplica — no existe `docs/lessons/` en el proyecto.
- Decisiones: ninguna aplica — no existe `docs/decisions/` en el proyecto; la migración a Node 24 quedó registrada en el commit `5c3ab7c`, no como decisión formal.

## Conectividad

**Conectada.** Todo lo que la tarea presupone existe: el paquete `site/` tiene los cinco comandos de calidad y el lockfile necesarios para instalar y verificar en CI, `.nvmrc` fija la versión de Node vigente y el repositorio tiene remoto GitHub con `gh` autenticado para abrir el PR de prueba. La pieza ausente —`.github/workflows/ci.yml`— es precisamente el resultado que la tarea crea dentro de su alcance. La única divergencia detectada es documental, no técnica: la redacción heredada menciona Node 22, pero el código y `.nvmrc` ya fijan Node 24; la implementación debe usar la versión real de `.nvmrc`.

## Plan técnico

Subsistema: no existe `.github/workflows/` — se crea. Todo lo que el workflow invoca ya existe y está probado: los cinco comandos de `site/package.json`, el lockfile para `npm ci` y `.nvmrc` fijando Node 24. Decisión transversal aprobada: la ejecución es una **matriz de trabajos** — un job paralelo por comando — y no un job único secuencial, porque la señal independiente por verificación (un check por comando en el PR) es el valor que el usuario prioriza. La divergencia documental de Node 22 queda resuelta estructuralmente: el workflow lee la versión de `.nvmrc` en vez de hardcodearla.

- [ ] Crear `.github/workflows/ci.yml`: dispara en `pull_request` hacia `main`; un job con `strategy.matrix.comando` sobre `[check, lint, format:check, build, test]` y `fail-fast: false`; pasos por job: checkout → `setup-node` con `node-version-file: .nvmrc` y `cache: npm` con `cache-dependency-path: site/package-lock.json` → `npm ci` → `npm run ${{ matrix.comando }}` con `working-directory: site`
  - Aporta: cada verificación corre en su propio job paralelo con su propio check en el PR; un fallo no cancela ni oculta a los hermanos (`fail-fast: false` — por defecto la matriz cancela los jobs en curso, lo investigado en la documentación oficial)
  - Contexto: la caché de npm de `setup-node` es requisito del modo matriz — sin ella cada job pagaría la instalación completa, exactamente el desperdicio que la nota «sin caché» buscaba evitar en el modo de job único; las actions oficiales se fijan a las mayores vigentes (`checkout@v7`, `setup-node@v7`)
- [ ] Verificación positiva: el propio PR de esta tarea es el PR de prueba — los cinco jobs deben correr y pasar en verde
  - Aporta: el criterio «el workflow corre en un PR de prueba y pasa en verde» verificado en vivo
- [ ] Verificación negativa: commit temporal que introduce un error de lint, push, confirmar que el job `lint` se pone en rojo y los demás siguen corriendo hasta el final, y revertir el commit antes de la revisión
  - Aporta: los criterios «falla si cualquiera de los pasos falla» y la independencia de la señal verificados empíricamente, no asumidos de la documentación

## Suite de pruebas esperada

Caso Zero de ZOMBIE: un workflow de CI no tiene unidades testeables con Vitest — su comportamiento se verifica en la plataforma que lo ejecuta. Las expectativas se verifican empíricamente en el PR:

- El workflow dispara en un PR hacia `main` y corre los cinco comandos como jobs independientes (O).
- La versión de Node de cada runner es la que declara `.nvmrc` — verificable en el log del paso `setup-node` (I).
- Un fallo en un comando marca su job en rojo sin cancelar a los demás (B — verificación negativa).

## Revisión

- Subagente: [fecha] — [Aprueba | Solicita cambios]
- Usuario (ejecución): [fecha] — [Aprueba | Solicita cambios]
- Usuario (cierre): [fecha] — [Aprueba | Solicita cambios]
