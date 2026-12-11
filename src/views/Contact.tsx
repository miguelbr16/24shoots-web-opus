import Image from "next/image";
import "@/components/sections/sections.css";
import { ContactForm } from "@/components/ContactForm";
import { t } from "@/content/copy";
import { href, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const contactMeta = (locale: Locale) =>
  pageMetadata({
    locale,
    title: t(locale).contactPage.title,
    description:
      locale === "es"
        ? "Cuéntanos tu evento, contenido o campaña. Estudio creativo en Valencia. info@24shoots.es"
        : "Tell us about your event, content or campaign. Creative studio in Valencia, Spain. info@24shoots.es",
    paths: { es: href.page("es", "contact"), en: href.page("en", "contact") },
  });

export function ContactView({ locale }: { locale: Locale }) {
  const c = t(locale).contactPage;
  const es = locale === "es";
  const wa = `https://wa.me/${site.contact.phone.replace("+", "")}`;
  return (
    <>
      <header className="ld-hero ct-hero">
        <Image
          src="/media/imperia-scm/stills/02.jpg"
          alt={es ? "Cámara de vídeo grabando un evento corporativo" : "Video camera filming a corporate event"}
          fill
          priority
          sizes="100vw"
          quality={82}
          className="object-cover"
        />
        <div className="ld-hero-in wrap">
          <p className="t-mono text-rec">24SHOOTS / {t(locale).nav.contact}</p>
          <h1 className="t-credit">{c.title}</h1>
          <p className="t-lead">{c.lead}</p>
        </div>
      </header>

      <section id="contacto" className="lb-sec on-paper ct-sec">
        <div className="wrap ct-grid2">
          <aside className="ct-info" aria-labelledby="ct-direct-t">
            <h2 id="ct-direct-t" className="t-mono">
              {c.directTitle}
            </h2>
            <address className="not-italic">
              <a className="ct-mail2" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
              <p className="ct-row2">
                <span className="t-mono">{c.phone}</span>
                <span>
                  <a href={`tel:${site.contact.phone}`}>{site.contact.phoneDisplay}</a> ·{" "}
                  <a href={wa} rel="noopener" target="_blank">
                    WhatsApp
                  </a>
                </span>
              </p>
              <p className="ct-row2">
                <span className="t-mono">Instagram</span>
                <span>
                  <a href={site.contact.instagram} rel="me noopener" target="_blank">
                    {site.contact.instagramHandle}
                  </a>
                </span>
              </p>
              <p className="ct-row2">
                <span className="t-mono">{c.based}</span>
                <span>{site.city[locale]}</span>
              </p>
            </address>
          </aside>
          <div className="ct-card">
            <h2 className="t-credit ct-card-t">{es ? "Pedir presupuesto" : "Request a quote"}</h2>
            <ContactForm locale={locale} idPrefix="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
