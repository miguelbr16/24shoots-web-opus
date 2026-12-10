import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabServices } from "@/views/lab/LabServices";

export const metadata: Metadata = { title: "Lab · Servicios (híbrido)", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabServices locale={await localeFor(params)} />;
}
