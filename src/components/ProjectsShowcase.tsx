"use client";

import { useEffect, useMemo, useRef, useState, type FocusEvent } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  FileCode2,
  Github,
  Layers,
  MessageCircle,
  PlayCircle,
} from "lucide-react";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "@/data/projects";
import { dispatchModelRequest } from "@/lib/events";
import TelasDoProjeto from "./TelasDoProjeto";
import PreviewModal from "./PreviewModal";

/** Cada cartão usa a cor do próprio projeto. */
const cores: Record<string, string> = {
  "portal-macedo": "#14255f",
  appono: "#3b2018",
  "gestao-pdv": "#075985",
  "segundo-cerebro": "#8a431b",
};

function CategoryBadge({ project }: { project: Project }) {
  const isModel = project.category === "modelo";

  return (
    <span
      title={isModel ? project.tooltip : "Solução real publicada em produção."}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        isModel ? "bg-white text-slate-900" : "bg-emerald-300 text-emerald-950"
      }`}
    >
      {isModel ? (
        <Layers className="h-3.5 w-3.5" />
      ) : (
        <BadgeCheck className="h-3.5 w-3.5" />
      )}
      {isModel ? "Modelo Adaptável" : "Projeto Ativo"}
    </span>
  );
}

/**
 * Pilha de cartões: conforme o próximo sobe, o anterior recua.
 * O quanto cada um está coberto vai em --p e o CSS cuida do resto.
 */
function usePilha(chave: string) {
  const ref = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const lista = ref.current;
    if (!lista) return;
    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const itens = [...lista.children] as HTMLElement[];
      const caixas = itens.map((item) => item.getBoundingClientRect());
      const empilhada = itens[0] && getComputedStyle(itens[0]).position === "sticky";
      itens.forEach((item, i) => {
        const proxima = caixas[i + 1];
        const coberto =
          empilhada && proxima
            ? (caixas[i].bottom - proxima.top) / caixas[i].height
            : 0;
        (item.firstElementChild as HTMLElement).style.setProperty(
          "--p",
          Math.min(1, Math.max(0, coberto)).toFixed(3),
        );
      });
    };
    const agendar = () => {
      quadro ||= requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, [chave]);

  // Foco por teclado em um cartão coberto: rola até ele voltar à frente.
  const aoFocar = (evento: FocusEvent<HTMLUListElement>) => {
    if (!evento.target.matches(":focus-visible")) return;
    const lista = evento.currentTarget;
    const itens = [...lista.children] as HTMLElement[];
    const indice = itens.findIndex((item) => item.contains(evento.target));
    const cartao = itens[indice]?.firstElementChild as HTMLElement | null;
    if (!cartao || Number(cartao.style.getPropertyValue("--p")) < 0.1) return;
    const vao = parseFloat(getComputedStyle(lista).rowGap) || 0;
    const antes = itens
      .slice(0, indice)
      .reduce((soma, item) => soma + item.offsetHeight + vao, 0);
    const topo = parseFloat(getComputedStyle(itens[indice]).top) || 0;
    window.scrollTo({
      top: window.scrollY + lista.getBoundingClientRect().top + antes - topo,
    });
  };

  return { ref, aoFocar };
}

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState<ProjectFilter>("todos");
  const [preview, setPreview] = useState<Project | null>(null);
  const pilha = usePilha(filter);

  const visibleProjects = useMemo(
    () =>
      filter === "todos"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  const handleModelCta = (subject: string) => {
    dispatchModelRequest(subject);
    document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="projetos"
      className="section-shell border-y border-slate-200 bg-slate-200/60 dark:border-slate-800 dark:bg-[#060910]"
    >
      <div className="container-page">
        <p className="eyebrow">Projetos & Modelos</p>
        <h2 className="titulo-secao mt-3 max-w-5xl" data-revelar>
          Veja as soluções funcionando antes de contratar
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700 sm:text-xl dark:text-slate-300">
          Os itens marcados como{" "}
          <strong className="text-accent-text font-semibold">
            Modelo Adaptável
          </strong>{" "}
          são estruturas demonstrativas — sem dados ou regras de clientes reais
          — que podem ser personalizadas para o seu negócio, reduzindo prazo e
          custo de desenvolvimento.
        </p>

        {/* Filtro por categoria */}
        <div
          role="group"
          aria-label="Filtrar projetos por categoria"
          className="mt-10 flex flex-wrap gap-2"
        >
          {projectFilters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={`btn-base min-h-11 px-5 ${
                  active
                    ? "bg-slate-900 text-white dark:bg-slate-50 dark:text-slate-900"
                    : "border border-slate-400 text-slate-700 hover:border-slate-900 hover:text-slate-900 dark:border-slate-600 dark:text-slate-300 dark:hover:border-slate-50 dark:hover:text-slate-50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Cartões */}
        <ul
          key={filter}
          ref={pilha.ref}
          onFocus={pilha.aoFocar}
          className="mt-12 grid gap-6 lg:gap-12"
        >
          {visibleProjects.map((project, i) => (
            <li
              key={project.id}
              className="item-pilha"
              style={{ "--i": i } as React.CSSProperties}
            >
              <article
                className="cartao-projeto grid items-center gap-x-16 gap-y-8 p-5 sm:p-8 lg:min-h-[min(36rem,calc(100vh-9rem))] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:p-12"
                style={{ backgroundColor: cores[project.id] ?? "#0f172a" }}
              >
                <TelasDoProjeto
                  nome={project.demoPath?.split("/").pop() ?? project.id}
                  title={project.title}
                  onExpand={project.demoPath ? () => setPreview(project) : undefined}
                />

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <CategoryBadge project={project} />
                    <span className="rounded-full border border-white/40 px-3 py-1 text-xs font-medium">
                      {project.typeBadge}
                    </span>
                    {project.noDeployBadge ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-3 py-1 text-xs font-medium">
                        <FileCode2 className="h-3.5 w-3.5" />
                        {project.noDeployBadge}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(1.9rem,3vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.025em]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-white/90">
                    {project.summary}
                  </p>

                  {project.tooltip ? (
                    <p className="mt-3 text-sm font-semibold">
                      {project.tooltip}
                    </p>
                  ) : null}

                  {/* No celular os botões empilham com a mesma largura. */}
                  <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                    {/* Link comum: o demo é um site estático à parte, fora do roteador. */}
                    {project.demoPath ? (
                      <a href={project.demoPath} className="btn-claro">
                        <PlayCircle className="h-4 w-4" />
                        Testar demo
                      </a>
                    ) : null}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-contorno"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                        {project.liveLabel ?? "Site oficial"}
                      </a>
                    ) : null}

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-contorno"
                      >
                        <Github className="h-4 w-4" />
                        Código-fonte
                      </a>
                    ) : null}

                    {project.ctaLabel && project.ctaSubject ? (
                      <button
                        type="button"
                        onClick={() => handleModelCta(project.ctaSubject as string)}
                        className="btn-contorno"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {project.ctaLabel}
                      </button>
                    ) : null}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {preview ? (
        <PreviewModal project={preview} onClose={() => setPreview(null)} />
      ) : null}
    </section>
  );
}
