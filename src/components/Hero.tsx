"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Typed from "typed.js";
import { ArrowRight, Code2, MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/data/socials";

export default function Hero() {
  const typedTargetRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!typedTargetRef.current) return;

    const typed = new Typed(typedTargetRef.current, {
      strings: [
        "Sistemas web sob medida",
        "Painéis e dashboards de gestão",
        "Automação de processos operacionais",
        "Portais e aplicações modernas",
      ],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1800,
      startDelay: 300,
      loop: true,
      smartBackspace: true,
    });

    // Cleanup obrigatório: evita instâncias duplicadas no StrictMode.
    return () => typed.destroy();
  }, []);

  return (
    <section id="inicio" className="relative overflow-hidden pt-[72px]">
      {/* Textura de fundo: gradientes difusos + grão fino, sem padrão geométrico. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="texture-glow absolute inset-0" />
        <div className="texture-grain absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />
      </div>

      <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="animate-fade-up">
          {/* Badge de status */}
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-soft-pulse rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Disponível para novos projetos e automações
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] dark:text-slate-50">
            Transformo rotinas manuais em{" "}
            <span className="text-accent-text">sistemas que trabalham por você.</span>
          </h1>

          <p className="mt-5 flex min-h-[2.25rem] items-center gap-2 font-display text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">
            <Code2 className="h-5 w-5 shrink-0 text-emerald-500" />
            <span ref={typedTargetRef} aria-live="polite" />
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Sou Davi Garcia, desenvolvedor de aplicações web e automação.
            Projeto, publico e mantenho sistemas que organizam processos,
            substituem planilhas manuais e devolvem horas de trabalho a quem
            toca o negócio.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#projetos" className="btn-primary group">
              Ver projetos e modelos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </div>

          {/* Prova rápida */}
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
            {[
              { value: "4", label: "Soluções publicadas" },
              { value: "100%", label: "Código próprio e documentado" },
              { value: "24h", label: "Retorno de orçamento" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Foto de destaque */}
        <div className="relative mx-auto w-full max-w-sm animate-fade-up lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-accent/25 via-transparent to-emerald-500/20 blur-xl"
          />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
            <Image
              src="/images/foto-davi.jpeg"
              alt="Davi Garcia Machado Janusz, desenvolvedor de sistemas web e automações"
              width={1032}
              height={1548}
              priority
              sizes="(max-width: 1024px) 24rem, 28rem"
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-center shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-50">
              Davi Garcia Machado Janusz
            </p>
            <p className="text-xs text-muted">
              Técnico em Informática (FECAP) · Analista de Suporte
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
