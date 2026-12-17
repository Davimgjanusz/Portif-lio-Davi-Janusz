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

export default function AboutAndStacks() {
  return (
    <section id="sobre" className="section-shell">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="eyebrow">Sobre mim</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Davi Garcia Machado Janusz
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Formado como Técnico em Informática pela FECAP e atuando como
            Analista de Suporte, desenvolvo aplicações web e automações para
            empresas e profissionais que precisam estruturar seus processos.
            Atuo da modelagem à publicação: mapeio a rotina, desenho a solução e
            entrego o sistema funcionando, documentado e pronto para evoluir.
          </p>
        </div>

        {/* Diferenciais */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item) => {
            const Icon = differentialIcons[item.icon] ?? Layers;
            return (
              <article
                key={item.id}
                className="card-surface group p-6 hover:border-accent/40 hover:shadow-lg hover:shadow-slate-900/5 dark:hover:shadow-black/30"
              >
                <span className="bg-accent/10 text-accent-text group-hover:bg-accent inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Competências técnicas */}
        <div className="mt-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Competências</p>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Tecnologias que sustentam as entregas
            </h3>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {stackCategories.map((category) => {
              const Icon = stackIcons[category.icon] ?? LayoutDashboard;
              return (
                <article key={category.id} className="card-surface p-6">
                  <div className="flex items-start gap-3">
                    <span className="bg-accent/10 text-accent-text inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                        {category.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-muted">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Complementares em uma linha só */}
          <p className="mt-6 text-sm text-muted">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Também trabalho com:
            </span>{" "}
            {complementarySkills.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
