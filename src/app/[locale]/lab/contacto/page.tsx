import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { LabContact } from "@/views/lab/LabContact";

export const metadata: Metadata = { title: "Lab · Contacto", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <LabContact locale={await localeFor(params, "es")} />;
}
