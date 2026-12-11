import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabServicesB } from "@/views/lab/LabServicesB";

export const metadata: Metadata = { title: "Lab · Servicios (B, tarjetas altas)", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabServicesB locale={await localeFor(params)} />;
}
