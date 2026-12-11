import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabHomeD } from "@/views/lab/LabHome";

export const metadata: Metadata = { title: "Lab · Home D (embudo completo)", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabHomeD locale={await localeFor(params, "es")} />;
}
