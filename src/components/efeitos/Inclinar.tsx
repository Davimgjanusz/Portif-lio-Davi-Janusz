"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** Inclina o conteúdo em 3D conforme o cursor. Só com mouse; o CSS desliga no movimento reduzido. */
export default function Inclinar({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const aoMover = (evento: PointerEvent<HTMLDivElement>) => {
    if (evento.pointerType !== "mouse" || !ref.current) return;
    const caixa = evento.currentTarget.getBoundingClientRect();
    const x = (evento.clientX - caixa.left) / caixa.width - 0.5;
    const y = (evento.clientY - caixa.top) / caixa.height - 0.5;
    ref.current.style.setProperty("--ix", x.toFixed(3));
    ref.current.style.setProperty("--iy", y.toFixed(3));
  };
  const aoSair = () => {
    ref.current?.style.setProperty("--ix", "0");
    ref.current?.style.setProperty("--iy", "0");
  };

  return (
    <div
      onPointerMove={aoMover}
      onPointerLeave={aoSair}
      className={`[perspective:1200px] ${className}`}
    >
      <div ref={ref} className="inclinar">
        {children}
      </div>
    </div>
  );
}
