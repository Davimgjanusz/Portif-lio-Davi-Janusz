-- Dados fictícios do Appono. Restaurantes, pessoas, endereços e documentos inventados para a demonstração.
create function pg_temp.u(n int, g text) returns uuid language sql immutable as $$ select md5('appono:' || g || ':' || n)::uuid $$;
create function pg_temp.digitos(b text, p int[]) returns text language plpgsql immutable as $$
declare s int; d int; begin
  s := 0; for i in 1..length(b) loop s := s + substr(b, i, 1)::int * p[i + array_length(p, 1) - length(b)]; end loop;
  d := 11 - s % 11; if d > 9 then d := 0; end if; return b || d; end $$;
create function pg_temp.cnpj(raiz text) returns text language sql immutable as $$ select pg_temp.digitos(pg_temp.digitos(raiz || '0001', array[5,4,3,2,9,8,7,6,5,4,3,2]), array[6,5,4,3,2,9,8,7,6,5,4,3,2]) $$;
create function pg_temp.cpf(base text) returns text language sql immutable as $$ select pg_temp.digitos(pg_temp.digitos(base, array[10,9,8,7,6,5,4,3,2]), array[11,10,9,8,7,6,5,4,3,2]) $$;
create function pg_temp.foto(n text) returns text language sql immutable as $$ select '/demos/appono/images/categorias/' || n || '.webp' $$;
-- Relógio de Campinas: as reservas do dia acompanham a hora de quem abre a demonstração.
create function pg_temp.agora() returns timestamp language sql stable as $$ select now() at time zone 'America/Sao_Paulo' $$;
create function pg_temp.dias(abre text, fecha text, abre2 text, fecha2 text, folga text) returns jsonb language sql immutable as $$
  select jsonb_agg(jsonb_build_object('id', d.id, 'label', d.rotulo, 'helper', d.ajuda, 'enabled', d.id is distinct from folga,
    'shifts', case when abre2 is null then jsonb_build_array(jsonb_build_object('open', abre, 'close', fecha))
      else jsonb_build_array(jsonb_build_object('open', abre, 'close', fecha), jsonb_build_object('open', abre2, 'close', fecha2)) end) order by d.o)
  from (values (1,'monday','Segunda-feira','Dia útil'),(2,'tuesday','Terça-feira','Dia útil'),(3,'wednesday','Quarta-feira','Dia útil'),(4,'thursday','Quinta-feira','Dia útil'),
    (5,'friday','Sexta-feira','Dia útil'),(6,'saturday','Sábado','Fim de semana'),(7,'sunday','Domingo','Fim de semana')) d(o, id, rotulo, ajuda) $$;

-- Contas
insert into auth.users (id, email, encrypted_password, raw_user_meta_data) values
  (pg_temp.u(0,'a'), 'admin@appono.demo', 'demo:Demo@1234', '{"nome":"Equipe Appono"}');
insert into auth.users (id, email, encrypted_password, raw_user_meta_data)
select pg_temp.u(n,'c'), case when n = 1 then 'cliente@appono.demo' else 'cliente' || n || '@appono.demo' end, 'demo:Demo@1234', '{"tipo":"cliente"}' from generate_series(1,16) n;
insert into auth.users (id, email, encrypted_password, raw_user_meta_data)
select pg_temp.u(n,'r'), case when n = 1 then 'restaurante@appono.demo' else 'restaurante' || n || '@appono.demo' end, 'demo:Demo@1234', '{"tipo":"restaurante"}' from generate_series(1,9) n;

delete from clientes; delete from restaurantes;
insert into clientes (id_cliente, id_auth, nome, cpf, telefone, email, dt_nasc, created_at)
select n, pg_temp.u(n::int,'c'), nome, pg_temp.cpf(lpad((990010000 + n * 731)::text, 9, '0')), '199555' || lpad((1000 + n * 41)::text, 5, '0'),
  case when n = 1 then 'cliente@appono.demo' else 'cliente' || n || '@appono.demo' end, date '1984-03-11' + (n * 487)::int, now() - make_interval(days => 170 - (n * 7)::int)
from unnest(array['Beatriz Moura','Rafael Antunes','Camila Siqueira','Diego Prates','Larissa Vieira','Henrique Lobo','Priscila Nery','Tomás Alencar','Juliana Brandão','Vitor Sanches','Amanda Queiroz','Fábio Leme','Renata Cordeiro','Otávio Pires','Sabrina Teles','Mateus Arruda']) with ordinality x(nome, n);

insert into restaurantes (id_restaurante, id_auth, nome, razao_social, cnpj, telefone, email, cep, endereco, horario_funcionamento, logo_url, categorias_culinarias, valor_minimo_reserva_por_pessoa, latitude, longitude, geocodificado_em, configuracao_operacao, created_at)
select n, pg_temp.u(n,'r'), nome, razao || ' LTDA', pg_temp.cnpj('9981' || lpad((n * 137)::text, 4, '0')), '193555' || lpad((200 + n * 13)::text, 4, '0'),
  case when n = 1 then 'restaurante@appono.demo' else 'restaurante' || n || '@appono.demo' end, cep, endereco,
  (select string_agg((d->>'label') || ': ' || (select string_agg((s->>'open') || '-' || (s->>'close'), ', ') from jsonb_array_elements(d->'shifts') s), ' | ') from jsonb_array_elements(dias) d where (d->>'enabled')::boolean),
  '/demos/appono/images/logos/' || n || '.svg', cats, preco, lat, lon, now(),
  jsonb_build_object('storeName', nome, 'phone', '193555' || lpad((200 + n * 13)::text, 4, '0'), 'antecedenciaMinutosReserva', 60, 'days', dias), now() - make_interval(days => 200 - n * 9)
from (values
  (1,'Cantina Bela Massa','Bela Massa Restaurante','13024010','Rua das Palmeiras, 318, Cambuí, Campinas - SP',array['Italiana','Pizzaria'],12.00,-22.8960,-47.0520,pg_temp.dias('11:30','15:00','18:30','23:30',null)),
  (2,'Feijão & Brasa','Feijão e Brasa Grill','13015100','Avenida dos Ipês, 940, Centro, Campinas - SP',array['Brasileira','Churrascaria'],0,-22.9048,-47.0611,pg_temp.dias('11:00','15:30','18:00','22:30',null)),
  (3,'Sakura do Bosque','Sakura Culinária Oriental','13026200','Rua do Mirante, 77, Bosque, Campinas - SP',array['Japonesa','Chinesa'],15.00,-22.9101,-47.0497,pg_temp.dias('11:30','15:00','18:30','23:00','monday')),
  (4,'Folha Verde Cozinha','Folha Verde Alimentação','13025060','Alameda das Orquídeas, 205, Cambuí, Campinas - SP',array['Vegetariana','Vegana','Saudável'],0,-22.8935,-47.0479,pg_temp.dias('11:00','16:00',null,null,'sunday')),
  (5,'Burger da Estação','Estação Burger Lanches','13013050','Rua Treze Trilhos, 66, Vila Serena, Campinas - SP',array['Hamburgueria'],0,-22.9077,-47.0689,pg_temp.dias('11:30','14:30','18:00','23:30',null)),
  (6,'Maré Alta Peixes','Maré Alta Pescados','13092120','Rua Bela Vista, 1210, Alto da Colina, Campinas - SP',array['Frutos do mar','Contemporânea'],20.00,-22.8871,-47.0361,pg_temp.dias('12:00','15:30','19:00','23:00','monday')),
  (7,'Casa do Cedro','Cedro Cozinha Árabe','13010040','Travessa do Café, 41, Centro, Campinas - SP',array['Árabe'],8.00,-22.9063,-47.0570,pg_temp.dias('11:30','15:00','18:30','22:30',null)),
  (8,'Padoca do Largo','Padoca do Largo Panificadora','13020300','Largo das Flores, 12, Jardim das Flores, Campinas - SP',array['Padaria','Cafeteria','Doceria'],0,-22.9124,-47.0605,pg_temp.dias('07:00','20:00',null,null,null)),
  (9,'Taquería Sol Maior','Sol Maior Cozinha Mexicana','13024500','Rua do Violeiro, 530, Cambuí, Campinas - SP',array['Mexicana'],10.00,-22.8987,-47.0444,pg_temp.dias('12:00','15:00','18:00','23:30','tuesday'))
) v(n, nome, razao, cep, endereco, cats, preco, lat, lon, dias);

insert into mesas (id_restaurante, numero_mesa, capacidade)
select r, m, case when m % 6 = 0 then 10 when m % 4 = 0 then 6 when m % 3 = 0 then 2 else 4 end from generate_series(1,9) r, generate_series(1,12) m on conflict do nothing;

insert into cardapios (id_cardapio, id_restaurante, nome, descricao) select r, r, 'Cardápio principal', 'Pratos servidos no almoço e no jantar' from generate_series(1,9) r;
create temp table prato (o serial, r int, cat text, nome text, descricao text, preco numeric, min int, foto text, destaque boolean default false);
insert into prato (r, cat, nome, descricao, preco, min, foto, destaque) values
  (1,'Massas','Farfalle ao pesto da casa','Massa fresca, pesto de manjericão, tomate-cereja e parmesão.',46.90,18,'italiana',true),
  (1,'Massas','Lasanha bolonhesa','Camadas de massa, ragu de carne cozido por seis horas e molho branco.',52.00,25,null,false),
  (1,'Massas','Nhoque de batata ao sugo','Nhoque artesanal, molho de tomate italiano e manjericão.',42.50,16,null,false),
  (1,'Pizzas','Pizza de frango com catupiry','Massa de fermentação longa, frango desfiado, catupiry e milho.',64.00,20,'pizzaria',true),
  (1,'Pizzas','Pizza margherita','Molho de tomate, muçarela, tomate e manjericão fresco.',58.00,18,null,false),
  (1,'Entradas','Focaccia com azeite e alecrim','Pão de fermentação natural assado na hora.',24.00,10,'padaria',false),
  (1,'Entradas','Salada caprese','Tomate, muçarela de búfala e redução de balsâmico.',32.00,8,null,false),
  (1,'Sobremesas','Panna cotta com morango','Creme de baunilha com calda de frutas vermelhas.',22.00,5,'doceria',true),
  (1,'Bebidas','Suco de uva integral','Copo de 400 ml, sem açúcar.',14.00,3,null,false),
  (1,'Bebidas','Água com gás','Garrafa de 500 ml.',7.00,1,null,false),
  (2,'Pratos brasileiros','Feijoada completa','Feijão-preto, carnes, couve, farofa, laranja e arroz.',48.00,15,'brasileira-feijoada',true),
  (2,'Pratos brasileiros','Frango com quiabo','Frango caipira, quiabo e angu cremoso.',39.90,20,null,false),
  (2,'Pratos brasileiros','Moqueca de banana-da-terra','Leite de coco, dendê, pimentões e coentro.',41.00,22,null,false),
  (2,'Grelhados','Bisteca na brasa','Corte de 500 g com farofa de alho e vinagrete.',79.00,25,'churrascaria',true),
  (2,'Grelhados','Fraldinha fatiada','Servida com folhas e molho de pimenta.',68.00,22,'outra',false),
  (2,'Bebidas','Limonada com capim-santo','Jarra de 500 ml.',16.00,4,null,false),
  (2,'Sobremesas','Pudim de leite','Fatia generosa com calda de caramelo.',15.00,3,null,false),
  (3,'Sushis e sashimis','Combinado Sakura','20 peças: uramaki, niguiri e sashimi de salmão.',89.00,20,'japonesa',true),
  (3,'Sushis e sashimis','Uramaki filadélfia','10 peças com salmão, cream cheese e cebolinha.',38.00,12,null,false),
  (3,'Pratos quentes','Guioza de legumes','Seis unidades no vapor com molho de gengibre.',29.00,12,'chinesa-dim-sum',true),
  (3,'Pratos quentes','Yakisoba da casa','Macarrão, legumes, carne e frango.',44.00,18,null,false),
  (3,'Pratos quentes','Lámen de shoyu','Caldo de longa cocção, ovo marinado e broto de bambu.',49.00,16,null,false),
  (3,'Bebidas','Chá verde gelado','Copo de 400 ml.',12.00,3,null,false),
  (4,'Pratos principais','Bowl da horta','Abacate, grão-de-bico, batata-doce, rabanete e folhas.',38.00,10,'vegetariana',true),
  (4,'Pratos principais','Salmão com cuscuz marroquino','Vagem, tomatinhos e sementes tostadas.',54.00,18,'saudavel',true),
  (4,'Pratos principais','Escondidinho de lentilha','Purê de mandioquinha gratinado com castanhas.',36.00,20,null,false),
  (4,'Pratos principais','Hambúrguer de cogumelos','Pão integral, maionese de castanha e salada.',34.00,15,null,false),
  (4,'Bebidas','Suco verde','Couve, maçã, gengibre e limão.',15.00,4,null,false),
  (4,'Sobremesas','Mousse de cacau vegano','Cacau 70% e leite de coco.',18.00,4,null,false),
  (5,'Hambúrgueres','Estação Duplo','Dois discos de 120 g, cheddar, picles e molho da casa.',42.00,14,'hamburgueria',true),
  (5,'Hambúrgueres','Trilho Clássico','Disco de 160 g, queijo prato, alface e tomate.',34.00,12,null,false),
  (5,'Hambúrgueres','Vagão Veggie','Disco de grão-de-bico, queijo coalho e chutney.',36.00,12,null,false),
  (5,'Acompanhamentos','Batata rústica','Com páprica e maionese de alho.',22.00,10,null,false),
  (5,'Acompanhamentos','Anéis de cebola','Empanados na cerveja.',24.00,10,null,false),
  (5,'Bebidas','Milk-shake de doce de leite','Copo de 400 ml.',21.00,6,null,false),
  (6,'Do mar','Camarões na brasa','Camarões grandes, manteiga de ervas e limão.',98.00,20,'frutos-do-mar',true),
  (6,'Do mar','Salmão com purê de abóbora','Salmão grelhado, purê e picles de pepino.',86.00,22,'contemporanea-salmao',true),
  (6,'Do mar','Arroz de polvo','Arroz bomba, polvo macio e páprica defumada.',92.00,28,null,false),
  (6,'Entradas','Ceviche de peixe branco','Limão, cebola-roxa, coentro e milho tostado.',46.00,10,null,false),
  (6,'Bebidas','Água de coco','Servida no coco.',14.00,2,null,false),
  (7,'Mezze','Homus com legumes assados','Pasta de grão-de-bico, tahine e pão sírio.',32.00,8,'arabe-homus',true),
  (7,'Mezze','Falafel','Oito bolinhos com molho de iogurte.',28.00,10,null,false),
  (7,'Pratos','Kafta no espeto','Com arroz de aletria e coalhada seca.',47.00,18,null,false),
  (7,'Pratos','Charuto de folha de uva','Doze unidades recheadas com carne e arroz.',44.00,20,null,false),
  (7,'Sobremesas','Ninho de pistache','Massa folhada crocante e calda de flor de laranjeira.',19.00,4,null,false),
  (8,'Pães','Pão de fermentação natural','Casca crocante, feito com farinha integral.',26.00,5,'padaria',true),
  (8,'Cafés','Café coado na hora','Grãos do sul de Minas, 300 ml.',12.00,6,'cafeteria',true),
  (8,'Cafés','Cappuccino','Espresso, leite vaporizado e cacau.',14.00,5,null,false),
  (8,'Doces','Verrine de morango','Creme leve e morangos frescos.',18.00,4,'doceria',true),
  (8,'Lanches','Sanduíche de queijo na chapa','Queijo meia cura no pão da casa.',24.00,8,null,false),
  (9,'Tacos','Tacos de pico de gallo','Três tortilhas de milho, queijo, limão e coentro.',36.00,12,'mexicana-tacos',true),
  (9,'Tacos','Tacos de carnitas','Três tortilhas com porco desfiado e abacaxi.',39.00,14,null,false),
  (9,'Pratos','Burrito de feijão-preto','Arroz, feijão, guacamole e queijo.',41.00,14,null,false),
  (9,'Entradas','Guacamole com totopos','Abacate amassado na hora.',29.00,6,null,false),
  (9,'Bebidas','Água de jamaica','Infusão gelada de hibisco.',13.00,3,null,false);
insert into categorias (id_cardapio, nome, ordem_exibicao) select r, cat, row_number() over (partition by r order by min(o)) from prato group by r, cat;
insert into produtos (id_produto, id_restaurante, id_categoria, nome, descricao, preco, tempo_preparo_minutos, imagem_url, destaque, ordem_exibicao, created_at)
select p.o, p.r, c.id_categoria, p.nome, p.descricao, p.preco, p.min, case when p.foto is not null then pg_temp.foto(p.foto) end, p.destaque, row_number() over (partition by p.r order by p.o), now() - interval '120 days'
from prato p join categorias c on c.id_cardapio = p.r and c.nome = p.cat;

-- Planos
delete from assinaturas_restaurante;
insert into assinaturas_restaurante (id_restaurante, codigo_plano, status, mensalidade, percentual_comissao, periodo_inicio_em, periodo_fim_em)
select n, case when n in (1,3,6) then 'PROFISSIONAL' else 'INICIAL' end, 'ATIVA', case when n in (1,3,6) then 200 else 0 end, case when n in (1,3,6) then 3 else 8 end,
  case when n in (1,3,6) then now() - interval '12 days' end, case when n in (1,3,6) then now() + interval '18 days' end from generate_series(1,9) n;
insert into cobrancas_assinatura_restaurante (id_assinatura, referencia_externa, mercadopago_payment_id, valor, status, pago_em, criado_em)
select a.id_assinatura, 'assinatura:' || a.id_restaurante || ':' || m, '88' || a.id_restaurante || '00' || m, 200, 'APROVADA', now() - make_interval(days => 12 + m * 30), now() - make_interval(days => 12 + m * 30)
from assinaturas_restaurante a, generate_series(0,3) m where a.codigo_plano = 'PROFISSIONAL';
insert into mercado_pago_conexoes_restaurante (id_restaurante, mercado_pago_user_id, status, live_mode, conectado_em) values (1, '900100200', 'CONECTADO', false, now() - interval '90 days');

-- Movimento: cada linha vira reserva, pedido, itens, pagamento e evento financeiro.
create temp table mov (id serial, r int, c int, mesa int, data date, ini time, fim time, pessoas int, st_res text, st_ped text, presenca text default 'CONFIRMADA', obs text);
-- Histórico do restaurante da demonstração (dez semanas)
insert into mov (r, c, mesa, data, ini, fim, pessoas, st_res, st_ped)
select 1, 1 + (d * 7 + k * 5) % 16, 1 + (d + k * 3) % 11, pg_temp.agora()::date - d, t.ini, t.ini + interval '2 hours', 2 + (d + k) % 4,
  case when (d * 3 + k) % 23 = 0 then 'CANCELADA' when (d * 5 + k) % 31 = 0 then 'NAO_COMPARECEU' else 'CONCLUIDA' end,
  case when (d * 3 + k) % 23 = 0 then 'CANCELADO' when (d * 5 + k) % 31 = 0 then 'CANCELADO' else 'ENTREGUE' end
from generate_series(1, 70) d cross join lateral (values (0, time '12:00'), (1, time '19:30'), (2, time '20:30')) t(k, ini)
where t.k < case when extract(isodow from pg_temp.agora()::date - d) >= 5 then 3 when d % 3 = 0 then 1 else 2 end;
-- Histórico dos outros restaurantes
insert into mov (r, c, mesa, data, ini, fim, pessoas, st_res, st_ped)
select r, 1 + (r * 3 + d) % 16, 1 + (d + r) % 11, pg_temp.agora()::date - d, time '12:30' + make_interval(mins => 30 * (r % 3)), time '14:30' + make_interval(mins => 30 * (r % 3)), 2 + (d + r) % 3, 'CONCLUIDA', 'ENTREGUE'
from generate_series(2, 9) r, generate_series(2, 58, 5) d;
-- Cozinha de agora, com horários em volta do relógio do visitante
create temp table hoje as select k, c, pessoas, st_res, st_ped, presenca, obs, date_bin('15 minutes', pg_temp.agora() + make_interval(mins => m), timestamp '2000-01-01') quando
from (values
  (1, 1,  2, 'CHECK_IN',   'PRONTO',     'CONFIRMADA', -30, 'Mesa perto da janela, se possível.'),
  (2, 4,  4, 'CHECK_IN',   'EM_PREPARO', 'CONFIRMADA', -15, null),
  (3, 6,  2, 'CONFIRMADA', 'EM_PREPARO', 'CONFIRMADA', 30,  'Sem cebola na entrada, por favor.'),
  (4, 9,  5, 'CONFIRMADA', 'CONFIRMADO', 'CONFIRMADA', 60,  'Aniversário: levaremos um bolo.'),
  (5, 11, 3, 'CONFIRMADA', 'CONFIRMADO', 'PENDENTE',   105, null),
  (6, 13, 2, 'CONFIRMADA', null,         'PENDENTE',   150, null)) v(k, c, pessoas, st_res, st_ped, presenca, m, obs);
insert into mov (r, c, mesa, data, ini, fim, pessoas, st_res, st_ped, presenca, obs)
select 1, c, k, quando::date, quando::time, case when quando::time >= time '21:45' then time '23:59' else quando::time + interval '2 hours' end, pessoas, st_res, st_ped, presenca, obs from hoje order by k;
-- Próximos dias
insert into mov (r, c, mesa, data, ini, fim, pessoas, st_res, st_ped, presenca, obs)
select r, c, mesa, pg_temp.agora()::date + dd, ini, ini + interval '2 hours', p, 'CONFIRMADA', ped, 'PENDENTE', obs from (values
  (1, 2, 7, 2, time '12:00', 3, 'CONFIRMADO', null), (1, 5, 8, 2, time '20:00', 4, null, 'Cadeira infantil.'), (1, 1, 9, 3, time '20:00', 2, 'CONFIRMADO', 'Comemoração de aniversário de casamento.'),
  (1, 8, 4, 3, time '12:30', 6, null, null), (1, 12, 2, 4, time '19:30', 2, 'CONFIRMADO', null), (1, 14, 3, 5, time '21:00', 2, null, null),
  (3, 1, 5, 4, time '19:30', 4, null, null), (4, 1, 2, 6, time '12:30', 2, null, 'Almoço de trabalho.')) v(r, c, mesa, dd, ini, p, ped, obs);

insert into reservas (id_reserva, id_cliente, id_restaurante, id_mesa, data_reserva, horario_inicio, horario_fim, quantidade_pessoas, observacoes, status_reserva, created_at, valor_minimo_por_pessoa, valor_minimo_total, status_confirmacao_presenca, confirmacao_presenca_em)
select m.id, m.c, m.r, me.id_mesa, m.data, m.ini, m.fim, m.pessoas, m.obs, m.st_res, least(now() - interval '2 hours', (m.data - 2)::timestamp + m.ini), 0, t.valor_minimo_reserva_por_pessoa, m.presenca, case when m.presenca = 'CONFIRMADA' then least(now() - interval '1 hour', (m.data - 1)::timestamp + m.ini) end
from mov m join restaurantes t on t.id_restaurante = m.r join mesas me on me.id_restaurante = m.r and me.numero_mesa = m.mesa;

create temp table ped as select m.*, (row_number() over (order by m.id))::int pid from mov m where m.st_ped is not null;
insert into pedidos (id_pedido, id_cliente, id_restaurante, id_reserva, data_pedido, status_pedido, valor_total, horario_entrega_previsto, created_at)
select pid, c, r, id, least(now()::timestamp - interval '2 hours', (data - 1)::timestamp + ini), st_ped, 0, data + ini, least(now() - interval '2 hours', (data - 1)::timestamp + ini) from ped;
insert into itens_pedido (id_pedido, id_produto, quantidade, preco_unitario)
select p.pid, pr.id_produto, case when pr.ordem <= 1 then greatest(1, p.pessoas / 2) else 1 end, pr.preco
from ped p join lateral (select id_produto, preco, row_number() over (order by (id_produto * 17 + p.id * 29) % 23, id_produto) ordem from produtos where id_restaurante = p.r) pr on pr.ordem <= 2 + p.pessoas % 3;
update pedidos p set valor_total = s.t, percentual_comissao_app = a.percentual_comissao, codigo_plano_comissao = a.codigo_plano, valor_comissao_app = round(s.t * a.percentual_comissao / 100, 2)
from (select id_pedido, sum(quantidade * preco_unitario) t from itens_pedido group by 1) s, assinaturas_restaurante a where s.id_pedido = p.id_pedido and a.id_restaurante = p.id_restaurante;

insert into pagamentos (id_pedido, id_reserva, valor_pago, valor, status_pagamento, data_pagamento, provedor, referencia_externa, mercado_pago_preference_id, mercado_pago_payment_id, tipo_fluxo_pagamento, percentual_comissao_app, valor_comissao_app, valor_restaurante, status_repasse, valor_reembolsado, codigo_plano_comissao, created_at, atualizado_em)
select p.id_pedido, p.id_reserva, v.total, v.total, case when p.status_pedido = 'CANCELADO' then 'ESTORNADO' else 'APROVADO' end, p.data_pedido, 'MERCADO_PAGO', 'pedido:' || p.id_pedido, 'demo-pref-' || p.id_pedido, '7710' || lpad(p.id_pedido::text, 7, '0'),
  'SIMULADO_APPONO', p.percentual_comissao_app, round(v.total * p.percentual_comissao_app / 100, 2), v.total - round(v.total * p.percentual_comissao_app / 100, 2),
  case when p.status_pedido = 'CANCELADO' then 'ESTORNADO' when p.status_pedido = 'ENTREGUE' and r.data_reserva < current_date - 20 then 'REPASSADO' when p.status_pedido = 'ENTREGUE' then 'LIBERADO_PARA_REPASSE' else 'AGUARDANDO_ENTREGA' end,
  case when p.status_pedido = 'CANCELADO' then v.total else 0 end, p.codigo_plano_comissao, p.created_at, p.data_pedido
from pedidos p join reservas r using (id_reserva) cross join lateral (select p.valor_total + r.valor_minimo_total total) v;
insert into pagamentos (id_reserva, valor_pago, valor, status_pagamento, data_pagamento, provedor, referencia_externa, mercado_pago_payment_id, tipo_fluxo_pagamento, percentual_comissao_app, valor_comissao_app, valor_restaurante, status_repasse, codigo_plano_comissao, created_at, atualizado_em)
select r.id_reserva, r.valor_minimo_total, r.valor_minimo_total, 'APROVADO', r.created_at, 'MERCADO_PAGO', 'reserva:' || r.id_reserva, '7720' || lpad(r.id_reserva::text, 7, '0'), 'SIMULADO_APPONO', a.percentual_comissao,
  round(r.valor_minimo_total * a.percentual_comissao / 100, 2), r.valor_minimo_total - round(r.valor_minimo_total * a.percentual_comissao / 100, 2), 'AGUARDANDO_ENTREGA', a.codigo_plano, r.created_at, r.created_at
from reservas r join assinaturas_restaurante a using (id_restaurante) where r.valor_minimo_total > 0 and not exists (select 1 from pedidos p where p.id_reserva = r.id_reserva);
insert into eventos_financeiros (id_pagamento, id_pedido, id_reserva, tipo_evento, descricao, valor, criado_em, codigo_plano_comissao, percentual_comissao_app, valor_comissao_app)
select id_pagamento, id_pedido, id_reserva, 'PAGAMENTO_' || status_pagamento, case status_pagamento when 'APROVADO' then 'Pagamento confirmado pelo Mercado Pago.' else 'Valor devolvido ao cliente após o cancelamento.' end, valor_pago, atualizado_em, codigo_plano_comissao, percentual_comissao_app, valor_comissao_app
from pagamentos order by atualizado_em;
insert into eventos_financeiros (id_pagamento, id_pedido, id_reserva, tipo_evento, descricao, valor, criado_em)
select id_pagamento, id_pedido, id_reserva, 'REPASSE_LIBERADO', 'Pedido entregue: repasse liberado ao restaurante.', valor_restaurante, least(now()::timestamp, atualizado_em + interval '1 day') from pagamentos where status_repasse in ('LIBERADO_PARA_REPASSE','REPASSADO');

update pagamentos set data_aprovacao = data_pagamento, gateway_pagamento = 'mercado_pago', id_transacao_gateway = 'pref-' || id_pagamento where status_pagamento <> 'PENDENTE';

-- Avaliações e favoritos
insert into avaliacoes_restaurante (id_cliente, id_restaurante, id_reserva, id_pedido, nota, comentario, created_at)
select p.id_cliente, p.id_restaurante, p.id_reserva, p.id_pedido, case when p.id_pedido % 9 = 0 then 3 when p.id_pedido % 4 = 0 then 4 else 5 end,
  (array['Chegamos e o prato saiu em cinco minutos. Antecipar o pedido faz diferença.','Comida muito boa e mesa pronta no horário.','Atendimento atencioso, voltaremos com a família.','Gostei da agilidade, mas o salão estava cheio.','Sabor de comida feita em casa.','Porção generosa e preço justo.','Reserva confirmada na hora e sem fila na porta.'])[1 + p.id_pedido % 7], p.data_pedido + interval '1 day'
from (select distinct on (id_cliente, id_restaurante) * from pedidos where status_pedido = 'ENTREGUE' order by id_cliente, id_restaurante, id_pedido desc) p where (p.id_pedido + p.id_cliente) % 4 <> 0;
insert into restaurantes_favoritos (id_cliente, id_restaurante) values (1,1),(1,3),(1,4) on conflict do nothing;
insert into restaurantes_favoritos (id_cliente, id_restaurante) select c, 1 + (c * k) % 9 from generate_series(2,16) c, generate_series(1,2) k on conflict do nothing;

-- Campanhas
insert into campanhas_inteligentes_restaurante (id_campanha, id_restaurante, titulo, descricao, imagem_url, tipo_beneficio, valor_beneficio, regras, inicio_em, fim_em, limite_usos, usos_confirmados, minimo_pessoas, status) values
  (1, 1, 'Semana da massa fresca', 'Quinze por cento de desconto nas massas para quem reserva e antecipa o pedido.', pg_temp.foto('italiana'), 'DESCONTO_PERCENTUAL', 15, 'Válido para consumo no salão.', now() - interval '4 days', now() + interval '9 days', 120, 37, null, 'ATIVA'),
  (2, 1, 'Pizza em turma', 'Vinte reais a menos em mesas com quatro pessoas ou mais.', pg_temp.foto('pizzaria'), 'DESCONTO_FIXO', 20, 'Uma vez por reserva.', now() + interval '6 days', now() + interval '20 days', 60, 0, 4, 'AGENDADA'),
  (3, 1, 'Almoço executivo', 'Dez por cento de desconto no almoço de segunda a quinta.', null, 'DESCONTO_PERCENTUAL', 10, null, now() - interval '50 days', now() - interval '20 days', 100, 88, null, 'ENCERRADA'),
  (4, 3, 'Noite do combinado', 'Desconto de R$ 15 no Combinado Sakura.', pg_temp.foto('japonesa'), 'DESCONTO_FIXO', 15, 'Somente no jantar.', now() - interval '2 days', now() + interval '12 days', 80, 21, null, 'ATIVA'),
  (5, 6, 'Maré baixa, preço baixo', 'Doze por cento de desconto nos pratos do mar.', pg_temp.foto('frutos-do-mar'), 'DESCONTO_PERCENTUAL', 12, null, now() - interval '1 day', now() + interval '15 days', 50, 8, null, 'ATIVA');
insert into campanhas_inteligentes_produtos select 1, id_produto from produtos p join categorias c using (id_categoria) where p.id_restaurante = 1 and c.nome = 'Massas';
insert into campanhas_inteligentes_produtos select 2, id_produto from produtos p join categorias c using (id_categoria) where p.id_restaurante = 1 and c.nome = 'Pizzas';
insert into campanhas_inteligentes_produtos select 3, id_produto from produtos where id_restaurante = 1 and id_produto <= 3;
insert into campanhas_inteligentes_produtos select 4, id_produto from produtos where nome = 'Combinado Sakura';
insert into campanhas_inteligentes_produtos select 5, id_produto from produtos p join categorias c using (id_categoria) where p.id_restaurante = 6 and c.nome = 'Do mar';
insert into eventos_campanha_inteligente (id_campanha, tipo, id_cliente, criado_em)
select 1, t, 1 + n % 16, now() - make_interval(hours => n % 90) from (values ('IMPRESSION', 420), ('CLICK', 132), ('RESERVA_INICIADA', 54), ('PEDIDO_PAGO', 37)) v(t, q), lateral generate_series(1, q) n;
insert into consentimentos_ofertas_cliente (id_cliente, habilitado, concedido_em) values (1, true, now() - interval '30 days');

-- Conversas
insert into conversas_chat (id_conversa, id_cliente, id_restaurante, id_reserva, id_pedido, assunto, lida_cliente_em, lida_restaurante_em, ultima_mensagem_em, criado_em)
select v.id, v.c, v.r, res.id_reserva, p.id_pedido, v.assunto, now() - v.lc, now() - v.lr, now() - v.ult, now() - v.cri from (values
  (1, 1, 1, 'Reserva de aniversário de casamento', interval '1 day', interval '2 hours', interval '3 hours', interval '2 days'),
  (2, 1, 3, 'Mesa para quatro pessoas', interval '20 hours', interval '1 day', interval '22 hours', interval '1 day'),
  (3, 9, 1, 'Bolo de aniversário', interval '30 minutes', interval '19 hours', interval '40 minutes', interval '1 day'),
  (4, 6, 1, 'Pedido sem cebola', interval '2 hours', interval '1 hour', interval '2 hours', interval '5 hours')) v(id, c, r, assunto, lc, lr, ult, cri)
left join lateral (select id_reserva from reservas x where x.id_cliente = v.c and x.id_restaurante = v.r order by data_reserva desc limit 1) res on true
left join pedidos p on p.id_reserva = res.id_reserva;
insert into mensagens_chat (id_conversa, id_auth_remetente, tipo_remetente, conteudo, criado_em)
select id, case quem when 'c' then pg_temp.u(c,'c') else pg_temp.u(r,'r') end, case quem when 'c' then 'cliente' else 'restaurante' end, texto, now() - ha from (values
  (1,1,1,'c','Olá! Reservei para comemorar nosso aniversário de casamento. Vocês conseguem uma mesa mais reservada?', interval '2 days'),
  (1,1,1,'r','Oi, Beatriz! Claro. Separamos a mesa 9, no canto da varanda.', interval '46 hours'),
  (1,1,1,'c','Perfeito, muito obrigada!', interval '45 hours'),
  (1,1,1,'r','Se quiser, podemos servir a panna cotta com uma vela no final. É por nossa conta.', interval '3 hours'),
  (2,1,3,'c','Boa tarde! O estacionamento fica aberto até o fim do jantar?', interval '1 day'),
  (2,1,3,'r','Boa tarde! Fica sim, até as 23h30, e é gratuito para clientes.', interval '22 hours'),
  (3,9,1,'c','Posso levar o bolo mais cedo para deixar na geladeira?', interval '1 day'),
  (3,9,1,'r','Pode sim, a partir das 10h. É só avisar na recepção.', interval '20 hours'),
  (3,9,1,'c','Ótimo! Passo aí daqui a pouco.', interval '40 minutes'),
  (4,6,1,'c','Coloquei na observação, mas reforço: sem cebola na entrada, por favor.', interval '5 hours'),
  (4,6,1,'r','Anotado e já avisado à cozinha, Henrique.', interval '2 hours')) v(id, c, r, quem, texto, ha) order by ha desc;

-- Suporte e reembolsos
insert into solicitacoes_reembolso (id_pagamento, id_pedido, id_reserva, id_cliente, id_restaurante, valor_solicitado, motivo, resposta, status_reembolso, solicitado_em, analisado_em, concluido_em)
select g.id_pagamento, p.id_pedido, p.id_reserva, p.id_cliente, p.id_restaurante, g.valor_pago, v.motivo, v.resposta, v.st, now() - v.ha, case when v.st <> 'SOLICITADO' then now() - v.ha + interval '6 hours' end, case when v.st = 'CONCLUIDO' then now() - v.ha + interval '8 hours' end
from (values (1, 'SOLICITADO', 'O prato principal veio diferente do que pedi e não houve tempo de trocar.', null, interval '7 hours'),
  (2, 'CONCLUIDO', 'Tivemos um imprevisto de saúde e não conseguimos comparecer.', 'Reembolso integral aprovado. Melhoras!', interval '9 days'),
  (3, 'RECUSADO', 'Achei o restaurante barulhento durante o jantar.', 'O pedido foi entregue conforme o combinado, por isso não há reembolso.', interval '16 days')) v(k, st, motivo, resposta, ha)
join lateral (select * from pedidos x where x.id_restaurante = 1 and x.id_cliente <> 1 and x.status_pedido = case when v.k = 2 then 'CANCELADO' else 'ENTREGUE' end order by x.data_pedido desc offset v.k limit 1) p on true join pagamentos g on g.id_pedido = p.id_pedido;
insert into chamados_suporte (id_chamado, id_cliente, id_restaurante, id_pedido, id_reserva, motivo, descricao, status, prioridade, procedencia, criado_em, atualizado_em, resolucao, resolvido_em)
select v.id, v.c, v.r, p.id_pedido, p.id_reserva, v.motivo, v.descricao, v.st, v.pr, v.proc, now() - v.ha, now() - v.ha / 2, v.res, case when v.res is not null then now() - v.ha / 2 end from (values
  (1, 1, 1, 'PEDIDO_INCORRETO', 'Recebi a sobremesa errada na última visita e gostaria de registrar.', 'AGUARDANDO_RESTAURANTE', 'MEDIA', 'NAO_ANALISADA', null, interval '20 hours'),
  (2, 5, 1, 'MESA_INDISPONIVEL', 'Cheguei no horário e a mesa reservada ainda estava ocupada por outro grupo.', 'EM_ANALISE_ADMIN', 'ALTA', 'NAO_ANALISADA', null, interval '2 days'),
  (3, 9, 2, 'PAGAMENTO', 'O valor apareceu duas vezes no extrato do cartão.', 'RESOLVIDO', 'ALTA', 'PROCEDENTE', 'A segunda cobrança era uma pré-autorização e foi liberada pelo banco.', interval '8 days')) v(id, c, r, motivo, descricao, st, pr, proc, res, ha)
left join lateral (select * from pedidos x where x.id_cliente = v.c and x.id_restaurante = v.r and x.status_pedido = 'ENTREGUE' order by x.data_pedido desc limit 1) p on true;
insert into mensagens_suporte (id_chamado, id_auth_remetente, tipo_remetente, conteudo, criado_em) select id, rem, tipo, texto, now() - ha from (values
  (1, pg_temp.u(1,'c'), 'cliente', 'Recebi a sobremesa errada na última visita e gostaria de registrar.', interval '20 hours'),
  (1, null, 'sistema', 'Chamado enviado ao restaurante, que tem 24 horas para responder.', interval '20 hours'),
  (2, pg_temp.u(5,'c'), 'cliente', 'Cheguei no horário e a mesa reservada ainda estava ocupada por outro grupo.', interval '2 days'),
  (2, pg_temp.u(1,'r'), 'restaurante', 'Pedimos desculpas. O grupo anterior atrasou 20 minutos e oferecemos o couvert como cortesia.', interval '40 hours'),
  (3, pg_temp.u(0,'a'), 'admin', 'A segunda cobrança era uma pré-autorização e foi liberada pelo banco.', interval '4 days')) v(id, rem, tipo, texto, ha) order by ha desc;

-- Notificações
insert into notificacoes (id_auth_destinatario, tipo_destinatario, titulo, mensagem, tipo_evento, link_destino, lida, criado_em)
select dest, tipo, titulo, msg, ev, link, lida, now() - ha from (values
  (pg_temp.u(1,'c'), 'cliente', 'Seu pedido está pronto', 'A Cantina Bela Massa finalizou o preparo do seu pedido.', 'STATUS_PEDIDO', '/cliente/agenda?visao=pedidos', false, interval '6 minutes'),
  (pg_temp.u(1,'c'), 'cliente', 'Nova mensagem', 'A Cantina Bela Massa respondeu à sua conversa.', 'MENSAGEM_RECEBIDA', '/cliente/mensagens/1', false, interval '3 hours'),
  (pg_temp.u(1,'c'), 'cliente', 'Pagamento aprovado', 'Recebemos o pagamento da sua próxima reserva.', 'PAGAMENTO_APROVADO', '/cliente/agenda?visao=reservas', true, interval '1 day'),
  (pg_temp.u(1,'c'), 'cliente', 'Reserva confirmada', 'O Sakura do Bosque espera por você.', 'RESERVA_CONFIRMADA', '/cliente/agenda?visao=reservas', true, interval '2 days'),
  (pg_temp.u(1,'r'), 'restaurante', 'Nova mensagem', 'Juliana Brandão enviou uma mensagem.', 'MENSAGEM_RECEBIDA', '/restaurante/mensagens/3', false, interval '40 minutes'),
  (pg_temp.u(1,'r'), 'restaurante', 'Nova reserva', 'Renata Cordeiro reservou uma mesa para 2 pessoas hoje.', 'NOVA_RESERVA', '/restaurante/reservas', false, interval '2 hours'),
  (pg_temp.u(1,'r'), 'restaurante', 'Nova solicitação de reembolso', 'Um cliente pediu reembolso de um pedido entregue.', 'REEMBOLSO_SOLICITADO', '/restaurante/reembolsos', false, interval '7 hours'),
  (pg_temp.u(1,'r'), 'restaurante', 'Pagamento aprovado', 'O pedido antecipado de Amanda Queiroz foi pago.', 'PAGAMENTO_APROVADO', '/restaurante/financeiro', true, interval '1 day'),
  (pg_temp.u(0,'a'), 'admin', 'Reembolso solicitado', 'Há uma solicitação de reembolso aguardando análise.', 'REEMBOLSO_SOLICITADO', '/admin/reembolsos', false, interval '7 hours'),
  (pg_temp.u(0,'a'), 'admin', 'Chamado escalado', 'Um chamado de mesa indisponível precisa da equipe Appono.', 'SUPORTE', '/admin/suporte', false, interval '1 day')) v(dest, tipo, titulo, msg, ev, link, lida, ha);

-- Rotina da cliente da demonstração
insert into perfis_rotina_cliente (id_perfil_rotina, id_cliente, nome, endereco_base, latitude, longitude, dias_semana, horario_inicio, horario_fim, tempo_maximo_minutos, orcamento_diario, orcamento_semanal, raio_km, endereco_normalizado, geocodificado_em, status_geocodificacao)
values (1, 1, 'Rotina principal', 'Rua das Palmeiras, 100, Cambuí, Campinas - SP', -22.8975, -47.0533, array['monday','tuesday','wednesday','thursday','friday'], '11:30', '14:00', 60, 70, 320, 6, 'Rua das Palmeiras, 100, Cambuí, Campinas - SP', now(), 'CONFIRMADO');
insert into janelas_alimentacao_rotina (id_perfil_rotina, id_cliente, tipo, nome, dias_semana, horario_inicio, horario_fim, tempo_maximo_minutos, orcamento_por_refeicao, raio_km)
values (1, 1, 'ALMOCO', 'Almoço', array['monday','tuesday','wednesday','thursday','friday'], '11:30', '14:00', 60, 70, 6);
insert into preferencias_rotina_cliente (id_perfil_rotina, id_cliente, tipo, valor) values (1, 1, 'PREFERENCIA', 'Italiana'), (1, 1, 'PREFERENCIA', 'Saudável');
insert into preferencias_rotina_cliente (id_perfil_rotina, id_cliente, tipo, id_restaurante) values (1, 1, 'RESTAURANTE_FAVORITO', 1), (1, 1, 'RESTAURANTE_FAVORITO', 4);

do $$ declare s record; begin
  for s in select t.relname t, a.attname c, pg_get_serial_sequence(format('public.%I', t.relname), a.attname) q from pg_class t join pg_attribute a on a.attrelid = t.oid and a.attnum > 0 and not a.attisdropped
    where t.relnamespace = 'public'::regnamespace and t.relkind = 'r' and pg_get_serial_sequence(format('public.%I', t.relname), a.attname) is not null loop
    execute format('select setval(%L, greatest((select coalesce(max(%I), 0) from public.%I), 1))', s.q, s.c, s.t);
  end loop;
end $$;
