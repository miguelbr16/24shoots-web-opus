import { cases, caseMedia } from "@/content/cases";
import { packs } from "@/content/packs";
import { services } from "@/content/services";
import { site } from "@/lib/site";

/**
 * Shared content for the comparison lab (versions B and C).
 * Every project, client and media path comes from the real site (src/content, public/media).
 * Copy that does not exist on the site yet is marked `pending: true` (PENDIENTE DE APROBACIÓN).
 * Nothing here is used by the live pages.
 */

export const LAB = "/lab/24shoots-comparison";
export const PAGES = [
  ["home", "Home"],
  ["trabajo", "Trabajo"],
  ["servicios", "Servicios"],
  ["estudio", "Estudio"],
  ["contacto", "Contacto"],
] as const;
export type PageKey = (typeof PAGES)[number][0];
export const href = (v: "b" | "c", p: PageKey) => `${LAB}/${v}/${p}`;

export const positioning = "Estudio creativo de contenido y comunicación visual para marcas";

export type TerritoryKey = "brand" | "campaigns" | "events";
const svc = (k: TerritoryKey) => services.find((s) => s.key === k)!;

/** The three commercial territories. `line`, `problem`, `approach`, `deliverables` are the live site's copy. */
export const territories = (["brand", "campaigns", "events"] as TerritoryKey[]).map((k, i) => {
  const s = svc(k);
  return {
    key: k,
    letter: "ABC"[i],
    name: k === "brand" ? "Brand Content" : k === "campaigns" ? "Campañas" : "Eventos corporativos",
    line: s.line.es,
    problem: s.problem.es,
    approach: s.approach.es,
    deliverables: s.deliverables.es,
    capabilities: s.capabilities.es,
  };
});

export type Project = {
  slug: string;
  client: string;
  title: string;
  territory: TerritoryKey;
  /** What kind of piece it is (documented). */
  kind: string;
  /** Visible in the published pieces; the rest is marked pending. */
  pieces: string[];
  role?: string;
  rolePending?: boolean;
  when?: string;
  with?: string;
  format: "vertical" | "horizontal";
  poster: string;
  loop?: { webm: string; mp4: string };
  stills: string[];
  /** Territory assignment still to be confirmed by 24SHOOTS. */
  territoryPending?: boolean;
  summary?: string;
};

const H = "/media/home/";
const loop = (n: string) => ({ webm: `${H}${n}.webm`, mp4: `${H}${n}.mp4` });

const brandProjects: Project[] = [
  {
    slug: "oceans",
    client: "Oceans Social Club",
    title: "Del pre-opening a la vida del local",
    territory: "brand",
    kind: "Contenido para redes · Valencia",
    pieces: ["Reels del interior", "Fotografía de espacio y detalle"],
    role: "Estrategia y contenido mensual",
    rolePending: true,
    format: "vertical",
    poster: `${H}oceans-reel.jpg`,
    loop: loop("oceans-reel"),
    stills: [`${H}oceans-shelf.jpg`, `${H}oceans-detail.jpg`, `${H}line-brand.jpg`],
  },
  {
    slug: "physem",
    client: "Physem VLC",
    title: "Off Season",
    territory: "brand",
    kind: "Clínica deportiva · contenido para redes",
    pieces: ["Reel de entrenamiento", "Sesión de fotografía"],
    format: "vertical",
    poster: `${H}physem-loop.jpg`,
    loop: loop("physem-loop"),
    stills: [`${H}physem-1.jpg`, `${H}physem-2.jpg`],
  },
  {
    slug: "alex-navarro",
    client: "Alex Navarro",
    title: "This is my story",
    territory: "brand",
    kind: "Documental corto · marca personal",
    pieces: ["Pieza documental (3:15)", "Entrevista y rodaje en campo y gimnasio"],
    format: "vertical",
    poster: `${H}alex-loop.jpg`,
    loop: loop("alex-loop"),
    stills: [`${H}alex-1.jpg`, `${H}alex-2.jpg`],
  },
  {
    slug: "aurum",
    client: "Aurum Capital Properties",
    title: "Una casa, antes de visitarla",
    territory: "campaigns",
    territoryPending: true,
    kind: "Inmobiliaria · vídeo por propiedad",
    pieces: ["Vista aérea con dron", "Recorrido presentado", "Reels por propiedad"],
    format: "vertical",
    poster: `${H}aurum-loop.jpg`,
    loop: loop("aurum-loop"),
    stills: [`${H}aurum-1.jpg`, `${H}aurum-2.jpg`],
  },
];

const eventProjects: Project[] = cases.map((c) => {
  const m = caseMedia(c.slug);
  return {
    slug: c.slug,
    client: c.client,
    title: c.title.es,
    territory: "events" as const,
    kind: c.kind.es,
    pieces: ["Película del evento"],
    when: c.when?.es,
    with: c.with,
    format: "horizontal" as const,
    poster: m.cover,
    loop: m.preview,
    stills: m.stills,
    summary: c.summary.es,
  };
});

export const projects: Project[] = [...brandProjects, ...eventProjects];
export const byTerritory = (k: TerritoryKey) => projects.filter((p) => p.territory === k);

/** Huhtamaki contact sheet: twelve frames of one day (real, from the film). */
export const sheet = caseMedia("huhtamaki-50").sheet ?? [];

export const method = [
  { k: "Pensar", d: "Entendemos tu marca, a quién le hablas y qué quieres conseguir. Con eso definimos de qué hablar, en qué formatos y con qué calendario." },
  { k: "Preparar", d: "Cada pieza tiene su guion antes de grabar: qué planos, en qué orden y para qué." },
  { k: "Grabar", d: "Rodamos y fotografiamos con un plan, y salimos con material para semanas, no para un post." },
  { k: "Medir", d: "Cada mes revisamos qué ha funcionado, por qué y qué cambiamos." },
];

export const clients = [...brandProjects.map((p) => p.client), ...cases.map((c) => c.client)];

export const packList = packs.map((p) => ({ slug: p.slug, name: p.name.es, forWhom: p.forWhom.es, includes: p.includes.es }));

export const contact = {
  email: site.contact.email,
  phone: site.contact.phoneDisplay,
  wa: `https://wa.me/${site.contact.phone.replace(/\D/g, "")}`,
  ig: site.contact.instagram,
  igHandle: site.contact.instagramHandle,
};

export const hero = {
  wide: { poster: `${H}hero-wide.jpg`, ...loop("hero-wide") },
  tall: { poster: `${H}hero-tall.jpg`, ...loop("hero-tall") },
};

export const founder = { name: "Javier Renovell", role: "Fundador de 24SHOOTS" };
/** His LinkedIn headline (public). Shown attributed as such, never as an interview quote. */
export const founderHeadline = "Hago que el que no cree en las redes sociales y en la creación de contenido, no pueda vivir sin ellos.";
