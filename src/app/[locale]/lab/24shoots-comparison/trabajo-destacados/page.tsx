import { localeFor } from "@/lib/page";
import { WorkSelect } from "@/lab/compare/WorkSelect";

export default async function TrabajoDestacados({ params }: { params: Promise<{ locale: string }> }) {
  await localeFor(params, "es");
  return <WorkSelect />;
}
