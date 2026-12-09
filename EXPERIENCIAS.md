# Experiencias

<!-- Registro append-only de las correcciones que el usuario hace al agente
     durante la ejecución de tareas. Cada entrada documenta la brecha entre
     el resultado esperado y el obtenido.

     Las entradas nunca se editan ni se borran. Gestionado por el skill
     destilar-lecciones. -->

- Id: 20261209T161151
  Tarea: docs/tasks/008-pagina-acerca.md
  Esperado: pruebas que verifiquen que la página Acerca funciona: bloque de autoría, enlaces y metadatos
  Obtenido: pruebas que fijaban el orden de las secciones, la redacción de la misión y el espaciado del texto de Acerca
  Corrección: «la prueba de about-page.test.ts es necesaria? no prueba implementación, prueba diseño y contenido, eso no me parece necesario, ya que no es funcionalidad» (retirada en la tarea 008)
  Estado: consolidada

- Id: 20261209T161152
  Tarea: docs/tasks/009-descubrimiento-seo-geo-y-analitica.md
  Esperado: pruebas de funcionalidad de la capa de descubrimiento: canonical, Open Graph, datos estructurados, analítica condicionada a token
  Obtenido: pruebas que fijaban valores literales de contenido: el valor de og:locale, los nombres dentro de los datos estructurados y el título de Acerca
  Corrección: «recuerda no agregar pruebas que requieran texto o contenido, solo funcionalidad»
  Estado: consolidada
