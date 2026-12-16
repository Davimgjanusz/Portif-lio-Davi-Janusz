import { z } from "zod";

export const projectTypeOptions = [
  "Adaptar um Modelo do Portfólio",
  "Sistema / Dashboard Sob Medida",
  "Automação de Rotina / Planilhas",
  "Outro Serviço",
] as const;

export const contactSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, { message: "Informe seu nome (mínimo 2 caracteres)." }),
  contato: z
    .string()
    .trim()
    .min(1, { message: "Informe um WhatsApp ou e-mail para retorno." })
    .refine(
      (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
        value.replace(/\D/g, "").length >= 10,
      { message: "Informe um e-mail válido ou um WhatsApp com DDD." },
    ),
  tipoProjeto: z.enum(projectTypeOptions, {
    errorMap: () => ({ message: "Selecione o tipo de projeto." }),
  }),
  mensagem: z
    .string()
    .trim()
    .min(10, { message: "Descreva sua necessidade com ao menos 10 caracteres." }),
});

export type ContactFormData = z.infer<typeof contactSchema>;
