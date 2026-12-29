"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre & Stacks" },
  { href: "#projetos", label: "Projetos & Modelos" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#inicio");
  const [marker, setMarker] = useState<{ left: number; width: number } | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Seção atual: a que cruza a linha do meio da tela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(`#${current.target.id}`);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const link of navLinks) {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  // O marcador desliza até o link da seção atual.
  useEffect(() => {
    const place = () => {
      const link = listRef.current?.querySelector<HTMLElement>(`a[href="${active}"]`);
      if (link?.offsetWidth) {
        setMarker({ left: link.offsetLeft, width: link.offsetWidth });
      }
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Trava o scroll do corpo enquanto o menu mobile estiver aberto.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      {/* Ao rolar, a barra vira uma pílula de vidro flutuando sobre a página. */}
      <div
        className={`relative mx-auto max-w-[76rem] overflow-hidden rounded-3xl border transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled || open
            ? "border-slate-200/80 bg-white/70 shadow-[0_8px_32px_-12px_rgb(15_23_42/0.18)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-[0_8px_32px_-12px_rgb(0_0_0/0.6)]"
            : "border-transparent bg-transparent"
        }`}
      >
      <nav
        aria-label="Navegação principal"
        className="flex h-16 items-center justify-between gap-4 pl-4 pr-2.5 sm:pl-6"
      >
        <a
          href="#inicio"
          aria-label="Davi Janusz — início"
          className="hover:text-accent-text -my-2 py-2 font-display text-lg font-bold tracking-tight text-slate-900 transition-colors dark:text-slate-50"
        >
          Davi Janusz
          <span className="text-accent-text">.</span>
        </a>

        <ul ref={listRef} className="relative hidden items-center lg:flex">
          {marker ? (
            <li
              aria-hidden="true"
              className="absolute inset-y-0 rounded-full bg-slate-900/[0.06] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-white/10"
              style={{ left: marker.left, width: marker.width }}
            />
          ) : null}
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-slate-900 dark:hover:text-slate-50 ${
                  active === link.href
                    ? "text-slate-900 dark:text-slate-50"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contato" className="btn-primary !hidden !py-2.5 sm:!inline-flex">
            <MessageCircle className="h-4 w-4" />
            Solicitar Orçamento
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="btn-base h-11 w-11 border border-slate-300 bg-white text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menu mobile: abre dentro da própria pílula */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-slate-200/80 lg:hidden dark:border-white/10"
      >
        <ul className="flex flex-col px-5 py-4 sm:px-6">
          {navLinks.map((link, index) => (
            <li
              key={link.href}
              className="surgir border-b border-slate-200/80 last:border-0 dark:border-white/10"
              style={{ "--espera": `${index * 60}ms` } as React.CSSProperties}
            >
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="hover:text-accent-text block py-4 font-display text-2xl font-bold tracking-tight text-slate-900 transition-colors dark:text-slate-50"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li
            className="surgir pb-2 pt-6"
            style={{ "--espera": "260ms" } as React.CSSProperties}
          >
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              className="btn-primary w-full !py-4"
            >
              <MessageCircle className="h-4 w-4" />
              Solicitar Orçamento
            </a>
          </li>
        </ul>
      </div>

      {/* Quanto da página já foi lido */}
      <div
        aria-hidden="true"
        className={`progresso-pagina bg-accent absolute inset-x-0 bottom-0 h-0.5 transition-opacity duration-300 ${
          scrolled && !open ? "opacity-100" : "opacity-0"
        }`}
      />
      </div>
    </header>
  );
}
