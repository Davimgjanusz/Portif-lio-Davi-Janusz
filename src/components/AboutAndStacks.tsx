import { Fragment } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Rocket,
  Server,
  Target,
  Wrench,
} from "lucide-react";
import {
  complementarySkills,
  differentials,
  stackCategories,
} from "@/data/stacks";

const stackIcons: Record<string, LucideIcon> = {
  layout: LayoutDashboard,
  server: Server,
  rocket: Rocket,
  wrench: Wrench,
};

const differentialIcons: Record<string, LucideIcon> = {
  target: Target,
  lifebuoy: LifeBuoy,
  layers: Layers,
};

const bio =
  "Formado como Técnico em Informática pela FECAP e atuando como Analista de Suporte, desenvolvo aplicações web e automações para empresas e profissionais que precisam estruturar seus processos. Atuo da modelagem à publicação: mapeio a rotina, desenho a solução e entrego o sistema funcionando, documentado e pronto para evoluir.";

const ordem = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function AboutAndStacks() {
  return (
    <section id="sobre" className="section-shell">
      <div className="container-page">
        <p className="eyebrow">Sobre mim</p>
        <h2 className="titulo-secao mt-3" data-revelar>
          Davi Garcia Machado Janusz
        </h2>
        {/* As palavras acendem conforme a rolagem; sem suporte, o texto já vem aceso. */}
        <p className="leitura mt-8 max-w-[58rem] text-xl font-medium leading-[1.5] text-slate-800 sm:text-[1.75rem] sm:leading-[1.45] dark:text-slate-200">
          {bio.split(" ").map((palavra, i) => (
            <Fragment key={i}>
              {i > 0 ? " " : null}
              <span style={ordem(i)}>{palavra}</span>
            </Fragment>
          ))}
        </p>

        {/* Diferenciais */}
        <div className="mt-20 grid gap-4 sm:mt-24 lg:grid-cols-3 lg:gap-5">
          {differentials.map((item, i) => {
            const Icon = differentialIcons[item.icon] ?? Layers;
            return (
              <article
                key={item.id}
                data-luz
                data-revelar
                style={ordem(i)}
                className="card-surface overflow-hidden p-7 sm:p-9"
              >
                <span className="text-accent-text inline-grid h-12 w-12 place-items-center rounded-2xl bg-[rgb(var(--accent)/0.1)] ring-1 ring-inset ring-[rgb(var(--accent)/0.18)]">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold leading-tight tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Competências técnicas */}
        <div className="mt-28 sm:mt-36">
          <p className="eyebrow">Competências</p>
          <h3 className="titulo-secao mt-3 max-w-4xl" data-revelar>
            Tecnologias que sustentam as entregas
          </h3>

          <div className="mt-12 border-t border-slate-300 dark:border-slate-700">
            {stackCategories.map((category) => {
              const Icon = stackIcons[category.icon] ?? LayoutDashboard;
              return (
                <article
                  key={category.id}
                  data-revelar
                  className="linha-stack group grid gap-x-10 gap-y-5 border-b border-slate-300 py-8 text-slate-900 sm:-mx-8 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center dark:border-slate-700 dark:text-slate-50"
                >
                  <div className="flex items-start gap-4">
                    <Icon
                      className="text-accent-text mt-0.5 h-7 w-7 shrink-0 transition-colors duration-300 [@media(hover:hover)]:group-hover:text-white"
                      strokeWidth={1.6}
                    />
                    <div>
                      <h4 className="font-display text-lg font-bold tracking-tight">
                        {category.title}
                      </h4>
                      <p className="mt-1 text-sm text-slate-600 transition-colors duration-300 sm:text-base dark:text-slate-400 [@media(hover:hover)]:group-hover:text-white">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <ul className="flex flex-wrap gap-x-7 gap-y-2 font-display text-xl font-semibold tracking-tight sm:text-[1.65rem] sm:leading-tight">
                    {category.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Complementares em uma linha só */}
          <p className="mt-7 text-base text-muted">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Também trabalho com:
            </span>{" "}
            {complementarySkills.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
