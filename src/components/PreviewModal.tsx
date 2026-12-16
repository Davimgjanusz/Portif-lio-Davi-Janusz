"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, Info, X } from "lucide-react";
import type { Project } from "@/data/projects";

type PreviewModalProps = {
  project: Project;
  onClose: () => void;
};

export default function PreviewModal({ project, onClose }: PreviewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const url = project.sandbox?.url ?? project.liveUrl;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  if (!url) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pré-visualização de ${project.title}`}
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
    >
      <button
        type="button"
        aria-label="Fechar pré-visualização"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-slate-950/70 backdrop-blur-sm"
      />

      <div className="relative flex h-full max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Barra superior */}
        <div className="flex shrink-0 items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>

          <p className="min-w-0 flex-1 truncate rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            {url}
          </p>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary hidden !px-3 !py-2 text-xs sm:inline-flex"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Nova aba
          </a>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="btn-base h-9 w-9 border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Credenciais do ambiente de testes, quando houver */}
        {project.sandbox ? (
          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-b border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-800 dark:text-emerald-300">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Info className="h-3.5 w-3.5" />
              Ambiente de testes
            </span>
            {project.sandbox.credentials ? (
              <span>
                Login:{" "}
                <code className="font-mono font-semibold">
                  {project.sandbox.credentials.user}
                </code>{" "}
                · Senha:{" "}
                <code className="font-mono font-semibold">
                  {project.sandbox.credentials.pass}
                </code>
              </span>
            ) : null}
            <span>{project.sandbox.resetNote}</span>
          </div>
        ) : null}

        <iframe
          src={url}
          title={`${project.title} — pré-visualização interativa`}
          className="h-full w-full flex-1 border-0 bg-white"
        />
      </div>
    </div>
  );
}
