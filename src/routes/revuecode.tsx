import { createFileRoute } from "@tanstack/react-router";
import { REVIEWS } from "@/lib/mock-data";
import { pageHead } from "@/lib/head";
import { Empty, PageHeader, Pill, useIsEmpty } from "@/components/ui-bits";

export const Route = createFileRoute("/revuecode")({
  head: pageHead("RevueCode", "Livraisons de Claude en attente de relecture."),
  component: () => {
    const empty = useIsEmpty();
    return (
      <div>
        <PageHeader title="RevueCode" subtitle="Livraisons de Claude à relire. La fusion reste manuelle." />
        {empty ? <Empty text="Aucune livraison en attente." /> : (
          <div className="grid gap-3 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <article key={r.id} className="rounded-md border bg-card p-3">
                <div className="flex items-center justify-between gap-2"><span className="font-mono text-xs text-muted-foreground">{r.id}</span><Pill value={r.risk} /></div>
                <h2 className="mt-1 text-sm font-medium">{r.title}</h2>
                <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div><dt className="text-muted-foreground">Fichiers</dt><dd className="font-mono">{r.files}</dd></div>
                  <div><dt className="text-muted-foreground">Tests</dt><dd className="font-mono">{r.tests}</dd></div>
                  <div><dt className="text-muted-foreground">Spec</dt><dd className="font-mono">{r.spec}</dd></div>
                </dl>
                <p className="mt-3 border-t pt-2 text-xs text-muted-foreground">Risque : {r.note}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  },
});
