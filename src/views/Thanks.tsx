import Link from "next/link";
import "@/components/sections/sections.css";
import { Pend } from "@/components/sections/Pend";
import { href, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

/** Page shown after a successful enquiry. It is not indexed; it exists so the conversion can be counted. */
const TEXT = {
  es: {
    kicker: "Mensaje recibido",
    title: "Gracias. Ya tenemos tu mensaje.",
    lead: "Te responderá una persona del equipo. Si no ves nuestra confirmación en tu bandeja de entrada, revisa la carpeta de spam.",
    next: "Qué pasa ahora",
    steps: [
      ["01", "Leemos tu proyecto", "Con calma y con lo que nos has contado."],
      ["02", "Te respondemos", "Una persona del equipo, no un formulario automático."],
      ["03", "Recibes una propuesta", "Con lo que necesitas para decidir."],
    ],
    work: "Ver trabajo",
    home: "Volver al inicio",
    direct: "¿Algo urgente? Escríbenos a",
    pending: "Pendiente de aprobación: textos y diseño",
  },
  en: {
    kicker: "Message received",
    title: "Thank you. We have your message.",
    lead: "A person from the team will reply to you. If you do not see our confirmation in your inbox, check your spam folder.",
    next: "What happens next",
    steps: [
      ["01", "We read your project", "Carefully, with what you have told us."],
      ["02", "We reply", "A person from the team, not an automatic form."],
      ["03", "You get a proposal", "With what you need to decide."],
    ],
    work: "See our work",
    home: "Back to home",
    direct: "Something urgent? Write to us at",
    pending: "Pending approval: copy and design",
  },
} as const;

export const thanksMeta = (locale: Locale) =>
  pageMetadata({
    locale,
    title: TEXT[locale].title,
    description: TEXT[locale].lead,
    paths: { es: href.page("es", "thanks"), en: href.page("en", "thanks") },
    noindex: true,
  });

export function ThanksView({ locale }: { locale: Locale }) {
  const c = TEXT[locale];
  return (
    <section className="lb-sec on-paper th-sec" aria-labelledby="th-title">
      <div className="wrap th-in">
        <p className="t-mono text-rec-deep">{c.kicker}</p>
        <h1 id="th-title" className="t-credit">
          {c.title}
        </h1>
        <p className="t-lead th-lead">{c.lead}</p>
        <h2 className="t-mono th-next-t">{c.next}</h2>
        <ol className="hm-next th-next">
          {c.steps.map(([n, k, d]) => (
            <li key={n}>
              <span className="t-credit">{n}</span>
              <span>
                <b>{k}</b>
                <small>{d}</small>
              </span>
            </li>
          ))}
        </ol>
        <div className="th-ctas">
          <Link href={href.page(locale, "work")} className="cta-slab cta-slab--ink">
            <span>{c.work}</span>
            <span aria-hidden>→</span>
          </Link>
          <Link href={href.home(locale)} className="cta-slab cta-slab--ghost">
            <span>{c.home}</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
        <p className="th-direct">
          {c.direct} <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </p>
        <p className="lb-note t-mono">
          <Pend>{c.pending}</Pend>
        </p>
      </div>
    </section>
  );
}
