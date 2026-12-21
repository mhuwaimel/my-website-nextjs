import type { ReactNode } from "react";

export function Chapter({ number, label, children }: {
  number: string; label: string; children: ReactNode;
}) {
  return (
    <section className="chapter">
      <div className="margin-note" aria-hidden>
        <span className="star8 size-6 bg-accent" />
        <span className="chapter-number" dir="ltr">{number}</span>
        <span>{label}</span>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
