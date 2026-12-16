export const WHATSAPP_NUMBER = "5511940372011";
export const WHATSAPP_DISPLAY = "(11) 94037-2011";
export const EMAIL = "davi.mgarciaj@gmail.com";

/** Monta um link wa.me com mensagem pre-definida e codificada. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá Davi! Vi seu portfólio e gostaria de conversar sobre um projeto.";

export const WHATSAPP_LINK = buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE);

export type SocialLink = {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: "whatsapp" | "mail" | "linkedin" | "instagram" | "github";
  description: string;
  highlight?: boolean;
};

export const socials: SocialLink[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: WHATSAPP_DISPLAY,
    href: WHATSAPP_LINK,
    icon: "whatsapp",
    description: "Resposta rápida para orçamentos e dúvidas.",
    highlight: true,
  },
  {
    id: "email",
    label: "E-mail",
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: "mail",
    description: "Ideal para propostas e documentos mais detalhados.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Davi Janusz",
    href: "https://www.linkedin.com/in/davi-janusz-349271337/",
    icon: "linkedin",
    description: "Trajetória profissional e rede de contatos.",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@davi.mgarcia",
    href: "https://www.instagram.com/davi.mgarcia/",
    icon: "instagram",
    description: "Bastidores dos projetos e novidades.",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@Davimgjanusz",
    href: "https://github.com/Davimgjanusz",
    icon: "github",
    description: "Código-fonte dos modelos e projetos.",
  },
];
