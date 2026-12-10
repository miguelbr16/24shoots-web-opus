import { caseMedia, cases, getCase } from "@/content/cases";
import { story } from "@/content/story";
import { href, type Locale } from "@/lib/i18n";

/**
 * Trabajo page. Every project text comes from content already published on the site
 * (story.ts for Oceans, Alex Navarro and Aurum; cases.ts for Huhtamaki and Imperia SCM).
 * No territory, service or discipline is assigned by inference: only the event type that the
 * case file itself states is shown as a label.
 *
 * PENDING: final showreel (the montage below is provisional and says so), scope of 24SHOOTS' work at
 * Oceans, case files for Oceans / Alex Navarro / Aurum, and who answers the private-portfolio requests.
 */

const H = "/media/home/";
const st = (slug: string, n: number) => `/media/${slug}/stills/${String(n).padStart(2, "0")}.jpg`;
const loop = (n: string) => ({ webm: `${H}${n}.webm`, mp4: `${H}${n}.mp4` });

export type WMedia =
  | { kind: "loop"; poster: string; webm: string; mp4: string; ratio: string; alt: string }
  | { kind: "still"; src: string; ratio: string; alt: string };

export type WProject = {
  slug: string;
  client: string;
  short: string;
  kicker: string;
  title: string;
  tags: string[];
  facts: string[];
  link?: string;
  layout: "triptych" | "scope" | "pair" | "tower" | "film";
  accent: string;
  thumb: string;
  media: WMedia[];
};

const tail = (kicker: string) => kicker.split(" · ").slice(1).join(" · ");

export function workProjects(locale: Locale): WProject[] {
  const items = story(locale).examples.items;
  const ex = (k: string) => items.find((x) => x.key === k)!;
  const oc = ex("oceans");
  const al = ex("alex");
  const au = ex("aurum");
  const hu = getCase("huhtamaki-50")!;
  const im = getCase("imperia-scm")!;
  const es = locale === "es";
  return [
    {
      slug: "oceans",
      client: "Oceans Social Club",
      short: "Oceans",
      kicker: tail(oc.kicker),
      title: oc.title,
      tags: [],
      facts: oc.what,
      layout: "triptych",
      accent: "#c9a24a",
      thumb: `${H}oceans-reel.jpg`,
      media: [
        { kind: "loop", poster: `${H}oceans-reel.jpg`, ...loop("oceans-reel"), ratio: "9/16", alt: oc.alts[0] },
        { kind: "still", src: `${H}oceans-shelf.jpg`, ratio: "4/5", alt: oc.alts[1] },
        { kind: "still", src: `${H}oceans-detail.jpg`, ratio: "4/5", alt: oc.alts[2] },
      ],
    },
    {
      slug: "huhtamaki-50",
      client: hu.client,
      short: "Huhtamaki",
      kicker: hu.kind[locale],
      title: hu.title[locale],
      tags: [hu.kind[locale]],
      facts: es ? ["Película del evento", "El día entero en minuto y medio"] : ["Event film", "The whole day in a minute and a half"],
      link: href.case(locale, hu.slug),
      layout: "scope",
      accent: "#4a78d0",
      thumb: st(hu.slug, 1),
      media: [
        { kind: "loop", poster: st(hu.slug, 1), ...caseMedia(hu.slug).preview, ratio: "2.39/1", alt: hu.stillAlts[locale][0] },
        { kind: "still", src: st(hu.slug, 9), ratio: "16/9", alt: hu.stillAlts[locale][8] },
        { kind: "still", src: st(hu.slug, 5), ratio: "16/9", alt: hu.stillAlts[locale][4] },
      ],
    },
    {
      slug: "alex-navarro",
      client: "Alex Navarro",
      short: "Alex",
      kicker: tail(al.kicker),
      title: al.title,
      tags: [],
      facts: al.what,
      layout: "pair",
      accent: "#b6a6ea",
      thumb: `${H}alex-2.jpg`,
      media: [
        { kind: "still", src: `${H}alex-2.jpg`, ratio: "9/16", alt: al.alts[2] },
        { kind: "loop", poster: `${H}alex-loop.jpg`, ...loop("alex-loop"), ratio: "9/16", alt: al.alts[0] },
      ],
    },
    {
      slug: "aurum",
      client: "Aurum Capital Properties",
      short: "Aurum",
      kicker: tail(au.kicker),
      title: au.title,
      tags: [],
      facts: au.what,
      layout: "tower",
      accent: "#cf6f43",
      thumb: `${H}aurum-loop.jpg`,
      media: [
        { kind: "loop", poster: `${H}aurum-loop.jpg`, ...loop("aurum-loop"), ratio: "9/16", alt: au.alts[0] },
        { kind: "still", src: `${H}aurum-2.jpg`, ratio: "9/16", alt: au.alts[2] },
      ],
    },
    {
      slug: "imperia-scm",
      client: im.client,
      short: "Imperia",
      kicker: im.kind[locale],
      title: im.title[locale],
      tags: [im.kind[locale]],
      facts: es
        ? ["Película del evento", "Ponencias, photocall, networking y cierre", `Con ${im.with}`]
        : ["Event film", "Talks, photocall, networking and closing", `With ${im.with}`],
      link: href.case(locale, im.slug),
      layout: "film",
      accent: "#3cc3d4",
      thumb: st(im.slug, 6),
      media: [
        { kind: "loop", poster: st(im.slug, 6), ...caseMedia(im.slug).preview, ratio: "16/9", alt: im.stillAlts[locale][5] },
        { kind: "still", src: st(im.slug, 8), ratio: "16/9", alt: im.stillAlts[locale][7] },
        { kind: "still", src: st(im.slug, 4), ratio: "16/9", alt: im.stillAlts[locale][3] },
      ],
    },
  ];
}

export const workCopy = {
  es: {
    title: "Trabajo",
    lead: "Una selección de proyectos que refleja nuestra forma de crear, producir y contar historias.",
    openAlt: "Escenario y público al atardecer en la Gala de l’Esport de Manises",
    credit: "Gala de l’Esport · Manises · fotograma de la película",
    seeAll: "Ver los 5 proyectos",
    count: (n: number) => `${n} proyectos`,
    hint: "Elige uno para verlo",
    list: "Proyectos",
    prev: "Proyecto anterior",
    next: "Siguiente",
    nextAria: (c: string) => `Proyecto siguiente: ${c}`,
    view: "Ver proyecto",
    reel: {
      kicker: "Showreel · montaje provisional",
      title: "Showreel",
      text: "Montaje de prueba con fragmentos de trabajos reales, mientras preparamos el showreel definitivo.",
      cta: "Ver montaje provisional",
      badge: "Provisional · no es el showreel oficial",
      badgeShort: "Provisional",
    },
    behind: {
      title: "Hay más detrás de cámara.",
      text: "No todo nuestro trabajo está publicado aquí. Si buscas referencias de un sector, formato o tipo de producción concreto, podemos prepararte una selección privada de proyectos relevantes.",
      cta: "Solicitar portfolio privado",
      or: "O escríbenos a",
      subject: "Portfolio privado",
      credit: "Imperia SCM · fotograma de la película",
      alt: "Cámara de vídeo grabando en un congreso: en el monitor se ve el plano",
    },
    films: "Películas completas",
    closing: "Hablemos de tu próximo proyecto",
  },
  en: {
    title: "Work",
    lead: "A selection of projects that reflects how we create, produce and tell stories.",
    openAlt: "Stage and audience at sunset at the Gala de l’Esport in Manises",
    credit: "Gala de l’Esport · Manises · film still",
    seeAll: "See the 5 projects",
    count: (n: number) => `${n} projects`,
    hint: "Pick one to view it",
    list: "Projects",
    prev: "Previous project",
    next: "Next",
    nextAria: (c: string) => `Next project: ${c}`,
    view: "View project",
    reel: {
      kicker: "Showreel · provisional cut",
      title: "Showreel",
      text: "A rough cut of fragments from real projects while we prepare the final showreel.",
      cta: "Watch the provisional cut",
      badge: "Provisional · not the official showreel",
      badgeShort: "Provisional",
    },
    behind: {
      title: "There’s more behind the camera.",
      text: "Not all of our work is published here. If you’re looking for references from a particular sector, format or type of production, we can prepare a private selection of relevant projects.",
      cta: "Request the private portfolio",
      or: "Or write to us at",
      subject: "Private portfolio",
      credit: "Imperia SCM · film still",
      alt: "Video camera filming at a conference: the shot is visible on the monitor",
    },
    films: "Full films",
    closing: "Let’s talk about your next project",
  },
};

export const workReel = { poster: "/media/work/reel.jpg", mp4: "/media/work/reel.mp4" };
export const workImages = { opening: st("gala-esport-manises", 7), behind: `${H}method-camera.jpg` };
export const allFilms = (locale: Locale) => cases.map((k) => ({ client: k.client, href: href.case(locale, k.slug) }));
