# Especificação de Projeto (SPEC): Portfólio Comercial & Showcase — Davi Garcia Machado Janusz

## 1. Visão Geral e Objetivo do Produto
* **Proprietário:** Davi Garcia Machado Janusz
* **Propósito:** Desenvolver um portfólio profissional de alta conversão voltado para a **venda de aplicações web sob medida, sistemas de gestão, painéis/dashboards e serviços de automação**, além de servir como vitrine técnica e comercial.
* **Proposta de Valor:** Ajudar pessoas e pequenos negócios que estão começando (ou buscando estruturar seus processos) a **facilitar e automatizar rotinas cansativas**, usando a tecnologia de forma prática para melhorar o dia a dia das pessoas.
* **Estratégia Comercial dos Projetos:** Alguns projetos originalmente desenvolvidos sob medida para terceiros devem ser apresentados explicitamente como **Modelos / Templates Demonstrativos** (sem expor dados sensíveis ou regras confidenciais de clientes reais), deixando claro ao visitante que aquela estrutura pode ser adaptada e personalizada para o negócio dele.

---

## 2. Stack Tecnológica Obrigatória
O projeto deve ser construído seguindo rigorosamente esta stack:

* **Runtime / Core:** Node.js, JavaScript (ES6+)
* **Framework:** Next.js (App Router) + React
* **Estilização:** Tailwind CSS
* **Tema (Dark / Light Mode):** `next-themes` (suporte nativo a modo escuro, modo claro e preferência do sistema, usando estratégia `class` no Tailwind)
* **Animação de Texto:** `typed.js` (efeito de digitação dinâmica na Hero Section)
* **Ícones:** `lucide-react`
* **Formulários e Validação:** `react-hook-form` + `@hookform/resolvers` + `zod`
* **Notificações / Feedback visual:** `sonner` (ou `react-hot-toast` — implementar componente global de Toast)
* **Back-end / Banco de Dados (Leads de Contato):** `@supabase/supabase-js` (integração para salvar mensagens/orçamentos enviados pelo formulário de contato, com fallback gracioso caso as variáveis de ambiente ainda não estejam configuradas em desenvolvimento)
* **Deploy:** Vercel (conectado ao GitHub)

---

## 3. Diretrizes de Design, UI/UX e Identidade Visual
* **Estilo Visual:** Moderno, limpo, tecnológico, confiável e orientado à conversão comercial (SaaS / Consultoria Tech).
* **Alternância de Tema (Dark & Light Mode):**
  * Botão acessível no cabeçalho (Navbar) com ícones `Sun` e `Moon` (`lucide-react`).
  * **Modo Claro (Light):** Fundo primário claro (`#F8FAFC` / `slate-50`), cards brancos (`#FFFFFF`) com bordas sutis (`slate-200`), textos em `slate-900` e `slate-600`.
  * **Modo Escuro (Dark):** Fundo primário escuro (`#090D16` / `slate-950`), cards em `slate-900/80` com bordas sutis (`slate-800`), textos em `slate-50` e `slate-400`.
  * **Cor de Destaque (Accent):** Azul tecnológico (`blue-600` no claro / `blue-500` no escuro) combinado com esmeralda (`emerald-500`) para badges de disponibilidade e botões de ação direta no WhatsApp.
* **Responsividade:** Mobile-first, totalmente responsivo (mobile, tablet e desktop).
* **Micro-interações:** Transições suaves de tema, hover nos cards de projetos, feedback imediato via Toast ao copiar e-mail ou enviar formulário.

---

## 4. Arquitetura da Página e Seções Obrigatórias

### 4.1. Cabeçalho / Navegação (Navbar Fixa)
* Logo/Assinatura: `Davi Janusz` ou `<Davi.dev />`
* Links de navegação âncora com scroll suave:
  * **Início** (`#inicio`)
  * **Sobre & Stacks** (`#sobre`)
  * **Projetos & Modelos** (`#projetos`)
  * **Contato** (`#contato`)
* Botão de alternância de tema (**Claro / Escuro**).
* Botão CTA rápido: **"Solicitar Orçamento"** (leva para `#contato` ou abre WhatsApp).
* Menu hambúrguer funcional para dispositivos móveis.

### 4.2. Hero Section (`#inicio`)
* **Badge de Status:** *"Disponível para novos projetos e automações"* (com indicador visual pulsante verde).
* **Headline Principal:**
  * Título: *"Transformo rotinas cansativas em soluções digitais simples e eficientes."*
  * Subtítulo dinâmico usando **`typed.js`** alternando frases como:
    * `"Sistemas Web sob medida"`
    * `"Painéis e Dashboards de Gestão"`
    * `"Automações para o seu negócio"`
    * `"Portais e Aplicações Modernas"`
* **Texto de Apoio:** *"Olá, sou o Davi Garcia. Ajudo empreendedores, profissionais e empresas a tirarem ideias do papel e organizarem seus processos através da tecnologia."*
* **Botões de Ação (CTAs):**
  * **Primário:** *"Ver Projetos e Modelos"* (scroll para `#projetos`)
  * **Secundário:** *"Falar no WhatsApp"* (abre link direto com mensagem pré-definida)
* **Foto de Destaque:**
  * Utilizar a foto profissional fornecida (`public/images/foto-davi.jpeg` — retrato com camisa polo branca e braços cruzados em fundo neutro).
  * Enquadramento elegante (ex.: moldura arredondada com borda sutil, sombra suave e elementos decorativos discretos que funcionem bem tanto no modo claro quanto no escuro).

### 4.3. Seção "Sobre Mim & Stacks" (`#sobre`)
* **Biografia / Apresentação:**
  * **Nome completo:** Davi Garcia Machado Janusz
  * **Texto base:** *"Formado como Técnico em Informática e atuando como Analista de Suporte, desenvolvo soluções tecnológicas pensadas especialmente para pessoas e negócios que estão no começo ou buscam facilitar e automatizar rotinas cansativas. Em resumo, busco o apoio da tecnologia para simplificar processos e melhorar a vida do próximo."*
* **Diferenciais (Cards rápidos):**
  1. **Foco em Quem Está Começando:** Soluções práticas, sem complexidade desnecessária, focadas em resultado real.
  2. **Visão de Suporte & Engenharia:** Experiência prática entendendo a dor do usuário final aliada à modelagem e arquitetura de sistemas.
  3. **Modelos Prontos para Adaptar:** Estruturas já validadas que aceleram a entrega e reduzem custos de desenvolvimento.
* **Matriz de Competências e Tecnologias (Organizada por Categorias com Badges/Ícones):**
  1. **Front-end & Interface:** React, Next.js, JavaScript, TailwindCSS
  2. **Back-end, APIs & Dados:** Node.js, Python, Supabase, SQL, Modelagem de Dados
  3. **Deploy, Versionamento & Ferramentas:** Git, GitHub, Vercel
  4. **Engenharia & Processos:** SDD (Spec-Driven Development / Documentação de Software), Desenvolvimento de Diagramas e Fluxogramas
  5. **Suporte & Infraestrutura:** WinSCP, AnyDesk, PuTTY
  6. **Produtividade & Design:** Excel, Word, Canva
  7. **Soft Skills & Idiomas:** Proatividade, Organização, Comunicação Clara, Curiosidade Contínua | Inglês Intermediário

### 4.4. Seção "Projetos & Modelos" (`#projetos`)
* **Filtro por Categoria (Opcional/Recomendado):** `Todos`, `Modelos Adaptáveis`, `Projetos em Produção`.
* **Regra Visual de Destaque:**
  * Projetos marcados como **MODELO** devem exibir um selo/badge claro: **`Modelo Adaptável`** (explicando em tooltip ou subtítulo que se trata de uma demonstração estrutural pronta para ser personalizada para o cliente).
  * Projetos em produção devem exibir o selo: **`Projeto Ativo`**.
* **Catálogo Obrigatório de Projetos (4 itens):**

  1. **Portal Macedo *(Classificação: MODELO ADAPTÁVEL)***
     * **Badge:** `Modelo Adaptável` | `Portal Web`
     * **Resumo Comercial:** Modelo de portal web moderno estruturado para apresentação institucional, divulgação de serviços, centralização de informações e captação de contatos. Ideal para profissionais liberais, escritórios e empresas que precisam de presença digital profissional e rápida de adaptar.
     * **Links:**
       * Live Demo (Vercel): `https://portal-macedo.vercel.app/`
       * Código-fonte (GitHub): `https://github.com/Davimgjanusz/Portal-Macedo`
       * CTA Comercial: *"Quero um modelo assim"* (preenche automaticamente o assunto no formulário ou abre WhatsApp citando o **Modelo Portal**).

  2. **Appono *(Classificação: PROJETO EM PRODUÇÃO)***
     * **Badge:** `Projeto Ativo` | `Aplicação Web`
     * **Resumo Comercial:** Aplicação web completa publicada em domínio próprio, desenvolvida com foco em usabilidade, performance e entrega de valor direto ao usuário final. Demonstra capacidade de estruturar, publicar e manter uma solução real em ambiente de produção.
     * **Links:**
       * Site Oficial: `https://www.apponobr.com/`
       * Código-fonte (GitHub): `https://github.com/Appono-br/Appono`

  3. **PDVTec Organização *(Classificação: MODELO ADAPTÁVEL)***
     * **Badge:** `Modelo Adaptável` | `Sistema de Gestão / PDV`
     * **Resumo Comercial:** Modelo de sistema administrativo e operacional com controle de acesso (autenticação/login) e fluxos voltados para organização comercial, controle de operações e rotina de frente de caixa/gestão. Excelente base para pequenos comércios e prestadores de serviço que desejam sair das planilhas manuais.
     * **Links:**
       * Live Demo (Vercel): `https://pdvtec-organizacao.vercel.app/login`
       * Código-fonte (GitHub): `https://github.com/Davimgjanusz/pdvtec-organizacao`
       * CTA Comercial: *"Quero um modelo assim"* (cita **Modelo Sistema PDV/Gestão**).

  4. **Segundo Cérebro *(Classificação: MODELO ADAPTÁVEL)***
     * **Badge:** `Modelo Adaptável` | `Dashboard Pessoal & Produtividade`
     * **Resumo Comercial:** Modelo de painel centralizado (dashboard) para organização pessoal, gestão de tarefas, anotações, metas e rotina diária. Desenvolvido para transformar informações dispersas em um ambiente visual único e intuitivo — adaptável tanto para uso pessoal quanto para pequenos times.
     * **Status de Deploy:** Sem deploy ativo na Vercel no momento. Exibir badge discreto *"Código / Arquitetura disponível"* ou botão de preview visual + link direto para o repositório.
     * **Links:**
       * Código-fonte (GitHub): `https://github.com/Davimgjanusz/dashboard-pessoal`
       * CTA Comercial: *"Quero um modelo assim"* (cita **Modelo Dashboard / Segundo Cérebro**).

### 4.5. Seção "Contato & Orçamentos" (`#contato`)
Dividida em duas colunas no desktop:

* **Coluna 1 — Canais Diretos de Atendimento:**
  * **WhatsApp (Destaque Principal):**
    * Número formatado: `(11) 94037-2011`
    * Link direto: `https://wa.me/5511940372011?text=Ol%C3%A1%20Davi!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.`
  * **E-mail:**
    * Endereço: `davi.mgarciaj@gmail.com`
    * Ação dupla: Link `mailto:davi.mgarciaj@gmail.com` + botão **"Copiar E-mail"** que dispara um **Toast** (`"E-mail copiado para a área de transferência!"`).
  * **LinkedIn:**
    * URL: `https://www.linkedin.com/in/davi-janusz-349271337/`
  * **Instagram:**
    * Usuário: `@davi.mgarcia`
    * URL: `https://www.instagram.com/davi.mgarcia/`
  * **GitHub:**
    * Usuário: `@Davimgjanusz`
    * URL: `https://github.com/Davimgjanusz`

* **Coluna 2 — Formulário Rápido de Solicitação (React Hook Form + Zod + Supabase + Toast):**
  * Campos validados com **Zod**:
    * `nome`: string (mínimo 2 caracteres)
    * `contato`: string (WhatsApp ou E-mail, obrigatório)
    * `tipoProjeto`: select (`"Adaptar um Modelo do Portfólio"`, `"Sistema / Dashboard Sob Medida"`, `"Automação de Rotina / Planilhas"`, `"Outro Serviço"`)
    * `mensagem`: string (mínimo 10 caracteres descrevendo a necessidade)
  * Comportamento ao enviar:
    1. Valida via Zod.
    2. Insere o lead na tabela `leads_contato` do **Supabase** (se configurado via `.env`).
    3. Exibe **Toast de sucesso** (`"Mensagem enviada com sucesso! Em breve entrarei em contato."`) ou **Toast de erro** amigável.
    4. Oferece opção secundária de *"Enviar também pelo WhatsApp"* com os dados preenchidos.

### 4.6. Rodapé (Footer)
* Nome: **Davi Garcia Machado Janusz**
* Frase de assinatura: *"Tecnologia simples e acessível para automatizar rotinas e impulsionar pessoas."*
* Links rápidos para WhatsApp, LinkedIn, Instagram, GitHub e E-mail.
* Copyright dinâmico (`© {ano atual} Davi Garcia Machado Janusz. Todos os direitos reservados.`).

---

## 5. Estrutura de Pastas Sugerida (Next.js App Router)

```text
├── public/
│   └── images/
│       └── foto-davi.jpeg          # Foto oficial do Davi
├── src/
│   ├── app/
│   │   ├── globals.css             # Diretivas Tailwind e variáveis de tema
│   │   ├── layout.tsx              # ThemeProvider, Toaster, Fontes (Inter/Plus Jakarta Sans), SEO Metadata
│   │   └── page.tsx                # Composição das seções do portfólio
│   ├── components/
│   │   ├── Navbar.tsx              # Navegação fixa + ThemeToggle
│   │   ├── ThemeToggle.tsx         # Alternador Dark/Light Mode
│   │   ├── Hero.tsx                # Apresentação, Typed.js, CTAs e Foto
│   │   ├── AboutAndStacks.tsx      # Bio, diferenciais e grid categorizado de stacks
│   │   ├── ProjectsShowcase.tsx    # Cards de Projetos e Modelos com filtros e badges
│   │   ├── ContactSection.tsx      # Canais diretos + Formulário (RHF + Zod + Supabase)
│   │   └── Footer.tsx              # Rodapé completo
│   ├── data/
│   │   ├── projects.ts             # Dados estruturados dos 4 projetos/modelos
│   │   ├── stacks.ts               # Categorias de habilidades técnicas, suporte e soft skills
│   │   └── socials.ts              # Links de WhatsApp, E-mail, LinkedIn, Instagram e GitHub
│   ├── lib/
│   │   ├── supabase.ts             # Cliente Supabase (NEXT_PUBLIC_SUPABASE_URL / ANON_KEY)
│   │   └── validations.ts          # Schema Zod do formulário de contato
│   └── providers/
│       └── ThemeProvider.tsx       # Wrapper do next-themes
├── .env.example                    # Exemplo de variáveis do Supabase
├── package.json
└── tailwind.config.ts
```

---

## 6. Modelagem de Banco de Dados (Supabase)
Caso a integração de leads via formulário esteja ativa, criar a seguinte tabela no Supabase:

```sql
create table public.leads_contato (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  nome text not null,
  contato text not null,
  tipo_projeto text not null,
  mensagem text not null,
  status text default 'novo'::text
);

-- Habilitar RLS (Row Level Security) permitindo apenas INSERT público anônimo
alter table public.leads_contato enable row level security;

create policy "Permitir insercao publica de leads"
  on public.leads_contato
  for insert
  to anon
  with check (true);
```

---

## 7. Critérios de Aceite para Execução
1. **Sem erros de build ou hidratação:** `next-themes` configurado corretamente com `suppressHydrationWarning` na tag `<html>` e `typed.js` destruindo a instância no `cleanup` do `useEffect`.
2. **Distinção clara entre Modelos e Projetos:** Os projetos *Portal Macedo*, *PDVTec Organização* e *Segundo Cérebro* devem deixar explícito ao visitante que são **Modelos Adaptáveis** prontos para contratação e personalização.
3. **Resiliência do Formulário:** Mesmo se as chaves do Supabase ainda não estiverem preenchidas no `.env.local`, o formulário não deve quebrar a aplicação — deve validar com Zod, mostrar feedback visual via Toast e permitir encaminhar os dados diretamente para o WhatsApp `(11) 94037-2011`.
4. **Performance e SEO:** Metatags configuradas em português (`pt-BR`), imagens otimizadas com `next/image`, textos legíveis e contraste adequado tanto no modo claro quanto no modo escuro.