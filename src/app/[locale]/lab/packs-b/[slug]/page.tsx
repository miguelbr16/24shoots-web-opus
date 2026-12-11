import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { localeFor } from "@/lib/page";
import { LabPackDetail, packBySlug, packSlugs } from "@/views/lab/LabPackDetail";

export const dynamicParams = false;
export const generateStaticParams = () => packSlugs.map((slug) => ({ slug }));
export const metadata: Metadata = { title: "Lab · Detalle de pack (B)", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const locale = await localeFor(params);
  const pack = packBySlug((await params).slug);
  if (!pack) notFound();
  return <LabPackDetail locale={locale} pack={pack} base="packs-b" />;
}
