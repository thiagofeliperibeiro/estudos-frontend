import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: 'http://localhost:3120' });
  await app.listen(3121);
  console.log('Nest BFF rodando em http://localhost:3121');
}

bootstrap();
