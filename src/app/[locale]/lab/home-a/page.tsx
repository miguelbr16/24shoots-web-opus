import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabHomeA } from "@/views/lab/LabHome";

export const metadata: Metadata = { title: "Lab · Home A", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabHomeA locale={await localeFor(params, "es")} />;
}
