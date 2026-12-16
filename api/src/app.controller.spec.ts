import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';

describe('AppController', () => {
  let controller: AppController;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        controllers: [AppController],
      }).compile();

    controller = module.get<AppController>(AppController);
  });

  it('deve retornar as informacoes da aplicacao', () => {
    expect(controller.getInfo()).toEqual({
      aplicacao: 'API de Produtos',
      versao: expect.any(String),
      descricao: 'Hands-on Jenkins CI/CD',
    });
  });

  it('deve retornar o status da aplicacao', () => {
    expect(controller.getHealth()).toEqual({
      status: 'ok',
    });
  });
});
