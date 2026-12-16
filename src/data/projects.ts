import { buildWhatsAppLink } from "./socials";

export type ProjectCategory = "modelo" | "producao";

/**
 * Ambiente de demonstração isolado (base de dados própria, sem ligação com os
 * dados reais de clientes). Enquanto `sandbox` não estiver preenchido, o cartão
 * NÃO convida o visitante a manipular o sistema — apenas a visualizá-lo.
 */
export type ProjectSandbox = {
  url: string;
  credentials?: { user: string; pass: string };
  resetNote: string;
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  typeBadge: string;
  summary: string;
  tooltip?: string;
  /** URL usada no preview incorporado e no botão de visita. */
  liveUrl?: string;
  liveLabel?: string;
  /** URL alternativa para o preview, quando a pública não for a melhor vitrine. */
  previewUrl?: string;
  repoUrl: string;
  noDeployBadge?: string;
  sandbox?: ProjectSandbox;
  ctaLabel?: string;
  ctaSubject?: string;
  ctaWhatsApp?: string;
};

const ctaMessage = (modelo: string) =>
  buildWhatsAppLink(
    `Olá Davi! Vi o ${modelo} no seu portfólio e gostaria de um modelo assim para o meu negócio.`,
  );

export const projects: Project[] = [
  {
    id: "portal-macedo",
    title: "Portal Macedo",
    category: "modelo",
    typeBadge: "Portal Web",
    summary:
      "Portal institucional para apresentação de serviços, centralização de informações e captação de contatos. Estrutura pronta para profissionais liberais, escritórios e empresas que precisam de presença digital em pouco tempo.",
    tooltip: "Estrutura demonstrativa, pronta para receber a sua identidade.",
    liveUrl: "https://portal-macedo.vercel.app/",
    liveLabel: "Visitar site",
    repoUrl: "https://github.com/Davimgjanusz/Portal-Macedo",
    ctaLabel: "Quero um modelo assim",
    ctaSubject: "Modelo Portal",
    ctaWhatsApp: ctaMessage("Modelo Portal"),
  },
  {
    id: "appono",
    title: "Appono",
    category: "producao",
    typeBadge: "Aplicação Web",
    summary:
      "Aplicação web completa publicada em domínio próprio, com foco em usabilidade e performance. Demonstra o ciclo inteiro: estruturar, publicar e manter uma solução real em produção.",
    liveUrl: "https://www.apponobr.com/",
    liveLabel: "Site oficial",
    repoUrl: "https://github.com/Appono-br/Appono",
  },
  {
    id: "pdvtec-organizacao",
    title: "PDVTec Organização",
    category: "modelo",
    typeBadge: "Sistema de Gestão / PDV",
    summary:
      "Sistema administrativo com controle de acesso e fluxos de frente de caixa, estoque e organização comercial. Base sólida para pequenos comércios que querem sair das planilhas manuais.",
    tooltip: "Estrutura demonstrativa, adaptável aos fluxos do seu comércio.",
    liveUrl: "https://pdvtec-organizacao.vercel.app/login",
    liveLabel: "Visitar sistema",
    repoUrl: "https://github.com/Davimgjanusz/pdvtec-organizacao",
    ctaLabel: "Quero um modelo assim",
    ctaSubject: "Modelo Sistema PDV/Gestão",
    ctaWhatsApp: ctaMessage("Modelo Sistema PDV/Gestão"),
  },
  {
    id: "segundo-cerebro",
    title: "Segundo Cérebro",
    category: "modelo",
    typeBadge: "Dashboard & Produtividade",
    summary:
      "Painel centralizado para gestão de tarefas, anotações, metas e rotina diária. Transforma informações dispersas em um ambiente visual único — adaptável para uso pessoal ou para pequenos times.",
    tooltip: "Estrutura demonstrativa, adaptável à rotina do seu time.",
    repoUrl: "https://github.com/Davimgjanusz/dashboard-pessoal",
    noDeployBadge: "Código / Arquitetura disponível",
    ctaLabel: "Quero um modelo assim",
    ctaSubject: "Modelo Dashboard / Segundo Cérebro",
    ctaWhatsApp: ctaMessage("Modelo Dashboard / Segundo Cérebro"),
  },
];

export const projectFilters = [
  { id: "todos", label: "Todos" },
  { id: "modelo", label: "Modelos Adaptáveis" },
  { id: "producao", label: "Projetos em Produção" },
] as const;

export type ProjectFilter = (typeof projectFilters)[number]["id"];
