import Image from "next/image";
import Link from "next/link";
import "@/components/sections/sections.css";
import { PackDeck, type DeckPack } from "@/components/sections/PackDeck";
import { Pend } from "@/components/sections/Pend";
import { services } from "@/content/services";
import { href, serviceSlugs, type Locale } from "@/lib/i18n";

/** Text written for this page; each block carries the PENDIENTE tag on screen. */
const NEW = {
  lead: "Tres áreas de trabajo. En todas, la misma idea: que la imagen sirva para comunicar algo concreto.",
  gets: "Qué se entrega",
  closeTitle: "¿Hablamos de tu proyecto?",
  closeText: "Cuéntanos qué es, cuándo es y para quién. Te responde una persona del equipo.",
  note: "Fotografías de proyectos reales. Descripciones y entregables: contenido ya existente en el sitio (pendiente de revisión por 24SHOOTS).",
};
const photos: Record<string, { img: string; alt: string; credit: string } | undefined> = {
  events: { img: "/media/premios-isabel-ferrer/stills/03.jpg", alt: "Sala de una gala con tubos de luz de colores y público", credit: "XXVIII Premios Isabel Ferrer" },
  campaigns: { img: "/media/premios-isabel-ferrer/stills/01.jpg", alt: "Tres trofeos rosas sobre una mesa con fondo azul", credit: "XXVIII Premios Isabel Ferrer · imagen provisional" },
  brand: { img: "/media/home/line-brand.jpg", alt: "Rótulo dorado de Oceans Social Club sobre una pared oscura", credit: "Oceans Social Club" },
};

export function serviceDeck(locale: Locale): DeckPack[] {
  const contact = href.page(locale, "contact");
  return services.map((s) => {
    const ph = photos[s.key];
    return {
      slug: s.key,
      name: s.name[locale],
      desc: s.line[locale],
      img: ph?.img ?? "",
      alt: ph?.alt ?? "",
      credit: ph?.credit ?? "Sin material de campaña publicado",
      ask: `${contact}?servicio=${s.key}`,
      titleHref: href.service(locale, serviceSlugs[s.key][locale]),
      pending: ph ? undefined : "IMAGEN PENDIENTE",
    };
  });
}

export function ServicesDeck({ locale }: { locale: Locale }) {
  const contact = href.page(locale, "contact");
  const deck = serviceDeck(locale);
  return (
    <>
      <header className="ld-hero">
        <Image src="/media/imperia-scm/stills/02.jpg" alt="Cámara de 24SHOOTS grabando un evento: en el monitor se ve el plano" fill priority sizes="100vw" quality={72} className="object-cover" />
        <div className="ld-hero-in wrap">
          <p className="t-mono text-rec">24SHOOTS / Servicios</p>
          <h1 className="t-credit">Servicios</h1>
          <p className="t-lead">{NEW.lead}</p>
          <Pend />
        </div>
      </header>

      <section className="ld-deck" aria-label="Servicios">
        <div className="wrap">
          <PackDeck packs={deck} label="Servicios" ctaLabel="Pedir presupuesto" dotsLabel="Elegir servicio" />
          <p className="lb-note t-mono" style={{ color: "var(--color-ash)" }}>
            {NEW.note} <Pend />
          </p>
        </div>
      </section>

      <section className="lc-cmp on-paper" aria-labelledby="ls2-t">
        <div className="wrap">
          <h2 id="ls2-t" className="t-credit">
            {NEW.gets}
          </h2>
          <div className="ls2-cols">
            {services.map((s) => (
              <div key={s.key}>
                <h3 className="t-credit">
                  <Link href={href.service(locale, serviceSlugs[s.key][locale])}>{s.name[locale]}</Link>
                </h3>
                <ul className="pd-list">
                  {s.deliverables[locale].map((d, i) => (
                    <li key={d}>
                      <span className="n" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pd-close" aria-labelledby="ls2-close">
        <div className="wrap">
          <h2 id="ls2-close" className="t-credit">
            {NEW.closeTitle}
          </h2>
          <div>
            <p>{NEW.closeText}</p>
            <div className="pd-pend">
              <Pend />
            </div>
          </div>
          <Link href={contact} className="cta-slab" data-track="services-close-cta">
            <span>Hablemos</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
