"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Evita divergencia de hidratacao: o tema real so e conhecido no cliente.
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  // O novo tema se abre em círculo a partir do botão, onde o navegador suporta.
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) {
      setTheme(next);
      return;
    }

    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const root = document.documentElement;
    root.style.setProperty("--tema-x", `${x}px`);
    root.style.setProperty("--tema-y", `${y}px`);
    root.style.setProperty("--tema-raio", `${radius}px`);
    document.startViewTransition(() => {
      // A classe muda já aqui para entrar na foto da transição.
      root.classList.toggle("dark", next === "dark");
      setTheme(next);
    });
  };

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="h-11 w-11 rounded-[10px] border border-slate-300 dark:border-slate-700"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      title={isDark ? "Modo claro" : "Modo escuro"}
      className="btn-base hover:text-accent-text h-11 w-11 border border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600"
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px]" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
