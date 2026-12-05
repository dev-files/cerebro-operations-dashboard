import { createFileRoute } from "@tanstack/react-router";
import { VEILLE } from "@/lib/mock-data";
import { pageHead } from "@/lib/head";
import { Empty, OpenDecision, PageHeader, Pill, Table, td, useIsEmpty } from "@/components/ui-bits";

export const Route = createFileRoute("/veille")({
  head: pageHead("Veille", "État des sources surveillées par Cerebro."),
  component: () => {
    const empty = useIsEmpty();
    return (
      <div>
        <PageHeader title="Veille" subtitle="Sources surveillées, échéances, nouveautés et erreurs.">
          <OpenDecision text="fréquence de vérification par source" />
        </PageHeader>
        {empty ? <Empty /> : (
          <Table head={["Source", "Dernière vérification", "Prochaine échéance", "Nouveautés", "Erreurs"]}>
            {VEILLE.map((s) => (
              <tr key={s.source}>
                <td className={`${td} font-medium`}>{s.source}</td>
                <td className={`${td} font-mono text-xs`}>{s.last}</td>
                <td className={`${td} text-xs`}>{s.next}</td>
                <td className={`${td} font-mono`}>{s.news || "—"}</td>
                <td className={td}>{s.errors ? <Pill value="erreur" /> : <span className="text-muted-foreground">—</span>} {s.errors > 0 && <span className="text-xs text-muted-foreground">{s.errors} échecs (page inaccessible)</span>}</td>
              </tr>
            ))}
          </Table>
        )}
      </div>
    );
  },
});
