"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Info, MessageCircle, RotateCcw } from "lucide-react";
import { buildWhatsAppLink } from "@/data/socials";

type DemoFrameProps = {
  /** Nome do sistema demonstrado. */
  system: string;
  /** Assunto usado no CTA de WhatsApp. */
  subject: string;
  /** Permite reiniciar os dados em memória. */
  onReset?: () => void;
  children: ReactNode;
};

/**
 * Moldura comum a todos os demos: faixa de aviso, retorno ao portfólio,
 * reinício dos dados e CTA comercial. O conteúdo interno imita o sistema real.
 */
export default function DemoFrame({
  system,
  subject,
  onReset,
  children,
}: DemoFrameProps) {
  const [noticeOpen, setNoticeOpen] = useState(true);

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 dark:bg-slate-950">
      {/* Faixa fixa de contexto */}
      <div className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900 text-slate-100">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-3 px-4 py-2.5">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao portfólio
          </Link>

          <span className="hidden h-4 w-px bg-slate-700 sm:block" />

          <p className="text-sm font-semibold">{system}</p>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-1 text-xs font-semibold text-amber-300">
            <Info className="h-3.5 w-3.5" />
            Demonstração · dados fictícios
          </span>

          <div className="ml-auto flex items-center gap-2">
            {onReset ? (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reiniciar dados
              </button>
            ) : null}

            <a
              href={buildWhatsAppLink(
                `Olá Davi! Testei o demo do ${subject} e gostaria de um sistema assim para o meu negócio.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-600"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Quero um assim
            </a>
          </div>
        </div>
      </div>

      {/* Aviso dispensável */}
      {noticeOpen ? (
        <div className="border-b border-amber-500/30 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
          <div className="mx-auto flex w-full max-w-[1600px] items-start gap-3">
            <p className="flex-1">
              Este é um ambiente de demonstração isolado. Os dados são fictícios
              e ficam apenas no seu navegador — nenhuma informação real de
              empresa é usada, e nada do que você alterar aqui é salvo ou
              enviado a lugar nenhum. Recarregar a página restaura tudo.
            </p>
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              className="shrink-0 text-xs font-semibold underline underline-offset-2"
            >
              Entendi
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex-1">{children}</div>
    </div>
  );
}
