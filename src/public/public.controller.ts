import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ServicesService } from '../services/services.service';

@ApiTags('public')
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  // GET /public/services — catálogo público, NO requiere token.
  // Muestra título, categoría, precio y nombre del freelancer.
  @ApiOperation({ summary: 'Listar todos los servicios (público, sin token)' })
  @Get('services')
  findAll() {
    return this.servicesService.findAllPublic();
  }
}
