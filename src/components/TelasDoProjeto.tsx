"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

const TELAS = [1, 2, 3];
const DURACAO = 4500;

type TelasDoProjetoProps = {
  /** Nome da pasta do demo, que também nomeia as capturas em /images/projetos. */
  nome: string;
  title: string;
  onExpand?: () => void;
};

/**
 * Capturas reais do demo, em sequência. Substituem a miniatura em iframe: a
 * página não precisa abrir quatro sistemas só para mostrar a vitrine.
 */
export default function TelasDoProjeto({ nome, title, onExpand }: TelasDoProjetoProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [atual, setAtual] = useState(0);
  const [visivel, setVisivel] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [automatico, setAutomatico] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    setAutomatico(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observador = new IntersectionObserver(
      ([entrada]) => setVisivel(entrada.isIntersecting),
      { threshold: 0.4 },
    );
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, []);

  const correndo = automatico && visivel && !pausado;

  return (
    <div
      ref={ref}
      onPointerEnter={() => setPausado(true)}
      onPointerLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      className="relative"
    >
      <div className="relative">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-950/40 shadow-2xl shadow-black/40 ring-1 ring-white/20">
          {TELAS.map((numero, i) => (
            <Image
              key={numero}
              src={`/images/projetos/${nome}-${numero}.webp`}
              alt={`Tela ${numero} do demo ${title}`}
              aria-hidden={i !== atual}
              fill
              sizes="(max-width: 1024px) 92vw, 44rem"
              data-ativa={i === atual}
              className="tela-projeto object-cover object-top"
            />
          ))}

          {onExpand ? (
            <button
              type="button"
              onClick={onExpand}
              aria-label={`Testar aqui mesmo: abrir ${title} nesta página`}
              className="group/abrir absolute inset-0 flex items-end justify-start p-3 focus-visible:outline-none sm:p-4"
            >
              <span className="btn-base group-hover/abrir:bg-accent bg-slate-950 px-3 py-2 !text-xs text-white sm:px-3.5 sm:py-2.5 sm:!text-sm shadow-lg shadow-black/30 ring-white group-focus-visible/abrir:ring-2">
                <Maximize2 className="h-4 w-4" />
                Testar aqui mesmo
              </span>
            </button>
          ) : null}
        </div>

        {/* Versão de celular do mesmo demo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 right-3 hidden w-[19%] overflow-hidden rounded-[1.1rem] border-4 border-slate-950 bg-slate-950 shadow-2xl shadow-black/50 sm:block lg:-right-5"
        >
          <Image
            src={`/images/projetos/${nome}-celular.webp`}
            alt=""
            width={460}
            height={996}
            sizes="10rem"
            className="h-auto w-full rounded-[0.8rem]"
          />
        </div>
      </div>

      <div className="mt-3 flex gap-2 sm:mr-[24%]">
        {TELAS.map((numero, i) => (
          <button
            key={numero}
            type="button"
            onClick={() => setAtual(i)}
            aria-label={`Ver tela ${numero} de ${title}`}
            aria-current={i === atual ? "true" : undefined}
            data-parado={!correndo}
            className="group/tela -my-2 flex h-10 flex-1 items-center focus-visible:outline-none"
            style={{ "--duracao": `${DURACAO}ms` } as React.CSSProperties}
          >
            <span className="relative block h-1 w-full overflow-hidden rounded-full bg-white/30 ring-white transition-colors group-hover/tela:bg-white/50 group-focus-visible/tela:ring-2">
              {i === atual ? (
                <span
                  onAnimationEnd={
                    automatico ? () => setAtual((i + 1) % TELAS.length) : undefined
                  }
                  className={`absolute inset-0 origin-left bg-white ${automatico ? "barra-tela" : ""}`}
                />
              ) : null}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
