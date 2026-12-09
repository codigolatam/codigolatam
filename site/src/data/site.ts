export const site = {
  name: "Código LATAM",
  url: "https://codigolatam.media",
  description:
    "Grupo de medios técnicos en español: educación y comunidad para developers de América Latina.",
  mission:
    "Código LATAM es un grupo de medios técnicos en español: educación y comunidad para developers de América Latina.",
} as const;

// Newsletter provider endpoint. Empty until the tool is connected (brief
// decision 1): without it, the subscribe form stays disabled.
export const newsletter = {
  action: "",
} as const;

export const ecosystem = {
  name: "LATAM 2055",
  url: "https://www.latam2055.com",
} as const;
