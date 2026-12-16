import { Injectable,BadRequestException,NotFoundException } from '@nestjs/common';

export interface Produto {
  id: number;
  nome: string;
  preco: number;
  estoque: number;
}

export interface CriarProduto {
  nome: string;
  preco: number;
  estoque: number;
}

@Injectable()
export class ProdutosService {
  private produtos: Produto[] = [
    {
      id: 1,
      nome: 'Teclado mecanico',
      preco: 250,
      estoque: 10,
    },
    {
      id: 2,
      nome: 'Mouse gamer',
      preco: 150,
      estoque: 15,
    },
  ];

  private proximoId = 3;

  listar(): Produto[] {
    return this.produtos;
  }

  buscarPorId(id: number): Produto {
    const produto = this.produtos.find(
      (produto) => produto.id === id,
    );

    if (!produto) {
      throw new NotFoundException('Produto nao encontrado');
    }

    return produto;
  }

  cadastrar(dados: CriarProduto): Produto {
    if (
      typeof dados.nome !== 'string' ||
      !dados.nome.trim()
    ) {
      throw new BadRequestException(
        'O nome do produto e obrigatorio',
      );
    }

    if (!Number.isFinite(dados.preco) || dados.preco <= 0) {
      throw new BadRequestException(
        'O preco deve ser maior que zero',
      );
    }

    if (
      !Number.isInteger(dados.estoque) ||
      dados.estoque < 0
    ) {
      throw new BadRequestException(
        'O estoque deve ser um inteiro nao negativo',
      );
    }

    const produto: Produto = {
      id: this.proximoId++,
      nome: dados.nome.trim(),
      preco: dados.preco,
      estoque: dados.estoque,
    };

    this.produtos.push(produto);

    return produto;
  }
}