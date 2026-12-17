export type StackCategory = {
  id: string;
  title: string;
  description: string;
  icon: "layout" | "server" | "rocket" | "wrench";
  items: string[];
};

/** Núcleo técnico: o que o cliente precisa saber, em 4 blocos escaneáveis. */
export const stackCategories: StackCategory[] = [
  {
    id: "frontend",
    title: "Front-end & Interface",
    description: "Telas rápidas, responsivas e fáceis de usar.",
    icon: "layout",
    items: ["React", "Next.js", "JavaScript", "TailwindCSS"],
  },
  {
    id: "backend",
    title: "Back-end & Dados",
    description: "Regras de negócio, APIs e modelagem de banco.",
    icon: "server",
    items: ["Node.js", "Python", "Supabase", "SQL"],
  },
  {
    id: "deploy",
    title: "Deploy & Engenharia",
    description: "Publicação, versionamento e documentação técnica.",
    icon: "rocket",
    items: ["Git & GitHub", "Vercel", "Spec-Driven Development", "Diagramas"],
  },
  {
    id: "suporte",
    title: "Suporte & Infraestrutura",
    description: "Manutenção e acesso remoto a servidores e estações.",
    icon: "wrench",
    items: ["WinSCP", "AnyDesk", "PuTTY"],
  },
];

/** Itens complementares, exibidos em uma única linha discreta. */
export const complementarySkills = [
  "Excel",
  "Word",
  "Canva",
  "Inglês intermediário",
];

export type Differential = {
  id: string;
  title: string;
  description: string;
  icon: "target" | "lifebuoy" | "layers";
};

export const differentials: Differential[] = [
  {
    id: "escopo",
    title: "Escopo enxuto, entrega rápida",
    description:
      "Escopo dimensionado ao problema real, sem camadas que encareçam o projeto ou adiem o retorno.",
    icon: "target",
  },
  {
    id: "suporte-engenharia",
    title: "Visão de suporte e engenharia",
    description:
      "Atendimento diário ao usuário final somado à modelagem de dados e à arquitetura do sistema.",
    icon: "lifebuoy",
  },
  {
    id: "modelos",
    title: "Modelos validados em produção",
    description:
      "Estruturas já testadas em uso real, que encurtam prazo e reduzem o custo de desenvolvimento.",
    icon: "layers",
  },
];
