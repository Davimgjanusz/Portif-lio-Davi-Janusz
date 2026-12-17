import type { Metadata } from "next";
import ApponoDemo from "@/components/demos/ApponoDemo";

export const metadata: Metadata = {
  title: "Demo — Appono",
  description:
    "Demonstração interativa do fluxo de reserva com pedido antecipado, com dados fictícios.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ApponoDemo />;
}
