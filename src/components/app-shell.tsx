import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useDemo } from "./demo-context";

const NAV = [
  { to: "/", label: "Vue d'ensemble" },
  { to: "/veille", label: "Veille" },
  { to: "/opscheck", label: "OpsCheck" },
  { to: "/revuecode", label: "RevueCode" },
  { to: "/inboxops", label: "InboxOps" },
  { to: "/outils", label: "Outils" },
  { to: "/architecture", label: "Architecture" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { mode, setMode } = useDemo();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-decision/10 px-4 py-1 text-center text-[11px] text-decision">
        Prototype — données fictives uniquement. Aucune action externe n'est exécutée.
      </div>
      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 md:flex-row md:items-center md:gap-6">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-sm font-semibold tracking-tight">◉ Cerebro Tools</span>
            <div className="flex rounded-md border p-0.5 text-xs md:hidden">
              <ModeToggle mode={mode} setMode={setMode} />
            </div>
          </div>
          <nav className="-mx-1 flex gap-1 overflow-x-auto text-sm">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
                className="whitespace-nowrap rounded-md px-2.5 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto hidden rounded-md border p-0.5 text-xs md:flex">
            <ModeToggle mode={mode} setMode={setMode} />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-5">{children}</main>
    </div>
  );
}

function ModeToggle({ mode, setMode }: { mode: string; setMode: (m: "fictif" | "vide") => void }) {
  const b = (m: "fictif" | "vide", label: string) => (
    <button type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
      className={`rounded px-2 py-0.5 ${mode === m ? "bg-muted font-medium text-foreground" : "text-muted-foreground"}`}>
      {label}
    </button>
  );
  return <>{b("fictif", "Données fictives")}{b("vide", "Rien de nouveau")}</>;
}
