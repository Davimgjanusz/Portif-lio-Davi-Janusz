import type { ComponentType } from "react";
import {
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import WhatsAppIcon from "@/components/icones/WhatsAppIcon";
import { socials } from "@/data/socials";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  whatsapp: WhatsAppIcon,
  mail: Mail,
  linkedin: Linkedin,
  instagram: Instagram,
  github: Github,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#060910]">
      <div className="container-page py-14 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <p className="max-w-lg text-lg leading-relaxed text-slate-700 sm:text-xl dark:text-slate-300">
            Tecnologia aplicada à automação de rotinas e à organização de
            processos operacionais.
          </p>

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
                    className="btn-base hover:border-accent hover:bg-accent h-12 w-12 border border-slate-300 text-slate-700 hover:-translate-y-1 hover:text-white dark:border-slate-700 dark:text-slate-300"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <p
          data-revelar
          className="mt-14 bg-gradient-to-b from-slate-900 via-slate-700 to-slate-400 bg-clip-text pb-[0.08em] font-display text-[clamp(2.2rem,5.5vw,4.65rem)] font-bold leading-none tracking-[-0.04em] text-transparent sm:mt-20 dark:from-slate-50 dark:via-slate-300 dark:to-slate-600"
        >
          Davi Garcia Machado Janusz
        </p>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-200 pt-6 sm:flex-row dark:border-slate-800">
          <p className="text-sm text-muted">
            © {year} Davi Garcia Machado Janusz. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
