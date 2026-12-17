"use client";

import { useEffect, useRef } from "react";

const ESPACO = 30;
const NIVEIS = 6;

type Traco = { x: number; y: number; dx: number; dy: number; giro: number; ordem: number };

/**
 * Fundo do hero: traços soltos, como tarefas espalhadas, que se alinham por
 * onde o cursor passa e a cada varredura. Puramente decorativo.
 */
export default function CampoDeTracos() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const tela = ref.current;
    const ctx = tela?.getContext("2d");
    if (!tela || !ctx) return;

    const parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ponteiro = { x: -9999, y: -9999 };
    let tracos: Traco[] = [];
    let largura = 0;
    let altura = 0;
    let quadro = 0;
    let inicio = 0;
    let visivel = true;
    let neutra = "";
    let destaque = "";

    const lerCores = () => {
      const estilo = getComputedStyle(document.documentElement);
      neutra = estilo.getPropertyValue("--dot").trim();
      destaque = estilo.getPropertyValue("--accent").trim();
    };

    const montar = () => {
      const caixa = tela.getBoundingClientRect();
      const escala = Math.min(window.devicePixelRatio || 1, 2);
      largura = caixa.width;
      altura = caixa.height;
      tela.width = Math.round(largura * escala);
      tela.height = Math.round(altura * escala);
      ctx.setTransform(escala, 0, 0, escala, 0, 0);
      tracos = [];
      for (let y = ESPACO / 2; y < altura; y += ESPACO) {
        for (let x = ESPACO / 2; x < largura; x += ESPACO) {
          tracos.push({
            x,
            y,
            dx: (Math.random() - 0.5) * 18,
            dy: (Math.random() - 0.5) * 18,
            giro: (Math.random() - 0.5) * 2.6,
            // Sem animação, o campo já nasce se organizando da esquerda para a direita.
            ordem: parado ? Math.max(0, Math.min(1, (x / largura - 0.45) * 2)) : 0,
          });
        }
      }
    };

    const desenhar = () => {
      ctx.clearRect(0, 0, largura, altura);
      ctx.lineCap = "round";
      ctx.lineWidth = 1.6;
      for (let nivel = 0; nivel < NIVEIS; nivel += 1) {
        const forca = nivel / (NIVEIS - 1);
        ctx.beginPath();
        for (const t of tracos) {
          if (Math.round(t.ordem * (NIVEIS - 1)) !== nivel) continue;
          const solto = 1 - t.ordem;
          const meio = 4.5 + t.ordem * 3;
          const cx = t.x + t.dx * solto;
          const cy = t.y + t.dy * solto;
          const cos = Math.cos(t.giro * solto) * meio;
          const sen = Math.sin(t.giro * solto) * meio;
          ctx.moveTo(cx - cos, cy - sen);
          ctx.lineTo(cx + cos, cy + sen);
        }
        ctx.strokeStyle =
          nivel === 0
            ? `rgb(${neutra} / 0.2)`
            : `rgb(${destaque} / ${(0.16 + forca * 0.62).toFixed(2)})`;
        ctx.stroke();
      }
    };

    const animar = (agora: number) => {
      quadro = 0;
      if (!visivel) return;
      inicio ||= agora;
      const percurso = largura + altura * 0.5 + 700;
      // Uma varredura a cada 9 s; a travessia leva cerca de 4 s.
      const frente = (((agora - inicio) % 9000) / 4000) * percurso - 250;
      for (const t of tracos) {
        const distancia = Math.hypot(t.x - ponteiro.x, t.y - ponteiro.y);
        const doCursor = distancia < 210 ? 1 - (distancia / 210) ** 2 : 0;
        const atraso = frente - (t.x + t.y * 0.5);
        const daOnda = atraso > 0 && atraso < 130 ? 0.8 : 0;
        const alvo = Math.max(doCursor, daOnda);
        t.ordem += (alvo - t.ordem) * (alvo > t.ordem ? 0.16 : 0.02);
      }
      desenhar();
      quadro = requestAnimationFrame(animar);
    };
    const ligar = () => {
      if (!parado && visivel && !quadro) quadro = requestAnimationFrame(animar);
    };

    const aoMover = (evento: PointerEvent) => {
      const caixa = tela.getBoundingClientRect();
      ponteiro.x = evento.clientX - caixa.left;
      ponteiro.y = evento.clientY - caixa.top;
    };
    const aoSair = () => {
      ponteiro.x = -9999;
    };

    lerCores();
    const tamanho = new ResizeObserver(() => {
      montar();
      desenhar();
    });
    tamanho.observe(tela);
    const presenca = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      ligar();
    });
    presenca.observe(tela);
    const tema = new MutationObserver(() => {
      lerCores();
      desenhar();
    });
    tema.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", aoMover, { passive: true });
    document.documentElement.addEventListener("pointerleave", aoSair);
    ligar();

    return () => {
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      presenca.disconnect();
      tema.disconnect();
      window.removeEventListener("pointermove", aoMover);
      document.documentElement.removeEventListener("pointerleave", aoSair);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="campo-tracos" />;
}
