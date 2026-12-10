import type { Metadata } from "next";
import "@/lab/compare/lab.css";

export const metadata: Metadata = { title: "Laboratorio de comparación — 24SHOOTS", robots: { index: false, follow: false } };

/**
 * Comparison lab (A: current site captures · B: user's proposal · C: Claude's proposal).
 * Isolated: hides the live site's header, footer and WhatsApp button only inside this route.
 */
export default function LabCompareLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`body>header,body>footer,body>div:has(>button[data-track="whatsapp_open"]){display:none!important}#main{padding-top:0!important}`}</style>
      {children}
    </>
  );
}
