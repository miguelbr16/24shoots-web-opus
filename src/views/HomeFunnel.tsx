import Image from "next/image";
import Link from "next/link";
import "@/components/sections/sections.css";
import "@/components/work/work.css";
import { PackDeck } from "@/components/sections/PackDeck";
import { ContactForm } from "@/components/ContactForm";
import { Showreel } from "@/components/work/Showreel";
import { workCopy, workReel } from "@/content/work-page";
import { story } from "@/content/story";
import { MethodCarousel } from "@/components/studio/MethodCarousel";
import { cases } from "@/content/cases";
import { studioCopy, studioImages } from "@/content/studio-page";
import { serviceDeck } from "@/views/ServicesDeck";
import { href, type Locale } from "@/lib/i18n";

/** Spanish home: complete commercial funnel. New lines are pending client approval. */
const T = {
  h1: "Tu marca tiene algo que contar.",
  lead: "Estudio creativo de contenido y comunicación visual para marcas.",
  cta: "Hablemos",
  work: "Ver trabajo",
  terr: "En qué podemos ayudarte",
  workTitle: "Trabajo seleccionado",
  closeTitle: "¿Hablamos de tu proyecto?",
  closeText: "Cuéntanos qué es, cuándo es y para quién. Te responde una persona del equipo.",
  packsTitle: "Packs",
};

function Method({ locale }: { locale: Locale }) {
  const c = studioCopy[locale];
  const steps = c.steps.map((s, k) => ({ ...s, img: studioImages.steps[k] }));
  return (
    <section className="on-paper sd-method" aria-labelledby="hm-method">
      <div className="wrap">
        <p className="t-mono text-rec-deep">{c.methodKicker}</p>
        <h2 id="hm-method" className="t-credit hm-h2">
          {c.methodTitle}
        </h2>
        <MethodCarousel steps={steps} labels={{ list: c.methodLabel, goTo: c.steps.map((s, k) => c.goTo(k + 1, s.k)) }} />
      </div>
    </section>
  );
}

const proof: { slug: string; img: string; alt: string }[] = [
  { slug: "huhtamaki-50", img: "/media/huhtamaki-50/stills/01.jpg", alt: "Vista aérea de la planta de Huhtamaki durante su 50 aniversario" },
  { slug: "imperia-scm", img: "/media/imperia-scm/stills/07.jpg", alt: "Escenario de un congreso con pantalla y bóvedas iluminadas" },
  { slug: "premios-isabel-ferrer", img: "/media/premios-isabel-ferrer/stills/03.jpg", alt: "Sala de una gala con tubos de luz de colores y público" },
];

/* Each section answers one client question. */
const D = {
  q1: "¿Qué hacéis?",
  q2: "¿Podéis ayudarme?",
  q2t: "Elige el área que encaja con tu proyecto",
  q3: "¿Habéis hecho algo parecido?",
  q3t: "Trabajo real",
  q4: "¿Cómo trabajáis?",
  q5: "¿Qué tengo que hacer para contrataros?",
  q5t: "¿Hablamos de tu proyecto?",
  q5p: "Cuéntanos qué es, cuándo es y para quién. Te responde una persona del equipo.",
  next: "Qué pasa después",
  steps: [
    ["01", "Nos cuentas tu proyecto", "Con el formulario o por email."],
    ["02", "Te respondemos", "Una persona del equipo, no un formulario automático."],
    ["03", "Recibes una propuesta", "Con lo que necesitas para decidir."],
  ],
  studio: "Dirección",
  studioMore: "Conoce el estudio",
  more: "Ver trabajo seleccionado",
};

export function HomeFunnel({ locale }: { locale: Locale }) {
  const s = story(locale);
  const w = workCopy[locale];
  const contact = href.page(locale, "contact");
  return (
    <>
      {/* 1 · ATRAER + ENTENDER — ¿Qué hacéis? */}
      <header className="ld-hero hm-hero">
        <Image src="/media/home/hero-wide.jpg" alt="Montaje de proyectos reales: Oceans Social Club, Alex Navarro y Physem VLC" fill priority sizes="100vw" quality={82} className="hm-hero-d object-cover" />
        <Image src="/media/imperia-scm/stills/02.jpg" alt="Cámara de 24SHOOTS grabando un evento: en el monitor se ve el plano" fill sizes="100vw" quality={82} className="hm-hero-m object-cover" />
        <div className="ld-hero-in wrap">
          <p className="t-mono hm-kicker">{D.q1}</p>
          <h1 className="t-credit">
            Tu marca tiene <br className="hm-br" />
            algo que contar.
          </h1>
          <p className="t-lead">{T.lead}</p>
          <p className="hm-tag">{s.open.p3a} {s.open.p3b}</p>
          <div className="hm-ctas">
            <Link href={contact} className="cta-slab">
              <span>Pedir presupuesto</span>
              <span aria-hidden>→</span>
            </Link>
            <Link href={href.page(locale, "work")} className="cta-slab cta-slab--ghost">
              <span>{T.work}</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="hm-problem on-paper hm-pap" aria-label={s.problem.title}>
        <div className="wrap">
          <p className="hm-problem-t t-credit">{s.problem.title}</p>
          <ul>
            {s.problem.list.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 · IDENTIFICAR — ¿Podéis ayudarme? */}
      <section className="ld-deck on-paper hm-pap hm-pap-deck" aria-labelledby="hmd-need">
        <div className="wrap">
          <p className="t-mono text-rec-deep">{D.q2}</p>
          <h2 id="hmd-need" className="t-credit hm-h2">
            {D.q2t}
          </h2>
          <PackDeck packs={serviceDeck(locale)} label={D.q2t} ctaLabel="Pedir presupuesto" dotsLabel="Elegir servicio" />
        </div>
      </section>

      {/* 3 · DESCUBRIR — ¿Habéis hecho algo parecido? */}
      <section className="hm-work" aria-labelledby="hmd-proof">
        <div className="wrap">
          <p className="t-mono text-rec">{D.q3}</p>
          <h2 id="hmd-proof" className="t-credit hm-h2">
            {D.q3t}
          </h2>
          <div className="hm-reel wk-reel-in">
            <Showreel poster={workReel.poster} mp4={workReel.mp4} label={w.reel.cta} badge={w.reel.badge} badgeShort={w.reel.badgeShort} />
          </div>
          <ul className="hm-proof">
            {proof.map((p) => {
              const c = cases.find((x) => x.slug === p.slug)!;
              return (
                <li key={p.slug}>
                  <Link href={href.case(locale, p.slug)} className="hm-tile hm-tile--p">
                    <Image src={p.img} alt={p.alt} fill sizes="(min-width: 861px) 33vw, 82vw" quality={82} className="object-cover" />
                    <span className="hm-tile-t">
                      <b className="t-credit">{c.client}</b>
                      <small className="t-mono">{c.kind[locale]}</small>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href={href.page(locale, "work")} className="cta-slab cta-slab--ghost hm-all">
            <span>{D.more}</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* 4 · CONFIAR — ¿Cómo trabajáis? */}
      <Method locale={locale} />
      <section className="hm-studio on-paper" aria-label={D.studio}>
        <div className="wrap">
          <p className="t-mono">{D.studio}</p>
          <p className="t-credit hm-studio-n">Javier Renovell</p>
          <p className="t-mono">Fundador</p>
          <Link href={href.page(locale, "studio")} className="hm-convert-mail">
            {D.studioMore} →
          </Link>
        </div>
      </section>

      {/* 5 · CONTACTAR + BRIEFING Y PROPUESTA — ¿Qué tengo que hacer? */}
      <section className="hm-convert hm-convert-d" aria-labelledby="hmd-close" id="presupuesto">
        <div className="wrap hm-d-grid">
          <div>
            <p className="t-mono">{D.q5}</p>
            <h2 id="hmd-close" className="t-credit">
              {D.q5t}
            </h2>
            <p className="hm-convert-p">{D.q5p}</p>
            <ol className="hm-next" aria-label={D.next}>
              {D.steps.map(([n, k, d]) => (
                <li key={n}>
                  <span className="t-credit">{n}</span>
                  <span>
                    <b>{k}</b>
                    <small>{d}</small>
                  </span>
                </li>
              ))}
            </ol>
            <a href="mailto:info@24shoots.es" className="hm-convert-mail">
              info@24shoots.es
            </a>
          </div>
          <div className="ct-card">
            <h3 className="t-credit ct-card-t">Pedir presupuesto</h3>
            <ContactForm locale={locale} idPrefix="home" />
          </div>
        </div>
      </section>
    </>
  );
}
