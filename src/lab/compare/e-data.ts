import { caseMedia, getCase } from "@/content/cases";
import { LAB } from "./data";

/**
 * Alternative E · Trabajo (ChatGPT's structure as an evolution of C, built with real material only).
 *
 * REPLACEMENT LIST — change paths here, nothing else:
 *  - `opening.image`        real frame (Gala de l'Esport de Manises). Swap for another real frame if preferred.
 *  - `showreel`             sample montage of real fragments → replace `mp4`/`poster` with the final showreel.
 *  - `behind.image`         real frame (Imperia SCM film, camera on set).
 *  - `projects[*].media`    each item: { kind: "loop" | "still" | "pending", src, ratio }. "pending" renders MATERIAL PENDIENTE.
 * Facts are copied from the live site's content (src/content, src/lab/compare/data.ts); nothing is inferred.
 * Accent colours are sampled from each project's own footage.
 */

export const eHref = `${LAB}/e/trabajo`;
const H = "/media/home/";
const st = (slug: string, n: number) => `/media/${slug}/stills/${String(n).padStart(2, "0")}.jpg`;
const loop = (n: string) => ({ webm: `${H}${n}.webm`, mp4: `${H}${n}.mp4` });

export type EMedia =
  | { kind: "loop"; poster: string; src: { webm: string; mp4: string }; ratio: string; alt: string }
  | { kind: "still"; src: string; ratio: string; alt: string }
  | { kind: "pending"; what: string; ratio: string };

export type EProject = {
  slug: string;
  client: string;
  title: string;
  /** Only confirmed labels. */
  tags: string[];
  facts: string[];
  /** Real case page, only where one exists. */
  link?: string;
  /** Layout of the viewer for this project (compositions differ on purpose). */
  layout: "triptych" | "scope" | "pair" | "tower" | "film";
  accent: string;
  media: EMedia[];
  note?: string;
};

const hu = getCase("huhtamaki-50")!;
const im = getCase("imperia-scm")!;

export const projects: EProject[] = [
  {
    slug: "oceans",
    client: "Oceans Social Club",
    title: "Del pre-opening a la vida del local",
    tags: ["Brand Content"],
    facts: ["Contenido para redes · Valencia", "Reels del interior", "Fotografía de espacio y detalle"],
    layout: "triptych",
    accent: "#c9a24a",
    media: [
      { kind: "loop", poster: `${H}oceans-reel.jpg`, src: loop("oceans-reel"), ratio: "9/16", alt: "Oceans Social Club, reel del interior" },
      { kind: "still", src: `${H}oceans-shelf.jpg`, ratio: "4/5", alt: "Oceans Social Club, estantería con objetos" },
      { kind: "still", src: `${H}oceans-detail.jpg`, ratio: "4/5", alt: "Oceans Social Club, detalle de tapizado" },
    ],
    note: "Papel de 24SHOOTS (estrategia y contenido mensual) pendiente de confirmar · sin ficha publicada",
  },
  {
    slug: "huhtamaki-50",
    client: "Huhtamaki",
    title: hu.title.es,
    tags: ["Eventos corporativos"],
    facts: [hu.when?.es ?? "", "El aniversario, en sus propias instalaciones", "Película del evento · minuto y medio"].filter(Boolean),
    link: "/trabajo/huhtamaki-50",
    layout: "scope",
    accent: "#4a78d0",
    media: [
      { kind: "loop", poster: st("huhtamaki-50", 1), src: caseMedia("huhtamaki-50").preview, ratio: "2.39/1", alt: "Huhtamaki, 50 aniversario" },
      { kind: "still", src: st("huhtamaki-50", 9), ratio: "16/9", alt: "Huhtamaki, concierto en el escenario" },
      { kind: "still", src: st("huhtamaki-50", 5), ratio: "16/9", alt: "Huhtamaki, foto de grupo" },
    ],
  },
  {
    slug: "alex-navarro",
    client: "Alex Navarro",
    title: "This is my story",
    tags: ["Brand Content"],
    facts: ["Documental corto · marca personal", "Pieza documental (3:15)", "Entrevista y rodaje en campo y gimnasio"],
    layout: "pair",
    accent: "#b6a6ea",
    media: [
      { kind: "still", src: `${H}alex-2.jpg`, ratio: "9/16", alt: "Alex Navarro, golpe en el búnker" },
      { kind: "loop", poster: `${H}alex-loop.jpg`, src: loop("alex-loop"), ratio: "9/16", alt: "Alex Navarro, fragmentos de la pieza" },
    ],
    note: "Sin ficha publicada",
  },
  {
    slug: "aurum",
    client: "Aurum Capital Properties",
    title: "Una casa, antes de visitarla",
    tags: [],
    facts: ["Inmobiliaria · vídeo por propiedad", "Vista aérea con dron", "Recorrido presentado · reels por propiedad"],
    layout: "tower",
    accent: "#cf6f43",
    media: [
      { kind: "loop", poster: `${H}aurum-loop.jpg`, src: loop("aurum-loop"), ratio: "9/16", alt: "Aurum Capital Properties, vista aérea de una propiedad" },
      { kind: "still", src: `${H}aurum-2.jpg`, ratio: "9/16", alt: "Aurum Capital Properties, fachada de la casa" },
    ],
    note: "Territorio (¿Campañas?) pendiente de confirmar · sin ficha publicada",
  },
  {
    slug: "imperia-scm",
    client: "Imperia SCM",
    title: im.title.es,
    tags: ["Eventos corporativos"],
    facts: [im.kind.es, "Ponencias, photocall y networking", `Con ${im.with}`],
    link: "/trabajo/imperia-scm",
    layout: "film",
    accent: "#3cc3d4",
    media: [
      { kind: "loop", poster: st("imperia-scm", 6), src: caseMedia("imperia-scm").preview, ratio: "16/9", alt: "Imperia SCM, The New Era of Supply Chain" },
      { kind: "still", src: st("imperia-scm", 8), ratio: "16/9", alt: "Imperia SCM, pantalla del congreso" },
      { kind: "still", src: st("imperia-scm", 4), ratio: "16/9", alt: "Imperia SCM, ponencia en sala" },
    ],
  },
];

export const opening = {
  title: "Trabajo",
  text: "Una selección de proyectos que refleja nuestra forma de crear, producir y contar historias.",
  image: st("gala-esport-manises", 7),
  credit: "Gala de l'Esport · Manises · fotograma de la película",
};

export const showreel = {
  title: "Showreel",
  text: "Fragmentos de trabajos reales: contenido de marca, campañas y eventos.",
  poster: "/media/lab/reel-general-e.jpg",
  mp4: "/media/lab/reel-general.mp4",
  note: "Montaje de muestra · versión final pendiente",
};

export const behind = {
  image: `${H}method-camera.jpg`,
  credit: "Imperia SCM · fotograma de la película",
  title: "Hay más detrás de cámara.",
  text: "No todo nuestro trabajo está publicado aquí. Si buscas referencias de un sector, formato o tipo de producción concreto, podemos prepararte una selección privada de proyectos relevantes.",
  cta: "Solicitar portfolio privado",
};
