import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getInfo() {
    return {
      aplicacao: 'API com erro proposital',
      versao: '3.0.0',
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
