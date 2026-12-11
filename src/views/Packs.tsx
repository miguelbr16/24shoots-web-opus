import { pageMetadata } from "@/lib/seo";
import { href, type Locale } from "@/lib/i18n";
import { LabPacksC } from "@/views/lab/LabPacksC";

const copy = {
  es: {
    title: "Packs",
    meta: "Pack Completo, Pack Audiovisual y Pack Community Management: contenido continuado para marcas, con presupuesto a medida. 24SHOOTS, Valencia.",
  },
  en: {
    title: "Packs",
    meta: "Full Pack, Audiovisual Pack and Community Management Pack: ongoing content for brands, quoted to scope. 24SHOOTS, Valencia.",
  },
};

export const packsMeta = (locale: Locale) =>
  pageMetadata({ locale, title: copy[locale].title, description: copy[locale].meta, paths: { es: href.page("es", "packs"), en: href.page("en", "packs") } });

/** Packs page: three photographic cards, one comparison, quote buttons that preselect the pack. */
export const PacksView = ({ locale }: { locale: Locale }) => <LabPacksC locale={locale} />;
