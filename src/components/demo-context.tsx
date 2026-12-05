import { createContext, useContext, useState, type ReactNode } from "react";

type Mode = "fictif" | "vide";
const Ctx = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({ mode: "fictif", setMode: () => {} });

export function DemoProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("fictif");
  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}
export const useDemo = () => useContext(Ctx);
