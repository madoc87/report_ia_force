/**
 * Testes da integração com o Flow Monitor: recebimento dos disparos de IA da Hablla
 * (POST/GET /api/integrations/flow-monitor/disparos) e cadastro automático das campanhas.
 */
import request from 'supertest';
import { setupTestDB, cleanupTestDB, generateToken } from '../helpers/setup.js';
import { app } from '../../index.js';

const PATH = '/api/integrations/flow-monitor/disparos';
const KEY = 'chave-de-teste-flow-monitor-0123456789abcdef';

let db;

const disparo = (overrides = {}) => ({
  hablla_id: '6b09a0584cb16dd304d2ec71',
  name: 'IA_HB BF ANIV 9MESES DEZ 2026.04_F1',
  campaign_name: 'HB BF ANIV 9MESES DEZ 2026.04',
  stage: 1,
  name_pattern_ok: true,
  quantity: 706,
  created_at: '2026-11-27T15:23:04.641Z',
  date: '27/11/2026',
  time: '12:23',
  reference_month: 'Novembro',
  status: 'done',
  processed: { done: 706, failed: 0 },
  user: { name: 'Usuária Teste', email: 'usuaria@teste.com' },
  ...overrides,
});

const send = (items, key = KEY) => request(app)
  .post(PATH)
  .set('Authorization', `Bearer ${key}`)
  .send({ source: 'flow-monitor', sent_at: new Date().toISOString(), items });

const getCampaign = (name) => db.get('SELECT * FROM campaigns WHERE name = ?', [name]);

beforeAll(async () => {
  db = await setupTestDB();
});

afterAll(async () => {
  delete process.env.FLOW_MONITOR_API_KEY;
  await db.run('DELETE FROM hablla_disparos');
  await cleanupTestDB();
});

beforeEach(() => {
  process.env.FLOW_MONITOR_API_KEY = KEY;
});

describe('Autenticação da integração', () => {
  test('sem FLOW_MONITOR_API_KEY a integração fica desativada (503)', async () => {
    delete process.env.FLOW_MONITOR_API_KEY;
    const res = await send([disparo()]);
    expect(res.status).toBe(503);
    expect(res.body.code).toBe('INTEGRATION_DISABLED');
  });

  test('chave errada ou ausente: 401', async () => {
    const wrong = await send([disparo()], 'outra-chave');
    expect(wrong.status).toBe(401);
    expect(wrong.body.code).toBe('INVALID_API_KEY');

    const missing = await request(app).post(PATH).send({ items: [disparo()] });
    expect(missing.status).toBe(401);
  });

  test('token JWT de administrador não serve como chave', async () => {
    const res = await send([disparo()], generateToken('admin'));
    expect(res.status).toBe(401);
  });
});

describe('POST /api/integrations/flow-monitor/disparos', () => {
  test('grava o disparo, cria a campanha e registra a notificação', async () => {
    const res = await send([disparo()]);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ received: 1, accepted: 1, rejected: 0, campaigns_created: 1 });

    const campaign = await getCampaign('HB BF ANIV 9MESES DEZ 2026.04');
    expect(campaign).toMatchObject({
      date: '27/11/2026', time: '12:23', reference_month: 'Novembro', number: 1,
      template_enviado: null, quantity: 706, dispatched_at: '2026-11-27T15:23:04.641Z',
      user_name: 'Usuária Teste', user_email: 'usuaria@teste.com',
    });
    expect(res.body.results[0]).toEqual({ hablla_id: '6b09a0584cb16dd304d2ec71', ok: true, campaign_id: campaign.id, campaign_created: true });

    const stored = await db.get('SELECT * FROM hablla_disparos WHERE hablla_id = ?', ['6b09a0584cb16dd304d2ec71']);
    expect(stored).toMatchObject({ stage: 1, quantity: 706, processed_done: 706, processed_failed: 0, campaign_id: campaign.id });

    const log = await db.get("SELECT * FROM sys_logs WHERE title = 'Campanhas recebidas do Flow Monitor'");
    expect(log.type).toBe('info');
    expect(log.message).toContain('HB BF ANIV 9MESES DEZ 2026.04');
    expect(JSON.parse(log.details)).toEqual({ campaigns: ['HB BF ANIV 9MESES DEZ 2026.04'] });
  });

  test('reenvio do mesmo hablla_id atualiza sem duplicar disparo nem campanha', async () => {
    const res = await send([disparo({ quantity: 710, status: 'running' })]);

    expect(res.status).toBe(200);
    expect(res.body.campaigns_created).toBe(0);
    const { count: disparos } = await db.get("SELECT COUNT(*) AS count FROM hablla_disparos WHERE hablla_id = '6b09a0584cb16dd304d2ec71'");
    const { count: campaigns } = await db.get("SELECT COUNT(*) AS count FROM campaigns WHERE name = 'HB BF ANIV 9MESES DEZ 2026.04'");
    expect(disparos).toBe(1);
    expect(campaigns).toBe(1);
    const stored = await db.get("SELECT * FROM hablla_disparos WHERE hablla_id = '6b09a0584cb16dd304d2ec71'");
    expect(stored).toMatchObject({ quantity: 710, status: 'running' });
    // Mesmo disparo (o primeiro da campanha): a quantidade da campanha também é atualizada
    expect((await getCampaign('HB BF ANIV 9MESES DEZ 2026.04')).quantity).toBe(710);
  });

  test('etapa _F2 da mesma campanha liga-se ao mesmo campaign_id sem alterar os dados do primeiro disparo', async () => {
    const campaign = await getCampaign('HB BF ANIV 9MESES DEZ 2026.04');
    const res = await send([disparo({
      hablla_id: 'f2f2f2f2f2f2f2f2f2f2f2f2', name: 'IA_HB BF ANIV 9MESES DEZ 2026.04_F2', stage: 2,
      quantity: 300, created_at: '2026-11-29T15:00:00.000Z', date: '29/11/2026', time: '12:00',
    })]);

    expect(res.body.results[0]).toMatchObject({ ok: true, campaign_id: campaign.id, campaign_created: false });
    expect(await getCampaign('HB BF ANIV 9MESES DEZ 2026.04')).toMatchObject({ date: '27/11/2026', quantity: 710 });
  });

  test('campanha já cadastrada com data não muda data, hora, mês nem número', async () => {
    const before = await getCampaign('Campanha Teste Jan');
    const res = await send([disparo({
      hablla_id: 'jan000000000000000000000', name: 'IA_Campanha Teste Jan_F1', campaign_name: 'Campanha Teste Jan',
      created_at: '2026-01-20T12:00:00.000Z', date: '20/01/2026', time: '09:00', reference_month: 'Janeiro',
    })]);

    expect(res.body.results[0]).toMatchObject({ ok: true, campaign_id: before.id, campaign_created: false });
    const after = await getCampaign('Campanha Teste Jan');
    expect(after).toMatchObject({ date: before.date, time: before.time, reference_month: before.reference_month, number: before.number });
    // Os dados do disparo, antes vazios, são preenchidos
    expect(after).toMatchObject({ quantity: 706, user_email: 'usuaria@teste.com' });
  });

  test('campanha cadastrada sem data recebe data e hora do disparo e mantém o número', async () => {
    await db.run("INSERT INTO campaigns (name, date, time, reference_month, number) VALUES ('Campanha Sem Data', '', '', 'Março', 7)");
    const res = await send([disparo({
      hablla_id: 'semdata00000000000000000', name: 'IA_Campanha Sem Data_F1', campaign_name: 'Campanha Sem Data',
      created_at: '2026-03-10T13:30:00.000Z', date: '10/03/2026', time: '10:30', reference_month: 'Março',
    })]);

    expect(res.body.results[0]).toMatchObject({ ok: true, campaign_created: false });
    expect(await getCampaign('Campanha Sem Data')).toMatchObject({ date: '10/03/2026', time: '10:30', number: 7 });
  });

  test('campanhas novas do mesmo mês enviadas fora de ordem são numeradas pela ordem de created_at', async () => {
    const res = await send([
      disparo({ hablla_id: 'b0000000000000000000000b', name: 'IA_HB OUT B_F1', campaign_name: 'HB OUT B', created_at: '2026-10-20T15:00:00.000Z', date: '20/10/2026', reference_month: 'Outubro' }),
      disparo({ hablla_id: 'a0000000000000000000000a', name: 'IA_HB OUT A_F1', campaign_name: 'HB OUT A', created_at: '2026-10-05T15:00:00.000Z', date: '05/10/2026', reference_month: 'Outubro' }),
    ]);

    expect(res.body.campaigns_created).toBe(2);
    expect((await getCampaign('HB OUT A')).number).toBe(1);
    expect((await getCampaign('HB OUT B')).number).toBe(2);
    // Os resultados seguem a ordem em que os itens foram enviados
    expect(res.body.results.map(r => r.hablla_id)).toEqual(['b0000000000000000000000b', 'a0000000000000000000000a']);
  });

  test('sem campaign_name, o nome da campanha é extraído do nome do disparo (sem IA_ e _F<n>)', async () => {
    const res = await send([disparo({
      hablla_id: 'semcampaignname000000000', name: 'IA_HB REFIL VENC OUT26.02_F3', campaign_name: null, stage: null,
      created_at: '2026-10-28T12:00:00.000Z', date: undefined, time: undefined, reference_month: undefined,
    })]);

    expect(res.body.results[0]).toMatchObject({ ok: true, campaign_created: true });
    // Data e hora calculadas no fuso de São Paulo a partir do created_at
    expect(await getCampaign('HB REFIL VENC OUT26.02')).toMatchObject({ date: '28/10/2026', time: '09:00', reference_month: 'Outubro' });
    const stored = await db.get("SELECT stage FROM hablla_disparos WHERE hablla_id = 'semcampaignname000000000'");
    expect(stored.stage).toBe(3);
  });

  test('lote com itens inválidos: 200 com aceitos, recusados e o motivo de cada um', async () => {
    const res = await send([
      disparo({ hablla_id: 'valido000000000000000000', name: 'IA_HB LOTE_F1', campaign_name: 'HB LOTE' }),
      disparo({ hablla_id: 'x', created_at: 'ontem' }),
      disparo({ hablla_id: '' }),
      disparo({ hablla_id: 'semnome', name: '' }),
    ]);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ received: 4, accepted: 1, rejected: 3 });
    expect(res.body.results[1]).toEqual({ hablla_id: 'x', ok: false, error: 'created_at inválido' });
    expect(res.body.results[2]).toMatchObject({ ok: false, error: 'hablla_id obrigatório' });
    expect(res.body.results[3]).toMatchObject({ ok: false, error: 'name obrigatório' });
  });

  test('corpo sem items ou com lista vazia: 400; mais de 500 itens: 413', async () => {
    const empty = await send([]);
    expect(empty.status).toBe(400);
    expect(empty.body.code).toBe('INVALID_PAYLOAD');

    const noItems = await request(app).post(PATH).set('Authorization', `Bearer ${KEY}`).send({ source: 'flow-monitor' });
    expect(noItems.status).toBe(400);

    const tooMany = await send(Array.from({ length: 501 }, (_, i) => disparo({ hablla_id: `id${i}` })));
    expect(tooMany.status).toBe(413);
    expect(tooMany.body.code).toBe('TOO_MANY_ITEMS');
  });
});

describe('GET /api/integrations/flow-monitor/disparos', () => {
  test('administrador lista os disparos do mais recente para o mais antigo', async () => {
    const res = await request(app).get(PATH).query({ limit: 2 }).set('Authorization', `Bearer ${generateToken('admin')}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body[0].created_at >= res.body[1].created_at).toBe(true);
  });

  test('analista e gestor recebem 403', async () => {
    for (const role of ['user', 'gestor']) {
      const res = await request(app).get(PATH).set('Authorization', `Bearer ${generateToken(role)}`);
      expect(res.status).toBe(403);
    }
  });
});

describe('Nome de campanha único', () => {
  test('cadastro manual com nome já existente (sem diferenciar maiúsculas) é recusado com 409', async () => {
    const res = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${generateToken('admin')}`)
      .send({ name: '  campanha teste jan ', date: '01/02/2026', time: '10:00', reference_month: 'Fevereiro' });

    expect(res.status).toBe(409);
    expect(res.body.code).toBe('CAMPAIGN_ALREADY_EXISTS');
    expect(res.body.message).toContain('já foi cadastrada');
  });

  test('edição para o nome de outra campanha é recusada; manter o próprio nome é permitido', async () => {
    const target = await getCampaign('HB OUT A');
    const base = { date: '05/10/2026', time: '12:00', reference_month: 'Outubro', number: 1 };

    const conflict = await request(app)
      .put(`/api/campaigns/${target.id}`)
      .set('Authorization', `Bearer ${generateToken('admin')}`)
      .send({ ...base, name: 'HB OUT B' });
    expect(conflict.status).toBe(409);

    const same = await request(app)
      .put(`/api/campaigns/${target.id}`)
      .set('Authorization', `Bearer ${generateToken('admin')}`)
      .send({ ...base, name: 'HB OUT A' });
    expect(same.status).toBe(200);
  });

  test('o banco também impede nomes repetidos (índice único)', async () => {
    await expect(db.run("INSERT INTO campaigns (name, reference_month, number) VALUES ('HB OUT A ', 'Outubro', 9)"))
      .rejects.toThrow(/UNIQUE/);
  });
});

describe('Verificação de saúde e teste de conexão', () => {
  test('GET / e GET /api/health respondem sem login e sem dados internos', async () => {
    for (const path of ['/', '/api/health']) {
      const res = await request(app).get(path);
      expect(res.status).toBe(200);
      expect(Object.keys(res.body).sort()).toEqual(['database', 'status', 'timestamp']);
      expect(res.body).toMatchObject({ status: 'ok', database: 'ok' });
    }
  });

  test('GET /api/integrations/flow-monitor/status confirma a chave', async () => {
    const ok = await request(app).get('/api/integrations/flow-monitor/status').set('Authorization', `Bearer ${KEY}`);
    expect(ok.status).toBe(200);
    expect(ok.body.status).toBe('ok');

    const wrong = await request(app).get('/api/integrations/flow-monitor/status').set('Authorization', 'Bearer errada');
    expect(wrong.status).toBe(401);
  });

  test('rota inexistente responde 404 em JSON', async () => {
    const res = await request(app).post('/api/rota-que-nao-existe');
    expect(res.status).toBe(404);
    expect(res.body.code).toBe('NOT_FOUND');
  });

  test('GET /api/campaigns devolve quantidade e usuário do disparo', async () => {
    const res = await request(app).get('/api/campaigns').set('Authorization', `Bearer ${generateToken('admin')}`);
    const campaign = res.body.find(c => c.name === 'HB BF ANIV 9MESES DEZ 2026.04');
    expect(campaign).toMatchObject({ quantity: 710, user_name: 'Usuária Teste', user_email: 'usuaria@teste.com' });
  });
});
