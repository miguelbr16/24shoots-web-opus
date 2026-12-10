import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabPacks } from "@/views/lab/LabPacks";

export const metadata: Metadata = { title: "Lab · Packs (híbrido)", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabPacks locale={await localeFor(params)} />;
}
