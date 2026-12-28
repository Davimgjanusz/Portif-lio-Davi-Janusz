"use client";

import { useEffect } from "react";

/**
 * Efeitos globais ligados por atributo, para as seções continuarem no servidor:
 * - data-revelar: o bloco sobe ao entrar na tela (só se estiver fora dela ao carregar);
 * - data-luz: a luz do cartão acompanha o cursor.
 * Sem JavaScript, ou com movimento reduzido, tudo aparece normalmente.
 */
export default function Efeitos() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { isIntersecting, target } of entradas) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.estado = "visivel";
          observador.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const blocos = document.querySelectorAll<HTMLElement>("[data-revelar]");
    for (const bloco of blocos) {
      if (bloco.getBoundingClientRect().top < window.innerHeight) continue;
      bloco.dataset.estado = "oculto";
      observador.observe(bloco);
    }

    const aoMover = (evento: PointerEvent) => {
      if (evento.pointerType !== "mouse") return;
      const alvo = (evento.target as Element | null)?.closest?.<HTMLElement>("[data-luz]");
      if (!alvo) return;
      const caixa = alvo.getBoundingClientRect();
      alvo.style.setProperty("--mx", `${evento.clientX - caixa.left}px`);
      alvo.style.setProperty("--my", `${evento.clientY - caixa.top}px`);
    };
    document.addEventListener("pointermove", aoMover, { passive: true });

    return () => {
      observador.disconnect();
      for (const bloco of blocos) delete bloco.dataset.estado;
      document.removeEventListener("pointermove", aoMover);
    };
  }, []);

  return null;
}
