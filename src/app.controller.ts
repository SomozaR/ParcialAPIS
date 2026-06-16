import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('app')
@Controller()
export class AppController {
  // GET / — mensaje de bienvenida con las rutas disponibles
  @ApiOperation({ summary: 'Mensaje de bienvenida' })
  @Get()
  home() {
    return {
      mensaje: 'FreelanceHub API funcionando correctamente',
      documentacion_swagger: '/api',
      servicios_publicos: '/public/services',
      login: 'POST /auth/login',
    };
  }
}
