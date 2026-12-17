import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getInfo() {
    return {
      aplicacao: 'API codigo defeituoso',
      versao: '7.0.0',
      descricao: 'Hands-on Jenkins CI/CD',
    };
  }

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
    };
  }
}
