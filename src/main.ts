import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ── Validaciones globales ─────────────────────────────────
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // ── Filtro de excepciones global ──────────────────────────
  app.useGlobalFilters(new AllExceptionsFilter());

  // ── Swagger ───────────────────────────────────────────────
  const config = new DocumentBuilder()
    .setTitle('FreelanceHub API')
    .setDescription('Plataforma de publicación de servicios freelance')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('\n💼  FreelanceHub API corriendo en http://localhost:3000');
  console.log('📚  Swagger en http://localhost:3000/api');
  console.log('🌐  Servicios públicos: http://localhost:3000/public/services');
  console.log('🔐  Login: POST http://localhost:3000/auth/login\n');
}
bootstrap();
