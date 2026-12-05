import { createFileRoute } from "@tanstack/react-router";
import { INBOX } from "@/lib/mock-data";
import { pageHead } from "@/lib/head";
import { Empty, OpenDecision, PageHeader, Pill, Table, td, useIsEmpty } from "@/components/ui-bits";

export const Route = createFileRoute("/inboxops")({
  head: pageHead("InboxOps", "Courriels triés par urgence, échéance et montant."),
  component: () => {
    const empty = useIsEmpty();
    return (
      <div>
        <PageHeader title="InboxOps" subtitle="Lecture seule : aucun envoi, aucune suppression.">
          <OpenDecision text="accès IMAP ou API" />
        </PageHeader>
        {empty ? <Empty text="Boîte triée — rien à traiter." /> : (
          <Table head={["Urgence", "Expéditeur", "Objet", "Échéance", "Montant", "Action requise"]}>
            {INBOX.map((m) => (
              <tr key={m.subject}>
                <td className={td}><Pill value={m.urgency} /></td>
                <td className={`${td} whitespace-nowrap font-medium`}>{m.from}</td>
                <td className={td}>{m.subject}</td>
                <td className={`${td} font-mono text-xs`}>{m.due}</td>
                <td className={`${td} whitespace-nowrap font-mono text-xs`}>{m.amount}</td>
                <td className={`${td} text-xs`}>{m.action}</td>
              </tr>
            ))}
          </Table>
        )}
      </div>
    );
  },
});
