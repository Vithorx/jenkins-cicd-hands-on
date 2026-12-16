import { Test, TestingModule } from '@nestjs/testing';
import { type INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('API de Produtos (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule =
      await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET / - deve retornar informacoes da API', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect(({ body }) => {
        expect(body.aplicacao).toBe('API de Produtos');
        expect(typeof body.versao).toBe('string');
      });
  });

  it('GET /health - deve retornar status ok', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect({
        status: 'ok',
      });
  });

  it('GET /produtos - deve listar os produtos', () => {
    return request(app.getHttpServer())
      .get('/produtos')
      .expect(200)
      .expect(({ body }) => {
        expect(body).toHaveLength(2);
      });
  });

  it('GET /produtos/1 - deve retornar um produto', () => {
    return request(app.getHttpServer())
      .get('/produtos/1')
      .expect(200)
      .expect(({ body }) => {
        expect(body.id).toBe(1);
      });
  });

  it('GET /produtos/999 - deve retornar erro 404', () => {
    return request(app.getHttpServer())
      .get('/produtos/999')
      .expect(404);
  });

  it('POST /produtos - deve cadastrar um produto', () => {
    return request(app.getHttpServer())
      .post('/produtos')
      .send({
        nome: 'Monitor',
        preco: 850,
        estoque: 5,
      })
      .expect(201)
      .expect(({ body }) => {
        expect(body.id).toBe(3);
        expect(body.nome).toBe('Monitor');
        expect(body.preco).toBe(850);
      });
  });

  it('POST /produtos - deve rejeitar preco negativo', () => {
    return request(app.getHttpServer())
      .post('/produtos')
      .send({
        nome: 'Monitor',
        preco: -100,
        estoque: 5,
      })
      .expect(400);
  });

  it('POST /produtos - deve rejeitar estoque negativo', () => {
    return request(app.getHttpServer())
      .post('/produtos')
      .send({
        nome: 'Monitor',
        preco: 850,
        estoque: -1,
      })
      .expect(400);
  });
});