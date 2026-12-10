import { localeFor } from "@/lib/page";
import { Shell } from "@/lab/compare/Shell";
import { aShots } from "@/lab/compare/a-shots";

export default async function LabCompare({ params }: { params: Promise<{ locale: string }> }) {
  await localeFor(params, "es");
  return <Shell shots={aShots} />;
}
