-- Dados fictícios do Gestão PDV. Empresas, pessoas e CNPJs inventados (raízes 99.9xx sem registro).
create function pg_temp.u(n int, g text) returns uuid language sql immutable as $$ select md5('gestao-pdv:' || g || ':' || n)::uuid $$;
create function pg_temp.cnpj(raiz text, filial int) returns text language plpgsql immutable as $$
declare b text := raiz || lpad(filial::text, 4, '0'); p int[] := array[6,5,4,3,2,9,8,7,6,5,4,3,2]; s int; d int; k int;
begin
  for k in 1..2 loop
    s := 0;
    for i in 1..length(b) loop s := s + substr(b, i, 1)::int * p[i + 13 - length(b)]; end loop;
    d := 11 - s % 11; if d > 9 then d := 0; end if; b := b || d;
  end loop;
  return b;
end $$;

delete from quadros_kanban;
insert into auth.users (id, email, encrypted_password, raw_user_meta_data) values
  (pg_temp.u(1,'p'), 'admin@gestao-pdv.demo',      'demo:demo1234', '{"nome_completo":"Marina Duarte","papel":"admin"}'),
  (pg_temp.u(2,'p'), 'supervisor@gestao-pdv.demo', 'demo:demo1234', '{"nome_completo":"Caio Nogueira","papel":"supervisor"}'),
  (pg_temp.u(3,'p'), 'suporte@gestao-pdv.demo',    'demo:demo1234', '{"nome_completo":"Lívia Prado","papel":"suporte_interno"}'),
  (pg_temp.u(4,'p'), 'tecnico@gestao-pdv.demo',    'demo:demo1234', '{"nome_completo":"Renan Teles","papel":"tecnico_campo"}'),
  (pg_temp.u(5,'p'), 'campo2@gestao-pdv.demo',     'demo:demo1234', '{"nome_completo":"Otávio Lemos","papel":"tecnico_campo"}');

insert into clientes (id, razao_social, nome_fantasia, cnpj, contato_nome, contato_email, contato_telefone, cep, logradouro, bairro, cidade, uf, grupo_economico, origem, criado_em)
select pg_temp.u(n,'c'), razao, fantasia, pg_temp.cnpj(raiz, filial), contato, 'contato@' || dominio || '.demo', '(' || ddd || ') 5550-' || lpad((1200 + n * 37)::text, 4, '0'),
  cep, rua, bairro, cidade, uf, grupo, origem, now() - make_interval(days => 420 - n * 19)
from (values
  (1,'Supermercado Bela Aurora Ltda','Bela Aurora Centro','99901001',1,'Helena Ramos','belaaurora','19','13010000','Rua das Acácias, 420','Centro','Campinas','SP','Rede Bela Aurora','manual'),
  (2,'Supermercado Bela Aurora Ltda','Bela Aurora Jardim','99901001',2,'Helena Ramos','belaaurora','19','13020000','Avenida do Ipê, 1180','Jardim Novo','Campinas','SP','Rede Bela Aurora','manual'),
  (3,'Supermercado Bela Aurora Ltda','Bela Aurora Norte','99901001',3,'Igor Salles','belaaurora','19','13180000','Rua do Comércio Velho, 75','Vila Norte','Sumaré','SP','Rede Bela Aurora','manual'),
  (4,'Empório Campo Dourado S.A.','Campo Dourado','99902002',1,'Teresa Viana','campodourado','15','18010000','Alameda dos Sabiás, 300','Centro','Sorocaba','SP',null,'manual'),
  (5,'Atacado Ponte Alta Ltda','Ponte Alta Atacarejo','99903003',1,'Nelson Prates','pontealta','43','86010000','Avenida da Estação, 2200','Industrial','Londrina','PR','Grupo Ponte Alta','manual'),
  (6,'Ponte Alta Express Ltda','Ponte Alta Express','99904004',1,'Nelson Prates','pontealta','43','86020000','Rua Horizonte, 88','Centro','Londrina','PR','Grupo Ponte Alta','manual'),
  (7,'Mercearia Vila Serena Ltda','Vila Serena','99905005',1,'Dora Quintela','vilaserena','34','38400000','Rua das Laranjeiras, 51','Centro','Uberlândia','MG',null,'manual'),
  (8,'Hortifruti Três Ipês Ltda','Três Ipês','99906006',1,'Samuel Brandão','tresipes','11','07010000','Rua dos Manacás, 640','Vila Augusta','Guarulhos','SP',null,'manual'),
  (9,'Padaria Sol Poente Ltda','Sol Poente','99907007',1,'Aline Correia','solpoente','11','09010000','Avenida Primavera, 915','Centro','Santo André','SP',null,'manual'),
  (10,'Drogaria Rio Manso Ltda','Rio Manso','99908008',1,'Fábio Siqueira','riomanso','19','13400000','Rua do Moinho, 130','Centro','Piracicaba','SP',null,'planilha'),
  (11,'Mercado Pedra Clara Ltda','Pedra Clara','99909009',1,'Sueli Machado','pedraclara','16','14010000','Rua Safira, 77','Centro','Ribeirão Preto','SP',null,'planilha'),
  (12,'Comercial Monte Azul Ltda','Monte Azul','99910010',1,'Gustavo Reis','monteazul','17','15010000','Avenida Central, 1500','Boa Vista','São José do Rio Preto','SP',null,'manual')
) v(n,razao,fantasia,raiz,filial,contato,dominio,ddd,cep,rua,bairro,cidade,uf,grupo,origem);

insert into parceiros (id, nome, cnpj) values
  (pg_temp.u(1,'pa'),'Nexus PDV', pg_temp.cnpj('99950050',1)),
  (pg_temp.u(2,'pa'),'Órion Sistemas', pg_temp.cnpj('99951051',1)),
  (pg_temp.u(3,'pa'),'Vértice ERP', null);

insert into propostas (id, cliente_id, usuario_id, titulo, tipo_cobranca, valor_implantacao, valor_recorrente, status, valida_ate, descricao_escopo, observacoes, criado_em)
select pg_temp.u(n,'pr'), pg_temp.u(c,'c'), pg_temp.u(1,'p'), titulo, tipo, impl, rec, st, current_date + dias, escopo, obs, now() - make_interval(days => idade, hours => n)
from (values
  (1,1,'Renovação de 12 frentes de caixa','hybrid',18900,2480,'approved',-40,'Troca do software de PDV em 12 terminais, migração do cadastro de produtos e treinamento das equipes de loja.','Virada feita fora do horário de movimento.',75),
  (2,2,'Balanças integradas no hortifruti','one_off',6400,0,'approved',-25,'Integração de 4 balanças com o cadastro central e etiqueta padrão.',null,58),
  (3,4,'Autoatendimento com 4 terminais','hybrid',22600,1890,'sent',12,'Instalação de quatro terminais de autoatendimento, com monitoramento de intervenção e relatórios por operador.','Cliente pediu demonstração na loja.',9),
  (4,5,'Controle de estoque e coletores','hybrid',14200,1650,'sent',18,'Coletores para inventário rotativo, entrada por nota e transferência entre loja e depósito.',null,6),
  (5,6,'PDV para loja de conveniência','recurring',0,790,'draft',25,'Dois terminais de venda com emissão de NFC-e e fechamento de caixa por turno.',null,3),
  (6,7,'Emissão fiscal e TEF','recurring',0,540,'approved',-10,'Implantação de NFC-e e TEF em dois caixas, com suporte remoto.',null,36),
  (7,8,'Etiquetas eletrônicas de gôndola','one_off',31800,0,'rejected',-15,'Etiquetas eletrônicas para 900 itens e integração com a mudança de preço do ERP.','Adiado para o próximo orçamento anual.',44),
  (8,9,'Comanda digital para o balcão','hybrid',4800,460,'draft',30,'Comanda por cartão, integração com o caixa e relatório de itens por horário.',null,1),
  (9,12,'Modernização do atacado','hybrid',27500,3120,'sent',8,'Oito caixas, servidor local com contingência e painel de indicadores para a gerência.',null,12),
  (10,10,'Suporte mensal com visita técnica','recurring',0,680,'approved',-5,'Atendimento remoto em horário comercial e uma visita preventiva por mês.',null,28)
) v(n,c,titulo,tipo,impl,rec,st,dias,escopo,obs,idade);

insert into contratos (id, proposta_id, cliente_id, numero_contrato, status, data_inicio, data_fim, valor_mensal, caminho_arquivo, parceiro_id, numero_contrato_parceiro, valor_comissao, origem, criado_em)
select pg_temp.u(n,'ct'), case when pr is null then null else pg_temp.u(pr,'pr') end, pg_temp.u(c,'c'), to_char(now(),'YYYY') || '-' || lpad(n::text,4,'0'), st,
  case when st='rascunho' then null else current_date + ini end, case when st='rascunho' then null else current_date + fim end, valor,
  case when st='rascunho' then null else 'contratos/modelo-ficticio.pdf' end, case when pa is null then null else pg_temp.u(pa,'pa') end, np, com, orig, now() - make_interval(days => 90 - n * 5)
from (values
  (1,1,1,'active',-70,295,2480,1,'NX-10431',372.00,'manual'),
  (2,2,2,'active',-50,315,980,1,'NX-10432',147.00,'manual'),
  (3,null,3,'active',-340,21,1240,1,'NX-10218',186.00,'manual'),
  (4,null,4,'active',-200,165,1890,2,'OR-7781',264.60,'manual'),
  (5,null,5,'active',-355,10,3120,1,'NX-09977',468.00,'manual'),
  (6,6,7,'active',-30,335,540,2,'OR-7902',75.60,'manual'),
  (7,10,10,'active',-20,345,680,null,null,null,'manual'),
  (8,null,8,'pending_renewal',-360,5,890,2,'OR-7415',124.60,'manual'),
  (9,null,12,'expired',-420,-55,2100,null,null,null,'manual'),
  (10,null,11,'rascunho',0,0,0,1,'NX-10507',98.40,'planilha')
) v(n,pr,c,st,ini,fim,valor,pa,np,com,orig);

insert into quadros_kanban (id, titulo, descricao, criado_por) values
  (pg_temp.u(1,'q'),'Implantações','Da assinatura do contrato à loja em operação', pg_temp.u(1,'p')),
  (pg_temp.u(2,'q'),'Suporte e manutenção','Chamados programados e visitas preventivas', pg_temp.u(2,'p'));
insert into colunas_kanban (id, quadro_id, titulo, slug, posicao, limite_wip)
select pg_temp.u(b * 10 + p,'col'), pg_temp.u(b,'q'), t, s, p, w
from generate_series(1,2) b, (values ('A Fazer','todo',0,null),('Em Andamento','in_progress',1,4),('Em Revisão','review',2,3),('Concluído','done',3,null)) v(t,s,p,w);

insert into tarefas (id, quadro_id, coluna_id, contrato_id, responsavel_id, titulo, descricao, status_coluna, prioridade, prazo, posicao, cor_etiqueta, criado_em, iniciada_em, concluida_em)
select pg_temp.u(n,'t'), pg_temp.u(b,'q'), pg_temp.u(b * 10 + case st when 'todo' then 0 when 'in_progress' then 1 when 'review' then 2 else 3 end,'col'),
  case when ct is null then null else pg_temp.u(ct,'ct') end, case when resp is null then null else pg_temp.u(resp,'p') end, titulo, descr, st, prio, current_date + prazo,
  row_number() over (partition by b, st order by n) - 1, cor, now() - make_interval(days => idade), case when st <> 'todo' then now() - make_interval(days => greatest(idade - 2, 1)) end, case when st = 'done' then now() - make_interval(hours => n * 7) end
from (values
  (1,1,1,4,'Instalar terminais 9 a 12','Levar cabos de rede de 10 m e conferir a tomada do caixa 11.','in_progress','urgent',1,'red',8),
  (2,1,1,3,'Conferir cadastro de produtos migrado','Comparar 200 itens de maior giro com a planilha da loja.','review','high',2,'orange',10),
  (3,1,2,4,'Calibrar balanças do hortifruti',null,'in_progress','high',3,'orange',6),
  (4,1,4,5,'Vistoria elétrica do autoatendimento','Confirmar aterramento antes de agendar a instalação.','todo','high',5,'yellow',4),
  (5,1,4,3,'Criar perfis de operador','Operador, fiscal e gerente, com os limites de desconto combinados.','todo','medium',7,'blue',3),
  (6,1,5,2,'Planejar virada do servidor','Janela de domingo, com volta para o ambiente antigo já testada.','todo','urgent',4,'red',5),
  (7,1,6,3,'Homologar TEF com a operadora',null,'review','medium',2,'purple',9),
  (8,1,6,4,'Treinar equipe da manhã','Abertura de caixa, sangria e cancelamento de item.','done','medium',-2,'green',16),
  (9,1,1,5,'Passar cabeamento da frente de loja',null,'done','high',-6,'green',22),
  (10,1,7,3,'Cadastrar contatos do contrato',null,'done','low',-4,'default',14),
  (11,2,3,4,'Visita preventiva do mês','Limpeza de impressoras e teste do nobreak.','todo','medium',6,'blue',3),
  (12,2,5,3,'Renovar certificado digital','Vence no fim do mês. Cliente já autorizou.','in_progress','urgent',2,'red',5),
  (13,2,8,3,'Investigar lentidão no fechamento de caixa','Acontece após as 21h, só no caixa 2.','in_progress','high',1,'orange',4),
  (14,2,null,5,'Repor bobinas no estoque do suporte',null,'todo','low',10,'default',2),
  (15,2,7,4,'Trocar leitor do caixa 1',null,'review','medium',1,'yellow',7),
  (16,2,4,3,'Atualizar tabela de impostos',null,'done','high',-1,'green',9),
  (17,2,3,5,'Substituir nobreak',null,'done','medium',-3,'green',12)
) v(n,b,ct,resp,titulo,descr,st,prio,prazo,cor,idade);

insert into lojas_jenkins (id, loja_id, nome_cliente, perfil_manifesto, onda, observacoes, cliente_id, janela_inicio, janela_fim)
select pg_temp.u(n,'l'), lid, nome, 'config/' || man || '.json', onda, obs, pg_temp.u(c,'c'), ji::time, jf::time
from (values
  (1,'bela-aurora-centro-cx01','Bela Aurora Centro · Caixa 1','padrao-supermercado','Onda 1 - Piloto','Terminal de referência para validar a onda.',1,null,null),
  (2,'bela-aurora-centro-cx02','Bela Aurora Centro · Caixa 2','padrao-supermercado','Onda 1 - Piloto',null,1,null,null),
  (3,'bela-aurora-jardim-cx01','Bela Aurora Jardim · Caixa 1','padrao-supermercado','Onda 2',null,2,'22:00','05:00'),
  (4,'campo-dourado-cx01','Campo Dourado · Caixa 1','padrao-emporio','Onda 2',null,4,'22:30','06:00'),
  (5,'ponte-alta-atacarejo-cx01','Ponte Alta Atacarejo · Caixa 1','atacado','Onda 3','Usa impressora fiscal antiga.',5,'23:00','05:30'),
  (6,'ponte-alta-atacarejo-cx02','Ponte Alta Atacarejo · Caixa 2','atacado','Onda 3',null,5,'23:00','05:30'),
  (7,'vila-serena-operador-cx01','Vila Serena · Caixa 1','padrao-mercearia','Onda 3','Operador costuma deixar o caixa aberto.',7,null,null),
  (8,'tres-ipes-cx01','Três Ipês · Caixa 1','padrao-hortifruti','Onda 4',null,8,null,null)
) v(n,lid,nome,man,onda,obs,c,ji,jf);

insert into scripts_atualizacao (id, chave, nome, descricao) values
  (pg_temp.u(1,'s'),'atualizar-pdv','Atualizar PDV completo','Para os serviços, aplica o pacote do manifesto, valida e reinicia o terminal.'),
  (pg_temp.u(2,'s'),'atualizar-bibliotecas','Atualizar só bibliotecas','Troca as bibliotecas compartilhadas sem mexer no módulo de venda.');
insert into scripts_atualizacao_versoes (id, script_id, versao, conteudo, tamanho_bytes, hash, nome_arquivo, ativa, importada_por, importada_em)
select pg_temp.u(n,'sv'), pg_temp.u(s,'s'), v, txt, octet_length(txt), encode(sha256(convert_to(txt,'UTF8')),'hex'), arq, ativa, pg_temp.u(2,'p'), now() - make_interval(days => dias)
from (values
  (1,1,1,E'#!/bin/sh\nset -e\nMANIFESTO="$1"\necho "Lendo $MANIFESTO"\nservice pdv stop\ncp -r /opt/pacotes/atual/. /opt/pdv/\nservice pdv start\n','atualizar-pdv.sh',false,60),
  (2,1,2,E'#!/bin/sh\nset -e\nMANIFESTO="$1"\necho "Lendo $MANIFESTO"\ngrep -q "<OPERADOR>0<" /opt/pdv/INFOPDV.XML || { echo "Caixa em uso"; exit 20; }\nservice pdv stop\ncp -r /opt/pdv /opt/copias/pdv-$(date +%F)\ncp -r /opt/pacotes/atual/. /opt/pdv/\nsha256sum -c /opt/pacotes/atual/SOMAS\nservice pdv start\n','atualizar-pdv.sh',true,18),
  (3,2,1,E'#!/bin/sh\nset -e\necho "Atualizando bibliotecas"\ncp /opt/pacotes/libs/*.so /opt/pdv/lib/\nldconfig\n','atualizar-bibliotecas.sh',true,32)
) x(n,s,v,txt,arq,ativa,dias);

insert into execucoes_jenkins (id, loja_id, perfil_manifesto, escopo, queue_id, build_number, status, iniciada_em, finalizada_em, duracao_ms, log_trecho, disparada_por, simulada, script_versao_id, script_rotulo, script_hash_esperado, script_hash_executado)
select pg_temp.u(n,'e'), l.loja_id, l.perfil_manifesto, esc, 400 + n, 1300 + n, st, t, t + make_interval(secs => seg), seg * 1000,
  '[SIMULACAO] ' || case st when 'sucesso' then 'Finished: SUCCESS' when 'falha' then E'Falha ao validar integridade dos arquivos\n[SIMULACAO] Finished: FAILURE' when 'pulada_operador' then E'ATUALIZACAO BLOQUEADA: OPERADOR diferente de 0. Caixa em uso.\n[SIMULACAO] Finished: ABORTED (operador ativo)' else 'Finished: ABORTED' end,
  pg_temp.u(quem,'p'), true, sv.id, case when sv.id is null then null else s.nome || ' v' || sv.versao end, sv.hash, case when st = 'sucesso' then sv.hash end
from (values
  (1,1,'completo','sucesso',6,24,2,2),(2,2,'completo','sucesso',6,25,2,2),(3,3,'codfon','sucesso',5,22,3,null),(4,4,'bibliotecas','sucesso',4,31,3,3),
  (5,5,'completo','falha',3,18,4,2),(6,5,'completo','sucesso',2,27,4,2),(7,7,'completo','pulada_operador',2,10,3,2),(8,6,'completo','sucesso',1,26,4,2),
  (9,8,'modulo_phppdv','sucesso',1,23,3,null),(10,1,'bibliotecas','sucesso',0,24,2,3)
) v(n,lo,esc,st,dias,seg,quem,vs)
join lojas_jenkins l on l.id = pg_temp.u(lo,'l') left join scripts_atualizacao_versoes sv on sv.id = pg_temp.u(vs,'sv') left join scripts_atualizacao s on s.id = sv.script_id
cross join lateral (select now() - make_interval(days => dias, hours => 2, mins => n * 11) t) tt;
insert into execucoes_jenkins (loja_id, perfil_manifesto, escopo, status, agendada_para, disparada_por, simulada, script_versao_id, script_rotulo, script_hash_esperado)
select l.loja_id, l.perfil_manifesto, 'completo', 'agendada', date_trunc('day', now()) + make_interval(days => 1, hours => 26), pg_temp.u(2,'p'), true, sv.id, 'Atualizar PDV completo v2', sv.hash
from lojas_jenkins l, scripts_atualizacao_versoes sv where l.loja_id in ('campo-dourado-cx01','ponte-alta-atacarejo-cx02') and sv.id = pg_temp.u(2,'sv');

insert into conciliacoes_financeiras (parceiro_id, mes_referencia, tipo, cnpj_cliente, numero_contrato_parceiro, descricao_produto, razao_social_planilha, valor_comissao_anterior, valor_comissao_atual, contrato_id, status, importado_por, importado_em)
select pg_temp.u(1,'pa'), to_char(now() - interval '1 month' * m, 'YYYY-MM'), 'comissao_revenda', coalesce(c.cnpj, pg_temp.cnpj('99970070',1)), np, prod, coalesce(upper(c.razao_social),'EMPÓRIO SANTA LUMA LTDA'),
  case when m = 1 then ant else ant end, case when m = 1 then atu else ant end, case when ct is null then null else pg_temp.u(ct,'ct') end, case when m = 1 then st else 'sem_variacao' end, pg_temp.u(1,'p'), now() - make_interval(days => 30 * m - 24)
from generate_series(1,2) m, (values
  (1,1,'NX-10431','PDV · 12 licenças',372.00,372.00,'sem_variacao'),
  (2,2,'NX-10432','Integração de balanças',147.00,147.00,'sem_variacao'),
  (3,3,'NX-10218','PDV · 6 licenças',186.00,155.00,'variacao_identificada'),
  (5,5,'NX-09977','Suíte atacado',468.00,0.00,'repasse_ausente'),
  (11,10,'NX-10507','PDV · 3 licenças',0.00,98.40,'novo_repasse'),
  (99,null,'NX-10522','PDV · 2 licenças',0.00,64.20,'falta_contrato_sistema')
) v(cl,ct,np,prod,ant,atu,st) left join clientes c on c.id = pg_temp.u(v.cl,'c')
where m = 1 or ant > 0;

insert into logs_auditoria (usuario_id, acao, tabela, registro_id, detalhes, criado_em)
select pg_temp.u(quem,'p'), acao, tab, pg_temp.u(reg,g), det::jsonb, now() - make_interval(hours => h) from (values
  (1,'create','propostas',8,'pr','{"titulo":"Comanda digital para o balcão"}',20),(1,'update','contratos',3,'ct','{"campo":"data_fim"}',44),(2,'create','tarefas',6,'t','{"titulo":"Planejar virada do servidor"}',70)
) v(quem,acao,tab,reg,g,det,h);
insert into storage.objects (bucket_id, name, owner, metadata) values ('gestao-pdv-documents','contratos/modelo-ficticio.pdf', pg_temp.u(1,'p'), '{"mimetype":"application/pdf"}');

-- ---------- Módulos novos: base do helpdesk, terminais por loja, vitrine de PDVs e catálogo de versões ----------
-- Base de organizações (o projeto original importa do helpdesk): uma por loja dos clientes fictícios, mais casos com CNPJ a corrigir.
insert into organizacoes_helpdesk (id_helpdesk, nome, razao_social, equipe, cnpj_informado, cnpj_situacao, cnpj_raiz, status, importado_em)
select 1000 + n, upper(c.nome_fantasia), upper(c.razao_social), equipe, c.cnpj, 'valido', left(c.cnpj, 8), st, now() - interval '3 days'
from (values (1,'Suporte Sul','Ativa'),(2,'Suporte Sul','Ativa'),(3,'Suporte Sul','Ativa'),(4,'Suporte Interior','Ativa'),(5,'Suporte Norte','Ativa'),(6,'Suporte Norte','Ativa'),
  (7,'Suporte Interior','Ativa'),(8,'Suporte Sul','Ativa'),(9,'Suporte Sul','Inativa'),(10,'Suporte Interior','Ativa'),(11,'Suporte Interior','Ativa'),(12,'Suporte Norte','Ativa')) v(n,equipe,st)
join clientes c on c.id = pg_temp.u(v.n,'c');
insert into organizacoes_helpdesk (id_helpdesk, nome, razao_social, equipe, cnpj_informado, cnpj_situacao, cnpj_raiz, status, importado_em) values
  (1013, 'BELA AURORA DEPÓSITO', 'SUPERMERCADO BELA AURORA LTDA', 'Suporte Sul', left(pg_temp.cnpj('99901001', 4), 13) || '0', 'digito_invalido', '99901001', 'Ativa', now() - interval '3 days'),
  (1014, 'CAMPO DOURADO QUIOSQUE', null, 'Suporte Interior', '999020020', 'incompleto', '99902002', 'Ativa', now() - interval '3 days'),
  (1015, 'FEIRA LIVRE SÃO BENTO', null, 'Suporte Interior', null, 'vazio', null, 'Ativa', now() - interval '3 days');

-- PDVs e selfs cadastrados por loja (IPs de rede interna fictícia)
insert into terminais_organizacao (id_organizacao, tipo, ip, nome, ativo, criado_em)
select org, tipo, ('10.' || (20 + org - 1000) || '.0.' || final)::inet, nome, ativo, now() - make_interval(days => 40 - final)
from (values
  (1001,'PDV',11,'Caixa 01',true),(1001,'PDV',12,'Caixa 02',true),(1001,'PDV',13,'Caixa 03',true),(1001,'PDV',14,'Caixa 04',true),(1001,'Self',31,'Self 01',true),(1001,'Self',32,'Self 02',false),
  (1002,'PDV',11,'Caixa 01',true),(1002,'PDV',12,'Caixa 02',true),
  (1005,'PDV',11,'Caixa 01',true),(1005,'PDV',12,'Caixa 02',true),(1005,'PDV',13,'Caixa 03',true),
  (1008,'PDV',11,'Caixa 01',true)
) v(org,tipo,final,nome,ativo);

-- Lojas atendidas pelo gateway: o disparo atualiza os PDVs da organização vinculada, um a um.
update lojas_jenkins set organizacao_id = 1002 where loja_id = 'bela-aurora-jardim-cx01';
update lojas_jenkins set organizacao_id = 1008 where loja_id = 'tres-ipes-cx01';
insert into lojas_jenkins (id, loja_id, nome_cliente, perfil_manifesto, onda, observacoes, cliente_id, janela_inicio, janela_fim, organizacao_id) values
  (pg_temp.u(9,'l'), 'bela-aurora-centro-gateway', 'Bela Aurora Centro · Gateway da loja', 'config/padrao-supermercado.json', 'Onda 2', 'Gateway atualiza os 4 caixas e o self pela rede da loja.', pg_temp.u(1,'c'), '22:00', '05:00', 1001),
  (pg_temp.u(10,'l'), 'ponte-alta-falha-gateway', 'Ponte Alta Atacarejo · Gateway', 'config/atacado.json', 'Onda 3', 'Caixa 02 com disco cheio: a simulação mostra a falha dele.', pg_temp.u(5,'c'), '23:00', '05:30', 1005);

-- Execuções pelo gateway, com o retrato de cada PDV
insert into execucoes_jenkins (id, loja_id, perfil_manifesto, escopo, queue_id, build_number, status, iniciada_em, finalizada_em, duracao_ms, log_trecho, disparada_por, simulada, codfon_versao, pdvs_alvo, pdvs_resultado)
select pg_temp.u(n,'e'), l.loja_id, l.perfil_manifesto, esc, 500 + n, 1400 + n, st, t, t + make_interval(secs => seg), seg * 1000,
  '[SIMULACAO] Finished: ' || case st when 'sucesso' then 'SUCCESS' else 'FAILURE' end, pg_temp.u(quem,'p'), true, cod,
  alvo.lista, res.lista
from (values (21,9,'completo','sucesso',2,96,2,null,-1),(22,10,'codfon','falha',1,61,3,'850',1),(23,9,'codfon','sucesso',0,74,3,'851',-1)) v(n,lo,esc,st,dias,seg,quem,cod,falhou)
join lojas_jenkins l on l.id = pg_temp.u(lo,'l')
cross join lateral (select now() - make_interval(days => dias, hours => 3, mins => n) t) tt
cross join lateral (select jsonb_agg(jsonb_build_object('ip', host(x.ip), 'nome', x.nome, 'tipo', x.tipo) order by x.tipo, x.ip) lista
  from terminais_organizacao x where x.id_organizacao = l.organizacao_id and x.ativo) alvo
cross join lateral (select jsonb_agg(jsonb_build_object('ip', host(x.ip), 'nome', x.nome,
    'resultado', case when x.k = falhou then 'falha' else 'sucesso' end,
    'mensagem', case when x.k = falhou then 'não atualizado: disco cheio no PDV' else 'atualizado; inicie o PDV e valide a operacao' end,
    'etapas', case when x.k = falhou then '{"conectar":"ok","enviar":"ok","executar":"falha","verificar":"pulada","limpar":"ok"}'::jsonb
                   else '{"conectar":"ok","enviar":"ok","executar":"ok","verificar":"ok","limpar":"ok"}'::jsonb end) order by x.tipo, x.ip) lista
  from (select *, row_number() over (order by tipo, ip) - 1 k from terminais_organizacao where id_organizacao = l.organizacao_id and ativo) x) res;
insert into execucoes_jenkins (loja_id, perfil_manifesto, escopo, status, agendada_para, disparada_por, simulada, codfon_versao, pdvs_alvo)
select l.loja_id, l.perfil_manifesto, 'codfon', 'agendada', date_trunc('day', now()) + make_interval(days => 2, hours => 26), pg_temp.u(2,'p'), true, '851',
  (select jsonb_agg(jsonb_build_object('ip', host(x.ip), 'nome', x.nome, 'tipo', x.tipo) order by x.ip) from terminais_organizacao x where x.id_organizacao = 1002)
from lojas_jenkins l where l.loja_id = 'bela-aurora-jardim-cx01';

-- Catálogo de versões publicado pelo fabricante (o original sincroniza pelo FTP)
insert into catalogo_codfon (versao, arquivo, ativo, primeira_vez_em, visto_em)
select v, 'CODFON_' || v || '_CX.EXL', v >= 845, now() - make_interval(days => (851 - v) * 9 + 2), now() - case when v >= 845 then interval '6 hours' else make_interval(days => (845 - v) * 9) end
from generate_series(837, 851) v;
insert into catalogo_modulo_php (versao, familia, arquivo, ativo, primeira_vez_em, visto_em) values
  ('2.14.190.161a.26120','8_1','moduloPHPPDV_2.14.190.161a.26120_php_8_1.zip',true, now() - interval '4 days', now() - interval '6 hours'),
  ('2.14.190.161a.26120','5_6','moduloPHPPDV_2.14.190.161a.26120_php_5_6.zip',true, now() - interval '4 days', now() - interval '6 hours'),
  ('2.14.188.160c.26098','8_1','moduloPHPPDV_2.14.188.160c.26098_php_8_1.zip',true, now() - interval '24 days', now() - interval '6 hours'),
  ('2.14.184.159c.26086','8_1','moduloPHPPDV_2.14.184.159c.26086_php_8_1.zip',false, now() - interval '52 days', now() - interval '20 days');
insert into catalogo_sincronizacoes (sincronizado_em, status, codfon_encontrados, php_encontrados, mensagem) values
  (now() - interval '30 hours', 'ok', 7, 3, 'Codfon 851 e módulo PHP 2.14.190 novos.'),
  (now() - interval '18 hours', 'falha', 0, 0, 'FTP do fabricante não respondeu em 30 s.'),
  (now() - interval '6 hours', 'sem_alteracao', 7, 3, null);
