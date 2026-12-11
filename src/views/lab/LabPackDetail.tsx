import Image from "next/image";
import Link from "next/link";
import "@/components/lab/lab.css";
import { Pend, labHref } from "@/views/lab/LabPacks";
import { packs, type Pack } from "@/content/packs";
import { href, type Locale } from "@/lib/i18n";

type Photo = { src: string; alt: string; credit: string };

/**
 * One reusable template; each pack only supplies its photographs and the composition of the support art.
 * Photo ↔ pack association is NOT confirmed (see docs/LAB-PACKS-SERVICIOS.md): captions name the real project.
 */
const art: Record<string, { art: "trio" | "wide" | "feed"; hero: Photo; support: Photo[]; pos?: string }> = {
  completo: {
    art: "trio",
    hero: { src: "/media/home/hero-wide.jpg", alt: "Montaje de proyectos reales: Oceans Social Club, Alex Navarro y Physem VLC", credit: "Oceans · Alex Navarro · Physem" },
    support: [
      { src: "/media/home/line-brand.jpg", alt: "Rótulo dorado de Oceans Social Club", credit: "Oceans Social Club" },
      { src: "/media/home/physem-2.jpg", alt: "Línea de salida pintada en el suelo de Physem VLC", credit: "Physem VLC" },
      { src: "/media/home/aurum-1.jpg", alt: "Vista aérea con dron de una casa en venta", credit: "Aurum Capital Properties" },
    ],
  },
  audiovisual: {
    art: "wide",
    hero: { src: "/media/imperia-scm/stills/02.jpg", alt: "Cámara de 24SHOOTS grabando un evento: en el monitor se ve el plano", credit: "24SHOOTS en rodaje" },
    support: [
      { src: "/media/huhtamaki-50/stills/01.jpg", alt: "Vista aérea con dron de la planta de Huhtamaki", credit: "Huhtamaki · 50 aniversario" },
      { src: "/media/home/aurum-2.jpg", alt: "Casa de campo vista desde el aire", credit: "Aurum Capital Properties" },
      { src: "/media/home/alex-2.jpg", alt: "Alex Navarro en pleno swing", credit: "Alex Navarro" },
    ],
  },
  community: {
    art: "feed",
    hero: { src: "/media/home/oceans-shelf.jpg", alt: "Estantería con objetos dorados en Oceans Social Club", credit: "Oceans Social Club" },
    support: [
      { src: "/media/home/oceans-reel.jpg", alt: "Fotograma vertical de Oceans Social Club", credit: "Oceans Social Club" },
      { src: "/media/home/physem-loop.jpg", alt: "Entrenamiento de Physem VLC en el campo", credit: "Physem VLC" },
      { src: "/media/home/alex-1.jpg", alt: "Alex Navarro de espaldas con su bolsa de golf", credit: "Alex Navarro" },
    ],
  },
};

/** Text written for this lab version: tagged PENDIENTE DE APROBACIÓN on screen. */
const NEW = { closeTitle: "¿Es para tu proyecto?", closeText: "Cuéntanos tu idea y te ayudamos a definir la propuesta.", cta: "Hablemos" };

const nameOf = (p: Pack, locale: Locale) => p.name[locale].replace(/^Pack\s+/i, "");

export function LabPackDetail({ locale, pack, base = "packs" }: { locale: Locale; pack: Pack; base?: string }) {
  const a = art[pack.slug];
  const name = nameOf(pack, locale);
  return (
    <>
      <div className="pd-back">
        <div className="wrap">
          <Link href={labHref(locale, base)} className="t-mono">
            ← Volver a Packs
          </Link>
        </div>
      </div>

      <header className="pd-hero">
        <Image src={a.hero.src} alt={a.hero.alt} fill priority sizes="100vw" quality={72} className="object-cover" />
        <span className="lb-credit t-mono">{a.hero.credit}</span>
        <div className="pd-hero-in wrap">
          <p className="t-mono text-rec">Pack</p>
          <h1 className="t-credit">{name}</h1>
          <p className="t-lead">{pack.forWhom[locale]}</p>
        </div>
      </header>

      <section className="pd-inc" aria-labelledby="pd-inc-t">
        <div className="wrap">
          <div>
            <h2 id="pd-inc-t" className="t-credit">
              Qué incluye
            </h2>
            <ol className="pd-list">
              {pack.includes[locale].map((x, i) => (
                <li key={x}>
                  <span className="n" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {x}
                </li>
              ))}
            </ol>
            {pack.optional && <p className="pd-opt">{pack.optional[locale]}.</p>}
            <p className="pd-who t-mono">Sin precios publicados: cada pack se presupuesta según alcance, frecuencia y canales.</p>
          </div>
          <div className={`pd-art pd-art--${a.art}`}>
            {a.support.map((p) => (
              <span key={p.src}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 861px) 38vw, 92vw" quality={72} className="object-cover" />
                <span className="lb-credit t-mono">{p.credit}</span>
              </span>
            ))}
          </div>
        </div>
        <p className="wrap lb-note t-mono">
          Fotografías de proyectos reales; su asociación con este pack está pendiente de aprobación. <Pend />
        </p>
      </section>

      <section className="pd-close" aria-labelledby="pd-close-t">
        <div className="wrap">
          <h2 id="pd-close-t" className="t-credit">
            {NEW.closeTitle}
          </h2>
          <div>
            <p>{NEW.closeText}</p>
            <div className="pd-pend">
              <Pend />
            </div>
          </div>
          <Link href={`${href.page(locale, "contact")}?pack=${pack.slug}`} className="cta-slab" data-track="pack-detail-cta" data-pack={pack.slug}>
            <span>{NEW.cta}</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}

export const packBySlug = (slug: string) => packs.find((p) => p.slug === slug);
export const packSlugs = packs.map((p) => p.slug);
