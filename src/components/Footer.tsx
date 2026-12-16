import type { LucideIcon } from "lucide-react";
import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { socials } from "@/data/socials";

const icons: Record<string, LucideIcon> = {
  whatsapp: MessageCircle,
  mail: Mail,
  linkedin: Linkedin,
  instagram: Instagram,
  github: Github,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white/60 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="container-page flex flex-col gap-8 py-12 sm:py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-md">
            <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              Davi Garcia Machado Janusz
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Tecnologia aplicada para automatizar rotinas e organizar processos de
              quem toca o negócio.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-2">
            {socials.map((social) => {
              const Icon = icons[social.icon] ?? Mail;
              const isEmail = social.icon === "mail";

              return (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    title={social.label}
                    className="btn-base h-10 w-10 border border-slate-200 bg-white text-slate-600 hover:border-accent/40 hover:text-accent-text dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row dark:border-slate-800">
          <p className="text-xs text-muted">
            © {year} Davi Garcia Machado Janusz. Todos os direitos reservados.
          </p>
          <p className="text-xs text-muted">
            Feito com Next.js, React e Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
