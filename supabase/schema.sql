-- Tabela de leads enviados pelo formulario de contato do portfolio.
create table public.leads_contato (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  nome text not null,
  contato text not null,
  tipo_projeto text not null,
  mensagem text not null,
  status text default 'novo'::text
);

-- Habilitar RLS (Row Level Security) permitindo apenas INSERT publico anonimo
alter table public.leads_contato enable row level security;

create policy "Permitir insercao publica de leads"
  on public.leads_contato
  for insert
  to anon
  with check (true);
