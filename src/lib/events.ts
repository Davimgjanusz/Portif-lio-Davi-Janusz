/** Evento usado pelos CTAs dos modelos para pre-preencher o formulario de contato. */
export const MODEL_REQUEST_EVENT = "portfolio:solicitar-modelo";

export type ModelRequestDetail = {
  subject: string;
};

export function dispatchModelRequest(subject: string) {
  window.dispatchEvent(
    new CustomEvent<ModelRequestDetail>(MODEL_REQUEST_EVENT, {
      detail: { subject },
    }),
  );
}
