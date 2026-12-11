import Image from "next/image";
import "@/components/sections/sections.css";
import { PackDeck, type DeckPack } from "@/components/sections/PackDeck";
import { Pend } from "@/components/sections/Pend";
import { compare, packs } from "@/content/packs";
import { href, type Locale } from "@/lib/i18n";
import Link from "next/link";

/** Text written for this lab version; each block carries the PENDIENTE tag on screen. */
const NEW = {
  lead: "Para marcas que necesitan contenido cada mes. Cada pack se presupuesta según alcance, frecuencia y canales.",
  cmpTitle: "Qué incluye cada pack",
  closeTitle: "¿Hablamos de tu pack?",
  closeText: "Cuéntanos qué es, cuándo es y para quién. Te responde una persona del equipo.",
  photoNote: "Fotografías de proyectos reales. La asociación de cada foto con su pack está pendiente de aprobación.",
};
const shortName: Record<string, string> = { completo: "Completo", audiovisual: "Audiovisual", community: "Community" };
const photos: Record<string, { img: string; alt: string; credit: string }> = {
  completo: { img: "/media/home/line-brand.jpg", alt: "Rótulo dorado de Oceans Social Club sobre una pared oscura", credit: "Oceans Social Club" },
  audiovisual: { img: "/media/home/aurum-1.jpg", alt: "Vista aérea con dron de una casa de campo valenciana", credit: "Aurum Capital Properties" },
  community: { img: "/media/home/physem-2.jpg", alt: "Pies sobre la línea de salida pintada en el suelo de Physem VLC", credit: "Physem VLC" },
};

export function PacksDeck({ locale }: { locale: Locale }) {
  const deck: DeckPack[] = packs.map((p) => ({
    slug: p.slug,
    name: p.name[locale].replace(/^Pack\s+/i, ""),
    desc: p.forWhom[locale],
    img: photos[p.slug].img,
    alt: photos[p.slug].alt,
    credit: photos[p.slug].credit,
    ask: `${href.page(locale, "contact")}?pack=${p.slug}`,
  }));
  const mark = (h: string) => (h === "yes" ? "✓" : h === "opt" ? "Opc." : "—");
  return (
    <>
      <header className="ld-hero">
        <Image src="/media/imperia-scm/stills/02.jpg" alt="Cámara de 24SHOOTS grabando un evento: en el monitor se ve el plano" fill priority sizes="100vw" quality={72} className="object-cover" />
        <div className="ld-hero-in wrap">
          <p className="t-mono text-rec">24SHOOTS / Packs</p>
          <h1 className="t-credit">Packs</h1>
          <p className="t-lead">{NEW.lead}</p>
          <Pend />
        </div>
      </header>

      <section className="ld-deck" aria-label="Packs">
        <div className="wrap">
          <PackDeck packs={deck} label="Packs" ctaLabel="Pedir presupuesto" dotsLabel="Elegir pack" />
          <p className="lb-note t-mono" style={{ color: "var(--color-ash)" }}>
            {NEW.photoNote} <Pend />
          </p>
        </div>
      </section>

      <section className="lc-cmp on-paper" aria-labelledby="ld-cmp-t">
        <div className="wrap">
          <h2 id="ld-cmp-t" className="t-credit">
            {NEW.cmpTitle} <Pend />
          </h2>
          <div className="lc-table" role="table" aria-label={NEW.cmpTitle}>
            <div className="lc-tr lc-th" role="row">
              <span role="columnheader" />
              {packs.map((p) => (
                <span key={p.slug} role="columnheader">
                  {shortName[p.slug]}
                </span>
              ))}
            </div>
            {compare.map((r) => (
              <div key={r.label.es} className="lc-tr" role="row">
                <span role="rowheader">{r.label[locale]}</span>
                {r.has.map((h, k) => (
                  <span key={k} role="cell" data-has={h}>
                    {mark(h)}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="lc-foot t-mono">Opc. = extra opcional. Sin precios publicados: cada pack se presupuesta según alcance, frecuencia y canales.</p>
        </div>
      </section>

      <section className="pd-close" aria-labelledby="ld-close-t">
        <div className="wrap">
          <h2 id="ld-close-t" className="t-credit">
            {NEW.closeTitle}
          </h2>
          <div>
            <p>{NEW.closeText}</p>
            <div className="pd-pend">
              <Pend />
            </div>
          </div>
          <Link href={href.page(locale, "contact")} className="cta-slab" data-track="pack-close-cta">
            <span>Hablemos</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
