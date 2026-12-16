"use client";

import { useTheme } from "next-themes";
import { Toaster } from "sonner";

/** Toaster global sincronizado com o tema ativo (claro / escuro / sistema). */
export default function ToastProvider() {
  const { resolvedTheme } = useTheme();

  return (
    <Toaster
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position="bottom-right"
      richColors
      closeButton
      toastOptions={{ duration: 4500 }}
    />
  );
}
