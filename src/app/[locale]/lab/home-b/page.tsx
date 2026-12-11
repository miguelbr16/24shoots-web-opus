import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabHomeB } from "@/views/lab/LabHome";

export const metadata: Metadata = { title: "Lab · Home B", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabHomeB locale={await localeFor(params, "es")} />;
}
