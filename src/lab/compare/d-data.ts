import { caseMedia, getCase } from "@/content/cases";
import { LAB } from "./data";

/**
 * Alternative D (Trabajo + Estudio) · every image and text block in one place, so each can be swapped.
 *
 * REPLACEMENT LIST — change the path here, nothing else:
 *  - `team[*].src`     IMAGEN TEMPORAL: frames of the event films showing the technical build (MAS Events crew).
 *                      They are NOT photos of the 24SHOOTS team. Replace with real making-of photos.
 *  - `founder.photo`   null = «FOTOGRAFÍA REAL PENDIENTE». Put a real photo path here.
 *  - `reel.general`    Sample montage of real fragments. Replace with the final showreel.
 *  - `reel.slots[*]`   Territory selections; `src: null` = not enough material → hidden in production.
 * Text marked `pending: true` is proposed copy awaiting approval.
 */

export const D_PAGES = ["trabajo", "estudio"] as const;
export type DPage = (typeof D_PAGES)[number];
export const dHref = (p: DPage) => `${LAB}/d/${p}`;

const H = "/media/home/";
const L = "/media/lab/";
const st = (slug: string, n: number) => `/media/${slug}/stills/${String(n).padStart(2, "0")}.jpg`;
const loop = (n: string) => ({ webm: `${H}${n}.webm`, mp4: `${H}${n}.mp4` });

export const opening = {
  title: "Trabajo",
  text: "Una selección de proyectos que refleja nuestra forma de crear, producir y contar historias.",
  image: st("imperia-scm", 7),
  imageNote: "Imperia SCM · fotograma de la película",
};

export type DCase = {
  slug: string;
  client: string;
  title: string;
  /** Only facts that appear on the live site or in the piece itself. */
  facts: string[];
  /** Type of work, only when confirmed. */
  type?: string;
  /** Real case page, only where one exists. */
  link?: string;
  poster: string;
  loop?: { webm: string; mp4: string };
  extra?: string[];
};

const ev = (slug: Parameters<typeof caseMedia>[0]) => {
  const c = getCase(slug)!;
  const m = caseMedia(slug);
  return { c, m };
};
const hu = ev("huhtamaki-50");
const im = ev("imperia-scm");

export const cases: Record<"huhtamaki" | "oceans" | "alex" | "aurum" | "imperia", DCase> = {
  huhtamaki: {
    slug: "huhtamaki-50",
    client: "Huhtamaki",
    title: hu.c.title.es,
    facts: ["El aniversario, en sus propias instalaciones", "Película del evento · minuto y medio"],
    type: hu.c.kind.es,
    link: "/trabajo/huhtamaki-50",
    poster: st("huhtamaki-50", 1),
    loop: hu.m.preview,
  },
  oceans: {
    slug: "oceans",
    client: "Oceans Social Club",
    title: "Del pre-opening a la vida del local",
    facts: ["Reels del interior", "Fotografía de espacio y detalle"],
    poster: `${H}oceans-reel.jpg`,
    loop: loop("oceans-reel"),
    extra: [`${H}oceans-shelf.jpg`, `${H}oceans-detail.jpg`],
  },
  alex: {
    slug: "alex-navarro",
    client: "Alex Navarro",
    title: "This is my story",
    facts: ["Pieza documental de 3:15", "Entrevista y rodaje en campo y gimnasio"],
    poster: `${H}alex-2.jpg`,
  },
  aurum: {
    slug: "aurum",
    client: "Aurum Capital Properties",
    title: "Una casa, antes de visitarla",
    facts: ["Vista aérea con dron", "Recorrido y reels por propiedad"],
    poster: `${H}aurum-loop.jpg`,
    loop: loop("aurum-loop"),
  },
  imperia: {
    slug: "imperia-scm",
    client: "Imperia SCM",
    title: im.c.title.es,
    facts: ["Ponencias, photocall y networking", `Con ${im.c.with}`],
    type: im.c.kind.es,
    link: "/trabajo/imperia-scm",
    poster: st("imperia-scm", 6),
    loop: im.m.preview,
  },
};

export const reel = {
  general: { poster: `${L}reel-general.jpg`, mp4: `${L}reel-general.mp4`, note: "Montaje de muestra con fragmentos reales · versión final pendiente" },
  slots: [
    { k: "brand", name: "Brand Content", src: `${L}reel-brand` as string | null },
    { k: "events", name: "Eventos corporativos", src: `${L}reel-events` as string | null },
    { k: "campaigns", name: "Campañas", src: null as string | null, why: "Un solo proyecto (Aurum) · no basta para una selección" },
  ],
};

export const privatePortfolio = {
  title: "Hay más detrás de cámara.",
  text: "No todo nuestro trabajo está publicado aquí. Si buscas referencias de un sector, formato o tipo de producción concreto, podemos prepararte una selección privada de proyectos relevantes.",
  cta: "Solicitar portfolio privado",
};

/* ---------- Estudio ---------- */

export const studio = {
  text: "24SHOOTS es un estudio creativo de contenido y comunicación visual para marcas. Trabajamos desde la idea hasta la producción de piezas audiovisuales, construyendo imágenes y contenidos con una intención definida.",
  collage: [
    { src: st("gala-esport-manises", 7), alt: "Gala de l'Esport de Manises, público al atardecer", note: "Gala de l'Esport · Manises" },
    { src: `${H}oceans-shelf.jpg`, alt: "Oceans Social Club, detalle del interior", note: "Oceans Social Club" },
    { src: st("premios-isabel-ferrer", 3), alt: "Premios Isabel Ferrer, sala con luz de color", note: "Premios Isabel Ferrer" },
    { src: `${H}physem-1.jpg`, alt: "Physem VLC, sesión de entrenamiento", note: "Physem VLC" },
  ],
};

export const steps = [
  {
    n: "01",
    k: "Pensar",
    d: "Entendemos tu marca, a quién le hablas y qué quieres conseguir. Con eso definimos de qué hablar, en qué formatos y con qué calendario.",
    media: [] as { src: string; alt: string; r: string }[],
    missing: undefined as string | undefined,
  },
  {
    n: "02",
    k: "Preparar",
    d: "Cada pieza tiene su guion antes de grabar: qué planos, en qué orden y para qué.",
    media: [] as { src: string; alt: string; r: string }[],
    /** No real script or shot plan available yet: shown as MATERIAL PENDIENTE, hidden in production. */
    missing: "Guion o plan de rodaje real (escaneado o captura)",
  },
  {
    n: "03",
    k: "Grabar",
    d: "Rodamos y fotografiamos con un plan, y salimos con material para semanas, no para un post.",
    media: [{ src: `${H}method-camera.jpg`, alt: "Cámara en rodaje, Imperia SCM", r: "16/9" }],
  },
  {
    n: "04",
    k: "Entregar",
    d: "Entregamos las piezas en los formatos que vas a usar: la película, sus versiones verticales y la fotografía.",
    pending: true,
    media: [
      { src: st("huhtamaki-50", 9), alt: "Huhtamaki, fotograma de la película", r: "16/9" },
      { src: `${H}oceans-reel.jpg`, alt: "Oceans Social Club, reel vertical", r: "9/16" },
      { src: `${H}oceans-detail.jpg`, alt: "Oceans Social Club, fotografía de detalle", r: "4/5" },
    ],
  },
];

export const founder = { name: "Javier Renovell", role: "Fundador", photo: null as string | null };

export const team = {
  title: "Equipo y rodajes",
  note: "IMAGEN TEMPORAL",
  source: "Provisionales: fotogramas de las películas Premios Innovación Valencia e Imperia SCM (montaje técnico del evento, equipo de MAS Events). No son fotos del equipo de 24SHOOTS. Sustituir por making-of real.",
  images: [
    { src: `${L}temp-rodaje-lift.jpg`, alt: "Montaje de pantallas LED antes de un evento", from: "premios-innovacion-valencia/film.mp4 · 16,5 s" },
    { src: `${L}temp-rodaje-monitor.jpg`, alt: "Cámara con monitor durante una gala", from: "premios-innovacion-valencia/film.mp4 · 68,3 s" },
    { src: `${L}temp-rodaje-venue.jpg`, alt: "Sala iluminada antes de abrir puertas", from: "imperia-scm/film.mp4 · 3,5 s" },
    { src: `${L}temp-rodaje-truss.jpg`, alt: "Estructura e iluminación colgadas", from: "premios-innovacion-valencia/film.mp4 · 9,5 s" },
    { src: `${L}temp-rodaje-screen.jpg`, alt: "Pruebas de pantalla antes del congreso", from: "imperia-scm/film.mp4 · 24,5 s" },
  ],
};
