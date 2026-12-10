import Image from "next/image";
import "@/components/work/work.css";
import { ClosingBlock } from "@/components/ClosingBlock";
import { MethodCarousel } from "@/components/studio/MethodCarousel";
import { t } from "@/content/copy";
import { studioCopy, studioImages } from "@/content/studio-page";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const studioMeta = (locale: Locale) =>
  pageMetadata({
    locale,
    title: t(locale).studio.title,
    description: t(locale).studio.lead.slice(0, 158).replace(/\s+\S*$/, "") + "…",
    paths: { es: href.page("es", "studio"), en: href.page("en", "studio") },
  });

/**
 * Estudio. Backgrounds alternate with intent: hero (ink) → method (paper) → direction (ink) → team (paper) → close (ink).
 * Reference images are labelled on the page and listed for replacement in src/content/studio-page.ts.
 */
export function StudioView({ locale }: { locale: Locale }) {
  const c = studioCopy[locale];
  const base = t(locale).studio;
  const steps = c.steps.map((s, k) => ({ ...s, img: studioImages.steps[k] }));
  return (
    <>
      <section className="sd-hero" aria-labelledby="studio-title">
        <div className="sd-hero-img">
          <Image src={studioImages.hero} alt={c.heroAlt} fill priority sizes="100vw" quality={70} className="object-cover" />
        </div>
        <div className="sd-hero-txt">
          <p className="t-mono">
            <span className="text-rec">24SHOOTS</span> / {base.title}
          </p>
          <h1 id="studio-title" className="t-credit">
            {base.title}
          </h1>
          <p className="t-lead">{c.lead}</p>
        </div>
        <span className="wk-credit">{c.heroCredit}</span>
      </section>

      <section className="on-paper sd-method" aria-labelledby="method-title">
        <div className="wrap">
          <div className="sd-head">
            <div>
              <p className="t-mono text-rec-deep">{c.methodKicker}</p>
              <h2 id="method-title" className="t-credit">
                {c.methodTitle}
              </h2>
            </div>
          </div>
          <MethodCarousel
            steps={steps}
            labels={{ list: c.methodLabel, prev: c.prev, next: c.next, ref: c.ref, goTo: c.steps.map((s, k) => c.goTo(k + 1, s.k)) }}
          />
        </div>
      </section>

      <section className="sd-dir" aria-labelledby="dir-title">
        <div className="sd-dir-img">
          <Image src={studioImages.founder} alt={c.portraitAlt} fill sizes="(min-width: 861px) 50vw, 45vw" quality={70} />
          <span className="sd-ref">{c.portraitRef}</span>
        </div>
        <div className="sd-dir-txt">
          <p className="t-mono text-ash">{c.dirKicker}</p>
          <h2 id="dir-title" className="t-credit">
            Javier Renovell
          </h2>
          <span className="sd-role">{c.founder}</span>
        </div>
      </section>

      <section className="on-paper sd-team" aria-labelledby="team-title">
        <div className="wrap sd-team-in">
          <div>
            <p className="t-mono text-rec-deep">{c.teamKicker}</p>
            <h2 id="team-title" className="t-credit">
              {c.teamTitle}
            </h2>
            <p className="sd-team-p">{t(locale).studio.agencies}</p>
          </div>
          <ul className="sd-gal" aria-label={c.teamLabel}>
            {studioImages.team.map((src) => (
              <li key={src}>
                <Image src={src} alt="" fill sizes="(min-width: 861px) 40vw, 78vw" quality={70} />
                <span className="sd-ref">{c.ref}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBlock locale={locale} title={c.closing} tone="dark" />
    </>
  );
}
