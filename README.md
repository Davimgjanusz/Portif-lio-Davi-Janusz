# Portfólio Comercial & Showcase — Davi Garcia Machado Janusz

Portfólio profissional voltado para a venda de aplicações web sob medida, sistemas de
gestão, painéis/dashboards e serviços de automação.

> **Proposta de valor:** ajudar pessoas e pequenos negócios a facilitar e automatizar
> rotinas cansativas, usando a tecnologia de forma prática.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Runtime / Core | Node.js, JavaScript ES6+ (via TypeScript) |
| Framework | Next.js 15 (App Router) + React 19 |
| Estilização | Tailwind CSS 3 (`darkMode: "class"`) |
| Tema | `next-themes` (claro / escuro / sistema) |
| Animação de texto | `typed.js` |
| Ícones | `lucide-react` |
| Formulários | `react-hook-form` + `@hookform/resolvers` + `zod` |
| Notificações | `sonner` |
| Back-end (leads) | `@supabase/supabase-js` |
| Deploy | Vercel |

## Como rodar

```bash
npm install
cp .env.example .env.local   # opcional: só para ativar o Supabase
npm run dev                  # http://localhost:3000
```

Outros scripts: `npm run build`, `npm start`, `npm run lint`.

## Variáveis de ambiente

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

**Fallback gracioso:** sem essas variáveis a aplicação não quebra. O formulário continua
validando com Zod, exibe o Toast de feedback e oferece o envio direto pelo WhatsApp
`(11) 94037-2011`.

## Banco de dados

O script da tabela `leads_contato` (com RLS permitindo apenas `INSERT` anônimo) está em
[supabase/schema.sql](supabase/schema.sql). Execute-o no SQL Editor do Supabase.

## Estrutura

```text
public/images/foto-davi.jpeg     # Foto oficial
src/app/                         # layout (SEO, tema, toaster) e página
public/images/projetos/          # Capturas das demos usadas nos cartões
public/demos/                    # Demos prontas (exports estáticos) + banco em WASM
src/components/                  # Navbar, Hero, AboutAndStacks, ProjectsShowcase,
                                 # TelasDoProjeto, PreviewModal, ContactSection, Footer
src/components/efeitos/          # CampoDeTracos, Efeitos, Contador, Inclinar
src/data/                        # projects.ts, stacks.ts, socials.ts
src/lib/                         # supabase.ts, validations.ts, events.ts
src/providers/ThemeProvider.tsx  # Wrapper do next-themes
supabase/schema.sql              # Modelagem da tabela de leads
```

## Identidade visual

A cor de destaque troca conforme o tema, via variáveis CSS em `src/app/globals.css`:

| Token | Modo claro | Modo escuro |
| --- | --- | --- |
| `--accent` (preenchimentos) | `blue-600` | `red-600` |
| `--accent-strong` (hover) | `blue-700` | `red-700` |
| `--accent-text` (textos/ícones) | `blue-600` | `red-400` |

No Tailwind use `bg-accent`, `text-accent-text`, `border-accent/30` — nunca `blue-*`
ou `red-*` fixo, senão o tema deixa de acompanhar. O verde (`emerald`) é constante:
identifica WhatsApp e disponibilidade. Mensagens de erro usam a classe `.text-error`
(vermelho no claro, **âmbar no escuro**) para não se confundirem com o vermelho de destaque.

A tipografia é uma família só, Archivo variável: largura normal no texto e mais larga
(`wdth 112`) nos títulos, pela classe `font-display`.

## Efeitos

| Efeito | Onde fica |
| --- | --- |
| Traços soltos que se alinham por onde o cursor passa (hero) | `efeitos/CampoDeTracos.tsx` |
| Foto com inclinação 3D | `efeitos/Inclinar.tsx` |
| Números que contam ao aparecer | `efeitos/Contador.tsx` |
| Entrada dos blocos (`data-revelar`) e luz do cursor (`data-luz`) | `efeitos/Efeitos.tsx` |
| Texto do "Sobre" que acende na leitura e barra de progresso | `globals.css` (`animation-timeline`) |
| Cartões de projeto empilhados na rolagem | `ProjectsShowcase.tsx` (`usePilha`) |
| Troca de tema em círculo | `ThemeToggle.tsx` (View Transitions) |

Com `prefers-reduced-motion` ativo, tudo aparece parado e completo. Sem suporte do
navegador ou sem JavaScript, o conteúdo continua visível.

## Pré-visualização dos projetos

- **Cartão** ([TelasDoProjeto.tsx](src/components/TelasDoProjeto.tsx)): alterna três
  capturas do demo e mostra a versão de celular. Os arquivos são
  `public/images/projetos/<demo>-1|2|3|celular.webp`; para atualizar, basta substituí-los.
- **Janela interativa** ([PreviewModal.tsx](src/components/PreviewModal.tsx)): abre o demo
  num iframe, em tamanho de computador ou de celular.

## Demos interativos

| Rota | Sistema | Origem |
| --- | --- | --- |
| `/demos/appono` | Appono | Telas **e** API do projeto real |
| `/demos/gestao-pdv` | Gestão PDV | Código do projeto real, com marca fictícia |
| `/demos/segundo-cerebro` | Segundo Cérebro | Código do projeto real |
| `/demos/portal-macedo` | Portal Macedo | Export estático já existente |

Os três primeiros são compilados do código original. No lugar do Supabase roda um Postgres
de verdade no navegador do visitante (PGlite/WASM), com as migrações, as políticas de RLS e
os gatilhos de cada projeto. No Appono, o backend Express também roda no navegador.

### Contas de teste

A tela de login oferece as contas prontas, sem digitar nada: cliente, restaurante e admin no
Appono; administrador, supervisor, suporte e técnico no Gestão PDV.

### Por que são seguros

- Só há dados fictícios, com e-mails em domínios reservados para exemplo.
- A política de segurança em `next.config.mjs` bloqueia qualquer conexão com outro servidor.
- Serviços externos (Mercado Pago, Google Agenda, Gemini, Jenkins, CNPJ, CEP) são simulados.
- O que o visitante altera fica só na aba dele. "Reiniciar dados", no selo "Demo", desfaz tudo.
- As rotas levam `X-Robots-Tag: noindex`.

### Como recompilar

O código-fonte das demos fica em `demos-src/`, fora do Git por conter projeto privado. Faça
cópia de segurança dessa pasta: só o resultado em `public/demos` é versionado.

```bash
cd demos-src
node montar-banco.mjs appono     # migrações -> banco pronto
node testar-semente.mjs appono   # confere os dados fictícios
node testar-gravacao.mjs         # confere se as alterações sobrevivem ao recarregar
node construir-banco.mjs         # gera public/demos/_banco
node publicar.mjs appono         # compila e publica em public/demos/appono
```

## Seções

- **Início** (`#inicio`) — badge de disponibilidade, headline, subtítulo com `typed.js`, CTAs e foto.
- **Sobre & Stacks** (`#sobre`) — bio, três diferenciais e competências em 4 blocos
  técnicos, com os itens complementares resumidos em uma linha.
- **Projetos & Modelos** (`#projetos`) — filtro por categoria e 4 cartões empilhados com
  telas reais das demos, selo `Modelo Adaptável` ou `Projeto Ativo`. O CTA *"Quero um modelo
  assim"* rola até o contato e pré-preenche o formulário com o modelo escolhido.
- **Contato** (`#contato`) — canais diretos (WhatsApp, e-mail com botão copiar, LinkedIn,
  Instagram, GitHub) e formulário validado.

## Deploy

Conecte o repositório na Vercel, configure as duas variáveis de ambiente e publique.
O build de produção é totalmente estático (`○ /` pré-renderizado).
