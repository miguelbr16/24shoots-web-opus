/** Marks text or design that is still pending client approval. */
export function Pend({ children = "Pendiente de aprobación" }: { children?: string }) {
  return <span className="lb-pend t-mono">{children}</span>;
}
