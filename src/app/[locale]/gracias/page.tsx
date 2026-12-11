import { localeFor, type LocaleParams } from "@/lib/page";
import { ThanksView, thanksMeta } from "@/views/Thanks";

export async function generateMetadata({ params }: { params: LocaleParams }) {
  return thanksMeta(await localeFor(params, "es"));
}

export default async function Page({ params }: { params: LocaleParams }) {
  const locale = await localeFor(params, "es");
  return <ThanksView locale={locale} />;
}
