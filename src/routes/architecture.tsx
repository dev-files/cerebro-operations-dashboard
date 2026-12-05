import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { OpenDecision, PageHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/architecture")({
  head: pageHead("Architecture", "Service unique modulaire contre hybride isolé."),
  component: Arch,
});

const MODS = ["Veille", "OpsCheck", "RevueCode", "InboxOps", "DocCheck", "CerebroOps", "ScienceShorts"];

function Box({ label, kind }: { label: string; kind: "deploy" | "db" | "secret" }) {
  const c = { deploy: "border-primary/50", db: "border-ok/50 bg-ok/5", secret: "border-warn/60 bg-warn/5" }[kind];
  return <span className={`rounded-sm border px-1.5 py-0.5 text-[11px] ${c}`}>{label}</span>;
}

function Arch() {
  return (
    <div>
      <PageHeader title="Architecture" subtitle="Deux options pour le monorepo akimsoule/cerebro-tools.">
        <OpenDecision text="option retenue" />
      </PageHeader>
      <div className="mb-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
        Légende : <Box label="déploiement" kind="deploy" /> <Box label="base" kind="db" /> <Box label="secrets" kind="secret" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-md border bg-card p-4">
          <h2 className="text-sm font-semibold">A · Service unique modulaire</h2>
          <p className="text-xs text-muted-foreground">Un déploiement, une base, un coffre de secrets partagés.</p>
          <div className="mt-3 rounded-md border-2 border-primary/50 p-3">
            <div className="mb-2 flex gap-1"><Box label="1 déploiement" kind="deploy" /><Box label="1 base" kind="db" /><Box label="1 coffre" kind="secret" /></div>
            <div className="flex flex-wrap gap-1.5">{MODS.map((m) => <span key={m} className="rounded-sm bg-muted px-2 py-1 font-mono text-xs">{m}</span>)}</div>
          </div>
          <ul className="mt-3 space-y-1 text-xs"><li>+ Simple à opérer, un seul pipeline</li><li>− Une panne ou fuite de secret touche tout</li></ul>
        </section>
        <section className="rounded-md border bg-card p-4">
          <h2 className="text-sm font-semibold">B · Hybride isolé</h2>
          <p className="text-xs text-muted-foreground">Chaque module hébergé ou local garde ses frontières.</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {MODS.map((m) => (
              <div key={m} className={`rounded-md border-2 p-2 ${["RevueCode", "DocCheck", "ScienceShorts"].includes(m) ? "border-dashed border-muted-foreground/40" : "border-primary/50"}`}>
                <div className="font-mono text-xs">{m}</div>
                <div className="mt-1 flex flex-wrap gap-1"><Box label={["RevueCode", "DocCheck", "ScienceShorts"].includes(m) ? "local" : "hébergé"} kind="deploy" /><Box label="base" kind="db" /><Box label="secrets" kind="secret" /></div>
              </div>
            ))}
          </div>
          <ul className="mt-3 space-y-1 text-xs"><li>+ Isolation forte des secrets et pannes</li><li>− Plus de pipelines et d'infrastructure</li></ul>
        </section>
      </div>
      <section className="mt-4 rounded-md border bg-card p-4">
        <h2 className="text-sm font-semibold">Contrat d'événements commun</h2>
        <p className="mb-2 text-xs text-muted-foreground">Chaque outil émet ce format vers le flux unifié, quelle que soit l'option.</p>
        <pre className="overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">{`{
  "id": "evt_…",
  "tool": "OpsCheck",
  "severity": "critique | attention | info",
  "occurred_at": "2026-12-05T07:42:00-05:00",
  "title": "api.exemple-client.ca en panne",
  "proof": "HTTP 502 sur 3 contrôles",
  "action_required": "Vérifier l'hébergeur",
  "dedupe_key": "opscheck:api.exemple-client.ca:down"
}`}</pre>
        <div className="mt-2"><OpenDecision text="rétention des événements et clé de dédoublonnage" /></div>
      </section>
    </div>
  );
}
