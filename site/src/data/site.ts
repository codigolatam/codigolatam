export const site = {
  name: "Código LATAM",
  url: "https://codigolatam.media",
  description:
    "Holding de medios técnicos en español: educación y comunidad para developers de América Latina.",
  mission:
    "Código LATAM es el holding de medios del ecosistema LATAM 2055: educación y comunidad para developers hispanohablantes.",
} as const;

// Acción del proveedor de newsletter. Vacía hasta conectar la herramienta
// (decisión 1 del brief): sin acción, el botón de envío queda deshabilitado.
export const newsletter = {
  action: "",
} as const;

export const ecosystem = {
  name: "LATAM 2055",
  url: "https://www.latam2055.com",
} as const;
