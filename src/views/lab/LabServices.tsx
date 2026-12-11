import Image from "next/image";
import Link from "next/link";
import "@/components/lab/lab.css";
import { ClosingBlock } from "@/components/ClosingBlock";
import { Pend } from "@/views/lab/LabPacks";
import { services } from "@/content/services";
import { href, serviceSlugs, type Locale } from "@/lib/i18n";

/** Text written for this lab version; each block that uses it carries the PENDIENTE tag. */
const NEW = {
  lead: "Tres áreas de trabajo. En todas, la misma idea: que la imagen sirva para comunicar algo concreto.",
  bridge: "¿Contenido continuado en lugar de un proyecto puntual? Mira los packs.",
  closeTitle: "¿Qué necesitas contar?",
  view: "Ver servicio",
  gets: "Qué se entrega",
};

/** Real stills only. Campaigns has no published work: an identified placeholder is shown. */
const media = {
  hero: { src: "/media/imperia-scm/stills/02.jpg", alt: "Cámara de 24SHOOTS grabando un evento: en el monitor se ve el plano" },
  events: { src: "/media/premios-isabel-ferrer/stills/03.jpg", alt: "Sala de una gala con tubos de luz de colores y público", credit: "XXVIII Premios Isabel Ferrer" },
  brand: { src: "/media/home/line-brand.jpg", alt: "Rótulo dorado de Oceans Social Club sobre una pared oscura", credit: "Oceans Social Club" },
};

export function LabServices({ locale }: { locale: Locale }) {
  const [ev, br, ca] = services;
  const link = (s: (typeof services)[number]) => href.service(locale, serviceSlugs[s.key][locale]);
  const list = (s: (typeof services)[number]) => (
    <ul className="ls-list">
      {s.deliverables[locale].slice(0, 3).map((d) => (
        <li key={d}>{d}</li>
      ))}
    </ul>
  );
  return (
    <>
      <header className="lb-hero lb-hero--serv">
        <Image src={media.hero.src} alt={media.hero.alt} fill priority sizes="100vw" quality={70} className="object-cover" />
        <div className="lb-hero-in wrap">
          <p className="t-mono text-rec">24SHOOTS / Servicios</p>
          <h1 className="t-credit">Servicios</h1>
          <p className="t-lead">{NEW.lead}</p>
          <Pend />
        </div>
      </header>

      <section className="lb-sec on-paper" aria-label="Servicios">
        <div className="wrap ls-grid">
          {/* 01 · full-bleed photo, text over it */}
          <article className="ls-block ls-ev">
            <Image src={media.events.src} alt={media.events.alt} fill sizes="(min-width: 861px) 58vw, 92vw" quality={72} className="object-cover" />
            <span className="lb-credit t-mono">{media.events.credit}</span>
            <div className="ls-txt">
              <span className="ls-n t-credit" aria-hidden>01</span>
              <h2 className="t-credit">
                <Link href={link(ev)}>{ev.name[locale]}</Link>
              </h2>
              <p>{ev.line[locale]}</p>
              <p className="t-mono ls-gets">{NEW.gets}</p>
              {list(ev)}
              <Link href={link(ev)} className="ls-more t-mono">{NEW.view} →</Link>
            </div>
          </article>

          {/* 02 · photo and text side by side on ink */}
          <article className="ls-block ls-br">
            <div className="ls-split-img">
              <Image src={media.brand.src} alt={media.brand.alt} fill sizes="(min-width: 861px) 18vw, 92vw" quality={72} className="object-cover" />
              <span className="lb-credit t-mono">{media.brand.credit}</span>
            </div>
            <div className="ls-txt">
              <span className="ls-n t-credit" aria-hidden>02</span>
              <h2 className="t-credit">
                <Link href={link(br)}>{br.name[locale]}</Link>
              </h2>
              <p>{br.line[locale]}</p>
              <p className="t-mono ls-gets">{NEW.gets}</p>
              {list(br)}
              <Link href={link(br)} className="ls-more t-mono">{NEW.view} →</Link>
            </div>
          </article>

          {/* 03 · text first, identified placeholder frame */}
          <article className="ls-block ls-ca">
            <div className="ls-txt">
              <span className="ls-n t-credit" aria-hidden>03</span>
              <h2 className="t-credit">
                <Link href={link(ca)}>{ca.name[locale]}</Link>
              </h2>
              <p>{ca.line[locale]}</p>
              <p className="t-mono ls-gets">{NEW.gets}</p>
              {list(ca)}
              <Link href={link(ca)} className="ls-more t-mono">{NEW.view} →</Link>
            </div>
            <div className="ls-pending" role="img" aria-label="Imagen pendiente">
              <span>IMAGEN PENDIENTE</span>
              <small className="t-mono">Sin material de campaña publicado</small>
            </div>
          </article>
        </div>
        <p className="wrap lb-note t-mono">
          Textos de cada área: contenido ya existente en el sitio (pendiente de revisión por 24SHOOTS). Fotografías reales de proyectos. <Pend />
        </p>
      </section>

      <section className="lb-bridge">
        <div className="wrap">
          <p className="t-h3">{NEW.bridge}</p>
          <Pend />
          <Link className="cta-slab cta-slab--ghost" href={href.page(locale, "packs")}>
            <span>Ver packs</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
      <ClosingBlock locale={locale} tone="dark" title={NEW.closeTitle} />
      <div className="lb-pend-strip wrap">
        <Pend>Pendiente de aprobación: título del cierre</Pend>
      </div>
    </>
  );
}
