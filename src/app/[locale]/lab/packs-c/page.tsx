import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabPacksC } from "@/views/lab/LabPacksC";

export const metadata: Metadata = { title: "Lab · Packs (C, con presupuesto)", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabPacksC locale={await localeFor(params)} />;
}
