"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Copy,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import type { ComponentType } from "react";
import WhatsAppIcon from "@/components/icones/WhatsAppIcon";
import {
  buildWhatsAppLink,
  EMAIL,
  socials,
  WHATSAPP_DISPLAY,
} from "@/data/socials";
import { isSupabaseConfigured, LEADS_TABLE, supabase } from "@/lib/supabase";
import {
  contactSchema,
  projectTypeOptions,
  type ContactFormData,
} from "@/lib/validations";
import { MODEL_REQUEST_EVENT, type ModelRequestDetail } from "@/lib/events";

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  whatsapp: WhatsAppIcon,
  mail: Mail,
  linkedin: Linkedin,
  instagram: Instagram,
  github: Github,
};

/** Monta a mensagem de WhatsApp a partir dos dados do formulario. */
function whatsappMessageFrom(data: ContactFormData) {
  return [
    `Olá Davi! Meu nome é ${data.nome}.`,
    `Tipo de projeto: ${data.tipoProjeto}.`,
    `Contato: ${data.contato}.`,
    "",
    data.mensagem,
  ].join("\n");
}

export default function ContactSection() {
  const [lastSubmission, setLastSubmission] = useState<ContactFormData | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      nome: "",
      contato: "",
      tipoProjeto: "Adaptar um Modelo do Portfólio",
      mensagem: "",
    },
  });

  // CTA "Quero um modelo assim" pre-preenche assunto e mensagem.
  useEffect(() => {
    const onModelRequest = (event: Event) => {
      const { detail } = event as CustomEvent<ModelRequestDetail>;
      if (!detail?.subject) return;

      setValue("tipoProjeto", "Adaptar um Modelo do Portfólio", {
        shouldValidate: true,
      });
      setValue(
        "mensagem",
        `Olá Davi! Tenho interesse no ${detail.subject} do seu portfólio e gostaria de adaptá-lo para o meu negócio.`,
        { shouldValidate: true },
      );
      toast.info(`Formulário preparado para o ${detail.subject}.`);
      window.setTimeout(() => setFocus("nome"), 450);
    };

    window.addEventListener(MODEL_REQUEST_EVENT, onModelRequest);
    return () => window.removeEventListener(MODEL_REQUEST_EVENT, onModelRequest);
  }, [setValue, setFocus]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast.success("E-mail copiado para a área de transferência!");
    } catch {
      toast.error("Não foi possível copiar. Tente selecionar manualmente.");
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    // Fallback gracioso: sem Supabase configurado o envio segue pelo WhatsApp.
    if (!isSupabaseConfigured || !supabase) {
      setLastSubmission(data);
      toast.success("Mensagem validada! Finalize o envio pelo WhatsApp.", {
        description:
          "O canal direto está disponível no botão abaixo do formulário.",
      });
      return;
    }

    try {
      const { error } = await supabase.from(LEADS_TABLE).insert({
        nome: data.nome,
        contato: data.contato,
        tipo_projeto: data.tipoProjeto,
        mensagem: data.mensagem,
      });

      if (error) throw error;

      setLastSubmission(data);
      toast.success("Mensagem enviada com sucesso! Em breve entrarei em contato.");
      reset();
    } catch {
      setLastSubmission(data);
      toast.error("Não consegui registrar sua mensagem agora.", {
        description: `Envie pelo WhatsApp ${WHATSAPP_DISPLAY} que eu respondo rapidinho.`,
      });
    }
  };

  return (
    <section id="contato" className="section-shell">
      <div className="container-page">
        <p className="eyebrow">Contato & Orçamentos</p>
        <h2 className="titulo-secao mt-3 max-w-4xl" data-revelar>
          Vamos estruturar o seu próximo sistema
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Descreva o processo que precisa organizar ou automatizar. Respondo com
          uma proposta objetiva: escopo, prazo e investimento.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Coluna 1 — canais diretos */}
          <ul
            data-revelar
            className="self-start border-t border-slate-300 dark:border-slate-700"
          >
            {socials.map((social) => {
              const Icon = socialIcons[social.icon] ?? Mail;
              const isEmail = social.icon === "mail";

              return (
                <li
                  key={social.id}
                  className="group relative flex items-center gap-4 border-b border-slate-300 py-5 dark:border-slate-700"
                >
                  <span
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 ${
                      social.highlight
                        ? "bg-emerald-700 text-white"
                        : "group-hover:bg-accent bg-slate-200 text-slate-800 group-hover:text-white dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-muted">
                      {social.label}
                    </p>
                    {/* O link cobre a linha inteira. */}
                    <a
                      href={social.href}
                      target={isEmail ? undefined : "_blank"}
                      rel={isEmail ? undefined : "noopener noreferrer"}
                      className="group-hover:text-accent-text block font-display text-[0.95rem] font-bold tracking-tight text-slate-900 transition-colors [overflow-wrap:anywhere] after:absolute after:inset-0 sm:text-xl lg:text-lg xl:text-xl dark:text-slate-50"
                    >
                      {/* Se faltar espaço, o e-mail quebra antes do @, nunca no meio do domínio. */}
                      {isEmail && social.handle.includes("@") ? (
                        <>
                          {social.handle.split("@")[0]}
                          <wbr />@{social.handle.split("@")[1]}
                        </>
                      ) : (
                        social.handle
                      )}
                    </a>
                    <p className="mt-0.5 text-sm text-muted">
                      {social.description}
                    </p>
                  </div>

                  {isEmail ? (
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="btn-secondary relative z-10 min-h-11 min-w-11 shrink-0 !px-3 !py-2 text-xs"
                      aria-label="Copiar e-mail"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span className="max-sm:sr-only">Copiar</span>
                    </button>
                  ) : null}
                </li>
              );
            })}
          </ul>

          {/* Coluna 2 — formulario */}
          <div
            data-luz
            data-revelar
            className="card-surface self-start p-6 sm:p-10"
          >
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Solicitar orçamento
            </h3>
            <p className="mt-1.5 text-base text-muted">
              Leva menos de um minuto para preencher.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="relative mt-8 space-y-5"
            >
              <div>
                <label htmlFor="nome" className="field-label">
                  Nome
                </label>
                <input
                  id="nome"
                  type="text"
                  autoComplete="name"
                  placeholder="Como posso te chamar?"
                  aria-invalid={Boolean(errors.nome)}
                  className="field-input"
                  {...register("nome")}
                />
                {errors.nome ? (
                  <p className="text-error mt-1.5">
                    {errors.nome.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contato" className="field-label">
                  WhatsApp ou E-mail
                </label>
                <input
                  id="contato"
                  type="text"
                  autoComplete="tel"
                  placeholder="(11) 90000-0000 ou voce@email.com"
                  aria-invalid={Boolean(errors.contato)}
                  className="field-input"
                  {...register("contato")}
                />
                {errors.contato ? (
                  <p className="text-error mt-1.5">
                    {errors.contato.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="tipoProjeto" className="field-label">
                  Tipo de projeto
                </label>
                <select
                  id="tipoProjeto"
                  aria-invalid={Boolean(errors.tipoProjeto)}
                  className="field-input"
                  {...register("tipoProjeto")}
                >
                  {projectTypeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.tipoProjeto ? (
                  <p className="text-error mt-1.5">
                    {errors.tipoProjeto.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="mensagem" className="field-label">
                  O que você precisa?
                </label>
                <textarea
                  id="mensagem"
                  rows={5}
                  placeholder="Descreva a rotina que quer automatizar ou o sistema que precisa..."
                  aria-invalid={Boolean(errors.mensagem)}
                  className="field-input resize-y"
                  {...register("mensagem")}
                />
                {errors.mensagem ? (
                  <p className="text-error mt-1.5">
                    {errors.mensagem.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full !py-3.5 !text-base"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Enviar solicitação
                  </>
                )}
              </button>

              {lastSubmission ? (
                <a
                  href={buildWhatsAppLink(whatsappMessageFrom(lastSubmission))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  Enviar também pelo WhatsApp
                </a>
              ) : null}

              {!isSupabaseConfigured ? (
                <p className="text-center text-xs text-muted">
                  Envio direto por WhatsApp {WHATSAPP_DISPLAY} — resposta ainda
                  mais rápida.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
