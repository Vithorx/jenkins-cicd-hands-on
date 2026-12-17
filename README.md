# Jenkins CI/CD — Hands-on

![Jenkins](https://img.shields.io/badge/Jenkins-D24939?style=for-the-badge&logo=jenkins&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)

## Sobre o projeto

Este projeto foi desenvolvido com finalidade acadêmica e prática, visando demonstrar a utilização do Jenkins na automação de processos de Integração Contínua e Implantação Contínua (CI/CD).

Para a demonstração, foi desenvolvida uma API REST de gerenciamento de produtos utilizando NestJS, integrada a pipelines responsáveis pela instalação de dependências, execução de testes automatizados, compilação, armazenamento de artefatos, construção de imagens Docker e implantação automatizada.

O projeto apresenta três níveis progressivos de complexidade, permitindo compreender desde os conceitos básicos de pipelines até a automação completa da implantação de uma aplicação.

## Objetivos

- Compreender os conceitos de CI/CD.
- Configurar um ambiente Jenkins utilizando Docker.
- Desenvolver pipelines declarativos.
- Integrar o Jenkins ao GitHub.
- Automatizar a execução de testes de software.
- Gerar e armazenar artefatos.
- Automatizar a construção de imagens Docker.
- Realizar a implantação automática de uma aplicação.
- Demonstrar a interrupção do pipeline diante de falhas nos testes.
- Validar a disponibilidade da aplicação após a implantação.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Jenkins | Automação dos pipelines CI/CD |
| Docker | Conteinerização da aplicação e do Jenkins |
| Docker Compose | Configuração do ambiente |
| NestJS | Desenvolvimento da API REST |
| Node.js 24 | Ambiente de execução JavaScript |
| TypeScript | Linguagem de desenvolvimento |
| Jest | Testes automatizados e cobertura |
| Supertest | Testes de ponta a ponta |
| Git | Controle de versão |
| GitHub | Hospedagem do código-fonte |
| Groovy | Definição dos pipelines Jenkins |

## Estrutura do projeto

```text
jenkins-cicd-hands-on/
├── api/
│   ├── src/
│   │   ├── produtos/
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
├── docs/
├── jenkins/
│   └── Dockerfile
├── pipelines/
│   ├── Jenkinsfile.basic
│   ├── Jenkinsfile.intermediate
│   └── Jenkinsfile.advanced
├── .gitignore
├── docker-compose.yml
└── README.md
```

## Arquitetura da solução

```mermaid
flowchart TD
    A[Desenvolvedor] -->|Git push| B[GitHub]
    B -->|Poll SCM| C[Jenkins]
    C --> D[Checkout]
    D --> E[Instalacao de<br/>dependencias]
    E --> F[Testes unitarios]
    F --> G[Testes E2E]
    G --> H[Build]
    H --> I[Artefatos]
    I --> J[Docker Build]
    J --> K[Deploy]
    K --> L[Health Check]
    L --> M[API disponivel]
    F -->|Falha| N[Pipeline<br/>interrompido]
    G -->|Falha| N
```

## Pré-requisitos

Para executar o projeto, é necessário possuir:

- Git;
- Docker;
- Docker Compose;
- Node.js 24 e NPM, para execução local da API;
- Conexão com a internet.

## Configuração do ambiente

### 1. Clonar o repositório

```bash
git clone https://github.com/Vithorx/jenkins-cicd-hands-on.git
cd jenkins-cicd-hands-on
```

### 2. Construir e iniciar o Jenkins

```bash
docker compose up -d --build
```

### 3. Verificar o contêiner

```bash
docker compose ps
```

### 4. Acessar o Jenkins

Acesse no navegador:

http://localhost:8080

Na primeira execução, obtenha a senha inicial de administrador:

```bash
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

Realize a configuração inicial do Jenkins, instale os plugins sugeridos e crie um usuário administrador.

Certifique-se de que os plugins Pipeline e Git estejam disponíveis.

### 5. Verificar as ferramentas instaladas

```bash
docker exec jenkins node --version
docker exec jenkins npm --version
docker exec jenkins git --version
docker exec jenkins docker version
```

O comando `docker version` deverá apresentar as informações do Client e do Server.

Caso ocorra um erro de permissão, verifique o grupo proprietário do socket Docker e a configuração `group_add` no arquivo `docker-compose.yml`.

## Execução local da API

Acesse o diretório da aplicação:

```bash
cd api
npm ci
npm run start:dev
```

A API estará disponível, por padrão, em:

http://localhost:3000

### Endpoints disponíveis

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/` | Retorna informações da aplicação |
| GET | `/health` | Verifica a disponibilidade da API |
| GET | `/produtos` | Lista os produtos cadastrados |
| GET | `/produtos/:id` | Busca um produto pelo identificador |
| POST | `/produtos` | Cadastra um novo produto |

Exemplo de corpo para cadastro de produto:

```json
{
  "nome": "Teclado",
  "preco": 150.00,
  "estoque": 10
}
```

A aplicação utiliza armazenamento em memória, dispensando a configuração de um banco de dados para a demonstração.

## Testes automatizados

### Testes unitários

```bash
npm run test -- --runInBand
```

### Testes de ponta a ponta (E2E)

```bash
npm run test:e2e -- --runInBand
```

### Relatório de cobertura

```bash
npm run test:cov -- --runInBand
```

### Compilação da aplicação

```bash
npm run build
```

### Resultados obtidos

| Tipo de teste | Total | Aprovados |
|---|---:|---:|
| Testes unitários | 15 | 15 |
| Testes E2E | 8 | 8 |
| **Total** | **23** | **23** |

### Cobertura de código

| Métrica | Cobertura |
|---|---:|
| Instruções | 64,06% |
| Ramificações | 85,00% |
| Funções | 83,33% |
| Linhas | 67,30% |

Os resultados correspondem à execução validada durante o desenvolvimento do projeto.

## Pipelines Jenkins

O projeto apresenta três pipelines com níveis progressivos de complexidade.

### Pipeline básico

**Arquivo:** `pipelines/Jenkinsfile.basic`

**Job:** `01-pipeline-basico`

Responsável pela introdução aos conceitos fundamentais do Jenkins, incluindo a estrutura de um pipeline declarativo, execução de estágios e visualização dos resultados no console.

### Pipeline intermediário

**Arquivo:** `pipelines/Jenkinsfile.intermediate`

**Job:** `02-pipeline-intermediario`

Demonstra a Integração Contínua (CI), automatizando as seguintes etapas:

1. Checkout do código-fonte.
2. Instalação de dependências.
3. Testes unitários e cobertura.
4. Testes E2E.
5. Compilação da aplicação.
6. Armazenamento de artefatos.

### Pipeline avançado

**Arquivo:** `pipelines/Jenkinsfile.advanced`

**Job:** `03-pipeline-avancado`

Demonstra o fluxo completo de Integração Contínua e Implantação Contínua (CI/CD).

1. Checkout do código-fonte.
2. Instalação de dependências.
3. Testes unitários e cobertura.
4. Testes E2E.
5. Compilação da aplicação.
6. Armazenamento de artefatos.
7. Construção da imagem Docker.
8. Implantação da aplicação.
9. Health Check.

Após a implantação, a API estará disponível em:

http://localhost:3001

## Configuração dos pipelines no Jenkins

Para configurar cada pipeline:

1. Acesse o painel principal do Jenkins.
2. Selecione **New Item**.
3. Informe o nome do job.
4. Selecione o tipo **Pipeline**.
5. Na seção Pipeline, selecione **Pipeline script from SCM**.
6. Selecione Git como SCM.
7. Informe a URL do repositório.
8. Configure a branch `*/main`.
9. Informe o caminho do Jenkinsfile correspondente.
10. Salve a configuração.
11. Selecione **Build Now** para realizar a primeira execução.

| Job | Script Path |
|---|---|
| 01-pipeline-basico | pipelines/Jenkinsfile.basic |
| 02-pipeline-intermediario | pipelines/Jenkinsfile.intermediate |
| 03-pipeline-avancado | pipelines/Jenkinsfile.advanced |

## Execução automática com Poll SCM

O Jenkins utiliza o mecanismo Poll SCM para verificar periodicamente alterações no repositório GitHub.

Na configuração do job, habilite a opção **Poll SCM** e informe a expressão:

```text
H/2 * * * *
```

Essa configuração permite verificar alterações aproximadamente a cada dois minutos, iniciando uma nova execução quando uma mudança é identificada.

## Demonstração prática de CI/CD

Durante o desenvolvimento, foram validados três cenários.

### Cenário 1 — Implantação bem-sucedida

Uma alteração válida foi enviada ao GitHub. O Jenkins detectou o commit, executou os testes e implantou automaticamente a versão 2.0.0 da aplicação.

**Resultado:** SUCCESS.

### Cenário 2 — Falha proposital

Uma alteração incompatível com o comportamento esperado da aplicação foi enviada ao repositório.

O Jenkins identificou a falha durante os testes unitários e interrompeu o pipeline, impedindo a execução das etapas posteriores de compilação e implantação.

A versão 2.0.0 permaneceu disponível.

**Resultado:** FAILURE.

### Cenário 3 — Correção e nova implantação

A alteração incorreta foi corrigida e enviada ao GitHub.

O Jenkins detectou o novo commit, executou os 23 testes automatizados com sucesso, construiu uma nova imagem Docker e implantou a versão 3.0.0 da aplicação.

**Resultado:** SUCCESS.

| Cenário | Pipeline | Implantação | Versão disponível |
|---|---|---|---|
| Alteração válida | SUCCESS | Realizada | 2.0.0 |
| Falha proposital | FAILURE | Bloqueada | 2.0.0 |
| Correção | SUCCESS | Realizada | 3.0.0 |

## Resultados

O projeto demonstrou a viabilidade da utilização do Jenkins para automatizar processos de integração e implantação de software.

A execução automatizada dos testes permitiu identificar alterações incompatíveis com o comportamento esperado da aplicação antes da implantação, preservando a versão anteriormente disponibilizada.

A integração entre Jenkins, GitHub e Docker possibilitou a automatização do fluxo desde o envio do código-fonte até a disponibilização de uma nova versão da aplicação.

## Limitações e melhorias futuras

Por se tratar de um ambiente acadêmico e demonstrativo, algumas melhorias podem ser consideradas:

- Implementação de rollback automático.
- Utilização de webhooks do GitHub.
- Publicação de imagens em um registry Docker.
- Configuração de limites mínimos de cobertura.
- Análise de segurança das dependências.
- Utilização do Docker BuildKit.
- Separação dos ambientes de desenvolvimento, homologação e produção.
- Utilização de agentes Jenkins dedicados.

O acesso ao socket Docker concede privilégios elevados sobre o ambiente Docker. Essa configuração deve ser utilizada somente em ambientes controlados e confiáveis.

## Referências

- [Documentação oficial do Jenkins](https://www.jenkins.io/doc/)
- [Jenkins Pipeline](https://www.jenkins.io/doc/book/pipeline/)
- [Documentação do Docker](https://docs.docker.com/)
- [Documentação do NestJS](https://docs.nestjs.com/)
- [Documentação do Jest](https://jestjs.io/docs/getting-started)
- [Documentação do GitHub](https://docs.github.com/)

---

Projeto desenvolvido para fins acadêmicos e aprendizado prático de CI/CD com Jenkins.