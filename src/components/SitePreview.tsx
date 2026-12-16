"use client";

import { useEffect, useRef, useState } from "react";
import { FileCode2, Maximize2 } from "lucide-react";

type SitePreviewProps = {
  url?: string;
  title: string;
  emptyLabel?: string;
  onExpand?: () => void;
};

/**
 * Miniatura ao vivo do site, renderizada em iframe.
 * O iframe só é montado quando o cartão entra na viewport, para não disparar
 * o carregamento de vários sites de uma vez no primeiro paint.
 *
 * Truque de escala sem JS: o iframe ocupa 250% do container e é reduzido a 0.4
 * (250% x 0.4 = 100%), então a página interna enxerga uma viewport de desktop.
 */
export default function SitePreview({
  url,
  title,
  emptyLabel,
  onExpand,
}: SitePreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || !url) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [url]);

  // Sem deploy ativo: estado visual próprio, sem iframe.
  if (!url) {
    return (
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="texture-glow absolute inset-0" aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-2 text-center">
          <FileCode2 className="text-accent-text h-7 w-7" />
          <p className="px-6 text-sm font-medium text-muted">
            {emptyLabel ?? "Sem deploy ativo no momento"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="group/preview relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950"
    >
      {shouldLoad ? (
        <iframe
          src={url}
          title={`Pré-visualização do site ${title}`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute left-0 top-0 h-[250%] w-[250%] origin-top-left scale-[0.4] border-0"
        />
      ) : (
        <div className="absolute inset-0 animate-pulse bg-slate-200 dark:bg-slate-800/60" />
      )}

      {/* Camada de ação sobre a miniatura */}
      {onExpand ? (
        <button
          type="button"
          onClick={onExpand}
          className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-slate-950/70 via-slate-950/5 to-transparent opacity-0 transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline-none group-hover/preview:opacity-100"
          aria-label={`Abrir pré-visualização interativa de ${title}`}
        >
          <span className="btn-base mb-4 bg-white px-4 py-2 text-slate-900 shadow-lg">
            <Maximize2 className="h-4 w-4" />
            Testar aqui mesmo
          </span>
        </button>
      ) : null}
    </div>
  );
}
