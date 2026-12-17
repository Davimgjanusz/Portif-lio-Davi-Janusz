"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ExternalLink, Info, Loader2, Monitor, Smartphone, X } from "lucide-react";
import type { Project } from "@/data/projects";

type PreviewModalProps = {
  project: Project;
  onClose: () => void;
};

const sizes = [
  { id: "desktop", label: "Ver em tamanho de computador", Icon: Monitor, value: false },
  { id: "mobile", label: "Ver em tamanho de celular", Icon: Smartphone, value: true },
];

export default function PreviewModal({ project, onClose }: PreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [mobile, setMobile] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const url = project.demoPath ?? project.liveUrl;

  // <dialog> nativo: prende o foco e fecha no Esc. O layout effect fecha antes de o
  // elemento sair da página, e só assim o navegador devolve o foco ao botão de origem.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  if (!url) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Pré-visualização de ${project.title}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="janela-demo m-auto h-[92dvh] max-h-none w-[min(84rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-2xl border border-slate-300 bg-white p-0 text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
    >
      <div className="flex h-full flex-col">
        {/* Barra superior */}
        <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 px-3 py-2.5 sm:gap-3 sm:px-4 dark:border-slate-800">
          <p className="min-w-0 flex-1 truncate rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            {url}
          </p>

          <div className="hidden rounded-[10px] bg-slate-100 p-1 md:flex dark:bg-slate-800">
            {sizes.map(({ id, label, Icon, value }) => (
              <button
                key={id}
                type="button"
                aria-label={label}
                title={label}
                aria-pressed={mobile === value}
                onClick={() => setMobile(value)}
                className={`btn-base h-9 w-10 ${
                  mobile === value
                    ? "bg-white text-slate-900 shadow-sm dark:bg-slate-600 dark:text-white"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50"
                }`}
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary !hidden min-h-11 !px-3 !py-2 text-xs sm:!inline-flex"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Nova aba
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="btn-base h-11 w-11 shrink-0 border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Aviso de ambiente de demonstração */}
        {project.demoPath ? (
          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 bg-emerald-100 px-4 py-2 text-xs text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Info className="h-3.5 w-3.5" />
              Demonstração interativa
            </span>
            <span>
              Dados fictícios, sem conexão com banco real. Pode mexer à vontade —
              nada é salvo nem enviado.
            </span>
          </div>
        ) : null}

        <div className="relative flex min-h-0 flex-1 justify-center bg-slate-200 dark:bg-slate-950">
          {!loaded ? (
            <Loader2
              aria-hidden="true"
              className="text-accent-text absolute left-1/2 top-1/2 -ml-4 -mt-4 h-8 w-8 animate-spin"
            />
          ) : null}
          <iframe
            src={url}
            title={`${project.title} — pré-visualização interativa`}
            onLoad={() => setLoaded(true)}
            className={`relative h-full border-0 transition-[width,opacity] duration-500 ease-out ${
              mobile ? "w-[390px] max-w-full" : "w-full"
            } ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        </div>
      </div>
    </dialog>
  );
}
