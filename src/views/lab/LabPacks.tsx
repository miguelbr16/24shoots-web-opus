import Image from "next/image";
import Link from "next/link";
import "@/components/lab/lab.css";
import { LabPackBoard, type BoardPack } from "@/components/lab/LabPackBoard";
import { ClosingBlock } from "@/components/ClosingBlock";
import { compare, packs } from "@/content/packs";
import { href, type Locale } from "@/lib/i18n";

/** Text written for this lab version. Every block that uses it carries the PENDIENTE tag. */
const NEW = {
  lead: "Para marcas que necesitan contenido cada mes. Cada pack se presupuesta según alcance, frecuencia y canales.",
  photoNote: "Fotografías de proyectos reales. La asociación de cada foto con su pack está pendiente de aprobación.",
  closeTitle: "¿Hablamos de tu pack?",
  bridge: "¿Un proyecto puntual, como un evento o una campaña? Mira los servicios.",
};

const photos: Record<string, { img: string; alt: string; credit: string }> = {
  completo: { img: "/media/home/line-brand.jpg", alt: "Rótulo dorado de Oceans Social Club sobre una pared oscura", credit: "Oceans Social Club" },
  audiovisual: { img: "/media/home/aurum-1.jpg", alt: "Vista aérea con dron de una casa de campo valenciana", credit: "Aurum Capital Properties" },
  community: { img: "/media/home/physem-2.jpg", alt: "Pies sobre la línea de salida pintada en el suelo de Physem VLC", credit: "Physem VLC" },
};

export const labHref = (locale: Locale, path: string) => `${locale === "es" ? "" : "/en"}/lab/${path}`;

const short = (name: string) => name.replace(/^Pack\s+/i, "");

export function Pend({ children = "Pendiente de aprobación" }: { children?: string }) {
  return <span className="lb-pend t-mono">{children}</span>;
}

export function LabPacks({ locale }: { locale: Locale }) {
  const cards: BoardPack[] = packs.map((p, k) => ({
    slug: p.slug,
    name: short(p.name[locale]),
    forWhom: p.forWhom[locale],
    img: photos[p.slug].img,
    imgAlt: photos[p.slug].alt,
    credit: photos[p.slug].credit,
    href: `${href.page(locale, "contact")}?pack=${p.slug}`,
    detail: labHref(locale, `packs/${p.slug}`),
    rows: compare.map((r) => r.has[k]),
  }));
  return (
    <>
      <header className="lb-hero">
        <Image src="/media/home/hero-wide.jpg" alt="Montaje de proyectos reales: Oceans Social Club, Alex Navarro y Physem VLC" fill priority sizes="100vw" quality={70} className="object-cover" />
        <div className="lb-hero-in wrap">
          <p className="t-mono text-rec">24SHOOTS / Packs</p>
          <h1 className="t-credit">Packs</h1>
          <p className="t-lead">{NEW.lead}</p>
          <Pend />
        </div>
      </header>

      <section className="lb-sec on-paper" aria-labelledby="lb-title">
        <div className="wrap">
          <h2 id="lb-title" className="sr-only">
            Qué incluye cada pack
          </h2>
          <LabPackBoard
            packs={cards}
            labels={{
              rows: compare.map((r) => r.label[locale]),
              ask: "Pedir propuesta",
              more: "Ver detalle",
              yes: "Incluido",
              no: "No incluido",
              opt: "Opcional",
              list: "Packs",
              prev: "Pack anterior",
              next: "Pack siguiente",
              photoNote: NEW.photoNote,
            }}
          />
          <p className="lb-note t-mono">
            {NEW.photoNote} <Pend />
          </p>
        </div>
      </section>

      <section className="lb-bridge">
        <div className="wrap">
          <p className="t-h3">{NEW.bridge}</p>
          <Pend />
          <Link className="cta-slab cta-slab--ghost" href={href.page(locale, "services")}>
            <span>Servicios</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
      <ClosingBlock locale={locale} tone="dark" title={NEW.closeTitle} />
      <div className="lb-pend-strip wrap">
        <Pend>Pendiente de aprobación: título y texto del cierre</Pend>
      </div>
    </>
  );
}
