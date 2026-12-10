import Image from "next/image";
import Link from "next/link";
import "@/components/offer/offer.css";
import { PackCompare } from "@/components/offer/PackCompare";
import { compare, packs } from "@/content/packs";
import { ClosingBlock } from "@/components/ClosingBlock";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  es: {
    title: "Packs",
    intro: "Para marcas que necesitan contenido cada mes. Cada pack se presupuesta según alcance, frecuencia y canales.",
    includes: "Incluye",
    ask: "Pedir propuesta",
    pick: "Elige un pack",
    oneOff: "¿Un proyecto puntual?",
    full: "Todo en uno",
    compareTitle: "Qué incluye cada pack",
    compareLead: "De un vistazo: lo que lleva cada uno y lo que no.",
    feature: "Qué incluye",
    yes: "Incluido",
    no: "No incluido",
    opt: "Opcional",
    note: "Sin precios publicados: cada pack se ajusta a tu marca. Para proyectos puntuales —un evento, una campaña— mira los servicios.",
    services: "Servicios",
    meta: "Pack Completo, Pack Audiovisual y Pack Community Management: contenido continuado para marcas, con presupuesto a medida. 24SHOOTS, Valencia.",
  },
  en: {
    title: "Packs",
    intro: "For brands that need content every month. Each pack is quoted to scope, frequency and channels.",
    includes: "Includes",
    ask: "Ask for a proposal",
    pick: "Pick a pack",
    oneOff: "A one-off project?",
    full: "All in one",
    compareTitle: "What each pack includes",
    compareLead: "At a glance: what each one has and what it doesn’t.",
    feature: "What’s included",
    yes: "Included",
    no: "Not included",
    opt: "Optional",
    note: "No published prices: each pack is fitted to your brand. For one-off projects —an event, a campaign— see services.",
    services: "Services",
    meta: "Full Pack, Audiovisual Pack and Community Management Pack: ongoing content for brands, quoted to scope. 24SHOOTS, Valencia.",
  },
};

export const packsMeta = (locale: Locale) =>
  pageMetadata({ locale, title: copy[locale].title, description: copy[locale].meta, paths: { es: href.page("es", "packs"), en: href.page("en", "packs") } });

/** Short names ("Pack" is implied by the page). */
const short = (name: string) => name.replace(/^Pack\s+|\s+Pack$/i, "");

const strip = ["/media/home/oceans-reel.jpg", "/media/home/alex-2.jpg", "/media/home/aurum-loop.jpg"];
const stripCredit = "Oceans Social Club · Alex Navarro · Aurum Capital Properties";

export function PacksView({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const cols = packs.map((p, i) => ({
    slug: p.slug,
    name: short(p.name[locale]),
    forWhom: p.forWhom[locale],
    badge: i === 0 ? c.full : undefined,
    href: `${href.page(locale, "contact")}?pack=${p.slug}`,
  }));
  const rows = compare.map((r) => ({ label: r.label[locale], has: r.has as ("yes" | "no" | "opt")[] }));
  return (
    <>
      <header className="pk-hero wrap">
        <div>
          <p className="t-mono text-rec">24SHOOTS / {c.title}</p>
          <h1 className="t-credit">{c.title}</h1>
          <p className="t-lead">{c.intro}</p>
        </div>
        <figure className="pk-strip" aria-label={stripCredit}>
          {strip.map((src) => (
            <span key={src}>
              <Image src={src} alt="" fill sizes="(min-width: 861px) 14vw, 30vw" quality={68} className="object-cover" />
            </span>
          ))}
          <figcaption className="t-mono">{stripCredit}</figcaption>
        </figure>
      </header>

      <section className="pk-sec" aria-label={c.compareTitle}>
        <div className="wrap">
          <PackCompare packs={cols} rows={rows} labels={{ tabs: c.pick, ask: c.ask, yes: c.yes, no: c.no, opt: c.opt }} />
        </div>
      </section>

      <section className="pk-bridge">
        <div className="wrap">
          <p className="t-mono text-ash">{c.oneOff}</p>
          <p className="t-h3">{c.note}</p>
          <Link className="cta-slab cta-slab--ghost" href={href.page(locale, "services")}>
            <span>{c.services}</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
      <ClosingBlock locale={locale} tone="dark" />
    </>
  );
}
