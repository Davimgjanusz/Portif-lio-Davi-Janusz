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
src/components/                  # Navbar, Hero, AboutAndStacks, ProjectsShowcase,
                                 # ContactSection, Footer, ThemeToggle, ToastProvider
src/data/                        # projects.ts, stacks.ts, socials.ts
src/lib/                         # supabase.ts, validations.ts, events.ts
src/providers/ThemeProvider.tsx  # Wrapper do next-themes
supabase/schema.sql              # Modelagem da tabela de leads
```

## Identidade visual

A cor de destaque troca conforme o tema, via variáveis CSS em `src/app/globals.css`:

| Token | Modo claro | Modo escuro |
| --- | --- | --- |
| `--accent` (preenchimentos) | `blue-600` | `red-500` |
| `--accent-strong` (hover) | `blue-700` | `red-600` |
| `--accent-text` (textos/ícones) | `blue-600` | `red-400` |

No Tailwind use `bg-accent`, `text-accent-text`, `border-accent/30` — nunca `blue-*`
ou `red-*` fixo, senão o tema deixa de acompanhar. O verde (`emerald-500`) é constante:
identifica WhatsApp e disponibilidade. Mensagens de erro usam a classe `.text-error`
(vermelho no claro, **âmbar no escuro**) para não se confundirem com o vermelho de destaque.

A textura do Hero não usa padrão geométrico: `.texture-glow` aplica gradientes radiais
amplos na cor do tema e `.texture-grain` sobrepõe um grão fino (SVG `feTurbulence`) a
3% de opacidade — 5,5% e invertido no modo escuro, para o ruído aparecer sobre fundo
escuro. O conjunto tira o aspecto chapado do fundo sem desenhar forma alguma.

## Pré-visualização dos projetos

Cada cartão mostra o site rodando dentro de um iframe:

- **Miniatura** ([SitePreview.tsx](src/components/SitePreview.tsx)) — só monta o iframe
  quando o cartão entra na viewport (`IntersectionObserver`, `rootMargin: 320px`), com
  `pointer-events-none` para não capturar o scroll. A escala é pura CSS: o iframe ocupa
  250% do container e é reduzido a `scale(0.4)`, então a página interna enxerga uma
  viewport de desktop.
- **Modal interativo** ([PreviewModal.tsx](src/components/PreviewModal.tsx)) — abre pelo
  botão "Testar aqui mesmo", com iframe navegável, fechamento por `Esc` e trava de scroll.

> Os três sites publicados não enviam `X-Frame-Options` nem CSP `frame-ancestors`,
> por isso podem ser incorporados. Se algum passar a enviar esses cabeçalhos, o iframe
> fica em branco — nesse caso troque a miniatura por um screenshot estático.

## Demos interativos

Cada projeto tem um demo navegável hospedado no próprio portfólio:

| Rota | Sistema | O que dá para fazer |
| --- | --- | --- |
| `/demos/pdvtec` | PDVTec Organização | Dashboard, clientes, propostas, contratos, kanban de tarefas, relatórios |
| `/demos/portal-macedo` | Portal Macedo | Painel do professor, alunos, agenda de aulas, materiais |
| `/demos/segundo-cerebro` | Segundo Cérebro | Projetos, documentação por tipo, ferramentas |
| `/demos/appono` | Appono | Fluxo de reserva em 3 etapas com pedido antecipado |

### Identidade visual preservada

Cada demo usa a paleta, a tipografia e a marca do sistema original, extraídas do
`globals.css` de cada projeto. Os tokens ficam em [demos.css](src/app/demos/demos.css),
escopados por classe para não conflitarem com o tema do portfólio:

| Classe | Sistema | Identidade |
| --- | --- | --- |
| `.theme-pdvtec` | PDVTec | Azul `#0284C7`, fundo `#F1F5F9`, fonte Arial, claro/escuro |
| `.theme-macedo` | Portal Macedo (site) | Hero azul-marinho `#0B1B3F→#1E3A8A`, acento âmbar `#F59E0B` |
| `.theme-macedo-teacher` | Portal Macedo (painel) | Sidebar escura `#0F172A`, primário `#1E40AF` |
| `.theme-cerebro` | Segundo Cérebro | Escuro permanente `#020617`, índigo `#6366F1` |
| `.theme-appono` | Appono | Paleta gastronômica: café `#241713`, caramelo `#7F4325`, creme `#F7EAD6` |

Os logos SVG originais do PDVTec e do Appono estão em `public/demos/`.

### Funcionalidades preservadas

- **PDVTec** — tela de login (a entrada real do sistema), alternância de tema,
  kanban com arrastar e soltar, exportação da carteira em CSV, busca de clientes.
- **Portal Macedo** — site público com efeito de digitação, metodologia em três
  etapas e calculadora de investimento com os valores reais (R$ 40/hora + R$ 13 de
  transporte); painel do professor com baixa de pagamento clicável.
- **Segundo Cérebro** — abas Documentação / Ferramentas / Produção, documentos
  agrupados pelos tipos reais, e geração de especificação (texto pré-escrito: o demo
  não chama a API do Gemini nem usa chave).
- **Appono** — reserva em três etapas, carrinho de pedido antecipado e estimativa de
  preparo calculada a partir do tempo de cada prato.

### Por que são seguros

Os demos **não têm back-end**. Rodam inteiramente no navegador, com estado React em
memória e dados fictícios em `src/data/demos/`:

- Não importam `@supabase/supabase-js` nem qualquer cliente de banco.
- Não leem variável de ambiente alguma.
- Não fazem requisição de rede.
- Recarregar a página restaura o estado inicial; o botão "Reiniciar dados" faz o mesmo
  sem recarregar.

O isolamento não depende de uma flag nem de regra de RLS: **não existe conexão para
vazar**. Por isso o cliente pode alterar o que quiser sem risco para os bancos de
produção do Portal Macedo, do PDVTec, do Segundo Cérebro ou do Appono.

Todos os nomes, CNPJs, valores e e-mails são inventados. Os e-mails usam o TLD
reservado `.demo`, que não resolve, para garantir que nenhum endereço real seja citado.

As telas foram reproduzidas a partir da estrutura das tabelas (`supabase/migrations/`)
e dos componentes de cada projeto — a **estrutura** dos sistemas, nunca os dados.

As rotas de demo levam `robots: { index: false }` para não competirem com a home no
índice de busca.

## Seções

- **Início** (`#inicio`) — badge de disponibilidade, headline, subtítulo com `typed.js`, CTAs e foto.
- **Sobre & Stacks** (`#sobre`) — bio, três diferenciais e competências em 4 blocos
  técnicos, com os itens complementares resumidos em uma linha.
- **Projetos & Modelos** (`#projetos`) — filtro por categoria e 4 cards com preview ao
  vivo do site, selo `Modelo Adaptável` ou `Projeto Ativo`. O CTA *"Quero um modelo
  assim"* rola até o contato e pré-preenche o formulário com o modelo escolhido.
- **Contato** (`#contato`) — canais diretos (WhatsApp, e-mail com botão copiar, LinkedIn,
  Instagram, GitHub) e formulário validado.

## Deploy

Conecte o repositório na Vercel, configure as duas variáveis de ambiente e publique.
O build de produção é totalmente estático (`○ /` pré-renderizado).
