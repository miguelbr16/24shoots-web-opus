import { notFound } from "next/navigation";
import { localeFor } from "@/lib/page";
import { PAGES, type PageKey } from "@/lab/compare/data";
import { BPage } from "@/lab/compare/B";
import { CPage } from "@/lab/compare/C";
import { DPage } from "@/lab/compare/D";
import { EPage, type EKey } from "@/lab/compare/E";
import { D_PAGES, type DPage as DKey } from "@/lab/compare/d-data";

export const dynamicParams = false;
export const generateStaticParams = () => [...["b", "c"].flatMap((ver) => PAGES.map(([page]) => ({ ver, page }))), ...D_PAGES.map((page) => ({ ver: "d", page })), { ver: "e", page: "trabajo" }, { ver: "e", page: "estudio" }];

export default async function Proto({ params }: { params: Promise<{ locale: string; ver: string; page: string }> }) {
  await localeFor(params, "es");
  const { ver, page } = await params;
  if (!PAGES.some(([k]) => k === page)) notFound();
  if (ver === "b") return <BPage page={page as PageKey} />;
  if (ver === "c") return <CPage page={page as PageKey} />;
  if (ver === "e" && (page === "trabajo" || page === "estudio")) return <EPage page={page as EKey} />;
  if (ver === "d" && (D_PAGES as readonly string[]).includes(page)) return <DPage page={page as DKey} />;
  notFound();
}
