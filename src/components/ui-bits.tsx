import type { ReactNode } from "react";
import { useDemo } from "./demo-context";

const tone: Record<string, string> = {
  critique: "bg-crit/12 text-crit border-crit/30",
  "en panne": "bg-crit/12 text-crit border-crit/30",
  erreur: "bg-crit/12 text-crit border-crit/30",
  élevé: "bg-crit/12 text-crit border-crit/30",
  attention: "bg-warn/15 text-warn-foreground border-warn/40",
  dégradé: "bg-warn/15 text-warn-foreground border-warn/40",
  "en retard": "bg-warn/15 text-warn-foreground border-warn/40",
  moyen: "bg-warn/15 text-warn-foreground border-warn/40",
  sain: "bg-ok/12 text-ok border-ok/30",
  faible: "bg-ok/12 text-ok border-ok/30",
};

export function Pill({ value }: { value: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center rounded-sm border px-1.5 py-0.5 text-[11px] font-medium ${tone[value] ?? "border-border bg-muted text-muted-foreground"}`}>
      {value}
    </span>
  );
}

export function OpenDecision({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-sm border border-dashed border-decision bg-decision/10 px-1.5 py-0.5 text-[11px] text-decision" title="Décision encore ouverte">
      ◆ Décision ouverte : {text}
    </span>
  );
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle: string; children?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

export function Empty({ text = "Rien de nouveau." }: { text?: string }) {
  return (
    <div className="rounded-md border border-dashed bg-card px-4 py-10 text-center">
      <p className="text-sm font-medium">{text}</p>
      <p className="mt-1 text-xs text-muted-foreground">Tous les outils ont tourné sans exception.</p>
    </div>
  );
}

export function useIsEmpty() {
  return useDemo().mode === "vide";
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-md border bg-card">
      <table className="w-full text-sm">
        <thead className="bg-muted/60 text-left text-xs text-muted-foreground">
          <tr>{head.map((h) => <th key={h} className="whitespace-nowrap px-3 py-2 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y">{children}</tbody>
      </table>
    </div>
  );
}
export const td = "px-3 py-2 align-top";
