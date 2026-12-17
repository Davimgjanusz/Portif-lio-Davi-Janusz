import type { ReactNode } from "react";
import "./demos.css";

/** Layout comum às rotas de demonstração — carrega os temas dos sistemas. */
export default function DemosLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
