import { caseMedia, getCase } from "@/content/cases";
import { story } from "@/content/story";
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
  /** Short name for the mobile chip index. */
  short: string;
  /** Kicker as published: event type (cases.ts) or the live site's kicker (story.ts). */
  kicker: string;
  title: string;
  /** Only labels that exist in the site's own content. No territory is assigned by inference. */
  tags: string[];
  facts: string[];
  /** Where every word comes from. */
  source: string;
  /** Real case page, only where one exists. */
  link?: string;
  /** Layout of the viewer for this project (compositions differ on purpose). */
  layout: "triptych" | "scope" | "pair" | "tower" | "film";
  accent: string;
  /** Small image for the index (a frame already used by the project). */
  thumb: string;
  media: EMedia[];
  note?: string;
};

const hu = getCase("huhtamaki-50")!;
const im = getCase("imperia-scm")!;
const ex = (k: string) => story("es").examples.items.find((x) => x.key === k)!;
const oc = ex("oceans");
const al = ex("alex");
const au = ex("aurum");
const LIVE = "Textos de la web actual (src/content/story.ts)";
const CASE = "Ficha publicada (src/content/cases.ts)";

export const projects: EProject[] = [
  {
    slug: "oceans",
    client: "Oceans Social Club",
    short: "Oceans",
    kicker: oc.kicker.replace("Oceans Social Club · ", ""),
    title: oc.title,
    tags: [],
    facts: oc.what,
    source: LIVE,
    layout: "triptych",
    accent: "#c9a24a",
    thumb: `${H}oceans-reel.jpg`,
    media: [
      { kind: "loop", poster: `${H}oceans-reel.jpg`, src: loop("oceans-reel"), ratio: "9/16", alt: oc.alts[0] },
      { kind: "still", src: `${H}oceans-shelf.jpg`, ratio: "4/5", alt: oc.alts[1] },
      { kind: "still", src: `${H}oceans-detail.jpg`, ratio: "4/5", alt: oc.alts[2] },
    ],
    note: "Alcance del trabajo (lista de arriba) pendiente de confirmar · sin ficha publicada",
  },
  {
    slug: "huhtamaki-50",
    client: "Huhtamaki",
    short: "Huhtamaki",
    kicker: hu.kind.es,
    title: hu.title.es,
    tags: [hu.kind.es],
    facts: ["Película del evento", "El día entero en minuto y medio"],
    source: CASE,
    link: "/trabajo/huhtamaki-50",
    layout: "scope",
    accent: "#4a78d0",
    thumb: st("huhtamaki-50", 1),
    media: [
      { kind: "loop", poster: st("huhtamaki-50", 1), src: caseMedia("huhtamaki-50").preview, ratio: "2.39/1", alt: "Huhtamaki, 50 aniversario" },
      { kind: "still", src: st("huhtamaki-50", 9), ratio: "16/9", alt: "Huhtamaki, concierto en el escenario" },
      { kind: "still", src: st("huhtamaki-50", 5), ratio: "16/9", alt: "Huhtamaki, foto de grupo" },
    ],
  },
  {
    slug: "alex-navarro",
    client: "Alex Navarro",
    short: "Alex",
    kicker: "This is my story",
    title: al.title,
    tags: [],
    facts: al.what,
    source: LIVE,
    layout: "pair",
    accent: "#b6a6ea",
    thumb: `${H}alex-2.jpg`,
    media: [
      { kind: "still", src: `${H}alex-2.jpg`, ratio: "9/16", alt: al.alts[2] },
      { kind: "loop", poster: `${H}alex-loop.jpg`, src: loop("alex-loop"), ratio: "9/16", alt: al.alts[0] },
    ],
    note: "Sin ficha publicada",
  },
  {
    slug: "aurum",
    client: "Aurum Capital Properties",
    short: "Aurum",
    kicker: "Inmobiliaria",
    title: au.title,
    tags: [],
    facts: au.what,
    source: LIVE,
    layout: "tower",
    accent: "#cf6f43",
    thumb: `${H}aurum-loop.jpg`,
    media: [
      { kind: "loop", poster: `${H}aurum-loop.jpg`, src: loop("aurum-loop"), ratio: "9/16", alt: au.alts[0] },
      { kind: "still", src: `${H}aurum-2.jpg`, ratio: "9/16", alt: au.alts[2] },
    ],
    note: "Sin ficha publicada",
  },
  {
    slug: "imperia-scm",
    client: "Imperia SCM",
    short: "Imperia",
    kicker: im.kind.es,
    title: im.title.es,
    tags: [im.kind.es],
    facts: ["Película del evento", "Ponencias, photocall, networking y cierre", `Con ${im.with}`],
    source: CASE,
    link: "/trabajo/imperia-scm",
    layout: "film",
    accent: "#3cc3d4",
    thumb: st("imperia-scm", 6),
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

/** PROVISIONAL until the final showreel exists: every label below says so. Swap `mp4`/`poster` and set `provisional: false`. */
export const showreel = {
  provisional: true,
  kicker: "Showreel · montaje provisional",
  title: "Showreel",
  text: "Montaje de prueba con fragmentos de trabajos reales, mientras preparamos el showreel definitivo.",
  cta: "Ver montaje provisional",
  badge: "Provisional · no es el showreel oficial",
  poster: "/media/lab/reel-general-e.jpg",
  mp4: "/media/lab/reel-general.mp4",
};

export const behind = {
  image: `${H}method-camera.jpg`,
  credit: "Imperia SCM · fotograma de la película",
  title: "Hay más detrás de cámara.",
  text: "No todo nuestro trabajo está publicado aquí. Si buscas referencias de un sector, formato o tipo de producción concreto, podemos prepararte una selección privada de proyectos relevantes.",
  cta: "Solicitar portfolio privado",
};

/* ---------- Estudio (E) ----------
 * Structure proposed by ChatGPT. At the user's request the four method images, the portrait and the three
 * crew images are the REFERENCE images from ChatGPT's mockup (generated, cropped from it, low resolution).
 * Each is labelled on the page as a reference and must be replaced:
 *  - `estudio.steps[*].ref`   → real photos of each phase (or remove the image).
 *  - `estudio.founder.ref`    → a real photo of Javier Renovell. The reference is NOT him.
 *  - `estudio.team.refs`      → real making-of photos.
 * The hero uses a real frame (Imperia SCM film). Step texts are the live site's method; «Entregar» is proposed copy.
 */
const R = "/media/lab/ref/";
export const estudio = {
  hero: {
    title: "Estudio",
    text: "24SHOOTS es un estudio creativo de contenido y comunicación visual para marcas. Trabajamos desde la idea hasta la producción de piezas audiovisuales, construyendo imágenes y contenidos con una intención definida.",
    image: st("imperia-scm", 2),
    credit: "Imperia SCM · fotograma de la película",
  },
  refLabel: "Imagen de referencia · generada · sustituir",
  steps: [
    { n: "01", k: "Pensar", d: "Entendemos tu marca, a quién le hablas y qué quieres conseguir. Con eso definimos de qué hablar, en qué formatos y con qué calendario.", ref: `${R}ref-pensar.jpg` },
    { n: "02", k: "Preparar", d: "Cada pieza tiene su guion antes de grabar: qué planos, en qué orden y para qué.", ref: `${R}ref-preparar.jpg` },
    { n: "03", k: "Grabar", d: "Rodamos y fotografiamos con un plan, y salimos con material para semanas, no para un post.", ref: `${R}ref-grabar.jpg` },
    { n: "04", k: "Entregar", d: "Entregamos las piezas en los formatos que vas a usar: la película, sus versiones verticales y la fotografía.", ref: `${R}ref-entregar.jpg`, pending: true },
  ],
  founder: { name: "Javier Renovell", role: "Fundador", ref: `${R}ref-javier.jpg`, refLabel: "Retrato de referencia generado · no es Javier Renovell · sustituir por foto real" },
  team: {
    kicker: "En producción",
    title: "Equipo y rodajes",
    text: "Rodajes, preparación, dirección y producción. Un proceso colaborativo con el talento necesario en cada proyecto.",
    refs: [1, 2, 3].map((i) => `${R}ref-equipo-${i}.jpg`),
  },
};
