import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Глобальна валідація
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // видаляє зайві поля, яких немає в DTO
      forbidNonWhitelisted: true, // викидає помилку, якщо знайдені зайві поля
      transform: true, // автоматично приводить типи (наприклад, '1' → 1)
    }),
  );

  // Підключення CORS (як у тебе з прикладу)
  app.enableCors({
    origin: process.env.FRONTEND_URL || '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  });

  await app.listen(3000);
}
bootstrap();
