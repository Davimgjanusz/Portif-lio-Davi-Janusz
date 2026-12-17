"use client";

import { useEffect, useRef } from "react";

/** Conta até o número quando aparece. O HTML já sai do servidor com o valor final. */
export default function Contador({ valor }: { valor: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const no = ref.current;
    const partes = /^(\d+)(.*)$/.exec(valor);
    if (!no || !partes) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const total = Number(partes[1]);
    let quadro = 0;
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;
      observador.disconnect();
      const inicio = performance.now();
      const passo = (agora: number) => {
        const p = Math.min(1, (agora - inicio) / 1400);
        no.textContent = `${Math.round(total * (1 - (1 - p) ** 4))}${partes[2]}`;
        if (p < 1) quadro = requestAnimationFrame(passo);
      };
      quadro = requestAnimationFrame(passo);
    });
    observador.observe(no);

    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
      no.textContent = valor;
    };
  }, [valor]);

  return (
    <span ref={ref} className="tabular-nums">
      {valor}
    </span>
  );
}
