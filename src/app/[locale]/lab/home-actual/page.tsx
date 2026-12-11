import type { Metadata } from "next";
import { localeFor, type LocaleParams } from "@/lib/page";
import { HomeStory } from "@/views/Home";

export const metadata: Metadata = { title: "Lab · Home anterior", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: LocaleParams }) {
  return <HomeStory locale={await localeFor(params, "es")} />;
}
