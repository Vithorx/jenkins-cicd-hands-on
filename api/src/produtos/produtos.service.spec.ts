import { Test, TestingModule } from '@nestjs/testing';
import {
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { ProdutosService } from './produtos.service';

describe('ProdutosService', () => {
  let service: ProdutosService;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        providers: [ProdutosService],
      }).compile();

    service = module.get<ProdutosService>(ProdutosService);
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  it('deve listar os produtos cadastrados', () => {
    const produtos = service.listar();

    expect(produtos).toHaveLength(2);
  });

  it('deve buscar um produto pelo ID', () => {
    const produto = service.buscarPorId(1);

    expect(produto.id).toBe(1);
    expect(produto.nome).toBe('Teclado mecanico');
  });

  it('deve retornar erro ao buscar produto inexistente', () => {
    expect(() => service.buscarPorId(999)).toThrow(
      NotFoundException,
    );
  });

  it('deve cadastrar um produto valido', () => {
    const produto = service.cadastrar({
      nome: 'Monitor',
      preco: 850,
      estoque: 5,
    });

    expect(produto).toEqual({
      id: 3,
      nome: 'Monitor',
      preco: 850,
      estoque: 5,
    });

    expect(service.listar()).toHaveLength(3);
  });

  it('deve rejeitar produto com nome vazio', () => {
    expect(() =>
      service.cadastrar({
        nome: '',
        preco: 100,
        estoque: 5,
      }),
    ).toThrow(BadRequestException);
  });

  it('deve rejeitar produto com preco negativo', () => {
    expect(() =>
      service.cadastrar({
        nome: 'Monitor',
        preco: -100,
        estoque: 5,
      }),
    ).toThrow(BadRequestException);
  });

  it('deve rejeitar produto com preco igual a zero', () => {
    expect(() =>
      service.cadastrar({
        nome: 'Monitor',
        preco: 0,
        estoque: 5,
      }),
    ).toThrow(BadRequestException);
  });

  it('deve rejeitar produto com estoque negativo', () => {
    expect(() =>
      service.cadastrar({
        nome: 'Monitor',
        preco: 850,
        estoque: -1,
      }),
    ).toThrow(BadRequestException);
  });

  it('deve aceitar produto com estoque igual a zero', () => {
    const produto = service.cadastrar({
      nome: 'Monitor',
      preco: 850,
      estoque: 0,
    });

    expect(produto.estoque).toBe(0);
  });
});