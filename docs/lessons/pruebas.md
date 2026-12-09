# Pruebas

## Lecciones

- **Probar funcionalidad, no texto ni contenido editorial.** Una prueba que fija redacción, títulos, descripciones o valores literales de contenido falla con cada cambio editorial y no protege ningún comportamiento. Probar en cambio qué se renderiza ante qué estímulo, que los datos estructurados están bien formados y que las piezas están conectadas.
  Por qué: esperado, pruebas de funcionalidad; obtenido, pruebas que fijaban texto (orden de secciones, redacción de la misión) en 008 y valores literales (locale, nombres en datos estructurados) en 009. El usuario las retiró.
  Disparadores: *.test.ts, toContain, expect(, it(, prueba, test
  Origen: 20261209T161151, 20261209T161152
