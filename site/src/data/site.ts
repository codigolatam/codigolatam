export const site = {
  name: "Código LATAM",
  url: "https://codigolatam.media",
  description:
    "Grupo de medios técnicos en español: educación y comunidad para developers hispanohablantes.",
  mission:
    "Código LATAM es un grupo de medios técnicos en español: educación y comunidad para developers hispanohablantes.",
} as const;

// Cloudflare Web Analytics token (brief decision 7). Empty until it is copied
// from the Cloudflare dashboard: without it, the analytics beacon is not rendered.
export const analytics = {
  token: "",
} as const;

// Newsletter provider endpoint. Empty until the tool is connected (brief
// decision 1): without it, the subscribe form stays disabled.
export const newsletter = {
  action: "",
} as const;
