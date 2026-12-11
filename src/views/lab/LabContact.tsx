import Image from "next/image";
import "@/components/lab/lab.css";
import { ContactForm } from "@/components/ContactForm";
import { t } from "@/content/copy";
import { Pend } from "@/views/lab/LabPacks";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Contact, lab version: same texts and same form as production; only layout and styling change. */
export function LabContact({ locale }: { locale: Locale }) {
  const c = t(locale).contactPage;
  const wa = `https://wa.me/${site.contact.phone.replace("+", "")}`;
  return (
    <>
      <header className="ld-hero ct-hero">
        <Image src="/media/home/hero-wide.jpg" alt="Montaje de proyectos reales: Oceans Social Club, Alex Navarro y Physem VLC" fill priority sizes="100vw" quality={72} className="object-cover" />
        <div className="ld-hero-in wrap">
          <p className="t-mono text-rec">24SHOOTS / Contacto</p>
          <h1 className="t-credit">{c.title}</h1>
          <p className="t-lead">{c.lead}</p>
        </div>
      </header>

      <section id="contacto" className="lb-sec on-paper ct-sec">
        <div className="wrap ct-grid">
          <aside className="ct-direct" aria-labelledby="ct-direct-t">
            <h2 id="ct-direct-t" className="t-mono">
              {c.directTitle}
            </h2>
            <address className="not-italic">
              <a className="ct-mail" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
              <p className="ct-row">
                <span className="t-mono">{c.phone}</span>
                <span>
                  <a href={`tel:${site.contact.phone}`}>{site.contact.phoneDisplay}</a> ·{" "}
                  <a href={wa} rel="noopener" target="_blank">
                    WhatsApp
                  </a>
                </span>
              </p>
              <a className="ct-row" href={site.contact.instagram} rel="me noopener" target="_blank">
                <span className="t-mono">Instagram</span>
                <span>{site.contact.instagramHandle}</span>
              </a>
              <p className="ct-row ct-city">
                <span className="t-mono">{c.based}</span>
                <span>{site.city[locale]}</span>
              </p>
            </address>
          </aside>
          <div className="ct-form">
            <ContactForm locale={locale} idPrefix="contact" tone="paper" />
          </div>
        </div>
        <p className="wrap lb-note t-mono">
          Misma información y mismo formulario que la página actual; solo cambian la composición y el estilo. <Pend>Pendiente de aprobación: diseño</Pend>
        </p>
      </section>
    </>
  );
}
