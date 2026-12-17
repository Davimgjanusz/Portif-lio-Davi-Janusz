-- Dados fictícios do Segundo Cérebro. O catálogo de ferramentas e os modelos de intuito já vêm das migrations.
insert into projetos (id, nome, descricao, status, created_at) overriding system value values
  (1,'Agenda Clínica Vértice','Agenda de uma clínica fictícia, com lembrete automático e lista de espera.','planejado', now() - interval '2 days'),
  (2,'Loja Virtual Aurora','Loja de roupas fictícia com catálogo, carrinho e frete por CEP.','em_andamento', now() - interval '12 days'),
  (3,'Controle de Estoque Norte','Entrada por código de barras, alerta de mínimo e histórico de compras.','concluido', now() - interval '60 days');
insert into diretorio_pastas (id, nome, pasta_pai_id) overriding system value values
  (1,'Agenda Clínica Vértice',null),(2,'Requisitos',1),(3,'Diagramas',1),(4,'Loja Virtual Aurora',null),(5,'Controle de Estoque Norte',null);
insert into diretorio_arquivos (pasta_id, nome, tipo_mime, tamanho_bytes, caminho_storage) values
  (2,'requisitos-da-agenda.md','text/markdown',498,'agenda-requisitos.md'),
  (3,'diagrama-de-dados.png','image/png',9800,'agenda-diagrama.png'),
  (4,'fluxo-de-compra.md','text/markdown',330,'loja-fluxo.md'),
  (5,'anotacoes-da-visita.txt','text/plain',300,'estoque-anotacoes.txt');
insert into producao_specs (projeto_id, titulo_spec, intuito, prompt_utilizado, spec_gerado, arquivos_utilizados, modelo, created_at) values
  (1,'Tela de agendamento','Criar a tela de agenda semanal.','Prompt de demonstração.', E'# Spec: Tela de agendamento\n\n## 1. Visão geral\n\nTela semanal com uma coluna por profissional. O horário ocupado mostra paciente e tipo de consulta.\n\n## 2. Requisitos\n\n- Criar, mover e cancelar um horário sem sair da tela.\n- Impedir dois horários do mesmo paciente no mesmo período.\n- Registrar cancelamentos com menos de 4 horas.\n\n## 3. Modelo de dados\n\n| Campo | Tipo | Regra |\n| --- | --- | --- |\n| inicio | timestamptz | obrigatório |\n| fim | timestamptz | maior que o início |\n| status | text | marcado, cancelado ou atendido |\n\n## 4. Critérios de aceite\n\n1. Arrastar um horário salva a mudança em menos de um segundo.\n2. A lista de espera aparece quando um horário é cancelado.\n', '["requisitos-da-agenda.md","diagrama-de-dados.png"]','gemini-3.6-flash', now() - interval '1 day'),
  (2,'Cálculo de frete','Calcular o frete no carrinho.','Prompt de demonstração.', E'# Spec: Cálculo de frete\n\n## 1. Visão geral\n\nO carrinho consulta o frete a partir do CEP e mostra prazo e valor.\n\n## 2. Regras\n\n- CEP inválido mostra a mensagem ao lado do campo.\n- Acima do valor mínimo, o frete é grátis.\n\n## 3. Critérios de aceite\n\n1. Trocar o CEP recalcula o total.\n', '["fluxo-de-compra.md"]','gemini-3.6-flash', now() - interval '8 days');
insert into conhecimento_materias (id, divisao, nome, descricao) overriding system value values
  (1,'trabalho','Suporte e redes','Procedimentos do dia a dia do suporte.'),
  (2,'trabalho','Automação comercial','Frente de caixa, periféricos e fiscal.'),
  (3,'freelancer','Processo comercial','Do primeiro contato à entrega.'),
  (4,'estudos','Banco de dados','Modelagem, SQL e desempenho.'),
  (5,'estudos','React e Next.js','Componentes, rotas e servidor.');
insert into conhecimento_documentos (materia_id, titulo, conteudo, atualizado_em) values
  (1,'Roteiro de atendimento remoto','<h2>Antes de conectar</h2><ul><li><p>Confirmar com quem está falando e em qual máquina.</p></li><li><p>Pedir o <strong>passo a passo</strong> que gerou o erro.</p></li></ul><h2>Durante</h2><p>Anotar o estado anterior antes de mudar qualquer configuração.</p><blockquote><p>Se não dá para desfazer, ainda não é hora de fazer.</p></blockquote>', now() - interval '3 hours'),
  (1,'Checklist de rede lenta','<ol><li><p>Testar com cabo.</p></li><li><p>Comparar duas máquinas no mesmo ponto.</p></li><li><p>Olhar o consumo no roteador.</p></li></ol>', now() - interval '4 days'),
  (2,'Troca de impressora fiscal','<h2>Ordem</h2><ol><li><p>Encerrar o dia.</p></li><li><p>Guardar a configuração atual.</p></li><li><p>Instalar, testar e emitir uma nota de homologação.</p></li></ol>', now() - interval '6 days'),
  (3,'Como escrevo uma proposta','<p>Uma página: <strong>problema</strong>, <strong>o que entrego</strong>, <strong>prazo</strong> e <strong>valor</strong>.</p><h2>Etapas</h2><ul><li><p>Diagnóstico</p></li><li><p>Proposta</p></li><li><p>Construção</p></li><li><p>Entrega</p></li></ul>', now() - interval '1 day'),
  (4,'Normalização em uma página','<h2>Formas normais</h2><p><mark data-color="#fef08a" style="background-color: #fef08a">1FN</mark>: um valor por campo.</p><p><strong>2FN</strong>: tudo depende da chave inteira.</p><p><strong>3FN</strong>: nada depende de outro campo que não seja chave.</p>', now() - interval '2 days'),
  (5,'Quando usar Server Components','<p>Por padrão, sempre. O componente vira de cliente quando precisa de <strong>estado</strong>, <strong>evento</strong> ou <strong>API do navegador</strong>.</p>', now() - interval '9 days');
insert into conhecimento_arquivos (materia_id, nome, tipo_mime, tamanho_bytes, caminho_storage) values
  (3,'etapas-do-projeto.png','image/png',9000,'etapas.png'),(4,'indices-postgresql.md','text/markdown',360,'indices.md');
insert into storage.objects (bucket_id, name, metadata)
select 'diretorio', caminho_storage, json_build_object('mimetype', tipo_mime) from diretorio_arquivos union all select 'conhecimento', caminho_storage, json_build_object('mimetype', tipo_mime) from conhecimento_arquivos;
select setval(pg_get_serial_sequence('public.projetos','id'), 10), setval(pg_get_serial_sequence('public.diretorio_pastas','id'), 10), setval(pg_get_serial_sequence('public.conhecimento_materias','id'), 10);
