import { createFileRoute } from "@tanstack/react-router";
import { OPS } from "@/lib/mock-data";
import { pageHead } from "@/lib/head";
import { PageHeader, Pill, Table, td, useIsEmpty } from "@/components/ui-bits";

export const Route = createFileRoute("/opscheck")({
  head: pageHead("OpsCheck", "Sites et services surveillés : état, latence et TLS."),
  component: () => {
    const empty = useIsEmpty();
    const rows = OPS.map((o) => empty ? { ...o, state: "sain" as const, latency: o.latency ?? 180, tls: Math.max(o.tls, 30), transitions: "—" } : o);
    return (
      <div>
        <PageHeader title="OpsCheck" subtitle="Surveillance passive. Aucune réparation ni redéploiement automatique." />
        <Table head={["Service", "État", "Latence", "TLS restant", "Dernier contrôle", "Transitions récentes"]}>
          {rows.map((o) => (
            <tr key={o.name}>
              <td className={`${td} font-mono text-xs font-medium`}>{o.name}</td>
              <td className={td}><Pill value={o.state} /></td>
              <td className={`${td} font-mono text-xs`}>{o.latency === null ? "—" : `${o.latency} ms`}</td>
              <td className={`${td} font-mono text-xs ${o.tls < 14 ? "font-semibold text-crit" : ""}`}>{o.tls} j</td>
              <td className={`${td} font-mono text-xs`}>{o.last}</td>
              <td className={`${td} text-xs text-muted-foreground`}>{o.transitions}</td>
            </tr>
          ))}
        </Table>
      </div>
    );
  },
});
