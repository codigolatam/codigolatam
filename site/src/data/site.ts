export const site = {
  name: "Código LATAM",
  url: "https://www.codigolatam.media",
  description:
    "Grupo de medios técnicos en español: educación y comunidad para developers hispanohablantes.",
  mission:
    "Código LATAM es un grupo de medios técnicos en español: educación y comunidad para developers hispanohablantes.",
} as const;

// Newsletter provider endpoint. Empty until the tool is connected (brief
// decision 1): without it, the subscribe form stays disabled.
export const newsletter = {
  action: "",
} as const;
