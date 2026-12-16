import { Test, TestingModule } from '@nestjs/testing';
import { ProdutosController } from './produtos.controller';
import { ProdutosService } from './produtos.service';

describe('ProdutosController', () => {
  let controller: ProdutosController;

  const produtosMock = [
    {
      id: 1,
      nome: 'Teclado mecanico',
      preco: 250,
      estoque: 10,
    },
  ];

  const produtosServiceMock = {
    listar: jest.fn(),
    buscarPorId: jest.fn(),
    cadastrar: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule =
      await Test.createTestingModule({
        controllers: [ProdutosController],
        providers: [
          {
            provide: ProdutosService,
            useValue: produtosServiceMock,
          },
        ],
      }).compile();

    controller = module.get<ProdutosController>(
      ProdutosController,
    );
  });

  it('deve listar os produtos', () => {
    produtosServiceMock.listar.mockReturnValue(produtosMock);

    expect(controller.listar()).toEqual(produtosMock);
    expect(produtosServiceMock.listar).toHaveBeenCalled();
  });

  it('deve buscar um produto pelo ID', () => {
    produtosServiceMock.buscarPorId.mockReturnValue(
      produtosMock[0],
    );

    expect(controller.buscarPorId(1)).toEqual(produtosMock[0]);

    expect(
      produtosServiceMock.buscarPorId,
    ).toHaveBeenCalledWith(1);
  });

  it('deve cadastrar um produto', () => {
    const dados = {
      nome: 'Monitor',
      preco: 850,
      estoque: 5,
    };

    const produto = {
      id: 3,
      ...dados,
    };

    produtosServiceMock.cadastrar.mockReturnValue(produto);

    expect(controller.cadastrar(dados)).toEqual(produto);

    expect(
      produtosServiceMock.cadastrar,
    ).toHaveBeenCalledWith(dados);
  });
});