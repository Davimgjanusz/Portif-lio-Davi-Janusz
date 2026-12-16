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
      "Soluções diretas ao ponto, sem complexidade que encareça o projeto ou atrase o retorno.",
    icon: "target",
  },
  {
    id: "suporte-engenharia",
    title: "Visão de suporte e engenharia",
    description:
      "Vivência diária com o usuário final somada à modelagem e arquitetura de sistemas.",
    icon: "lifebuoy",
  },
  {
    id: "modelos",
    title: "Modelos prontos para adaptar",
    description:
      "Estruturas já validadas em produção que reduzem prazo e custo de desenvolvimento.",
    icon: "layers",
  },
];
