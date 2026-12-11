import Image from "next/image";
import Link from "next/link";
import "@/components/lab/lab.css";
import "@/components/work/work.css";
import { LabPackDeck } from "@/components/lab/LabPackDeck";
import { MethodCarousel } from "@/components/studio/MethodCarousel";
import { cases } from "@/content/cases";
import { packs } from "@/content/packs";
import { studioCopy, studioImages } from "@/content/studio-page";
import { serviceDeck } from "@/views/lab/LabServicesB";
import { Pend } from "@/views/lab/LabPacks";
import { href, type Locale } from "@/lib/i18n";

/** Lab home proposals. Texts reuse the existing site copy; the only new lines are marked PENDIENTE. */
const T = {
  h1: "Tu marca ya tiene algo que contar.",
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

function Close({ locale }: { locale: Locale }) {
  return (
    <section className="pd-close" aria-labelledby="hm-close">
      <div className="wrap">
        <h2 id="hm-close" className="t-credit">
          {T.closeTitle}
        </h2>
        <p>{T.closeText}</p>
        <Link href={href.page(locale, "contact")} className="cta-slab">
          <span>{T.cta}</span>
          <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}

const stillOf = (slug: string) => `/media/${slug}/stills/01.jpg`;

/** Proposal A — editorial: full-bleed montage, three territories, method, selected work. */
export function LabHomeA({ locale }: { locale: Locale }) {
  return (
    <>
      <header className="ld-hero hm-hero">
        <Image src="/media/home/hero-wide.jpg" alt="Montaje de proyectos reales: Oceans Social Club, Alex Navarro y Physem VLC" fill priority sizes="100vw" quality={82} className="object-cover" />
        <div className="ld-hero-in wrap">
          <p className="t-mono text-rec">24SHOOTS / Valencia</p>
          <h1 className="t-credit">{T.h1}</h1>
          <p className="t-lead">{T.lead}</p>
          <div className="hm-ctas">
            <Link href={href.page(locale, "contact")} className="cta-slab">
              <span>{T.cta}</span>
              <span aria-hidden>→</span>
            </Link>
            <Link href={href.page(locale, "work")} className="cta-slab cta-slab--ghost">
              <span>{T.work}</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="ld-deck" aria-label={T.terr}>
        <div className="wrap">
          <h2 className="t-credit hm-h2 hm-light">{T.terr}</h2>
          <LabPackDeck packs={serviceDeck(locale)} label={T.terr} ctaLabel="Pedir presupuesto" dotsLabel="Elegir servicio" />
        </div>
      </section>

      <Method locale={locale} />

      <section className="hm-work" aria-labelledby="hm-work-t">
        <div className="wrap">
          <h2 id="hm-work-t" className="t-credit hm-h2">
            {T.workTitle}
          </h2>
          <ul className="hm-grid">
            {cases.map((c) => (
              <li key={c.slug}>
                <Link href={href.case(locale, c.slug)} className="hm-tile">
                  <Image src={stillOf(c.slug)} alt="" fill sizes="(min-width: 861px) 33vw, 80vw" quality={82} className="object-cover" />
                  <span className="hm-tile-t">
                    <b className="t-credit">{c.client}</b>
                    <small className="t-mono">{c.kind[locale]}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={href.page(locale, "work")} className="cta-slab hm-all">
            <span>Todo el trabajo</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
      <Close locale={locale} />
      <p className="wrap lb-note t-mono hm-note">
        Propuesta A · mismos textos de la web; fotos reales. <Pend>Pendiente de aprobación: diseño</Pend>
      </p>
    </>
  );
}

/** Proposal B — work first: split opening, strip of projects, territories as rows, packs. */
export function LabHomeB({ locale }: { locale: Locale }) {
  const rows = serviceDeck(locale);
  return (
    <>
      <header className="hm-split">
        <div className="hm-split-txt wrap">
          <p className="t-mono text-rec">24SHOOTS / Valencia</p>
          <h1 className="t-credit">{T.h1}</h1>
          <p className="t-lead">{T.lead}</p>
          <div className="hm-ctas">
            <Link href={href.page(locale, "contact")} className="cta-slab">
              <span>{T.cta}</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
        <div className="hm-split-img">
          <Image src="/media/premios-isabel-ferrer/stills/03.jpg" alt="Sala de una gala con tubos de luz de colores y público" fill priority sizes="(min-width: 861px) 50vw, 100vw" quality={82} className="object-cover" />
          <span className="lb-credit t-mono">XXVIII Premios Isabel Ferrer</span>
        </div>
      </header>

      <section className="hm-strip" aria-label={T.workTitle}>
        <ul>
          {cases.map((c) => (
            <li key={c.slug}>
              <Link href={href.case(locale, c.slug)} className="hm-tile hm-tile--s">
                <Image src={stillOf(c.slug)} alt="" fill sizes="(min-width: 861px) 22vw, 70vw" quality={82} className="object-cover" />
                <span className="hm-tile-t">
                  <b className="t-credit">{c.client}</b>
                  <small className="t-mono">{c.kind[locale]}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-paper hm-rows" aria-labelledby="hm-terr">
        <div className="wrap">
          <h2 id="hm-terr" className="t-credit hm-h2">
            {T.terr}
          </h2>
          <ul>
            {rows.map((r, k) => (
              <li key={r.slug}>
                <Link href={r.ask} className="hm-row">
                  <span className="hm-row-n t-credit">{String(k + 1).padStart(2, "0")}</span>
                  <span className="hm-row-img">
                    {r.pending ? <span className="hm-row-pend t-mono">IMAGEN PENDIENTE</span> : <Image src={r.img} alt={r.alt} fill sizes="(min-width: 861px) 22vw, 30vw" quality={82} className="object-cover" />}
                  </span>
                  <span className="hm-row-txt">
                    <b className="t-credit">{r.name}</b>
                    <span>{r.desc}</span>
                  </span>
                  <span aria-hidden className="hm-row-go">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Method locale={locale} />

      <section className="hm-packs" aria-labelledby="hm-packs-t">
        <div className="wrap">
          <h2 id="hm-packs-t" className="t-credit hm-h2 hm-light">
            {T.packsTitle}
          </h2>
          <ul>
            {packs.map((p) => (
              <li key={p.slug}>
                <Link href={`${href.page(locale, "contact")}?pack=${p.slug}`} className="hm-pack">
                  <span className="t-credit">{p.name[locale]}</span>
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={href.page(locale, "packs")} className="cta-slab cta-slab--ghost">
            <span>Ver los packs</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
      <Close locale={locale} />
      <p className="wrap lb-note t-mono hm-note">
        Propuesta B · mismos textos de la web; fotos reales. <Pend>Pendiente de aprobación: diseño</Pend>
      </p>
    </>
  );
}

/* ---------- Proposal C — funnel: attract → interest → convince → prove → convert ---------- */
const C = {
  h1: "Contenido audiovisual que impulsa tu marca",
  lead: "Estudio creativo de contenido y comunicación visual para marcas. Lo pensamos, lo grabamos y lo entregamos el mismo equipo.",
  quote: "Pedir presupuesto",
  see: "Ver trabajos",
  needKicker: "Qué necesitas contar",
  needTitle: "¿Qué necesitas contar?",
  needText: "Elige el área que encaja con tu proyecto y cuéntanos el resto.",
  proofKicker: "Proyectos reales",
  proofTitle: "Lo que ya hemos contado",
  proofMore: "Ver todos los trabajos",
  closeKicker: "Siguiente paso",
  closeTitle: "Cuéntanos tu proyecto y te preparamos una propuesta",
  closeText: "Qué es, cuándo es y para quién. Te responde una persona del equipo.",
};
const proof: { slug: string; img: string; alt: string }[] = [
  { slug: "huhtamaki-50", img: "/media/huhtamaki-50/stills/01.jpg", alt: "Vista aérea de la planta de Huhtamaki durante su 50 aniversario" },
  { slug: "imperia-scm", img: "/media/imperia-scm/stills/07.jpg", alt: "Escenario de un congreso con pantalla y bóvedas iluminadas" },
  { slug: "premios-isabel-ferrer", img: "/media/premios-isabel-ferrer/stills/03.jpg", alt: "Sala de una gala con tubos de luz de colores y público" },
];

export function LabHomeC({ locale }: { locale: Locale }) {
  const contact = href.page(locale, "contact");
  return (
    <>
      {/* 1 · ATRAER */}
      <header className="ld-hero hm-hero hm-hero-c">
        <Image src="/media/home/hero-wide.jpg" alt="Montaje de proyectos reales: Oceans Social Club, Alex Navarro y Physem VLC" fill priority sizes="100vw" quality={82} className="object-cover" />
        <div className="ld-hero-in wrap">
          <p className="t-mono text-rec">24SHOOTS / Valencia</p>
          <h1 className="t-credit">{C.h1}</h1>
          <p className="t-lead">{C.lead}</p>
          <div className="hm-ctas">
            <Link href={contact} className="cta-slab">
              <span>{C.quote}</span>
              <span aria-hidden>→</span>
            </Link>
            <Link href={href.page(locale, "work")} className="cta-slab cta-slab--ghost">
              <span>{C.see}</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </header>

      {/* 2 · INTERESAR */}
      <section className="ld-deck" aria-labelledby="hmc-need">
        <div className="wrap">
          <p className="t-mono text-rec">{C.needKicker}</p>
          <h2 id="hmc-need" className="t-credit hm-h2 hm-light">
            {C.needTitle}
          </h2>
          <p className="hm-sub">{C.needText}</p>
          <LabPackDeck packs={serviceDeck(locale)} label={C.needTitle} ctaLabel="Pedir presupuesto" dotsLabel="Elegir servicio" />
        </div>
      </section>

      {/* 3 · CONVENCER */}
      <Method locale={locale} />

      {/* 4 · DEMOSTRAR */}
      <section className="hm-work" aria-labelledby="hmc-proof">
        <div className="wrap">
          <p className="t-mono text-rec">{C.proofKicker}</p>
          <h2 id="hmc-proof" className="t-credit hm-h2">
            {C.proofTitle}
          </h2>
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
            <span>{C.proofMore}</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* 5 · CONVERTIR */}
      <section className="hm-convert" aria-labelledby="hmc-close">
        <div className="wrap">
          <p className="t-mono">{C.closeKicker}</p>
          <h2 id="hmc-close" className="t-credit">
            {C.closeTitle}
          </h2>
          <p className="hm-convert-p">{C.closeText}</p>
          <div className="hm-convert-act">
            <Link href={contact} className="cta-slab cta-slab--ink">
              <span>{C.quote}</span>
              <span aria-hidden>→</span>
            </Link>
            <a href="mailto:info@24shoots.es" className="hm-convert-mail">
              info@24shoots.es
            </a>
          </div>
        </div>
      </section>
      <p className="wrap lb-note t-mono hm-note">
        Propuesta C · embudo. El titular y los textos de los apartados 2, 4 y 5 son nuevos. <Pend>Pendiente de aprobación: textos y diseño</Pend>
      </p>
    </>
  );
}
