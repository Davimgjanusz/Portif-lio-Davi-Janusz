"use client";

import { Fragment, useEffect, useRef } from "react";
import Image from "next/image";
import Typed from "typed.js";
import { ArrowRight, Code2 } from "lucide-react";
import WhatsAppIcon from "@/components/icones/WhatsAppIcon";
import { WHATSAPP_LINK } from "@/data/socials";
import CampoDeTracos from "./efeitos/CampoDeTracos";
import Contador from "./efeitos/Contador";

const typedStrings = [
  "Sistemas web sob medida",
  "Painéis e dashboards de gestão",
  "Automação de processos operacionais",
  "Portais e aplicações modernas",
];

const stats = [
  { value: "4", label: "Soluções publicadas" },
  { value: "100%", label: "Código próprio e documentado" },
  { value: "24h", label: "Retorno de orçamento" },
];

/** Cada palavra sobe de trás de uma máscara, em sequência. */
function Palavras({ texto, inicio = 0 }: { texto: string; inicio?: number }) {
  return texto.split(" ").map((palavra, indice) => (
    <Fragment key={indice}>
      {indice > 0 ? " " : null}
      <span
        className="palavra"
        style={{ "--i": inicio + indice } as React.CSSProperties}
      >
        <span>{palavra}</span>
      </span>
    </Fragment>
  ));
}

const espera = (ms: number) => ({ "--espera": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  const typedTargetRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const target = typedTargetRef.current;
    if (!target) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.textContent = typedStrings[0];
      return;
    }

    const typed = new Typed(target, {
      strings: typedStrings,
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
    <section id="inicio" className="relative isolate overflow-hidden pt-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <CampoDeTracos />
      </div>

      <div className="container-page grid items-center gap-x-12 gap-y-14 pb-14 pt-10 sm:pt-14 lg:min-h-[calc(100svh-5rem-6.6rem)] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:py-8">
        <div>
          {/* Badge de status */}
          <span className="surgir inline-flex items-center gap-2.5 rounded-full border border-emerald-600/20 bg-emerald-50/80 py-1.5 pl-3 pr-3.5 text-sm font-semibold text-emerald-700 backdrop-blur-sm dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-400">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-soft-pulse rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Disponível para novos projetos e automações
          </span>

          <h1 className="mt-5 font-display text-[clamp(2.4rem,5.1vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-slate-900 [text-wrap:balance] dark:text-slate-50">
            <Palavras texto="Transformo rotinas manuais em" />{" "}
            <span className="text-accent-text">
              <Palavras texto="sistemas que trabalham por você." inicio={4} />
            </span>
          </h1>

          <p
            className="surgir mt-6 flex min-h-[2.25rem] items-center gap-2.5 text-xl font-semibold text-slate-800 sm:text-2xl dark:text-slate-200"
            style={espera(450)}
          >
            <Code2 className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-500" />
            <span>
              <span ref={typedTargetRef} aria-live="polite" />
            </span>
          </p>

          <p
            className="surgir mt-4 max-w-[38rem] text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300"
            style={espera(540)}
          >
            Sou Davi Janusz, desenvolvedor de aplicações web e automação.
            Projeto, publico e mantenho sistemas que organizam processos,
            substituem planilhas manuais e devolvem horas de trabalho a quem
            toca o negócio.
          </p>

          <div
            className="surgir mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={espera(630)}
          >
            <a href="#projetos" className="btn-primary group !px-6 !py-3.5 !text-base">
              Ver projetos e modelos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp !px-6 !py-3.5 !text-base"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Falar no WhatsApp
            </a>
          </div>
        </div>

        {/* Foto de destaque */}
        <div className="surgir relative mx-auto w-full max-w-[21rem] lg:mr-4 lg:max-w-[23rem]">
          <div
            aria-hidden="true"
            className="bg-accent absolute inset-0 translate-x-[1.1rem] translate-y-[1.1rem] rounded-[1.25rem]"
          />
          <div className="relative overflow-hidden rounded-[1.25rem] bg-slate-200 dark:bg-slate-800">
            <Image
              src="/images/foto-davi.jpeg"
              alt="Davi Garcia Machado Janusz, desenvolvedor de sistemas web e automações"
              width={1032}
              height={1548}
              priority
              sizes="(max-width: 1024px) 21rem, 23rem"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-6 -left-3 max-w-[calc(100%+0.75rem)] rounded-xl bg-slate-900 px-4 py-3 text-white shadow-xl shadow-slate-950/20 sm:-left-8 dark:bg-slate-50 dark:text-slate-900">
            <p className="font-display text-sm font-semibold sm:text-base">
              Davi Garcia Machado Janusz
            </p>
            <p className="mt-0.5 text-xs text-slate-300 sm:text-sm dark:text-slate-600">
              Técnico em Informática (FECAP) · Analista de Suporte
            </p>
          </div>
        </div>
      </div>

      {/* Prova rápida */}
      <div className="border-y border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-900/60">
        <dl className="container-page grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-800">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-x-5 gap-y-1 px-3 py-6 first:pl-0 last:pr-0 sm:px-8 sm:py-7 xl:flex-row xl:items-center"
            >
              <dt className="text-accent-text font-display text-[1.6rem] font-bold tracking-tight min-[360px]:text-3xl sm:text-5xl xl:shrink-0">
                <Contador valor={stat.value} />
              </dt>
              <dd className="max-w-[11rem] text-xs leading-snug text-muted sm:text-base">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
