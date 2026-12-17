"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
import SitePreview from "./SitePreview";
import PreviewModal from "./PreviewModal";

function CategoryBadge({ project }: { project: Project }) {
  const isModel = project.category === "modelo";

  return (
    <span
      title={isModel ? project.tooltip : "Solução real publicada em produção."}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        isModel
          ? "border-accent/30 bg-accent/10 text-accent-text border"
          : "border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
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

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState<ProjectFilter>("todos");
  const [preview, setPreview] = useState<Project | null>(null);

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
      className="section-shell border-y border-slate-200 bg-white/60 dark:border-slate-800 dark:bg-slate-900/30"
    >
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="eyebrow">Projetos & Modelos</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Veja as soluções funcionando antes de contratar
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Os itens marcados como{" "}
            <strong className="text-accent-text font-semibold">
              Modelo Adaptável
            </strong>{" "}
            são estruturas demonstrativas — sem dados ou regras de clientes
            reais — que podem ser personalizadas para o seu negócio, reduzindo
            prazo e custo de desenvolvimento.
          </p>
        </div>

        {/* Filtro por categoria */}
        <div
          role="tablist"
          aria-label="Filtrar projetos por categoria"
          className="mt-8 flex flex-wrap gap-2"
        >
          {projectFilters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`btn-base px-4 py-2 ${
                  active
                    ? "bg-accent text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-slate-50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {visibleProjects.map((project) => {
            // O preview mostra o DEMO (dados fictícios, sem backend).
            const previewUrl =
              project.demoPath ?? project.previewUrl ?? project.liveUrl;

            return (
              <article
                key={project.id}
                className="card-surface hover:border-accent/40 flex flex-col p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 sm:p-6 dark:hover:shadow-black/40"
              >
                {/* Pré-visualização ao vivo do site */}
                <SitePreview
                  url={previewUrl}
                  title={project.title}
                  emptyLabel={project.noDeployBadge}
                  onExpand={previewUrl ? () => setPreview(project) : undefined}
                />

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <CategoryBadge project={project} />
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    {project.typeBadge}
                  </span>
                  {project.noDeployBadge ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400">
                      <FileCode2 className="h-3.5 w-3.5" />
                      {project.noDeployBadge}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                  {project.title}
                </h3>

                {project.tooltip ? (
                  <p className="text-accent-text mt-1 text-xs font-medium">
                    {project.tooltip}
                  </p>
                ) : null}

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {project.demoPath ? (
                    <Link href={project.demoPath} className="btn-primary !py-2.5">
                      <PlayCircle className="h-4 w-4" />
                      Testar demo
                    </Link>
                  ) : null}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !py-2.5"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                      {project.liveLabel ?? "Visitar site"}
                    </a>
                  ) : null}

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !py-2.5"
                  >
                    <Github className="h-4 w-4" />
                    Código-fonte
                  </a>

                  {project.ctaLabel && project.ctaSubject ? (
                    <button
                      type="button"
                      onClick={() => handleModelCta(project.ctaSubject as string)}
                      className="btn-secondary !py-2.5"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {project.ctaLabel}
                    </button>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {preview ? (
        <PreviewModal project={preview} onClose={() => setPreview(null)} />
      ) : null}
    </section>
  );
}
