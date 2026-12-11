import type { Locale } from "@/lib/i18n";

/**
 * Estudio page.
 *
 * Reference images: the four method photos, the portrait and the three team photos are REFERENCE images
 * (generated, cropped from the design mockup) kept at the owner's request to judge the effect. Each one is labelled
 * on the page and must be replaced by real material:
 *   steps[*].img → real photo of each phase · founder.img → real photo of Javier Renovell (the reference is NOT him)
 *   team.imgs → real making-of photos.
 * The hero uses a real frame (Imperia SCM film).
 *
 * PENDING copy approval: the «Entregar» text, the section headings, and the hero line.
 * Javier Renovell: name and role (founder) only — no biography, no responsibilities.
 */

const R = "/media/studio/";

export const studioCopy = {
  es: {
    kicker: "24SHOOTS · Estudio",
    lead: "Estudio creativo de contenido y comunicación visual para marcas. De la idea a la producción de piezas audiovisuales, con intención.",
    heroAlt: "Cámara de vídeo en un congreso: en el monitor se ve el plano",
    heroCredit: "Imperia SCM · fotograma de la película",
    methodKicker: "Cómo trabajamos",
    methodTitle: "De la idea a la pantalla",
    methodLabel: "Método en cuatro fases",
    prev: "Fase anterior",
    next: "Fase siguiente",
    goTo: (n: number, t: string) => `Ir a la fase ${n}: ${t}`,
    ref: "Imagen de referencia · sustituir",
    steps: [
      { n: "01", k: "Pensar", d: "Entendemos tu marca, a quién le hablas y qué quieres conseguir." },
      { n: "02", k: "Preparar", d: "Definimos el guion, los planos, los recursos y la organización del rodaje." },
      { n: "03", k: "Grabar", d: "Rodamos y fotografiamos siguiendo el plan acordado." },
      { n: "04", k: "Entregar", d: "Preparamos las piezas en los formatos acordados: película, versiones verticales y fotografía." },
    ],
    dirKicker: "Dirección",
    founder: "Fundador",
    portraitRef: "Retrato de referencia · no es Javier Renovell",
    portraitAlt: "Retrato de referencia en blanco y negro de un hombre con gorra (no es Javier Renovell)",
    teamKicker: "En producción",
    teamTitle: "Equipo y rodajes",
    teamLabel: "Galería de rodajes",
    closing: "¿Tienes un proyecto en mente?",
  },
  en: {
    kicker: "24SHOOTS · Studio",
    lead: "A creative studio for content and visual communication for brands. From the idea to the finished audiovisual piece, with intent.",
    heroAlt: "Video camera at a conference: the shot is visible on the monitor",
    heroCredit: "Imperia SCM · film still",
    methodKicker: "How we work",
    methodTitle: "From idea to screen",
    methodLabel: "Method in four phases",
    prev: "Previous phase",
    next: "Next phase",
    goTo: (n: number, t: string) => `Go to phase ${n}: ${t}`,
    ref: "Reference image · to be replaced",
    steps: [
      { n: "01", k: "Think", d: "We get to know your brand, your audience and what you want to achieve." },
      { n: "02", k: "Prepare", d: "We define the script, the shots, the resources and how the shoot is organised." },
      { n: "03", k: "Shoot", d: "We film and photograph following the agreed plan." },
      { n: "04", k: "Deliver", d: "We prepare the pieces in the agreed formats: film, vertical versions and photography." },
    ],
    dirKicker: "Direction",
    founder: "Founder",
    portraitRef: "Reference portrait · not Javier Renovell",
    portraitAlt: "Black-and-white reference portrait of a man in a cap (not Javier Renovell)",
    teamKicker: "In production",
    teamTitle: "Team and shoots",
    teamLabel: "Shoots gallery",
    closing: "Have a project in mind?",
  },
} satisfies Record<Locale, unknown>;

export const studioImages = {
  hero: "/media/imperia-scm/stills/02.jpg",
  // Real stills from the published films (1920x1080), shown sharp. Provisional choice, to be reviewed.
  steps: [
    "/media/imperia-scm/stills/03.jpg",
    "/media/premios-innovacion-valencia/stills/02.jpg",
    "/media/gala-esport-manises/stills/04.jpg",
    "/media/huhtamaki-50/stills/01.jpg",
  ],
  founder: `${R}ref-javier.jpg`,
  team: [
    "/media/gala-esport-manises/stills/07.jpg",
    "/media/huhtamaki-50/stills/04.jpg",
    "/media/premios-innovacion-valencia/stills/07.jpg",
  ],
};
