import { createFileRoute } from "@tanstack/react-router";
import { TOOLS } from "@/lib/mock-data";
import { pageHead } from "@/lib/head";
import { OpenDecision, PageHeader, Pill } from "@/components/ui-bits";

export const Route = createFileRoute("/outils")({
  head: pageHead("Outils", "Carte des modules de Cerebro Tools."),
  component: () => (
    <div>
      <PageHeader title="Outils" subtitle="Modules, runtime, dernier passage et gain estimé." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TOOLS.map((t) => (
          <article key={t.id} className="flex flex-col rounded-md border bg-card p-3">
            <div className="flex items-center justify-between gap-2"><h2 className="font-mono text-sm font-semibold">{t.id}</h2><Pill value={t.state} /></div>
            <p className="mt-1 text-xs text-muted-foreground">{t.desc}</p>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <div><dt className="text-muted-foreground">Runtime</dt><dd>{t.runtime}</dd></div>
              <div><dt className="text-muted-foreground">Passage</dt><dd className="font-mono">{t.last}</dd></div>
              <div><dt className="text-muted-foreground">Gain</dt><dd>{t.gain}</dd></div>
            </dl>
            {t.open && <div className="mt-3"><OpenDecision text={t.open} /></div>}
          </article>
        ))}
      </div>
    </div>
  ),
});
