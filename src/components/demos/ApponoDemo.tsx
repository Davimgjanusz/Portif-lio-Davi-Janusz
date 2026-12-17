"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  CalendarCheck,
  Check,
  ChefHat,
  Clock,
  MapPin,
  Minus,
  Moon,
  Plus,
  Star,
  Sun,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import DemoFrame from "./DemoFrame";

type Prato = {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  tempo: number;
};

const restaurante = {
  nome: "Cantina Bella Vista",
  categoria: "Italiana · Massas artesanais",
  endereco: "Rua das Oliveiras, 240 — Centro",
  nota: 4.8,
  avaliacoes: 127,
};

const cardapio: Prato[] = [
  { id: "d1", nome: "Bruschetta da casa", descricao: "Pão rústico, tomate confit e manjericão fresco.", preco: 28, categoria: "Entradas", tempo: 10 },
  { id: "d2", nome: "Burrata com pesto", descricao: "Burrata cremosa, pesto de manjericão e tomate seco.", preco: 46, categoria: "Entradas", tempo: 8 },
  { id: "d3", nome: "Spaghetti alla carbonara", descricao: "Guanciale, pecorino romano e gema curada.", preco: 68, categoria: "Massas", tempo: 22 },
  { id: "d4", nome: "Ravioli de abóbora", descricao: "Recheio de abóbora cabotiá com manteiga de sálvia.", preco: 72, categoria: "Massas", tempo: 25 },
  { id: "d5", nome: "Risoto de funghi", descricao: "Arroz arbóreo, mix de cogumelos e parmesão.", preco: 76, categoria: "Massas", tempo: 28 },
  { id: "d6", nome: "Tiramisù tradicional", descricao: "Camadas de mascarpone e café espresso.", preco: 32, categoria: "Sobremesas", tempo: 5 },
];

const horarios = ["18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function ApponoDemo() {
  const [etapa, setEtapa] = useState<1 | 2 | 3>(1);
  const [pessoas, setPessoas] = useState(2);
  const [horario, setHorario] = useState("19:30");
  const [carrinho, setCarrinho] = useState<Record<string, number>>({});
  const [escuro, setEscuro] = useState(false);

  const reset = () => {
    setEtapa(1);
    setPessoas(2);
    setHorario("19:30");
    setCarrinho({});
    setEscuro(false);
  };

  const total = useMemo(
    () =>
      Object.entries(carrinho).reduce((sum, [id, qtd]) => {
        const prato = cardapio.find((p) => p.id === id);
        return sum + (prato ? prato.preco * qtd : 0);
      }, 0),
    [carrinho],
  );

  const preparo = useMemo(() => {
    const tempos = Object.keys(carrinho)
      .map((id) => cardapio.find((p) => p.id === id)?.tempo ?? 0)
      .filter(Boolean);
    return tempos.length ? Math.max(...tempos) : 0;
  }, [carrinho]);

  const itens = Object.values(carrinho).reduce((a, b) => a + b, 0);

  const alterar = (id: string, delta: number) =>
    setCarrinho((prev) => {
      const atual = (prev[id] ?? 0) + delta;
      const copia = { ...prev };
      if (atual <= 0) delete copia[id];
      else copia[id] = atual;
      return copia;
    });

  const categorias = [...new Set(cardapio.map((p) => p.categoria))];

  const btnPrimario = {
    background: "var(--caramelo-torrado)",
    color: "var(--creme-leve)",
    border: "1px solid var(--borda)",
  };

  return (
    <DemoFrame system="Appono" subject="sistema de reservas Appono" onReset={reset}>
      <div
        className="theme-appono min-h-[80vh]"
        data-tema={escuro ? "escuro" : "claro"}
        style={{ background: "var(--chantilly)", color: "var(--cafe-profundo)" }}
      >
        <div className="mx-auto w-full max-w-5xl p-4 sm:p-6">
          {/* Marca real do Appono */}
          <div className="mb-5 flex items-center justify-between">
            <Image
              src="/demos/appono-logo.svg"
              alt="Appono"
              width={120}
              height={101}
              className="h-10 w-auto"
              style={{ filter: escuro ? "brightness(0) invert(0.9)" : undefined }}
            />
            <button
              type="button"
              onClick={() => setEscuro((e) => !e)}
              aria-label="Alternar tema"
              className="rounded-lg p-2"
              style={{ border: "1px solid var(--borda)", color: "var(--mocha)" }}
            >
              {escuro ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          {/* Cabeçalho do restaurante */}
          <header
            className="overflow-hidden rounded-2xl"
            style={{ background: "var(--creme-suave)", border: "1px solid var(--borda)" }}
          >
            <div
              className="h-28"
              style={{
                background:
                  "linear-gradient(120deg, var(--cacau, #241713) 0%, var(--caramelo-torrado) 55%, var(--areia-quente, #bf7d3a) 100%)",
              }}
            />
            <div className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-xl font-bold" style={{ color: "var(--cafe-profundo)" }}>
                    {restaurante.nome}
                  </h1>
                  <p className="text-sm" style={{ color: "var(--mocha)" }}>
                    {restaurante.categoria}
                  </p>
                  <p
                    className="mt-1 inline-flex items-center gap-1.5 text-xs"
                    style={{ color: "var(--mocha)" }}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {restaurante.endereco}
                  </p>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold"
                  style={{
                    background: "color-mix(in srgb, var(--areia-quente, #bf7d3a) 18%, transparent)",
                    color: "var(--caramelo-torrado)",
                  }}
                >
                  <Star className="h-4 w-4 fill-current" />
                  {restaurante.nota}
                  <span className="font-normal">({restaurante.avaliacoes})</span>
                </span>
              </div>
            </div>
          </header>

          {/* Passos */}
          <ol className="mt-5 flex items-center gap-2">
            {[
              { n: 1, label: "Reserva" },
              { n: 2, label: "Pedido antecipado" },
              { n: 3, label: "Confirmação" },
            ].map((s, i) => (
              <li key={s.n} className="flex flex-1 items-center gap-2">
                <span
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                  style={
                    etapa >= (s.n as 1 | 2 | 3)
                      ? { background: "var(--caramelo-torrado)", color: "var(--creme-leve)" }
                      : {
                          background: "color-mix(in srgb, var(--mocha) 20%, transparent)",
                          color: "var(--mocha)",
                        }
                  }
                >
                  {etapa > s.n ? <Check className="h-4 w-4" /> : s.n}
                </span>
                <span
                  className="truncate text-xs font-medium"
                  style={{
                    color: etapa >= (s.n as 1 | 2 | 3) ? "var(--cafe-profundo)" : "var(--mocha)",
                  }}
                >
                  {s.label}
                </span>
                {i < 2 ? (
                  <span
                    className="hidden h-px flex-1 sm:block"
                    style={{ background: "var(--borda)" }}
                  />
                ) : null}
              </li>
            ))}
          </ol>

          {/* ETAPA 1 */}
          {etapa === 1 ? (
            <div
              className="mt-5 rounded-2xl p-5"
              style={{ background: "var(--creme-suave)", border: "1px solid var(--borda)" }}
            >
              <h2 className="font-semibold" style={{ color: "var(--cafe-profundo)" }}>
                Escolha a mesa
              </h2>

              <p className="mb-2 mt-4 text-sm font-medium" style={{ color: "var(--cafe-profundo)" }}>
                Pessoas
              </p>
              <div
                className="inline-flex items-center gap-3 rounded-lg px-3 py-2"
                style={{ border: "1px solid var(--borda)" }}
              >
                <button
                  type="button"
                  onClick={() => setPessoas((p) => Math.max(1, p - 1))}
                  aria-label="Menos uma pessoa"
                  style={{ color: "var(--mocha)" }}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span
                  className="inline-flex min-w-[3rem] items-center justify-center gap-1.5 font-semibold"
                  style={{ color: "var(--cafe-profundo)" }}
                >
                  <Users className="h-4 w-4" />
                  {pessoas}
                </span>
                <button
                  type="button"
                  onClick={() => setPessoas((p) => Math.min(12, p + 1))}
                  aria-label="Mais uma pessoa"
                  style={{ color: "var(--mocha)" }}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <p className="mb-2 mt-5 text-sm font-medium" style={{ color: "var(--cafe-profundo)" }}>
                Horário
              </p>
              <div className="flex flex-wrap gap-2">
                {horarios.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHorario(h)}
                    className="rounded-lg px-3 py-2 text-sm font-semibold"
                    style={
                      horario === h
                        ? btnPrimario
                        : { border: "1px solid var(--borda)", color: "var(--mocha)" }
                    }
                  >
                    {h}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setEtapa(2)}
                className="mt-6 w-full rounded-xl px-5 py-3 font-semibold sm:w-auto"
                style={btnPrimario}
              >
                Continuar para o cardápio
              </button>
            </div>
          ) : null}

          {/* ETAPA 2 */}
          {etapa === 2 ? (
            <div className="mt-5 space-y-5">
              <div
                className="rounded-xl px-4 py-3 text-sm"
                style={{ background: "var(--creme-leve)", border: "1px solid var(--borda)" }}
              >
                <p style={{ color: "var(--mocha)" }}>
                  Mesa para <strong>{pessoas}</strong> às <strong>{horario}</strong> — pedir
                  antes reduz a espera no restaurante.
                </p>
              </div>

              {categorias.map((cat) => (
                <section key={cat}>
                  <h2 className="mb-3 font-semibold" style={{ color: "var(--cafe-profundo)" }}>
                    {cat}
                  </h2>
                  <div className="space-y-2">
                    {cardapio
                      .filter((p) => p.categoria === cat)
                      .map((prato) => {
                        const qtd = carrinho[prato.id] ?? 0;
                        return (
                          <article
                            key={prato.id}
                            className="flex items-center gap-4 rounded-xl p-4"
                            style={{
                              background: "var(--creme-suave)",
                              border: "1px solid var(--borda)",
                            }}
                          >
                            <div className="min-w-0 flex-1">
                              <h3 className="font-medium" style={{ color: "var(--cafe-profundo)" }}>
                                {prato.nome}
                              </h3>
                              <p className="text-sm" style={{ color: "var(--mocha)" }}>
                                {prato.descricao}
                              </p>
                              <p
                                className="mt-1 inline-flex items-center gap-1 text-xs"
                                style={{ color: "var(--baunilha-dourada, #947553)" }}
                              >
                                <Clock className="h-3 w-3" />
                                {prato.tempo} min
                              </p>
                            </div>
                            <div className="shrink-0 text-right">
                              <p className="font-semibold" style={{ color: "var(--cafe-profundo)" }}>
                                {brl(prato.preco)}
                              </p>
                              <div className="mt-2 inline-flex items-center gap-2">
                                {qtd > 0 ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => alterar(prato.id, -1)}
                                      aria-label={`Remover ${prato.nome}`}
                                      className="rounded p-1"
                                      style={{
                                        border: "1px solid var(--borda)",
                                        color: "var(--mocha)",
                                      }}
                                    >
                                      <Minus className="h-3 w-3" />
                                    </button>
                                    <span
                                      className="w-4 text-center text-sm font-semibold"
                                      style={{ color: "var(--cafe-profundo)" }}
                                    >
                                      {qtd}
                                    </span>
                                  </>
                                ) : null}
                                <button
                                  type="button"
                                  onClick={() => alterar(prato.id, 1)}
                                  aria-label={`Adicionar ${prato.nome}`}
                                  className="rounded p-1"
                                  style={btnPrimario}
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                  </div>
                </section>
              ))}

              <div
                className="sticky bottom-4 rounded-xl p-4 shadow-lg"
                style={{ background: "var(--creme-suave)", border: "1px solid var(--borda)" }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm" style={{ color: "var(--mocha)" }}>
                      {itens} item(ns)
                      {preparo > 0 ? ` · preparo estimado ${preparo} min` : ""}
                    </p>
                    <p className="text-lg font-bold" style={{ color: "var(--cafe-profundo)" }}>
                      {brl(total)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEtapa(1)}
                      className="rounded-xl px-4 py-2.5 text-sm font-semibold"
                      style={{ border: "1px solid var(--borda)", color: "var(--mocha)" }}
                    >
                      Voltar
                    </button>
                    <button
                      type="button"
                      onClick={() => setEtapa(3)}
                      className="rounded-xl px-5 py-2.5 text-sm font-semibold"
                      style={btnPrimario}
                    >
                      Confirmar reserva
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* ETAPA 3 */}
          {etapa === 3 ? (
            <div
              className="mt-5 rounded-2xl p-6 text-center"
              style={{
                background: "color-mix(in srgb, var(--verde-sucesso) 12%, var(--creme-suave))",
                border: "1px solid var(--verde-sucesso)",
              }}
            >
              <span
                className="inline-flex h-14 w-14 items-center justify-center rounded-full"
                style={{ background: "var(--verde-sucesso)", color: "#fff" }}
              >
                <CalendarCheck className="h-7 w-7" />
              </span>
              <h2 className="mt-4 text-xl font-bold" style={{ color: "var(--cafe-profundo)" }}>
                Reserva confirmada
              </h2>
              <p className="mt-1 text-sm" style={{ color: "var(--mocha)" }}>
                Mesa para {pessoas} pessoa(s) às {horario} na {restaurante.nome}.
              </p>

              {itens > 0 ? (
                <div
                  className="mx-auto mt-5 max-w-sm rounded-xl p-4 text-left"
                  style={{ background: "var(--creme-suave)", border: "1px solid var(--borda)" }}
                >
                  <p
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
                    style={{ color: "var(--mocha)" }}
                  >
                    <ChefHat className="h-3.5 w-3.5" />
                    Pedido antecipado
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {Object.entries(carrinho).map(([id, qtd]) => {
                      const prato = cardapio.find((p) => p.id === id);
                      if (!prato) return null;
                      return (
                        <li key={id} className="flex justify-between">
                          <span style={{ color: "var(--mocha)" }}>
                            {qtd}× {prato.nome}
                          </span>
                          <span className="font-medium" style={{ color: "var(--cafe-profundo)" }}>
                            {brl(prato.preco * qtd)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <div
                    className="mt-3 flex justify-between pt-3 font-bold"
                    style={{ borderTop: "1px solid var(--borda)", color: "var(--cafe-profundo)" }}
                  >
                    <span>Total</span>
                    <span>{brl(total)}</span>
                  </div>
                  <p
                    className="mt-2 inline-flex items-center gap-1 text-xs"
                    style={{ color: "var(--mocha)" }}
                  >
                    <Clock className="h-3 w-3" />
                    A cozinha programa o preparo para sair {preparo} min após sua chegada.
                  </p>
                </div>
              ) : (
                <p
                  className="mt-4 inline-flex items-center gap-1.5 text-sm"
                  style={{ color: "var(--mocha)" }}
                >
                  <UtensilsCrossed className="h-4 w-4" />
                  Sem pedido antecipado — você escolhe na mesa.
                </p>
              )}

              <button
                type="button"
                onClick={reset}
                className="mt-6 rounded-xl px-5 py-2.5 text-sm font-semibold"
                style={{ border: "1px solid var(--caramelo-torrado)", color: "var(--caramelo-torrado)" }}
              >
                Fazer outra reserva
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </DemoFrame>
  );
}
