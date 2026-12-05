import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { FEED, TOOLS, TOOL_IDS, type FeedEvent, type Severity } from "@/lib/mock-data";
import { pageHead } from "@/lib/head";
import { Empty, OpenDecision, PageHeader, Pill, useIsEmpty } from "@/components/ui-bits";

export const Route = createFileRoute("/")({
  head: pageHead("Vue d'ensemble", "Flux unifié des nouveautés et exceptions des outils de Cerebro."),
  component: Overview,
});

const SEVS: Severity[] = ["critique", "attention", "info"];

function Overview() {
  const empty = useIsEmpty();
  const [tool, setTool] = useState<string>("tous");
  const [sev, setSev] = useState<string>("toutes");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<FeedEvent | null>(null);
  const base = empty ? [] : FEED;
  const list = useMemo(() => base.filter((e) =>
    (tool === "tous" || e.tool === tool) && (sev === "toutes" || e.severity === sev) &&
    (q === "" || `${e.title} ${e.proof} ${e.action}`.toLowerCase().includes(q.toLowerCase()))), [base, tool, sev, q]);

  const stats = [
    { label: "Exceptions ouvertes", value: empty ? 0 : FEED.filter((e) => e.severity !== "info").length },
    { label: "Outils sains", value: `${empty ? TOOLS.length : TOOLS.filter((t) => t.state === "sain").length}/${TOOLS.length}` },
    { label: "Outils en retard", value: empty ? 0 : TOOLS.filter((t) => t.state !== "sain").length },
    { label: "Dernier passage", value: "07:42" },
  ];

  return (
    <div>
      <PageHeader title="Vue d'ensemble" subtitle="Nouveautés et exceptions de tous les outils, du plus récent au plus ancien." />
      <div className="mb-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-md border bg-card px-3 py-2">
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className="font-mono text-xl font-semibold">{s.value}</div>
          </div>
        ))}
      </div>
      <div className="mb-3 flex flex-col gap-2 sm:flex-row">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher dans le flux…" aria-label="Rechercher dans le flux"
          className="h-8 min-w-0 flex-1 rounded-md border bg-card px-2.5 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
        <select aria-label="Filtrer par outil" value={tool} onChange={(e) => setTool(e.target.value)} className="h-8 rounded-md border bg-card px-2 text-sm">
          <option value="tous">Tous les outils</option>
          {TOOL_IDS.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select aria-label="Filtrer par sévérité" value={sev} onChange={(e) => setSev(e.target.value)} className="h-8 rounded-md border bg-card px-2 text-sm">
          <option value="toutes">Toutes sévérités</option>
          {SEVS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {list.length === 0 ? (
        <Empty text={base.length === 0 ? "Rien de nouveau." : "Aucun événement ne correspond aux filtres."} />
      ) : (
        <ul className="divide-y rounded-md border bg-card">
          {list.map((e) => (
            <li key={e.id}>
              <button type="button" onClick={() => setSel(e)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 px-3 py-2.5 text-left hover:bg-muted/50 md:grid-cols-[90px_90px_minmax(0,1fr)_minmax(0,220px)_70px]">
                <span className="md:order-none"><Pill value={e.severity} /></span>
                <span className="order-first hidden font-mono text-xs text-muted-foreground md:order-none md:block md:pt-0.5">{e.tool}</span>
                <span className="col-span-2 min-w-0 md:col-span-1">
                  <span className="block truncate text-sm font-medium">{e.title}</span>
                  <span className="block truncate text-xs text-muted-foreground">{e.proof}</span>
                  {e.openDecision && <span className="mt-1 block"><OpenDecision text={e.openDecision} /></span>}
                </span>
                <span className="col-span-2 truncate text-xs md:col-span-1 md:pt-0.5">→ {e.action}</span>
                <span className="row-start-1 col-start-2 text-right font-mono text-xs text-muted-foreground md:row-auto md:col-auto md:pt-0.5">{e.time}<span className="md:hidden"> · {e.tool}</span></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {sel && <DetailPanel e={sel} onClose={() => setSel(null)} />}
    </div>
  );
}

function DetailPanel({ e, onClose }: { e: FeedEvent; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-30 flex justify-end bg-foreground/20" onClick={onClose}>
      <aside role="dialog" aria-label="Détail de l'événement" onClick={(ev) => ev.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto border-l bg-background p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs text-muted-foreground">{e.tool} · {e.time}</span>
          <button type="button" onClick={onClose} className="rounded px-2 py-1 text-sm hover:bg-muted">Fermer</button>
        </div>
        <Pill value={e.severity} />
        <h2 className="mt-2 text-base font-semibold">{e.title}</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div><dt className="text-xs text-muted-foreground">Preuve</dt><dd className="font-mono text-xs">{e.proof}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Action requise</dt><dd>{e.action}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Détails</dt><dd className="text-muted-foreground">{e.details}</dd></div>
        </dl>
        {e.openDecision && <div className="mt-4"><OpenDecision text={e.openDecision} /></div>}
        <p className="mt-6 rounded-md border border-dashed p-3 text-xs text-muted-foreground">Prototype : aucune action n'est déclenchée depuis ce panneau. Événement fictif.</p>
      </aside>
    </div>
  );
}
