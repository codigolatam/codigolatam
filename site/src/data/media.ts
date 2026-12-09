export interface Media {
  name: string;
  url: string;
  // RSS feed read at build time for the latest articles. Without it the
  // medium makes no request and its block stays out of the page.
  feed?: string;
  focus: string;
  audience: string;
  launched: boolean;
}

export const media: readonly Media[] = [
  {
    name: "fronteando.dev",
    url: "https://fronteando.dev",
    feed: "https://fronteando.dev/rss.xml",
    focus: "Frontend: arquitectura, fundamentos y mecanismos internos",
    audience: "Devs frontend intermedios",
    launched: true,
  },
  {
    name: "porconsola.dev",
    url: "https://porconsola.dev",
    focus: "Backend, DevOps, infraestructura y system design",
    audience: "Devs backend y DevOps",
    launched: false,
  },
  {
    name: "laescalera.dev",
    url: "https://laescalera.dev",
    focus: "Carrera: salarios, mercado laboral LATAM y rutas junior a senior",
    audience: "Todos los niveles",
    launched: false,
  },
];

export function directory(source: readonly Media[] = media): Media[] {
  return source.filter((item) => item.launched);
}
