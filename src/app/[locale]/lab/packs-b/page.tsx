import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabPacksB } from "@/views/lab/LabPacksB";

export const metadata: Metadata = { title: "Lab · Packs (B, tarjetas altas)", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabPacksB locale={await localeFor(params)} />;
}
