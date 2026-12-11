import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabHomeC } from "@/views/lab/LabHome";

export const metadata: Metadata = { title: "Lab · Home C (embudo)", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabHomeC locale={await localeFor(params, "es")} />;
}
