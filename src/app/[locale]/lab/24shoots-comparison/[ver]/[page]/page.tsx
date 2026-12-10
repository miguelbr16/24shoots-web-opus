import { notFound } from "next/navigation";
import { localeFor } from "@/lib/page";
import { PAGES, type PageKey } from "@/lab/compare/data";
import { BPage } from "@/lab/compare/B";
import { CPage } from "@/lab/compare/C";

export const dynamicParams = false;
export const generateStaticParams = () => ["b", "c"].flatMap((ver) => PAGES.map(([page]) => ({ ver, page })));

export default async function Proto({ params }: { params: Promise<{ locale: string; ver: string; page: string }> }) {
  await localeFor(params, "es");
  const { ver, page } = await params;
  if (!PAGES.some(([k]) => k === page)) notFound();
  if (ver === "b") return <BPage page={page as PageKey} />;
  if (ver === "c") return <CPage page={page as PageKey} />;
  notFound();
}
